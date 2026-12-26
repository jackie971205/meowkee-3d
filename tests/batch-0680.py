"""Run in the flat release folder. The game, saves and checkouts are never written."""
import argparse
import concurrent.futures
import csv
import hashlib
import json
import os
from pathlib import Path
import statistics
import subprocess
import sys
import time

ROOT = Path(__file__).resolve().parent
PROFILES = ('auto', 'casual', 'semi', 'chef', 'active')
EVENTS = ('firstStar', 'branchMin', 'secondStar', 'mongMin', 'seasonMin',
          'lv48Min', 'first30minOverTen', 'noEligibleMin')
POINTS = (10, 30, 60, 180, 720, 1440, 2880)
P90 = ('maxGap60', 'maxGap180', 'maxGap720', 'maxGapMin', 'homeGap60', 'homeGap180', 'homeGap720', 'homeGap2880', 'noBuyAtHome2880',
       'remainingUnits', 'peakUnitsAfter3h', 'holdWalletUnits2880', 'tenUnitRun', 'lossPct')


def build():
    assets = [Path('index.html'), *sorted(Path('.').glob('restaurant-*.js')),
              *sorted(Path('.').glob('dispatch-*.js'))]
    assert len(assets) == 3, 'Run with the flat extracted release as working directory'
    return {p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in assets}


def write(path, data):
    temp = path.with_suffix('.tmp')
    temp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
    temp.replace(path)


def play(i):
    started = time.monotonic()
    log = folder / f'opening-{i:02}.log'
    with log.open('w') as f:
        code = subprocess.run(['node', str(ROOT / 'novice-0680.cjs'), str(i)],
                                stdout=f, stderr=subprocess.STDOUT).returncode
    text = log.read_text()
    values = [json.loads(line[6:]) for line in text.splitlines() if line.startswith('OP680 ')]
    if code or len(values) != 1 or 'PASS 0.54.0' not in text:
        print('FAIL', log.name, text[-1200:], file=sys.stderr, flush=True)
        return None
    row = values[0]
    assert row['index'] == i and row['n'] == row['nLogged'] and row['ops'] == 127
    print('PASS', i, row['width'], row['role'], 'receipts', row['n'], 'reloads',
          row['reloads'], f'wall {time.monotonic()-started:.1f}s', flush=True)
    return row


def openings():
    ids = range(10)
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.jobs) as pool:
        rows = list(pool.map(play, ids))
    passing = [r for r in rows if r]
    assert len(set(r['seed'] for r in passing)) == len(passing)
    data = {'build': source, 'driver': 'Node gameplay pointer/gesture handlers, mock DOM/renderer/audio and simulated clock',
            'attempted': len(rows), 'passed': len(passing),
            'failed': [i for i in ids if not rows[i]], 'rows': passing}
    if passing:
        data['median'] = {k: statistics.median(r[k] for r in passing)
                          for k in ('firstTeaSec', 'finishSec', 'seconds', 'lv', 'cash', 'hireAt', 'orders')}
        data['totals'] = {k: sum(r[k] for r in passing)
                          for k in ('n', 'reloads', 'firstOnlyChecks')}
        data['actions'] = {k: sum(r['actions'][k] for r in passing) for k in passing[0]['actions']}
    assert build() == source
    write(folder / 'openings-0680.json', data)
    print('fresh story slots', data['passed'], '/', data['attempted'], data.get('median'), data.get('totals'), flush=True)
    if data['failed']:
        raise RuntimeError('opening failures ' + str(data['failed']))


def quantile(values, q):
    seq = sorted(values)
    if not seq:
        return None
    x = (len(seq) - 1) * q
    i = int(x)
    return round(seq[i] + (seq[min(i + 1, len(seq)-1)] - seq[i]) * (x - i), 3)


