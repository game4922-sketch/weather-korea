from urllib.request import urlopen
import json,time,os
from pathlib import Path
root=os.environ['PAGE'].rstrip('/')+'/'
file=Path('site/data/runs.json')
for i in range(10):
 try:
  online=json.load(urlopen(root+'data/runs.json?v='+str(time.time_ns()),timeout=15))
  if online==json.loads(file.read_text()):
   name='data/'+online[0]['id']+'/84.bin.gz'
   if urlopen(root+name,timeout=20).read()==(Path('site')/name).read_bytes():
    print('Verified',root,online[0]);break
 except OSError as exc:print(exc)
 time.sleep(15)
else:raise SystemExit('Published forecast has not updated')
