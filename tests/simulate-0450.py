"""Run from the release root. Pass a new destination directory per version.
python3 tests/simulate-0450.py /tmp/measurements
For v0.44.1 run this same script with that release as the working directory.
"""
import concurrent.futures
import json
import os
from pathlib import Path
import subprocess
import sys

output = Path(sys.argv[1])
output.mkdir(exist_ok=False, parents=True)
here = Path(__file__).resolve().parent
# These arms supply WHOLE-shift results, never component-only estimates.
# Configuration names, head counts and primary appliance levels are explicit.
arms = {
    'one': (1, 2, 'none'), 'onePlus': (1, 2, 'all'),
    'four': (4, 2, 'none'), 'fourPlus': (4, 2, 'all'),
    'two': (2, 2, 'none'), 'three': (3, 2, 'none'), 'tea': (4, 2, 'first'),
    'oneLow': (1, 1, 'none'), 'oneMax': (1, 3, 'none'),
    'fourLow': (4, 1, 'none'), 'fourMax': (4, 3, 'none'),
    'side': (4, 2, 'bench'), 'merge': (4, 2, 'dual'),
    'top': (4, 2, 'none'), 'topPlus': (4, 2, 'all'), 'topMax': (4, 3, 'none'),
}
primary = ['one', 'onePlus', 'four', 'fourPlus']
cases = []
for i in range(50):
    cases.extend(('raw', a, 45001+i, 240) for a in primary)
    cases.extend(('', a, 46001+i, 600 if a in primary else 240) for a in arms)
assert len(cases) == 1000
if os.getenv('SHORT'):
    cases.extend(('short', a, 46001+i, 240) for i in range(50) for a in ['one', 'four'])
if os.getenv('REPLAY'):
    for k in [41, 62, 118, 2, 3, 9, 21, 35, 51, 75, 91, 132]:
        cases.extend(('prev', a, k, 600) for a in primary)


def simulate(case):
    tag, name, key, seconds = case
    cooks, gear, machine = arms[name]
    stage = 'top' if name.startswith('top') else 'late'
    env = dict(os.environ, COOKS=str(cooks), GEAR=str(gear), MACHINE=machine,
               DISHES='10' if name in ('side', 'merge') else '14', STAGE=stage)
    for v in ['JOINT','VISUAL','GRADE','FIXED441','SC','STYLE','BUILD','AWAY','CHAIN_SAVE','CARD450','SERIAL450']:
        env.pop(v, None)
    if tag == 'raw':
        cmd = ['node','tests/economy-0270.cjs','fusion441',str(key),stage,'idle',str(seconds),'mixed']
    else:
        if tag == 'prev':
            env['JOINT']='1'
        cmd = ['node',str(here/'audit-0450.cjs'),str(key),'1',str(seconds)]
    r = subprocess.run(cmd, env=env, capture_output=True, text=True)
    if r.returncode:
        raise RuntimeError((case, r.stderr[:700]))
    row = json.loads(r.stdout)
    assert row['nt']==cooks and row['seed']==key and row['checks']>0 and row['plates']>0
    assert row.get('residual',0)==0
    (output/f'{tag}{name}-{key}.json').write_text(r.stdout)


if os.getenv('SAMPLE'):
    cases = cases[:int(os.environ['SAMPLE'])]
with concurrent.futures.ThreadPoolExecutor(max_workers=int(os.getenv('THREADS','4'))) as pool:
    for i,_ in enumerate(pool.map(simulate, cases), 1):
        if i % 50 == 0 or i == len(cases):
            print(i,'/',len(cases),flush=True)
