# coding:utf-8
from __future__ import unicode_literals
import os,arcpy as a
join=os.path.join
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA=join(ROOT,'workspace','data')
def src(c,tail):
    folder={4:'Chp4/Chp4',5:'Chp5data/data',9:'Chp9data/ext/Chp9/Chp9'}.get(c,'Chp%ddata/ext/Chp%d'%(c,c))
    return os.path.normpath(join(DATA,folder,tail))
def run(q,d):
    if not os.path.isdir(d):os.makedirs(d)
    a.ResetEnvironments()
    a.env.overwriteOutput=False
    a.env.scratchWorkspace=d
    a.env.workspace=d
    if q in ('q08','q09','q10','q15'):a.CheckOutExtension('Spatial')
    if q in ('q11','q12','q13'):a.CheckOutExtension('3D')
    def out(n):return join(d,n)
    if q in ('q01','q02','q16'):
        g=out('lab.gdb')
        a.CreateFileGDB_management(d,'lab.gdb')
    if q=='q01':
        ds=join(g,'Land')
        a.CreateFeatureDataset_management(g,'Land',a.Describe(src(3,'Ex1/Blocks.shp')).spatialReference)
        for n in ['Blocks','Parcels']:
            a.FeatureClassToFeatureClass_conversion(src(3,'Ex1/'+n+'.shp'),ds,n)
        a.CreateTopology_management(ds,'Quality','0.001')
        t=join(ds,'Quality')
        for n in ['Blocks','Parcels']:
            fc=join(ds,n)
            a.AddFeatureClassToTopology_management(t,fc,1)
            for rule in ['Must Not Overlap (Area)','Must Not Have Gaps (Area)']:
                a.AddRuleToTopology_management(t,rule,fc)
        a.ValidateTopology_management(t)
        a.ExportTopologyErrors_management(t,g,'err')
        return ['lab.gdb/Land/Quality','lab.gdb/err_line','lab.gdb/err_poly','lab.gdb/err_point']
    if q=='q02':
        m=join(g,'CityMosaic')
        a.CreateMosaicDataset_management(g,'CityMosaic',a.SpatialReference(4326))
        for batch in ('1','2'):a.AddRastersToMosaicDataset_management(m,'Raster Dataset',src(3,'Ex2/'+batch))
        a.BuildBoundary_management(m)
        a.CalculateStatistics_management(m)
        return ['lab.gdb/CityMosaic']
    if q=='q03':
        a.Project_management(src(4,'4.1/4.1.2/NewParcels.shp'),out('nad83.shp'),a.SpatialReference(4269))
        return ['nad83.shp']
    if q=='q04':
        a.Buffer_analysis(src(7,'tutor/7.1/7.1.1/station_point.shp'),out('ring.shp'),'1000 Meters','FULL','ROUND','ALL')
        return ['ring.shp']
    x,y=[src(7,'tutor/7.2/'+s+'.shp') for s in ('polygon','consult')]
    if q=='q05':
        a.Intersect_analysis([x,y],out('both.shp'))
        return ['both.shp']
    if q=='q06':
        a.Erase_analysis(x,y,out('outside.shp'))
        return ['outside.shp']
    if q=='q07':
        a.Union_analysis([x,y],out('allzone.shp'))
        return ['allzone.shp']
    dem=src(8,'8.4/data/dem')
    if q=='q08':
        a.sa.Slope(dem,'DEGREE',1).save(out('slope.tif'))
        return ['slope.tif']
    if q=='q09':
        a.sa.Aspect(dem).save(out('aspect.tif'))
        return ['aspect.tif']
    if q=='q10':
        a.sa.Hillshade(dem,315,45,'NO_SHADOWS',1).save(out('hill.tif'))
        return ['hill.tif']
    s=src(9,'tutor/surfaceanalysis.gdb')
    if q=='q11':
        a.SurfaceVolume_3d(join(s,'dem'),out('volume.txt'),'ABOVE',0,1)
        return ['volume.txt']
    if q=='q12':
        a.Viewshed_3d(join(s,'dem2'),join(s,'road'),out('view.tif'))
        return ['view.tif']
    if q=='q13':
        t=src(9,'tutor/surfacecreation.gdb')
        pt,ct=join(t,'TIN_point'),join(t,'TIN_contour')
        a.CreateTin_3d(out('tin_new'),a.Describe(pt).spatialReference,'%s height Mass_Points;%s CONTOUR Hard_Line'%(pt,ct))
        a.TinRaster_3d(out('tin_new'),out('height.tif'),'FLOAT','LINEAR','OBSERVATIONS 250',1)
        return ['tin_new','height.tif']
    if q=='q14':
        a.ASCIIToRaster_conversion(src(11,'tutor2/txt/raster_ascii.txt'),out('grid.tif'),'FLOAT')
        return ['grid.tif']
    if q=='q15':
        a.sa.ExtractByMask(src(11,'tutor4/DEM/dem'),src(11,'tutor4/Boundary.shp')).save(out('mask.tif'))
        return ['mask.tif']
    if q=='q16':
        a.env.workspace=src(11,'tutor10/data/data.gdb')
        names=sorted(a.ListFeatureClasses())
        for name in names:
            a.Clip_analysis(name,src(11,'tutor10/data/裁剪范围.shp'),join(g,name))
        return ['lab.gdb/'+n for n in names]
    if q=='q17':
        a.Project_management(src(7,'tutor/7.1/7.1.1/station_point.shp'),out('stations.shp'),a.SpatialReference(32650))
        a.CreateThiessenPolygons_analysis(out('stations.shp'),out('near.shp'),'ALL')
        return ['stations.shp','near.shp']
    if q in ('q18','q19','q20','q21','q22','q26'):
        from arcpy import sa
        a.CheckOutExtension('Spatial')
        if q=='q18':
            sa.Fill(src(8,'8.5/data/dem')).save(out('fill.tif'))
            sa.FlowDirection(out('fill.tif')).save(out('dir.tif'))
            sa.FlowAccumulation(out('dir.tif')).save(out('acc.tif'))
            sa.Con(sa.Raster(out('acc.tif'))>200,1).save(out('stream.tif'))
            sa.StreamLink(out('stream.tif'),out('dir.tif')).save(out('link.tif'))
            sa.Watershed(out('dir.tif'),out('link.tif'),'Value').save(out('shed.tif'))
            return [x+'.tif' for x in ('fill','dir','acc','stream','link','shed')]
        z=src(8,'8.3/data/Ca_Ozone_pts.shp')
        pt=src(9,'tutor/surfacecreation.gdb/point')
        if q=='q19':
            sa.KernelDensity(z,'OZONE',5000,25000,'SQUARE_KILOMETERS').save(out('kernel.tif'))
            return ['kernel.tif']
        if q=='q20':
            sa.PointDensity(z,'NONE',5000,sa.NbrCircle(25000,'MAP'),'SQUARE_KILOMETERS').save(out('density.tif'))
            return ['density.tif']
        if q=='q21':
            sa.Idw(pt,'height',3.9,2).save(out('idw.tif'))
            return ['idw.tif']
        if q=='q22':
            sa.Kriging(pt,'height',sa.KrigingModelOrdinary('SPHERICAL'),3.9).save(out('kriging.tif'))
            return ['kriging.tif']
        sa.Slope(dem,'DEGREE',1).save(out('slope.tif'))
        sa.ExtractByAttributes(out('slope.tif'),'VALUE > 25').save(out('steep.tif'))
        return ['slope.tif','steep.tif']
    v=src(11,'Ex1/data/县级点.shp')
    if q=='q23':
        a.MeanCenter_stats(v,out('avg.shp'))
        return ['avg.shp']
    if q=='q24':
        a.CentralFeature_stats(v,out('central.shp'),'EUCLIDEAN_DISTANCE')
        return ['central.shp']
    if q=='q25':
        a.DirectionalDistribution_stats(v,out('ellipse.shp'),'1_STANDARD_DEVIATION')
        return ['ellipse.shp']
    if q=='q27':
        a.RasterToPolygon_conversion(src(4,'4.2/4.2.2/polygon.tif'),out('classes.shp'),'NO_SIMPLIFY','Value')
        return ['classes.shp']
    if q=='q28':
        a.PolygonToRaster_conversion(src(4,'4.2/4.2.1/polygon.shp'),'gridcode',out('land.tif'),'CELL_CENTER','',0.000833)
        return ['land.tif']
    raise ValueError(q)
