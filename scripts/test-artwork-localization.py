from pathlib import Path
import json,re,html,subprocess
from html.parser import HTMLParser
ROOT=Path(__file__).resolve().parents[1]
def text(p): return (ROOT/p).read_bytes().decode('utf-8')
def old(p):
    return subprocess.check_output(['git','show','fc349fc:'+str(p).replace('\\','/')],cwd=ROOT).decode('utf-8')
def works(s): return json.JSONDecoder().raw_decode(s.split('const works=',1)[1])[0]
data=works(text('studio/catalog.js'))
assert data==works(old('studio/catalog.js'))
assert len(data)==147 and sum(w['sold'] for w in data)==74
registry=[line.split('|') for line in text('scripts/artwork-titles.tsv').splitlines()]
assert len(registry)==147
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
        f=prefixes[j]+w['url']; a,b=Read(text(f)),Read(old(f));assert a.lang==langs[j]
        assert a.links==b.links
        expected={l:'https://nadia-bodnar.fr/'+prefixes[k]+w['url'] for k,l in enumerate(langs)}
        assert all(a.links[k]==v for k,v in expected.items())
        assert a.links['canonical']==expected[langs[j]] and a.links['x-default']==expected['fr']
        for field in ('title','h1'):assert a.parts[field].startswith(title),(f,field,a.parts[field])
        for field in ('description','og:title','og:description','twitter:title','twitter:description'):
            assert a.meta[field]==title+b.meta[field][len(fr):],(f,field)
        assert a.meta['og:image:alt']==a.alt,(f,a.alt)
        if j:assert a.alt != b.alt or title==fr
        g=json.loads(a.parts['script']);h=json.loads(b.parts['script'])
        for obj in h['@graph']:
            if obj['@type']=='VisualArtwork':obj['name']=title
            if obj['@type']=='BreadcrumbList':obj['itemListElement'][-1]['name']=title
        assert g==h,(f,'schema content changed')
        if j==0:
            s=re.sub(r'\r+\n','\n',text(f)); orig=re.sub(r'\r+\n','\n',old(f))
            assert re.sub(r'(studio/(?:catalog|v2|v3)\.js)(?:\?[^"]*)?',r'\1',s)==re.sub(r'(studio/(?:catalog|v2|v3)\.js)(?:\?[^"]*)?',r'\1',orig), f
for p in ('sitemap.xml','sitemap-art.xml','sitemap-images.xml'):
    assert text(p).replace('\r\n','\n')==old(p).replace('\r\n','\n')
print('441/441 pages: title, H1, metadata, alt, JSON-LD name, breadcrumb, canonical/hreflang, original descriptions, original catalogue, 74 sold, sitemaps verified.')
