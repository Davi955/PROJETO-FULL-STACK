CREATE DATABASE zona_esportiva;

USE zona_esportiva;

CREATE TABLE produtos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  imagem TEXT,
  preco DECIMAL(10,2),
  preco_antigo DECIMAL(10,2),
  categoria VARCHAR(100),
  marca VARCHAR(100),
  destaque ENUM('oferta', 'vendido', 'lancamento')
);

INSERT INTO produtos (nome, imagem, preco, preco_antigo, categoria, marca, destaque) VALUES
('Camisa Brasil Nike I 2026/27 Torcedor', 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSpe9iihp5nd4aJUcAu7BD_-EK8mJ8geKJO7BOeJQryrKzOXyknuQvTwD-RokYOdNwCJnWTFrO1eIK3JgK4RWd8whQfdBWJS1e2y_VAtgvxsGWrBFhh25gyfKhX-Bnjoa1CAnpO1EbuFx4&usqp=CAc', 449.99, 796.99, 'Futebol', 'Nike', 'oferta'),

('Tênis Adidas Response Runner 2', 'https://static.netshoes.com.br/produtos/tenis-adidas-response-runner-2-/26/FBA-83CI-026/FBA-83CI-026_zoom1.jpg', 279.99, 499.99, 'Corrida', 'Adidas', 'oferta'),

('Camisa São Paulo III 25/26 New Balance', 'https://static.netshoes.com.br/produtos/camisa-sao-paulo-iii-2526-sn-jogador-comemorativa-new-balance-masculina/02/39V-24EC-002/39V-24EC-002_zoom1.jpg', 360.99, 599.90, 'Futebol', 'New Balance', 'oferta'),

('Bola Adidas Copa 2026 Training', 'https://static.netshoes.com.br/produtos/bola-campo-adidas-trionda-copa-do-mundo-2026-training/14/FBA-7874-014/FBA-7874-014_zoom1.jpg', 151.99, 199.99, 'Futebol', 'Adidas', 'oferta');

INSERT INTO produtos (nome, imagem, preco, categoria, marca, destaque) VALUES
('Blister Figurinhas Copa 2026', 'https://static.netshoes.com.br/produtos/blister-com-12-envelopes-pacote-de-figurinhas-copa-do-mundo-fifa-2026-eua-pre-venda/88/MKA-004O-888/MKA-004O-888_zoom1.jpg', 84.00, 'Colecionáveis', 'Panini', 'lancamento'),

('Álbum Copa 2026 Capa Dura', 'https://static.netshoes.com.br/produtos/album-de-figurinhas-capa-dura-prata-copa-do-mundo-fifa-2026-eua-panini-pre-venda/64/MKA-004P-064/MKA-004P-064_zoom1.jpg', 79.90, 'Colecionáveis', 'Panini', 'lancamento');

INSERT INTO produtos (nome, imagem, preco, categoria, marca, destaque) VALUES
('Tênis Nike Revolution 8', 'https://imgcentauro-a.akamaihd.net/1024x1024/99599631A20.jpg', 341.99, 'Corrida', 'Nike', 'vendido'),

('Mochila Nike Elemental 21L', 'https://imgcentauro-a.akamaihd.net/1024x1024/96657002A4.jpg', 99.90, 'Acessórios', 'Nike', 'vendido'),

('Kit Academia 5 Peças', 'https://static.netshoes.com.br/produtos/kit-5-pecas-all-black-dry-3-camisetas-e-2-bermudas-alpha-co/06/MV4-0028-006/MV4-0028-006_zoom1.jpg', 149.90, 'Academia', 'Alpha Co', 'vendido'),

('Chuteira Futsal Penalty', 'https://static.netshoes.com.br/produtos/chuteira-futsal-penalty-max-1000-ecoknit/52/D23-9996-852/D23-9996-852_zoom1.jpg', 139.90, 'Futebol', 'Penalty', 'vendido');