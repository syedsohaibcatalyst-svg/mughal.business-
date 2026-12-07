"""Migrate exact source content and assets without changing the original site."""
from html.parser import HTMLParser
from pathlib import Path
import hashlib
import json
import shutil
import sys

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parent / 'AL_Mughal_Associates_Two_Page_Website (22)' / 'al_mughal_site'
VOID = {'img', 'br', 'hr', 'input', 'meta', 'link', 'source', 'wbr', 'area', 'base', 'embed', 'param', 'track', 'col'}

class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = {'tag': 'document', 'attrs': {}, 'children': []}
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = {'tag': tag, 'attrs': dict(attrs), 'children': []}
        self.stack[-1]['children'].append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i]['tag'] == tag:
                del self.stack[i:]
                break

    def handle_data(self, text):
        if text.strip():
            self.stack[-1]['children'].append(text)

def find(node, tag):
    if isinstance(node, str):
        return None
    if node['tag'] == tag:
        return node
    for child in node['children']:
        result = find(child, tag)
        if result:
            return result
    return None

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

check = '--check' in sys.argv
data = {}
for page, filename in [('home', 'index.html'), ('profile', 'profile.html')]:
    parser = Parser()
    parser.feed((SOURCE / filename).read_text(encoding='utf-8'))
    data[page] = {
        'main': find(parser.root, 'main'),
        'footer': find(parser.root, 'footer'),
        'navigation': find(parser.root, 'nav'),
        'title': ''.join(find(parser.root, 'title')['children']),
    }
translation = (SOURCE / 'translations-ur.js').read_text(encoding='utf-8').split('window.siteUrdu = ', 1)[1].strip().removesuffix(';')
dictionary = json.loads(translation)
manifest = {str(path.relative_to(SOURCE)).replace('\\', '/'): digest(path)
            for path in SOURCE.rglob('*') if path.is_file()}
out = ROOT / 'src' / 'content'
if check:
    assert json.loads((out / 'pages.json').read_text(encoding='utf-8')) == data, 'Content snapshot differs from original'
    assert json.loads((out / 'urdu.json').read_text(encoding='utf-8')) == dictionary, 'Translation mismatch'
    assert json.loads((ROOT / 'migration-manifest.json').read_text()) == manifest, 'Original website was modified'
    for path in (SOURCE / 'images').iterdir():
        if path.is_file():
            assert digest(ROOT / 'public' / 'images' / path.name) == digest(path), path.name
            if (ROOT / 'dist').exists():
                assert digest(ROOT / 'dist' / 'images' / path.name) == digest(path), path.name
    print('PASS: exact content/sections/navigation, Urdu dictionary, all image hashes and unchanged original files.')
else:
    out.mkdir(parents=True, exist_ok=True)
    (out / 'pages.json').write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
    (out / 'urdu.json').write_text(json.dumps(dictionary, ensure_ascii=False, indent=2), encoding='utf-8')
    (ROOT / 'migration-manifest.json').write_text(json.dumps(manifest, indent=2))
    shutil.copytree(SOURCE / 'images', ROOT / 'public' / 'images', dirs_exist_ok=True)
    profile = (ROOT / 'index.html').read_text(encoding='utf-8').replace('AL Mughal Associates | Home', 'Company Profile | AL Mughal Associates').replace('AL Mughal Associates - construction, civil engineering and development services.', 'Complete company profile of AL Mughal Associates, construction and development.')
    (ROOT / 'profile.html').write_text(profile, encoding='utf-8')
    print('Migrated both pages, original navigation, all images and Urdu translations.')
