import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

// tira acentos e deixa minúsculo, para a busca achar "Para" e "Pará"
const normalizar = (texto) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function App() {
  const [estados, setEstados] = useState([]);
  const [regiao, setRegiao] = useState("");
  const [busca, setBusca] = useState("");
  const [ordem, setOrdem] = useState("populacao");
  const [erro, setErro] = useState(null);
  const [resumo, setResumo] = useState([]);

  useEffect(() => {
    const url = regiao
      ? `${API}/estados?regiao=${encodeURIComponent(regiao)}`
      : `${API}/estados`;

    fetch(url)
      .then((r) => r.json())
      .then((dados) => {
        setEstados(dados);
        setErro(null);
      })
      .catch(() => setErro("Não consegui acessar a API."));
  }, [regiao]);

  useEffect(() => {
    fetch(`${API}/resumo`)
      .then((r) => r.json())
      .then((obj) => {
        // transforma {Sudeste: 90000000, ...} em [{nome, populacao}, ...]
        const lista = Object.entries(obj)
          .map(([nome, populacao]) => ({ nome, populacao }))
          .sort((a, b) => b.populacao - a.populacao);
        setResumo(lista);
      })
      .catch(() => { });
  }, []);

  const regioes = ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"];

  // lista que aparece no gráfico: filtra pela busca e depois ordena
  const termo = normalizar(busca.trim());

  // 0 = nome idêntico, 1 = começa com o texto, 2 = apenas contém
  const relevancia = (e) => {
    const nome = normalizar(e.nome);
    if (nome === termo) return 0;
    if (nome.startsWith(termo)) return 1;
    return 2;
  };

  const visiveis = estados
    .filter((e) => normalizar(e.nome).includes(termo))
    .sort((a, b) => {
      if (termo) {
        const diferenca = relevancia(a) - relevancia(b);
        if (diferenca !== 0) return diferenca;
      }
      return ordem === "nome"
        ? a.nome.localeCompare(b.nome, "pt-BR")
        : b.populacao - a.populacao;
    });

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <h1>População dos estados brasileiros</h1>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <label>
          Região:{" "}
          <select value={regiao} onChange={(e) => setRegiao(e.target.value)}>
            <option value="">Todas</option>
            {regioes.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>

        <label>
          Buscar estado:{" "}
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="ex.: Bahia"
          />
        </label>

        <label>
          Ordenar por:{" "}
          <select value={ordem} onChange={(e) => setOrdem(e.target.value)}>
            <option value="populacao">População</option>
            <option value="nome">Nome</option>
          </select>
        </label>
      </div>


      {erro && <p style={{ color: "crimson" }}>{erro}</p>}
      {!erro && visiveis.length === 0 && <p>Nenhum estado encontrado.</p>}
      <h2 style={{ marginTop: 40 }}>População por estado</h2>
      <div style={{ width: "100%", height: 420, marginTop: 24 }}>
        <ResponsiveContainer>
          <BarChart data={visiveis}>
            <XAxis dataKey="sigla" interval={0} tick={{ fontSize: 12 }} />
            <YAxis tickFormatter={(v) => (v / 1000000).toFixed(0) + " mi"} />
            <Tooltip
              formatter={(v) => v.toLocaleString("pt-BR") + " pessoas"}
              labelFormatter={(sigla) => {
                const e = visiveis.find((x) => x.sigla === sigla);
                return e ? e.nome : sigla;
              }}
            />
            <Bar dataKey="populacao" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h2 style={{ marginTop: 40 }}>População por região</h2>
      <div style={{ width: "100%", height: 320 }}>
        <ResponsiveContainer>
          <BarChart data={resumo}>
            <XAxis dataKey="nome" />
            <YAxis tickFormatter={(v) => (v / 1000000).toFixed(0) + " mi"} />
            <Tooltip
              formatter={(v) => v.toLocaleString("pt-BR") + " pessoas"}
            />
            <Bar dataKey="populacao" fill="#0d9488" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default App;