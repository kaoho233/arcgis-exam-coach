# coding:utf-8
from __future__ import unicode_literals
import os,math,re,json
import arcpy as a
import numpy as np
def inspect(p):
    p=os.path.normpath(p)
    if p.endswith('.txt'):
        raw=open(p,'rb').read()
        hits=re.findall(br',\s*([-+.\deE]+),\s*(ABOVE|BELOW),\s*([-+.\deE]+),\s*([-+.\deE]+),\s*([-+.\deE]+),\s*([-+.\deE]+)',raw,re.I)
        if not hits:raise ValueError('Surface Volume CSV')
        z,side,k,x,y,v=hits[-1]
        return dict(plane=float(z),side=side.upper(),factor=float(k),area2D=float(x),area3D=float(y),volume=float(v))
    d=a.Describe(p)
    m=dict(kind=d.dataType,sr=getattr(d.spatialReference,'name','Unknown'))
    if d.dataType=='Topology':
        m.update(members=sorted(d.featureClassNames),tolerance=float(d.clusterTolerance))
        return m
    if d.dataType=='Tin':return m
    if d.dataType=='MosaicDataset':
        m.update(count=int(a.GetCount_management(p)[0]),bands=int(d.bandCount))
        with a.da.SearchCursor(p,['Name','Category']) as rows:
            m['sources']=sorted(os.path.splitext(x[0])[0].lower() for x in rows if x[1]==1)
        return m
    if hasattr(d,'shapeType'):
        m.update(geometry=d.shapeType,count=int(a.GetCount_management(p)[0]),fields=sorted(f.name.lower() for f in d.fields if f.type not in ('OID','Geometry')))
        if m['count']:
            with a.da.SearchCursor(p,['SHAPE@AREA','SHAPE@LENGTH']) as rows:
                values=list(rows)
            m.update(area=sum(x[0] or 0 for x in values),length=sum(x[1] or 0 for x in values))
            if d.shapeType=='Point':
                with a.da.SearchCursor(p,['SHAPE@XY']) as cur:
                    m['points']=sorted([round(row[0][0],3),round(row[0][1],3)] for row in cur if row[0] and row[0][0] is not None and np.all(np.isfinite(row[0])))
                m['emptyGeometry']=m['count']-len(m['points'])
    else:
        r=a.Raster(p)
        arr=a.RasterToNumPyArray(r)
        if arr.ndim!=2:raise ValueError('Expected a single band')
        good=np.isfinite(arr)
        if r.noDataValue is not None:good &= (arr!=r.noDataValue)
        m['pixel']=r.pixelType
        # Row-major grid, with independent counts and means for each tile.
        block=[]
        for yy in np.array_split(np.arange(arr.shape[0]),4):
            for xx in np.array_split(np.arange(arr.shape[1]),4):
                ii=np.ix_(yy,xx)
                values=arr[ii][good[ii]]
                block.append([int(values.size),float(values.mean(dtype=np.float64)) if values.size else 0.0])
        m['tiles']=block
        v=arr.ravel()
        if r.noDataValue is not None:v=v[v!=r.noDataValue]
        v=v[np.isfinite(v)].astype('float64')
        m.update(width=r.width,height=r.height,dx=r.meanCellWidth,dy=r.meanCellHeight,bands=r.bandCount,valid=len(v),positive=int((v>0).sum()),minimum=float(v.min()),maximum=float(v.max()),mean=float(v.mean()),std=float(v.std()))
    if m.get('count',1):
        for k in ('XMin','YMin','XMax','YMax'):m[k]=getattr(d.extent,k)
    return m

ROOT=os.path.dirname(os.path.abspath(__file__))
def questions():
    return {q['id']:q for q in json.load(open(os.path.join(ROOT,'questions.json'),'rb')) if q.get('check')}
def difference(key,expected,got):
    if key=='fields':return not set(expected).issubset(set(got or []))
    if isinstance(expected,float) and isinstance(got,(float,int,long)):
        return not abs(got-expected)<=max(0.015 if key in ('area2D','area3D','volume') else 1e-6,abs(expected)*(1e-10 if key in ('XMin','YMin','XMax','YMax','volume','area2D','area3D') else 1e-6))
    return expected!=got
labels=dict(pixel='像素类型',area2D='二维面积',area3D='三维面积',factor='Z 因子',plane='参考面高程',sr='空间参考',kind='数据类型',geometry='几何',count='记录数',fields='必需字段',length='总长度',area='总面积',dx='像元宽',dy='像元高',width='列数',height='行数',maximum='最大值',minimum='最小值',mean='均值',valid='有效像元',positive='正值像元',std='标准差',members='参与类',tolerance='容差',side='方向',volume='体积',bands='波段数')
def check(q,d=None):
    d=d or os.path.join(ROOT,'workspace',q['id'])
    diff=[]
    for fn,expected in sorted(q['check'].items()):
        path=os.path.normpath(os.path.join(d,fn))
        if not (os.path.exists(path) or a.Exists(path)):
            diff.append('缺少成果 '+fn)
            continue
        try:
            actual=inspect(path)
            for k,v in sorted(expected.items()):
                if k=='tiles' and actual.get(k):
                    misses=[]
                    for i,((n,mu),(n2,mu2)) in enumerate(zip(v,actual[k])):
                        if n!=n2 or abs(mu-mu2)>max(1e-9,1e-5*abs(mu)):
                            misses.append('%d行%d列'%(1+i//4,1+i%4))
                    if misses:
                        diff.append('%s · 4×4 分区有 %d 区不符（%s）。检查栅格对齐、掩膜或参数。'%(fn,len(misses),'、'.join(misses[:3])))
                    continue
                if k in ('sources','points') and v!=actual.get(k):
                    diff.append(fn+(' · 影像源名称不符，请核对两批原始 TIFF。' if k=='sources' else ' · 点位不符，检查选择集、坐标系和权重字段。'))
                    continue
                if difference(k,v,actual.get(k)):
                    diff.append('%s · %s 应为 %s，实际 %s'%(fn,labels.get(k,k),v,actual.get(k)))
        except Exception as e:
            diff.append('无法读取 '+fn+'，请检查格式或文件锁。'+repr(e).decode('ascii','replace'))
    return dict(id=q['id'],passed=not diff,score=0 if diff else 100,diff=diff)
