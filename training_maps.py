# coding:utf-8
from __future__ import unicode_literals
import os,sys,json,subprocess,uuid
from os.path import join,dirname,isfile,abspath,normpath
import arcpy as ar
from arcpy import mapping as mp
ROOT=dirname(abspath(__file__))
INSTALL=ar.GetInstallInfo()['InstallDir']
TEMPLATE=join(INSTALL,'MapTemplates','Standard Page Sizes','ISO (A) Page Sizes','ISO A4 Landscape.mxd')
BANK={q['id']:q for q in json.load(open(join(ROOT,'questions.json'),'rb'))}
def sources(qid):
    if qid=='start':q=BANK['q01']
    elif qid=='layout':q=BANK['p023']
    else:q=BANK[qid]
    a=normpath(join(ROOT,q['dataPath']))
    b=dirname(a)
    groups={
        'q01':[a,join(b,'Parcels.shp')],
        'q02':[join(a,'1','1c1.tif')],
        'q12':[a,join(b,'road')],
        'q13':[a,join(b,'TIN_contour')],
        'q14':[],
        'q15':[a,join(b,'DEM','dem')],
        'q16':[join(a,'水系'),join(a,'行政区划'),join(b,'裁剪范围.shp')]
    }
    if qid in ('q05','q06','q07'):return [a,join(b,'consult.shp')]
    return groups.get(qid,[a])
def create(qid,base):
    d=join(base,qid)
    if not os.path.isdir(d):os.makedirs(d)
    path=join(d,'lesson.mxd')
    if isfile(path):return path
    if not isfile(TEMPLATE):raise IOError('ArcMap A4 template not found')
    doc=mp.MapDocument(TEMPLATE)
    df=mp.ListDataFrames(doc)[0]
    doc.activeView=df.name
    ar.env.addOutputsToMap=False
    doc.relativePaths=True
    layers=sources(qid)
    for i,src in enumerate(layers):
        if not ar.Exists(src):raise IOError('Missing '+repr(src))
        desc=ar.Describe(src)
        if i==0 and desc.spatialReference.name!='Unknown':
            df.spatialReference=desc.spatialReference
        # Several attempts at the same exercise can share this ArcPy process.
        layer_id='training_%s_%d_%s'%(qid,i,uuid.uuid4().hex[:10])
        if desc.dataType=='RasterDataset':
            obj=ar.MakeRasterLayer_management(src,layer_id).getOutput(0)
        else:
            obj=ar.MakeFeatureLayer_management(src,layer_id).getOutput(0)
        obj.name=desc.baseName
        mp.AddLayer(df,obj,'BOTTOM')
        if i==0:
            e=desc.extent
            dx,dy=e.width*.05,e.height*.05
            df.extent=ar.Extent(e.XMin-dx,e.YMin-dy,e.XMax+dx,e.YMax+dy)
        del obj
    doc.title='ArcMap 10.8 - '+qid
    doc.saveACopy(path)
    del df,doc
    return path
def check_basics(qid,base):
    folder=join(base,qid)
    problems=[]
    if qid=='start':
        src=join(folder,'first10.shp')
        if not ar.Exists(src):problems.append('未发现 first10.shp。请在图层右键菜单中选择“数据 → 导出数据”，使用题目给的完整路径。')
        else:
            desc=ar.Describe(src)
            if desc.shapeType!='Polygon':problems.append('需要导出面要素，不能只导出属性表。')
            count=int(ar.GetCount_management(src)[0])
            if count!=10:problems.append('实际 %d 条。请使用新建选择，导出时勾选“所选要素”。'%count)
            def signature(path,where=None):
                with ar.da.SearchCursor(path,['SHAPE@AREA','SHAPE@XY'],where) as rows:
                    return sorted((round(a,3),round(x,3),round(y,3)) for a,(x,y) in rows)
            if count==10 and signature(src)!=signature(sources(qid)[0],'"FID" < 10'):
                problems.append('已有十条记录，但位置不匹配。请使用原街区图层的 FID 0 至 9，保留源坐标系。')
    else:
        path=join(folder,'lesson.mxd')
        if not isfile(path):problems.append('请先打开本节地图并保存 lesson.mxd。')
        else:
            doc=mp.MapDocument(path)
            ls=[l for l in mp.ListLayers(doc) if l.isFeatureLayer and not l.isBroken and 'county_pop' in [f.name.lower() for f in ar.ListFields(l)]]
            if not ls or ls[0].symbologyType!='GRADUATED_COLORS':
                problems.append('请对 TestRegion1 使用分级色彩并按 Ctrl+S。')
            else:
                sym=ls[0].symbology
                if sym.numClasses!=7 or sym.valueField.lower()!='county_pop':problems.append('分级字段应为 county_pop，级数为 7。')
            if not mp.ListLayoutElements(doc,'LEGEND_ELEMENT'):problems.append('布局中缺少图例，插入图例后请保存。')
            del doc
        pdf=join(folder,'population.pdf')
        if not isfile(pdf) or open(pdf,'rb').read(5)!=b'%PDF-':problems.append('还需要从布局视图导出 population.pdf。')
    return dict(id=qid,passed=not problems,diff=problems,score=0 if problems else 100)


def open_map(qid,base,test=False,index=None):
    path=create(qid,base)
    doc=mp.MapDocument(path)
    broken=mp.ListBrokenDataSources(doc)
    loaded=[l.name for l in mp.ListLayers(doc)]
    norm=lambda p:os.path.normcase(normpath(p))
    paths=set(norm(l.dataSource) for l in mp.ListLayers(doc) if not l.isBroken and l.supports('DATASOURCE'))
    missing=[os.path.basename(x) for x in sources(qid) if norm(x) not in paths]
    del doc
    if broken:return dict(error='已有地图包含断开的数据源。请在 ArcMap 修复红色感叹号，或归档旧 lesson.mxd 后重开。')
    if missing:return dict(error='已有地图缺少 '+ '、'.join(missing)+'。请关闭该图并将 lesson.mxd 改名保留，再重新打开本节地图。')
    if index is not None:
        from course_link import save_step
        save_step(qid,index,test)
    if not test:
        exe=join(INSTALL,'bin','ArcMap.exe')
        subprocess.Popen([exe,path],cwd=dirname(path))
    return dict(path=path,layers=loaded)

def handle(request,base,test=False):
    import copy
    from grading import check
    from course_link import lesson,save_step
    prefix,op,qid,num=request.split(':')
    index=int(num)
    task=lesson(qid,index)
    if op=='focus':
        save_step(qid,index,test)
        return {'ok':True}
    if op=='open':return open_map(qid,base,test,index)
    if op not in ('check','part'):raise ValueError('operation')
    if qid in ('start','layout'):return check_basics(qid,base)
    q=copy.copy(BANK[qid])
    if op=='part':
        fn=task['file']
        if fn not in q['check']:return dict(error='本步为观察或设置操作，请对照提示后继续。')
        q['check']={fn:q['check'][fn]}
    return check(q,join(base,qid))
