import { useState, useEffect } from "react";
import ProdutoCard from "../components/ProdutoCard";

function Catalogo() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setProdutos([
        {
          id: 1,
          nome: "Produto A",
          preco: 99.9,
          descricao: "Descrição do Produto A",
          imagem: "https://via.placeholder.com/150/92c952",
        },
        {
          id: 2,
          nome: "Produto B",
          preco: 59.9,
          descricao: "Descrição do Produto B",
          imagem: "https://via.placeholder.com/150/771796",
        },
      ]);
      setLoading(false);
    }, 1200);
  }, []);

  const [novo, setNovo] = useState({
    nome: "",
    preco: "",
    descricao: "",
    imagem: "",
  });

  const handleChange = (e) => {
    setNovo({ ...novo, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!novo.nome || !novo.preco || !novo.descricao) return;
    const id = produtos.length + 1;
    setProdutos([...produtos, { ...novo, id }]);
    setNovo({ nome: "", preco: "", descricao: "", imagem: "" });
  };

  if (loading) return <p>Carregando...</p>;

  return (
    <main style={{ padding: "20px" }}>
      <h1>Catálogo de Produtos</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px", maxWidth: "300px" }}>
        <input name="nome" placeholder="Nome" value={novo.nome} onChange={handleChange} required />
        <input name="preco" placeholder="Preço" type="number" value={novo.preco} onChange={handleChange} required />
        <input name="descricao" placeholder="Descrição" value={novo.descricao} onChange={handleChange} required />
        <input name="imagem" placeholder="URL da imagem (opcional)" value={novo.imagem} onChange={handleChange} />
        <button type="submit">Adicionar Produto</button>
      </form>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {produtos.map((p) => (
          <ProdutoCard
            key={p.id}
            nome={p.nome}
            preco={p.preco}
            descricao={p.descricao}
            imagem={p.imagem}
          />
        ))}
      </div>
    </main>
  );
}

export default Catalogo;

