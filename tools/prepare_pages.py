from hashlib import sha256
from html.parser import HTMLParser
from io import BytesIO
from pathlib import Path, PurePosixPath
import argparse, json, re, stat, urllib.parse, urllib.request, zipfile

SITE = "https://qiannian077.github.io/wuhun-battle/"
RELEASES = "https://github.com/qiannian077/wuhun-battle/releases/download/"
BASE = ("Wuhun-Classic-PC-B201-playable.zip", 45902147,
        "134e1c2abbba0ed4addea58f421dba0492ef6ab5fc526abd3d3a8d296b2c3612")
PATCH = ("Wuhun-Classic-PC-B202-patch.zip", 25113,
         "87c9011c6426e4cfb75314a395ba456b071e7c9c32589ad36f48c9a70a2ec84c")
OVERLAY = {"arena-seer.mjs", "arena-seer.css", "arena-seer-effects.mjs"}
ENTRIES = {"index.html", "arena.html", "arena-seer.html", "arena-classic.html", "trial.html"}
SUFFIXES = {".html", ".js", ".mjs", ".css", ".md", ".txt", ".webp", ".glb"}

def need(condition, message):
    if not condition:
        raise SystemExit(message)

def fetch(tag, name, size):
    need(re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,79}", tag), "Invalid release tag")
    with urllib.request.urlopen(RELEASES + tag + "/" + name, timeout=120) as f:
        data = f.read(size + 1)
    need(len(data) == size, "Unexpected download size: " + name)
    return data

def unzip(data, spec, count, max_expanded):
    name, size, digest = spec
    need(len(data) == size and sha256(data).hexdigest() == digest, "SHA mismatch: " + name)
    with zipfile.ZipFile(BytesIO(data)) as z:
        files = [i for i in z.infolist() if not i.is_dir()]
        names = [i.filename.casefold() for i in files]
        need(len(files) == len(set(names)) == count and
             sum(i.file_size for i in files) <= max_expanded, "Unexpected ZIP members")
        for i in z.infolist():
            n = i.filename.rstrip("/")
            need(re.fullmatch(r"[\w./-]+", n) and
                 all(p not in ("", ".", "..") for p in n.split("/")) and
                 not stat.S_ISLNK(i.external_attr >> 16) and not (i.flag_bits & 1),
                 "Unsafe ZIP member")
        need(z.testzip() is None, "Release CRC failed")
        return {i.filename: z.read(i) for i in files}

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
    def handle_starttag(self, tag, attrs):
        self.links.extend((tag, k, v) for k, v in attrs if k in ("href", "src") and v)
    handle_startendtag = handle_starttag

def validate(files):
    need(ENTRIES <= files.keys() and "art-v10/vendor/LICENSE-three.txt" in files
         and "archive.html" not in files, "Missing entry/license or unexpected legacy shell")
    def local(src, ref):
        if not ref or ref.startswith(("#", "data:")):
            return
        u = urllib.parse.urlsplit(urllib.parse.urljoin(SITE + src, ref))
        need(u.scheme == "https" and u.netloc == "qiannian077.github.io"
             and u.path.startswith("/wuhun-battle/"), "Outside Pages prefix: " + src + " " + ref)
        path = u.path.removeprefix("/wuhun-battle/") or "index.html"
        need(path in files, "Missing resource: " + path)

    imports = re.compile(r'''(?:\bfrom\s*|\bimport\(\s*|\bimport\s*)(["'])([^"']+)\1''')
    root = re.compile(r"""(?:["'\x60])/(?:art-v10|wild-field|thumbs|arena|folio|models|roster|soul|trial|index)(?=[/.\w-])""")
    for n, data in files.items():
        if n.endswith(".html"):
            p = Links()
            p.feed(data.decode())
            for tag, k, u in p.links:
                if tag == "a" and k == "href" and u.startswith(("https://", "http://")):
                    continue
                local(n, u)
        elif n.endswith((".js", ".mjs", ".css")):
            text = data.decode()
            if "/vendor/" not in n:
                need(not root.search(text), "Root-relative runtime URL: " + n)
            if n.endswith(".css"):
                for match in re.findall(r'''url\(\s*(?:"([^"]*)"|'([^']*)'|([^\s)'"]+))\s*\)''', text):
                    local(n, next((u for u in match if u), ""))
            else:
                for _, u in imports.findall(text):
                    if u.startswith(("./", "../")) or (
                            "/vendor/" not in n and u.startswith(("/", "http:", "https:"))):
                        local(n, u)

    engine = files["art-v10/engine.mjs"].decode()
    models = json.loads(re.search(r"const files=(\{[^\n]+\});", engine)[1])
    need(len(models) == 80, "Unexpected roster size")
    for ident, entry in models.items():
        local("art-v10/engine.mjs", "./models/" + entry["material"])
        local("arena-seer.html", "./thumbs/" + ident + ".webp")
    for area in ("ford", "ridge", "kiln"):
        local("arena-seer.html", "./wild-field/" + area + ".webp")
    print(f"Verified {len(files)} files: 80 models, 80 portraits, 3 fields")

