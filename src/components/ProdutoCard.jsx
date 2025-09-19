function ProdutoCard({ nome, preco, descricao, imagem }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        width: "200px",
        textAlign: "center",
      }}
    >
      <img
        src={imagem || "https://via.placeholder.com/150"}
        alt={nome}
        style={{ width: "100%", borderRadius: "5px" }}
      />
      <h2>{nome}</h2>
      <p>{descricao}</p>
      <strong>R$ {preco}</strong>
    </div>
  );
}

export default ProdutoCard;


