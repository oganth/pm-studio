from pathlib import Path
import json
lessons={}
for line in Path('lesson-coaching42.txt').read_text().splitlines():
 if line.startswith('#') or not line: continue
 if line.startswith('@'):
  key=line[1:]; lessons[key]={'title':'','steps':[],'say':'','push':[]}; x=lessons[key]
 elif line.startswith('>'): x['steps'].append(line[1:].split('|',1))
 elif line.startswith('!'): x['say']=line[1:]
 elif line.startswith('?'): x['push']=line[1:].split('|',1)
 else: x['title']=line
assert set(lessons)=={*[f'fp{i}' for i in range(3)],*[f'dc{i}' for i in range(9)],*[f'l{i}' for i in range(1,22)]}
assert all(len(x['steps'])>=3 and x['say'] and len(x['push'])==2 for x in lessons.values())
cases=[line.split('|')[1:] for line in Path('case-coaching42.txt').read_text().splitlines()]
labs={k:[a,b] for k,a,b in (l.split('|') for l in Path('lab-coaching42.txt').read_text().splitlines())}
assert len(cases)==214 and len(labs)==18
def js(name,v): return 'const '+name+'='+json.dumps(v,ensure_ascii=False,separators=(',',':'))+';\n'
Path('coaching-data42.js').write_text('// Original interview coaching, illustrative hypotheses, not official Meta answers.\n'+js('LESSON42',lessons)+js('CASE42',cases)+js('LAB42',labs))
