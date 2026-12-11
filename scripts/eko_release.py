"""Forced SSH command. Receives a ZIP on stdin. Never executes client commands."""
import datetime
import hashlib
import io
import os
from pathlib import Path
import re
import shutil
import sys
import tempfile
import zipfile


def require(ok):
    if not ok:
        raise ValueError("Invalid release or destination")


def release(home, mode, stream):
    require(mode in ("compare", "publish"))
    root = home / "domains/ekocentral.pl/public_html"
    backups = home / "eko-backups"
    require(root.is_dir() and root.resolve() == root and backups.resolve() == backups)
    limit = 64 * 1024 * 1024
    raw = stream.read(limit + 1)
    require(len(raw) <= limit)
    archive = zipfile.ZipFile(io.BytesIO(raw))
    require(sum(f.file_size for f in archive.infolist()) <= limit)
    names = archive.namelist()
    require(len(names) <= 2000 and len(set(names)) == len(names))
    require({"index.html", "kontakt/index.html", "privacy-policy/index.html"} <= set(names))
    changes = {}
    for name in sorted(names, key=lambda n: (n.endswith(".html"), n == "index.html")):
        require(re.fullmatch(r"(?:[a-zA-Z0-9_-]+/)*[a-zA-Z0-9_$~-]+(?:\.[a-zA-Z0-9_$~-]+)*\.(?:html|css|js|txt|png|jpg|svg|ico|woff2|pdf)", name))
        require(not re.search(r"\.(?:php\w*|phtml|cgi|pl|py|sh|shtml)\.", name, re.I))
        target = root / name
        require(target.resolve() == target and not target.is_symlink())
        require(not target.exists() or target.is_file())
        data = archive.read(name)
        if not target.exists() or target.read_bytes() != data:
            changes[name] = data
    print("Validated", len(names), "files. Changes:", len(changes), "SHA256:", hashlib.sha256(raw).hexdigest())
    if mode == "compare" or not changes:
        return
    stamp = datetime.datetime.utcnow().strftime("%Y%m%dT%H%M%S%fZ")
    backup = backups / stamp
    backup.mkdir(mode=0o700, parents=True)
    for name in changes:
        if (root / name).exists():
            (backup / name).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(str(root / name), str(backup / name))
    (backup / "changes.log").write_text("\n".join(changes))
    print("Backup:", stamp, flush=True)
    for name, data in changes.items():
        dest = root / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.NamedTemporaryFile(dir=str(dest.parent), delete=False) as f:
            f.write(data)
        os.chmod(f.name, 0o644)
        os.replace(f.name, str(dest))


if __name__ == "__main__":
    release(Path.home(), os.getenv("SSH_ORIGINAL_COMMAND"), sys.stdin.buffer)
