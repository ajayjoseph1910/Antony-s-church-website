"""Build a source-only Hostinger ZIP without secrets, local data or native modules."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
files = ['server.js', 'package.json', 'package-lock.json', 'robots.txt', 'sitemap.xml']
files += ['backend/' + f for f in (
    'admin.cjs', 'content.cjs', 'server.cjs', 'store.cjs', 'mysql.cjs', 'directory.json',
    'controls.js', 'style.css', 'recovery.cjs')]
for folder in ('home', 'shared', 'about', 'about/history', 'contact us', 'events',
               'gallery', 'mass-timings', 'ministries'):
    for asset in sorted((root / folder).iterdir()):
        if asset.suffix in {'.html','.css','.js','.jpg','.png','.svg','.webp','.pdf'}:
            files.append(asset.relative_to(root).as_posix())
target = root / 'dist/shrine-hostinger.zip'
target.parent.mkdir(exist_ok=True)
with ZipFile(target, 'w', ZIP_DEFLATED) as archive:
    for name in files:
        source = root / name
        if source.is_symlink() or not source.resolve().is_relative_to(root):
            raise ValueError(name)
        archive.write(source, name)
with ZipFile(target) as archive:
    assert archive.testzip() is None
    assert archive.namelist() == files
print(target, len(files), 'files', target.stat().st_size, 'bytes')
