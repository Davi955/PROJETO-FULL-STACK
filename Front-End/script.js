const ofertas = [
  {
    nome: "Camisa Brasil Nike I 2026/27 Torcedor Pro Masculina",
    precoAntigo: "R$ 796,99",
    preco: "R$ 449,99",
    desconto: "-45%",
    img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSpe9iihp5nd4aJUcAu7BD_-EK8mJ8geKJO7BOeJQryrKzOXyknuQvTwD-RokYOdNwCJnWTFrO1eIK3JgK4RWd8whQfdBWJS1e2y_VAtgvxsGWrBFhh25gyfKhX-Bnjoa1CAnpO1EbuFx4&usqp=CAc"
  },
  {
    nome: "Tênis Adidas Response Runner 2",
    precoAntigo: "R$ 499,99",
    preco: "R$ 279,99",
    desconto: "-33%",
    img: "https://static.netshoes.com.br/produtos/tenis-adidas-response-runner-2-/26/FBA-83CI-026/FBA-83CI-026_zoom1.jpg?ts=1776827367&ims=326x"
  },
  {
    nome: "Camisa São Paulo III 25/26 s/n° Jogador Comemorativa New Balance Masculina",
    precoAntigo: "R$ 599,90",
    preco: "R$ 360,99",
    desconto: "-30%",
    img: "https://static.netshoes.com.br/produtos/camisa-sao-paulo-iii-2526-sn-jogador-comemorativa-new-balance-masculina/02/39V-24EC-002/39V-24EC-002_zoom1.jpg?ts=1776827463&ims=1088x"
  },
  {
    nome: "Bola Campo Adidas Trionda Copa do Mundo 2026 Training",
    precoAntigo: "R$ 199,99",
    preco: "R$ 151,99",
    desconto: "-20%",
    img: "https://static.netshoes.com.br/produtos/bola-campo-adidas-trionda-copa-do-mundo-2026-training/14/FBA-7874-014/FBA-7874-014_zoom1.jpg?ts=1776827802&ims=1088x"
  }
];

const lancamentos = [
  {
    nome: "Blister com 12 Envelopes Pacote de Figurinhas Copa do Mundo FIFA 2026 EUA Pré-Venda",
    preco: "R$ 84,00",
    img: "https://static.netshoes.com.br/produtos/blister-com-12-envelopes-pacote-de-figurinhas-copa-do-mundo-fifa-2026-eua-pre-venda/88/MKA-004O-888/MKA-004O-888_zoom1.jpg?ts=1776091264&ims=1088x"
  },
  {
    nome: "Álbum de Figurinhas Capa Dura Prata Copa do Mundo FIFA 2026 EUA Panini Pré-Venda - Prata",
    preco: "R$ 79,90",
    img: "https://static.netshoes.com.br/produtos/album-de-figurinhas-capa-dura-prata-copa-do-mundo-fifa-2026-eua-panini-pre-venda/64/MKA-004P-064/MKA-004P-064_zoom1.jpg?ts=1776091210&ims=1088x"
  }
];

const maisVendidos = [
  {
    nome: "Tênis Masculino Nike Revolution 8",
    preco: "R$ 341,99",
    img: "https://imgcentauro-a.akamaihd.net/1024x1024/99599631A20.jpg"
  },
  {
    nome: "Mochila Nike Elemental Hbr 21L Recortes Respiráveis",
    preco: "R$ 99,90",
    img: "https://imgcentauro-a.akamaihd.net/1024x1024/96657002A4.jpg"
  },
  {
    nome: "Kit 5 Peças All Black Dry 3 Camisetas e 2 Bermudas Alpha Co - Preto",
    preco: "R$ 149,90",
    img: "https://static.netshoes.com.br/produtos/kit-5-pecas-all-black-dry-3-camisetas-e-2-bermudas-alpha-co/06/MV4-0028-006/MV4-0028-006_zoom1.jpg?ts=1775764268&ims=1088x"
  },
  {
    nome: "Chuteira Futsal Penalty Max 1000 Ecoknit",
    preco: "R$ 139,90",
    img: "https://static.netshoes.com.br/produtos/chuteira-futsal-penalty-max-1000-ecoknit/52/D23-9996-852/D23-9996-852_zoom1.jpg?ts=1776484044&ims=1088x"
  }
];

function criarCard(p, isOferta = false) {
  return `
    <div class="card">
      ${isOferta ? `<div class="badge">${p.desconto}</div>` : ""}
      <img src="${p.img}">
      <div class="nome">${p.nome}</div>
      ${isOferta ? `<div class="preco-antigo">${p.precoAntigo}</div>` : ""}
      <div class="preco">${p.preco}</div>
      <button class="btn">COMPRAR</button>
    </div>
  `;
}

function renderAll() {
  document.getElementById("ofertas-container").innerHTML =
    ofertas.map(p => criarCard(p, true)).join("");

  document.getElementById("vendidos-container").innerHTML =
    maisVendidos.map(p => criarCard(p)).join("");

  document.getElementById("lancamentos-container").innerHTML =
    lancamentos.map(p => criarCard(p)).join("");
}

document.getElementById("searchInput").addEventListener("input", e => {
  const termo = e.target.value.toLowerCase();
  const todos = [...ofertas, ...maisVendidos, ...lancamentos];

  const filtrados = todos.filter(p =>
    p.nome.toLowerCase().includes(termo)
  );

  document.getElementById("vendidos-container").innerHTML =
    filtrados.map(p => criarCard(p)).join("");

  document.getElementById("ofertas-container").innerHTML = "";
  document.getElementById("lancamentos-container").innerHTML = "";
});

renderAll();