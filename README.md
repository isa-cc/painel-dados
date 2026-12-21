# Painel de População dos Estados Brasileiros

Painel web que mostra a população estimada dos 27 estados do Brasil em um gráfico interativo, com filtro por região. Os dados vêm da API pública do IBGE.

O projeto foi feito para praticar um fluxo completo de dados: coleta e limpeza em Python, uma API em Node.js e uma interface em React.

![Visão geral do painel](docs/população-geral-estados.png)
![Filtro por região](docs/população-regiao.png)

**Veja funcionando:** https://painel-dados-beta.vercel.app/
ps: a abertura pode demorar, devido a gratuidade do plano de publicação 

## Como funciona

```
API do IBGE → Python (coleta e limpeza) → JSON → API Node.js → React (gráfico)
```

| Camada | Pasta | O que faz |
|---|---|---|
| Coleta | `coleta-python/` | Baixa estados e população do IBGE, junta as tabelas e gera `populacao_estados.json` |
| API | `api/` | Lê o JSON e responde em `/estados` (com filtro `?regiao=`) e `/resumo` |
| Interface | `frontend/` | Gráfico de barras com seletor de região, consumindo a API |

## Tecnologias

- **Python**: `requests`, `pandas`
- **Node.js**: `express`, `cors`
- **React** (com Vite): `recharts`
- **Ferramentas**: Git e GitHub, `concurrently`
- **Fonte dos dados**: [API de dados agregados do IBGE](https://servicodados.ibge.gov.br/api/docs) (população residente estimada)
- **Render**
- **Vercel**


## Como rodar localmente

Pré-requisitos: Python 3, Node.js e Git.

**1. Clonar o projeto**
```
git clone https://github.com/isa-cc/painel-dados.git
cd painel-dados
```

**2. Coletar os dados (opcional, o JSON já está no repositório)**
```
cd coleta-python
python -m venv venv
venv\Scripts\activate
pip install requests pandas
python coletar_estados.py
python coletar_populacao.py
cd ..
```

**3. Instalar as dependências** (uma vez só)
```
npm install
npm --prefix api install
npm --prefix frontend install
```

**4. Rodar a API e a interface juntas**
```
npm run dev
```
- API: `http://localhost:3000`
- Interface: `http://localhost:5173`

Se preferir, rode cada parte em um terminal separado:
```
cd api && node server.js
cd frontend && npm run dev
```

## Rotas da API

| Rota | Descrição |
|---|---|
| `GET /estados` | Lista os 27 estados com população, do mais ao menos populoso |
| `GET /estados?regiao=Nordeste` | Filtra por região |
| `GET /resumo` | População total por região |

## O que aprendi

- Como conectar três tecnologias diferentes: o Python gera um JSON, o Node o serve por uma API e o React consome essa API e desenha o gráfico.
- Que boa parte do trabalho de programar é ambiente e caminhos: configurei Python com ambiente virtual, Node, Git e GitHub pela primeira vez, e resolvi erros de pasta errada, programa não reconhecido no terminal e portas já em uso.
- Como o React funciona na prática: o estado (`useState`) guarda a região escolhida, e o `useEffect` busca os dados na API de novo sempre que ela muda.
- A ler mensagens de erro com calma: quase todas apontavam exatamente onde estava o problema.

## Próximos passos

x -> "Já feitos"
- [x] Caixa de busca por nome de estado
- [x] Gráfico de população por região (usando a rota `/resumo`)
- [x] Publicação online (API e interface)