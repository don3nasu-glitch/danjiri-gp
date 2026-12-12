# 使い方: python3 inject.py <html> '<DonGames.attach(...) の中身>'  … moregames.js をページに埋め込み、タイトル画面にボタンを付ける
import sys,re,os
here=os.path.dirname(os.path.abspath(__file__))
p,init=sys.argv[1],sys.argv[2]
extra=sys.argv[3] if len(sys.argv)>3 else ''
js=open(os.path.join(here,'moregames.js'),encoding='utf-8').read()
blk='<!--DGM-->\n<script>\n'+js+'\n</script>\n<script>DonGames.attach('+init+');'+extra+'</script>\n<!--/DGM-->'
s=open(p,encoding='utf-8').read()
if '<!--DGM-->' in s: s=re.sub(r'<!--DGM-->.*?<!--/DGM-->',lambda m:blk,s,flags=re.S)
elif '</body>' in s: i=s.rfind('</body>'); s=s[:i]+blk+'\n'+s[i:]
else: s=s+'\n'+blk+'\n'
open(p,'w',encoding='utf-8').write(s); print('ok',p)
