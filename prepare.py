from pathlib import Path
import secrets
root=Path(__file__).resolve().parent
key=root/'src/credentials.h'
if not key.exists():
    key.write_text('#define LIGHTS_PASSWORD "'+secrets.token_hex(8)+'"\n')
html=(root/'Lights.html').read_text(encoding='utf8')
(root/'src/page.h').write_text('const char page[] PROGMEM=R"PAGE('+html+')PAGE";',encoding='utf8')
