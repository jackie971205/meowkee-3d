"""From release root: python3 tests/compare-0470.py /path/to/0.46.2 /tmp/v470-dinner
Four-table baseline from previous release. Six-table expansion from current cwd.
Set THREADS=2 to limit CPU. Set REUSE=1 to summarize already generated data.
"""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from statistics import mean, median
import json
import os
import subprocess
import sys

baseline, dest = Path(sys.argv[1]), Path(sys.argv[2])
runner = Path(__file__).resolve().with_name('floor-0470.cjs')
starts = (47001, 47126, 47251, 47376)
dest.mkdir(exist_ok=bool(os.getenv('REUSE')), parents=True)


def dinner(first):
    filename = dest/f'{tables}-{first}.jsonl'
    if not os.getenv('REUSE'):
        with filename.open('x') as output:
            subprocess.run(['node', runner, str(first), '125', '90', str(tables)],
                           cwd=baseline if tables == 4 else Path.cwd(), stdout=output, check=True)
    rows = [json.loads(line) for line in filename.read_text().splitlines()]
    assert len(rows) == 125
    for i, row in enumerate(rows):
        assert row['tables'] == tables and row['k'] == first+i
        assert row['elapsed'] == 90 and row['checks'] > 0
    return rows


groups = {}
for tables in [4, 6]:
    with ThreadPoolExecutor(max_workers=int(os.getenv('THREADS', '4'))) as pool:
        runs = [r for batch in pool.map(dinner, starts) for r in batch]
    print('Tables', tables, 'runs', len(runs), 'start cash', set(x['balance'] for x in runs))
    for metric in ('net', 'wait', 'checks', 'plates', 'delta'):
        values = [x[metric] for x in runs]
        print(metric, 'mean', round(mean(values), 3), 'median', round(median(values), 3),
              'min', min(values), 'max', max(values))
    groups[tables] = runs

for metric in ('net', 'wait', 'checks', 'plates'):
    base = [x[metric] for x in groups[4]]
    difference = [y[metric]-x for x,y in zip(base, groups[6])]
    print(metric, 'change', round(mean(difference), 3),
          'percent', round(100*mean(difference)/mean(base), 2),
          'higher', sum(d > 0 for d in difference),
          'lower', sum(d < 0 for d in difference))
