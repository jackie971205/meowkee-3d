"""Compare alternative 8-item menus in the Lv.31 fixture."""
from pathlib import Path
import os,subprocess,json,sys,concurrent.futures
script=Path(__file__).resolve().parent/'audit-0450.cjs'
out=Path(sys.argv[1])
out.mkdir(exist_ok=True)
def run(key):
    menu,seed,mode=key
    t=out/f'{menu}{mode}-{seed}.json'
    if t.exists():return
    env=dict(os.environ,STAGE='late',GEAR='2',DISHES='14',COOKS='4',MACHINE=mode,CARD450=menu)
    p=subprocess.run(['node',str(script),str(seed),'1','240'],env=env,text=True,capture_output=True)
    if p.returncode:raise RuntimeError((key,p.stderr[:510]))
    x=json.loads(p.stdout)
    assert x['residual']==0 and x['checks']>0 and x['choice']==menu
    t.write_text(p.stdout)
    print(key,x['selected'],x['per'],flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=int(os.getenv('THREADS','2'))) as pool:
    list(pool.map(run,[(menu,i,mode) for i in range(46001,46011) for menu in ['price','fast'] for mode in ['none','all']]))
