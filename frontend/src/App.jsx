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

function App() {
  const [estados, setEstados] = useState([]);
  const [regiao, setRegiao] = useState("");
  const [erro, setErro] = useState(null);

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

  const regioes = ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"];

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <h1>População dos estados brasileiros</h1>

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

      {erro && <p style={{ color: "crimson" }}>{erro}</p>}

      <div style={{ width: "100%", height: 420, marginTop: 24 }}>
        <ResponsiveContainer>
          <BarChart data={estados}>
            <XAxis dataKey="sigla" />
            <YAxis tickFormatter={(v) => (v / 1000000).toFixed(0) + " mi"} />
            <Tooltip
              formatter={(v) => v.toLocaleString("pt-BR") + " pessoas"}
              labelFormatter={(sigla) => {
                const e = estados.find((x) => x.sigla === sigla);
                return e ? e.nome : sigla;
              }}
            />
            <Bar dataKey="populacao" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default App;