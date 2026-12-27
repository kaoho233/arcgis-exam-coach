from pathlib import Path
import json,collections,re
base=Path(__file__).resolve().parent
raw=(base/'questions.json').read_text('utf8')
bank=json.loads(raw)
assert len(bank)>=120 and len({x['id'] for x in bank})==len(bank)
probe_path=base/'work/probe.tsv'
check_paths=(base/'workspace/data').is_dir()
if not check_paths:print('No local GIS data. Checking question structure only.')
probe=(probe_path.read_text('utf8') if probe_path.exists() else '').replace('\\','/').splitlines()
datasets={r.split('\t')[0].lower() for r in probe}
for q in bank:
 for k in 'id chapter stage title type difficulty freq prompt dataPath steps params answer explanation keyPoints pitfalls tool'.split():assert q[k],(q['id'],k)
 assert re.fullmatch('[a-zA-Z0-9_-]+',q['id'])
 assert q['difficulty'] in (1,2,3) and q['freq'] in '高中低' and len(q['steps'])>=3
 path=q['dataPath']
 assert path.startswith('workspace/data/') and '..' not in Path(path).parts,path
 if check_paths:
  if not probe_path.exists() and ('.gdb/' in path.lower() or '.mdb/' in path.lower()):
   path=path.split('.gdb/')[0]+'.gdb' if '.gdb/' in path.lower() else path.split('.mdb/')[0]+'.mdb'
  assert (base/path).exists() or path.removeprefix('workspace/data/').lower() in datasets,path
 if q['type'] in ('choice','locate'):assert q['answer'] in q['options'] and len(set(q['options']))==len(q['options'])
 elif q['type']=='practice':assert q['check'] and q['minutes']
 else:assert q['type']=='order' and q['answer']==q['steps']
stages=collections.Counter((q['chapter'],q['stage']) for q in bank)
assert set(c for c,s in stages)=={2,3,4,5,7,8,9,10,11}
assert min(stages.values())>=5 and max(stages.values())<=10
quick=sum(q.get('quick',False) for q in bank)
assert 20<=quick<=30,quick
print('Verified',len(bank),'questions,',len(stages),'stages,',quick,'cards,',collections.Counter(q['type'] for q in bank))
(base/'game/bank.js').write_text('const BANK = '+raw+';\n','utf8')
