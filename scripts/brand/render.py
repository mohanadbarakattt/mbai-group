"""Renders the share image and app icons from assets.html. Usage: python scripts/brand/render.py (needs Chrome and Pillow)."""
import pathlib, subprocess, tempfile
from PIL import Image
here = pathlib.Path(__file__).resolve().parent
pub = here.parent.parent / 'public'
chrome = next(p for p in ('C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome',
              '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome') if pathlib.Path(p).exists())
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as t:
    def shot(q, w, h):
        out = pathlib.Path(t) / f'{q}.png'
        subprocess.run([chrome, '--headless=new', '--disable-gpu', '--hide-scrollbars', f'--user-data-dir={t}/p', f'--window-size={w},{h}',
                        '--allow-file-access-from-files', '--virtual-time-budget=4000', f'--screenshot={out}', f'{(here / "assets.html").as_uri()}?{q}'], check=True, capture_output=True, timeout=60)
        return Image.open(out).convert('RGB').crop((0, 0, w, h))
    shot('og', 1200, 630).save(pub / 'og-image.png', optimize=True)
    icon = shot('icon', 512, 512)
for name, size in {'icon-512': 512, 'icon-512-maskable': 512, 'apple-touch-icon': 180, 'favicon': Image.open(pub / 'favicon.png').width, 'favicon-32': 32, 'favicon-16': 16}.items():
    icon.resize((size, size), Image.LANCZOS).save(pub / f'{name}.png', optimize=True)
icon.save(pub / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