def model():
    path = folder / 'MeowKee-0680-Routes.csv'
    if args.mode != 'summarize':
        subprocess.run(['node', str(ROOT / 'routes-0680.cjs'), str(path),
                        str(args.seeds), str(args.offset)], check=True)
        write(folder / 'routes-build.json', source)
    else:
        assert json.loads((folder / 'routes-build.json').read_text()) == source
    with path.open() as f:
        rows = [{k: v if k == 'profile' else float(v) for k, v in r.items()}
                for r in csv.DictReader(f)]
    grouped = {p: sorted((r for r in rows if r['profile']==p), key=lambda x:x['seed']) for p in PROFILES}
    assert len(rows) == 5*args.seeds
    expected = [680010+i for i in range(args.offset, args.offset+args.seeds)]
    for group in grouped.values():
        assert [r['seed'] for r in group] == expected
    controls = grouped['auto']
    for r in rows:
        for stem in ('net','sales','bills','buys','lost','skus','tiers','lv','spend'):
            values = [r[stem+str(t)] for t in POINTS]
            if stem != 'net':
                assert values == sorted(values), (r['seed'],stem)
        assert r['seasonMin'] == 0 or 0 < r['firstStar'] <= r['secondStar'] <= r['mongMin'] <= r['seasonMin'] <= 2880
        assert r['paidFlyer2880'] <= r['promos2880']
        assert abs(500+r['awards']+r['net2880']-r['wallet2880']-r['spend2880']-r['locked']) <= 1
        assert r['maxGapMin'] >= r['trailingMin']
    output = {'build': source, 'seedOffset': args.offset, 'routes': len(rows),
              'pairedNoPurchaseAfter180': len(rows), 'censorMin': 2880,
              'units': 'Price of a current-level ordinary item used by the in-game tip jar. No offline tips credited.',
              'eventTimes': 'Times are in foreground minutes. 0 in CSV means not reached. Medians in JSON condition on the event being reached.',
              'coverage': 'holdCoverage compares no-spend wallet to the 180 min remaining food tiers, cabinet and counter prices. holdOpenCoverage restricts prices to unlocked level bands.',
              'model': {}}
    for p, group in grouped.items():
        summary = {'n': len(group)}
        summary['median'] = {k: quantile([r[k] for r in group],.5)
                             for k in rows[0] if k not in EVENTS and k not in ['seed','profile']}
        summary['p90'] = {k: quantile([r[k] for r in group],.9) for k in P90}
        for event in EVENTS:
            values = [r[event] for r in group if r[event] > 0]
            summary[event] = {'reached': len(values), 'medianMin':quantile(values,.5), 'p90Min':quantile(values,.9)}
        summary['ratiosToAuto'] = {}
        for t in POINTS:
            k = 'net'+str(t)
            ratios = [r[k]/a[k] for r,a in zip(group,controls) if a[k]>0]
            summary['ratiosToAuto'][t] = {'pairedMedian':quantile(ratios,.5),'n':len(ratios)}
        summary['clearByHour'] = {h: sum(0<r['seasonMin']<=h*60 for r in group) for h in (12,18,24,30,36,48)}
        summary['walletOver10Units'] = {t:sum(r['walletUnits'+str(t)]>=10 for r in group) for t in (180,720,2880)}
        output['model'][p] = summary
        print(p, 'n', len(group), *[str(k)+'='+str(summary['median'][k]) for k in ('lv60','bills60','net60','buys60','maxGap60','maxGap180','net180','maxGap720','maxGapMin','lossPct','remainingUnits','holdWalletUnits2880')], 'season', summary['seasonMin'], flush=True)
    assert build() == source
    write(folder / 'qa-0680-economic.json',output)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('mode', choices=['openings','routes','summarize','all'])
    parser.add_argument('folder',type=Path)
    parser.add_argument('--jobs',type=int,default=min(3,os.cpu_count() or 1))
    parser.add_argument('--seeds',type=int,default=200)
    parser.add_argument('--offset',type=int,default=0)
    args=parser.parse_args()
    folder=args.folder.resolve()
    folder.mkdir(parents=True,exist_ok=True)
    source=build()
    if args.mode in ('routes','summarize','all'):
        model()
    if args.mode in ('openings','all'):
        openings()
