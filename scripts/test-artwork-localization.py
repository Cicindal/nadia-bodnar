from pathlib import Path
import json,re,html,subprocess
from html.parser import HTMLParser
ROOT=Path(__file__).resolve().parents[1]
def text(p): return (ROOT/p).read_bytes().decode('utf-8')
# Read the historical catalogue and all baseline pages in one Git process.
_baseline_paths=['studio/catalog.js','sitemap.xml','sitemap-art.xml','sitemap-images.xml']
_baseline_paths.extend(x.name for x in ROOT.glob('*oeuvre-*.html') if 'oeuvre-148-' not in x.name)
_raw=subprocess.check_output(['git','cat-file','--batch'],input=''.join('fc349fc:'+x+'\n' for x in _baseline_paths).encode('utf-8'),cwd=ROOT)
_old={}; _pos=0
for _p in _baseline_paths:
    _nl=_raw.index(b'\n',_pos)
    _size=int(_raw[_pos:_nl].split()[-1])
    _old[_p]=_raw[_nl+1:_nl+1+_size].decode('utf-8')
    _pos=_nl+1+_size+1
def old(p): return _old[str(p).replace(chr(92),'/')]
def works(s): return json.JSONDecoder().raw_decode(s.split('const works=',1)[1])[0]
data=works(text('studio/catalog.js'))
baseline=works(old('studio/catalog.js'))
assert data[:len(baseline)]==baseline
assert len(data)==148 and sum(w['sold'] for w in data)==74
registry=[line.split('|') for line in text('scripts/artwork-titles.tsv').splitlines()]
assert len(registry)==len(data)
prefixes=['','en-','uk-']; langs=['fr','en','uk']
class Read(HTMLParser):
    def __init__(self,s):
        super().__init__(convert_charrefs=True); self.meta={};self.links={};self.parts={};self.tag=None;self.raw=None;self.alt=None;self.lang=None;self.feed(s)
    def handle_starttag(self,t,a):
        d=dict(a)
        if t=='html': self.lang=d['lang']
        if t=='meta':self.meta[d.get('name',d.get('property',''))]=d.get('content')
        if t=='link' and d.get('rel') in ('canonical','alternate'): self.links[d.get('hreflang','canonical')]=d['href']
        if t in ('title','h1') or (t=='script' and d.get('type')=='application/ld+json'): self.tag=t;self.parts[t]=''
        if t=='img' and self.alt is None:self.alt=d.get('alt')
    def handle_endtag(self,t):
        if self.tag==t:self.tag=None
    def handle_data(self,d):
        if self.tag:self.parts[self.tag]+=d
for w,row in zip(data,registry):
    i,fr,en,uk=row
    assert (int(i),fr)==(w['id'],w['title'])
    assert en != fr and uk != fr and re.search('[А-Яа-яІіЇїЄєҐґ]',uk)
    for j,title in enumerate((fr,en,uk)):
        f=prefixes[j]+w['url']; a=Read(text(f)); b=Read(old(f)) if w['id']<len(baseline) else None;assert a.lang==langs[j]
        if b: assert a.links==b.links
        expected={l:'https://nadia-bodnar.fr/'+prefixes[k]+w['url'] for k,l in enumerate(langs)}
        assert all(a.links[k]==v for k,v in expected.items())
        assert a.links['canonical']==expected[langs[j]] and a.links['x-default']==expected['fr']
        for field in ('title','h1'):assert a.parts[field].startswith(title),(f,field,a.parts[field])
        for field in ('description','og:title','og:description','twitter:title','twitter:description'):
            assert a.meta[field].startswith(title),(f,field)
            if b: assert a.meta[field]==title+b.meta[field][len(fr):],(f,field)
        assert a.meta['og:image:alt']==a.alt,(f,a.alt)
        if j and b:assert a.alt != b.alt or title==fr
        g=json.loads(a.parts['script']);h=json.loads(b.parts['script']) if b else g
        for obj in h['@graph']:
            if obj['@type']=='VisualArtwork':obj['name']=title
            if obj['@type']=='BreadcrumbList':obj['itemListElement'][-1]['name']=title
        assert g==h,(f,'schema content changed')
        if j==0 and b:
            s=re.sub(r'\r+\n','\n',text(f)); orig=re.sub(r'\r+\n','\n',old(f))
            assert re.sub(r'(studio/(?:catalog|palette|v2|v3)\.js)(?:\?[^"]*)?',r'\1',s)==re.sub(r'(studio/(?:catalog|palette|v2|v3)\.js)(?:\?[^"]*)?',r'\1',orig), f

import xml.etree.ElementTree as ET
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
def locs(s):return {n.text for n in ET.fromstring(s).findall('s:url/s:loc',ns)}
assert locs(text('sitemap.xml'))==locs(old('sitemap.xml'))
assert locs(text('sitemap-art.xml'))==locs(old('sitemap-art.xml'))|{'https://nadia-bodnar.fr/'+prefix+data[-1]['url'] for prefix in prefixes}
assert locs(text('sitemap-images.xml'))==locs(old('sitemap-images.xml'))|{'https://nadia-bodnar.fr/'+data[-1]['url']}
assert ',recent=[147,' in text('studio/catalog.js')
assert 'range:[131,148]' in text('studio/museum.js')
for w in data:
 for key in ('src','thumb','small'):
  assert (ROOT/w[key]).exists(),w[key]
print('444/444 pages, 148 artworks, 74 sold, all image paths and sitemap entries verified.')
