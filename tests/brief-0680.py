"""Summarize the two independent suites in one compact JSON."""
from pathlib import Path
import json,sys
root=Path(sys.argv[1])
model=json.loads((root/'qa-0680-economic.json').read_text())
version=model['build']
out={'build':version,'routeProfiles':{},'trajectories':model['routes'],'pairedSensitivity':model['pairedNoPurchaseAfter180'],'censorMinutes':model['censorMin'],
'notes':['Node gameplay opening trials use mock DOM, clock, audio and renderer. No browser or device tests included.',
'Minute-resolution operating model uses production price lists, income estimates and randomized service. No offline income in wallet figures.',
'Each sensitivity replay stops buying, opening sites and training at minute 180. Not counted as an extra trajectory.',
'Medians of event times are conditional on reaching the event before the 48-hour cutoff. Null means no route reached it.',
'Wallet units and jar units divide by the current-level item price used by the tip jar. Loss percentage counts waiting parties in Mong Kok.']}
for key,v in model['model'].items():
 m=v['median']; hours=[60,180,720,2880]
 row={'n':v['n'],'medians':{},'qualifyingEvents':{},'p90GapMin':v['p90']['homeGap2880']}
 for f in hours:
  row['medians'][str(f)+'min']={k:m[k+str(f)] for k in ['lv','net','bills','promos','auto','buys','mainDishes','skuLevels','maxGap','homeGap','noBuyAtHome','walletUnits','jarUnits']}
  row['medians'][str(f)+'min']['vsAuto']=v['ratiosToAuto'][str(f)]['pairedMedian']
  if f>=720:
   row['medians'][str(f)+'min']['holdUnits']=m['holdWalletUnits'+str(f)]
 row['lossPct']=m['lossPct']
 row['holdCoverageAt48hPct']=m['holdCoverage2880']
 row['holdOpenCoverageAt48hPct']=m['holdOpenCoverage2880']
 row['qualifyingEvents']={k:{'n':v[k]['reached'],'medianMin':v[k]['medianMin']} for k in ('firstStar','branchMin','lv48Min','mongMin','seasonMin','first30minOverTen')}
 out['routeProfiles'][key]=row
 print(key,*[str(m[k]) for k in ('bills60','net60','promos60','auto60','buys60','homeGap60','lv180','net180','homeGap180','walletUnits720','walletUnits2880','holdWalletUnits2880','maxGapMin','homeGap2880','noBuyAtHome2880','lossPct')],row['qualifyingEvents']['seasonMin'])
p=root/'openings-0680.json'
if p.exists():
 data=json.loads(p.read_text())
 assert data['build']==version
 out['opening']={k:v for k,v in data.items() if k not in ('build','rows')}
 out['opening']['resolutions']={str(w)+'×'+str(h):sum(r['width']==w and r['height']==h for r in data['rows']) for w,h in ((320,568),(390,844),(430,932))}
 out['opening']['roles']={role:sum(r['role']==role for r in data['rows']) for role in ('chef','floor')}
 out['opening']['ranges']={k:[min(r[k] for r in data['rows']),max(r[k] for r in data['rows'])] for k in ('n','seconds','firstTeaSec','finishSec','hireAt','lv','cash')}
 print(out['opening'])
(root/'QA-0680-Brief.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
