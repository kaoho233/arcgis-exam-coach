from pathlib import Path
from PIL import Image,ImageDraw
import zipfile,xml.etree.ElementTree as ET
src=Path('addin')
img=Image.new('RGBA',(64,64))
d=ImageDraw.Draw(img)
for i,col in [(2,'#123753'),(1,'#068174'),(0,'#44dec1')]:
 y=i*12+18
 d.polygon([(1,y),(32,y-16),(63,y),(32,y+16)],fill=col)
img.resize((24,24),Image.Resampling.LANCZOS).save(src/'Images/Coach.png')
dest='ExamCoach.esriaddin'
manifest=(src/'config.xml').read_bytes()
tree=ET.fromstring(manifest)
assert tree.find('.//{*}Button').attrib['id']==tree.find('.//{*}Items/{*}Button').attrib['refID']
with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED) as z:
 for f in ['config.xml','Images/Coach.png','Install/ExamCoach_addin.py']:z.write(src/f,f)
 z.writestr('addin.xml',manifest)
with zipfile.ZipFile(dest) as z:
 assert not z.testzip()
 assert z.read('Install/'+tree.find('{*}AddIn').attrib['library'])
 print('PASS',z.namelist())
