from pathlib import Path
import shutil,json
for q in json.loads(Path("questions.json").read_text("utf8")):
 if q.get("check"):
  (Path("workspace")/q["id"]).mkdir(parents=True,exist_ok=True)
Path("workspace/examples").mkdir(parents=True,exist_ok=True)
for n in (3,4,5,7,8,9,11):
 d={4:'Chp4/Chp4',5:'Chp5data/data',9:'Chp9data/ext/Chp9/Chp9'}.get(n,'Chp%ddata/ext/Chp%d'%(n,n))
 def ignore(src,names):
  return [a for a in names if a.lower().endswith(('.lock','.zip','.rar','.7z')) or a.lower()=='result' or (Path(src).name=='遥感' and not a.lower().endswith(('_b1.tif','_b2.tif','_b3.tif')))]
 target=Path('workspace/data')/d
 if target.exists():
  print('Skipping existing copy',target)
  continue
 if not (Path('..')/d).is_dir():
  print('Missing source',Path('..')/d)
  continue
 shutil.copytree(Path('..')/d,target,ignore=ignore)
 print(d,flush=True)
