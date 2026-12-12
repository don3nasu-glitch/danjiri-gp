# works.json を moregames.src.js に埋め込み、各アプリに同梱する moregames.js を作る
import json
d=json.load(open('works.json'))
s=open('moregames.src.js').read().replace('__BUNDLE__',json.dumps(d,ensure_ascii=False,separators=(',',':')))
open('moregames.js','w').write(s);print(len(s))
