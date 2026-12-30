from pathlib import Path
import re
src=Path('base-v3.6.html').read_text()
assert 'const CACHE36=' in src
src=src.split('const CACHE36=')[0]
src=src.replace('<meta name="pm-studio-release" content="mastery-v3.6">','<meta name="pm-studio-release" content="studio-v4.1">')
src=src.replace('<meta name="pm-studio-offline-repair" content="v3.6-cache-repair-1">','<meta name="pm-studio-version" content="studio-v4.1"><meta name="pm-studio-legacy-install" content="install-v3.6"><meta name="pm-studio-legacy-shell" content="install-shell-v3.6">')
src=src.replace('<title>PM Studio v3.6 · Mastery</title>','<title>PM Studio · Learning studio</title>').replace('<strong>PM Studio 3.6','<strong>PM Studio').replace('content="PM Studio 3.6"','content="PM Studio"')
src=src.replace('Preparing offline · v3.6','v4.1 · On this device').replace('v3.6 · Checking offline cache','v4.1 · On this device')
src=src.replace('<meta name="theme-color" content="#f7f7f4">','<meta name="theme-color" content="#f7f5ef">')
src=src.replace('</style>',Path('upgrade-style.css').read_text()+'\n</style>',1)
src+='\n'+Path('upgrade-content.js').read_text()+'\n'+Path('upgrade-ui.js').read_text()+'\n'+Path('upgrade-offline.js').read_text()+'\n</script></body></html>\n'
Path('studio41.html').write_text(src)
Path('studio41.js').write_text(src.split('<script>')[-1].split('</script>')[0])
assert src.count('<script>')==1
