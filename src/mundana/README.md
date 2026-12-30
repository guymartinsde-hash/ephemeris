# Fontes da Mundana (mundana-m.html + mundana-ceu.js)

O site publica arquivos **gerados**. Estas são as fontes:

| arquivo | o que é |
|---|---|
| `mm2.html` | casca: HTML, CSS e o Gantt (Ano/Semestre/Trimestre/Mês/Semana), nakshatras, decanatos, regentes |
| `sky.js` | Céu do dia: leitura do dia, lista, fichas, fases em relação ao Sol, órbitas reais, simulador |
| `zw.js` | desenho da roda (vira `mundana-ceu.js`) |
| `eras.js`, `bd.js` | Scanner de Eras e Barbault |
| `kg.js`, `ctx.js`, `t1–t9.js`, `rd1.js`, `textos.json` | textos dos cards |

Gerar: `python3 src/mundana/build.py` → escreve `mundana-m.html` e `mundana-ceu.js` na raiz.
Teste local: `python3 -m http.server 8000` e abrir `localhost:8000`.
