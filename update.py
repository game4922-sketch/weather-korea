"""Run from the repository root. Never publish partial frames."""
import datetime as dt, json, gzip, time, re
from collect import build, dest, cache, spec
def target(now):
 t=now-dt.timedelta(hours=5,minutes=30)
 return t.replace(hour=t.hour//12*12,minute=0,second=0,microsecond=0)
def validate(run):
 assert re.fullmatch(r'\d{8}(00|12)',run)
 for h in range(3,85,3):
  p=dest/run/f'{h}.bin.gz'
  if len(gzip.decompress(p.read_bytes()))!=121*161*len(spec)*4:raise ValueError(p)
def update():
 t=target(dt.datetime.now(dt.timezone.utc))
 dest.mkdir(parents=True,exist_ok=True)
 f=dest/'runs.json'
 for b in (0,12):
  run=(t-dt.timedelta(hours=b)).strftime('%Y%m%d%H')
  for attempt in range(3):
   try:
    if not f.exists() or run not in [x['id'] for x in json.loads(f.read_text())]:
     build(run)
    validate(run)
    break
   except Exception as exc:
    print('Incomplete run',run,exc,flush=True)
    if attempt==2:raise
    time.sleep(240)
 runs=json.loads(f.read_text())
 ids=[x['id'] for x in runs]
 assert ids[0]==t.strftime('%Y%m%d%H')
 for run in ids:validate(run)
 for folder in dest.iterdir():
  if folder.is_dir() and re.fullmatch(r'\d{10}',folder.name) and folder.name not in ids:
   for item in folder.glob('*.bin.gz'):item.unlink()
 for p in cache.glob('*_MSC_GDPS_*'):
  if p.is_file():p.unlink()
 print('Validated',ids)
if __name__=='__main__':update()