def prepare(base_data, patch_data):
    b = unzip(base_data, BASE, 246, 60_000_000)
    p = unzip(patch_data, PATCH, 6, 70_000)
    need(set(p) == {"README.md", "manifest.json", "apply-b202.py"} |
         {"patch/" + x for x in OVERLAY}, "Unexpected patch files")
    m = json.loads(p["manifest.json"])
    need(m["base_zip_sha256"] == BASE[2] and
         set(m["patch_before"]) == set(m["patch_after"]) == OVERLAY and
         len(m["preserved"]) == 9, "Patch manifest mismatch")
    for n, h in (m["patch_before"] | m["preserved"]).items():
        need(n in b and sha256(b[n]).hexdigest() == h, "Baseline hash mismatch: " + n)
    for n in OVERLAY:
        data = p["patch/" + n]
        need(sha256(data).hexdigest() == m["patch_after"][n], "Patch hash mismatch: " + n)
        b[n] = data
    need(all(PurePosixPath(n).suffix in SUFFIXES for n in b), "Unexpected release file type")

    del b["archive.html"]
    attr = re.compile(r'''(\b(?:href|src)\s*=\s*["'])/(?!/)''', re.I)
    old = re.compile(r'''<a\b[^>]*\bhref=["']archive\.html["'][^>]*>[^<]*</a>''', re.I)
    counts = 0
    for n in ENTRIES:
        text, c = attr.subn(r"\1./", b[n].decode())
        counts += c
        if n == "trial.html":
            text, c = old.subn("", text)
            need(c == 1, "Legacy trial link changed")
        b[n] = text.encode()
    need(counts == 96, "Unexpected HTML conversion count")

    for n, routes in {
        "arena-seer.mjs": ("/art-v10/engine.mjs", "/wild-field/", "/thumbs/"),
        "arena-wild.js": ("/wild-field/",),
        "arena.js": ("/thumbs/", "/arena-classic.html"),
        "folio.js": ("/arena.html", "/arena-classic.html"),
    }.items():
        text = b[n].decode()
        for route in routes:
            need(route in text, "Expected root route missing: " + route)
            text = text.replace(route, "." + route)
        if n == "folio.js":
            text, c = old.subn("", text)
            need(c == 1, "Legacy folio link changed")
        b[n] = text.encode()

    b[".nojekyll"] = b""
    validate(b)
    return b

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--patch-tag")
    ap.add_argument("--out", default="docs")
    ap.add_argument("--verify", action="store_true")
    args = ap.parse_args()
    out = Path(args.out)
    if args.verify:
        paths = list(out.rglob("*"))
        need(out.is_dir() and not out.is_symlink()
             and all(not p.is_symlink() for p in paths), "Invalid Pages source tree")
        validate({p.relative_to(out).as_posix(): p.read_bytes() for p in paths if p.is_file()})
    else:
        need(args.patch_tag and not out.exists() and not out.is_symlink(),
             "Need a B202 release tag and a new output directory")
        data = prepare(fetch("v0.1.2-b201", *BASE[:2]), fetch(args.patch_tag, *PATCH[:2]))
        for n, content in sorted(data.items()):
            target = out / n
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(content)
