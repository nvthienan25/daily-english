import urllib.request,re,pathlib
base=pathlib.Path('library/texts');base.mkdir(parents=True,exist_ok=True)
def load(n):
    req=urllib.request.Request(f'https://www.gutenberg.org/cache/epub/{n}/pg{n}.txt',headers={'User-Agent':'EnglishLibrary/1.0'})
    t=urllib.request.urlopen(req,timeout=60).read().decode('utf-8-sig').replace('\r','')
    return re.split(r'(?im)^\*\*\* END OF.*$',re.split(r'(?im)^\*\*\* START OF.*$',t,maxsplit=1)[1],maxsplit=1)[0]
def extract(t,a,b):
    def headings(s): return list(re.finditer(r'(?im)^\s*'+re.escape(s)+r'\.?\s*$',t))
    # choose last heading to skip contents
    x=headings(a)[-1].end()
    y=next(m.start() for m in headings(b) if m.start()>x)
    return t[x:y].strip()
w=load(902);s=load(269);o=load(7256)
stories=[extract(w,'The Selfish Giant','The Devoted Friend'),extract(w,'The Happy Prince','The Nightingale and the Rose'),extract(w,'The Nightingale and the Rose','The Selfish Giant'),o.strip(),extract(s,'The Open Window','The Treasure-Ship')]
for i,t in enumerate(stories):
    assert len(t.split())>500,(i,len(t.split()))
    (base/f'{i}.txt').write_text(t,encoding='utf-8')
