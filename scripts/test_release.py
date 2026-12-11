import io
from pathlib import Path
import tempfile
import zipfile
from eko_release import release

with tempfile.TemporaryDirectory() as d:
    home = Path(d).resolve()
    root = home / 'domains/ekocentral.pl/public_html'
    root.mkdir(parents=True)
    (root / 'index.html').write_text('before')
    raw = Path('release.zip').read_bytes()
    release(home, 'compare', io.BytesIO(raw))
    assert (root / 'index.html').read_text() == 'before'
    release(home, 'publish', io.BytesIO(raw))
    assert next((home / 'eko-backups').glob('*/index.html')).read_text() == 'before'
    (root / 'outside').symlink_to(home)
    for name in ('../outside.html', 'outside/test.html', 'x.php', '.htaccess', 'x.php.jpg', '/tmp/index.html'):
        f = io.BytesIO(raw)
        with zipfile.ZipFile(f, 'a') as z:
            z.writestr(name, 'bad')
        f.seek(0)
        try:
            release(home, 'publish', f)
        except ValueError:
            continue
        raise Exception(name)
