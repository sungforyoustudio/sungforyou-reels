# usage: build.sh <songdir> <scene.js>
set -e;d=/home/claude/pt/$1
for o in p l; do mkdir -p $d/mm_$o; cp $d/cfg_$o.js $d/mm_$o/cfg.js; cat /home/claude/pt/ps/head.html /home/claude/pt/ps/helpers.js /home/claude/pt/gen/common.js /home/claude/pt/gen/$2 > $d/mm_$o/reel.html; echo "</script></body></html>" >> $d/mm_$o/reel.html; sed -i 's#^// ===== shared#// ===== shared#' $d/mm_$o/reel.html; done
python3 - $d <<'P'
import sys;d=sys.argv[1];s=open(d+'/mm_p/reel.html').read()
js=s[s.index('<script>',s.index('<script src'))+8:s.rindex('</script>')]
open('/tmp/chk.js','w').write('const document={getElementById:()=>({getContext:()=>({}),width:0})};const Image=function(){};const CFG='+open(d+'/cfg_p.js').read()[10:]+'\n'+js)
P
node --check /tmp/chk.js && echo SYNTAX_OK
