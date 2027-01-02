from pathlib import Path
import re
src=Path('base-v3.6.html').read_text()
assert 'const CACHE36=' in src
src=src.split('const CACHE36=')[0]
src=src.replace('<meta name="pm-studio-release" content="mastery-v3.6">','<meta name="pm-studio-release" content="studio-v4.2">')
src=src.replace('<meta name="pm-studio-offline-repair" content="v3.6-cache-repair-1">','<meta name="pm-studio-version" content="studio-v4.2"><meta name="pm-studio-legacy-install" content="install-v3.6"><meta name="pm-studio-legacy-shell" content="install-shell-v3.6">')
src=src.replace('<title>PM Studio v3.6 · Mastery</title>','<title>PM Studio · Learning studio</title>').replace('<strong>PM Studio 3.6','<strong>PM Studio').replace('content="PM Studio 3.6"','content="PM Studio"')
src=src.replace('Preparing offline · v3.6','v4.2 · On this device').replace('v3.6 · Checking offline cache','v4.2 · On this device')
src=src.replace('<meta name="theme-color" content="#f7f7f4">','<meta name="theme-color" content="#f7f5ef">')
# Replace compressed lesson variation with structured coaching before the other examples.
def replace_once(old,new):
 global src
 assert src.count(old)==1,(old[:80],src.count(old))
 src=src.replace(old,new,1)
replace_once("if(step===1){const f=FOUNDATIONS[id],j=JUDGMENT32[id];h+=", "if(step===1){const f=FOUNDATIONS[id],j=JUDGMENT32[id];h+=teaching42(id);h+=")
# Make the shorter prior example an optional recap, preserving all content.
replace_once('<article class="card lesson"><span class="eyebrow">Worked variation</span><h2>See the same principle in a changed scenario</h2>', '<details class="card lesson"><summary>Quick recap of this worked scenario</summary>')
replace_once("rubric[idx].map(r=>'<li>'+esc(r)+'</li>').join('')+'</ul></article><article", "rubric[idx].map(r=>'<li>'+esc(r)+'</li>').join('')+'</ul></details><article")
# First-principles and decomposition: expanded model before marking studied, not after.
replace_once("""</article><button class="primary block" onclick="fpFinish(""", """</article>'+teaching42('fp'+i)+'<button class="primary block" onclick="fpFinish(""")
replace_once("""</article><button class="primary block" onclick="dcFinish(""", """</article>'+teaching42('dc'+i)+'<button class="primary block" onclick="dcFinish(""")
# Render case and lab coaching with the existing case indices / modes.
replace_once("""<div id="modecontrols"></div><details id="caseOutline">""", """<div id="modecontrols"></div>'+caseCoaching42(i)+'<details id="caseOutline">""")
replace_once("'+p(c[3])+'<div class=\"callout\">", "'+labCoaching42(id,i)+p(c[3])+'<div class=\"callout\">")
src=src.replace('</style>',Path('upgrade-style.css').read_text()+'\n</style>',1)
src+='\n'+Path('upgrade-content.js').read_text()+'\n'+Path('upgrade-ui.js').read_text()+'\n'+Path('coaching-data42.js').read_text()+'\n'+Path('coaching-ui42.js').read_text()+'\n'+Path('upgrade-offline.js').read_text()+'\n</script></body></html>\n'
Path('studio42.html').write_text(src)
Path('studio42.js').write_text(src.split('<script>')[-1].split('</script>')[0])
assert src.count('<script>')==1
