# Gera mundana-m.html (raiz do site) a partir das fontes desta pasta.
# Uso: python3 src/mundana/build.py   (a partir da raiz do repositório ou de qualquer lugar)
# zw.js é publicado como mundana-ceu.js (cópia direta).
import os, time, shutil
D = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(D, '..', '..'))
r = lambda f: open(os.path.join(D, f), encoding='utf-8').read()
s = r('mm2.html').replace('__SKY__', r('sky.js')).replace('__ERAS__', r('eras.js') + '\n' + r('bd.js'))
tx = ''.join(r(f) for f in ['kg.js','ctx.js','t1.js','t2.js','t3.js','t4.js','t5.js','t6.js','t7.js','t8.js','t9.js','rd1.js'])
BV = time.strftime('%Y%m%d%H%M')
out = s.replace('__TEXTOS__', 'window.__BV="' + BV + '";window.__TXT=' + r('textos.json') + ';\n' + tx)
open(os.path.join(ROOT, 'mundana-m.html'), 'w', encoding='utf-8').write(out)
shutil.copyfile(os.path.join(D, 'zw.js'), os.path.join(ROOT, 'mundana-ceu.js'))
print('ok', BV)
