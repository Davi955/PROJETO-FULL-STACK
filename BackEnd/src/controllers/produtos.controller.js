const db = require("../data/connection");

const listarProdutos = async (req, res) => {
    const lista = await db.query("SELECT * FROM produtos");
    res.json(lista[0]).end();
};

const buscarProduto = async (req, res) => {
    const id = req.params.id;
    const produto = await db.query("SELECT * FROM produtos WHERE id = ?", [id]);
    res.json(produto[0][0]).end();
};

const cadastrarProduto = async (req, res) => {
    const { nome, imagem, preco, preco_antigo, categoria, marca, destaque } = req.body;

    const novo = await db.query(
        "INSERT INTO produtos VALUES (DEFAULT, ?, ?, ?, ?, ?, ?, ?)",
        [nome, imagem, preco, preco_antigo, categoria, marca, destaque]
    );

    const produto = {
        id: novo[0].insertId,
        nome,
        imagem,
        preco,
        preco_antigo,
        categoria,
        marca,
        destaque
    };

    res.status(201).json(produto).end();
};

const apagarProduto = async (req, res) => {
    const id = req.params.id;

    try {
        const deletar = await db.query("DELETE FROM produtos WHERE id = ?", [id]);

        const info = { msg: "" };

        if (deletar[0].affectedRows === 1) {
            info.msg = "Produto excluído com sucesso";
        } else {
            info.msg = "Produto não encontrado";
        }

        res.status(200).json(info).end();

    } catch (error) {
        res.status(500).json({ msg: "Erro ao deletar produto" }).end();
    }
};

const atualizarProduto = async (req, res) => {
    const { id, nome, imagem, preco, preco_antigo, categoria, marca, destaque } = req.body;

    try {
        const atualiza = await db.query(
            "UPDATE produtos SET nome = ?, imagem = ?, preco = ?, preco_antigo = ?, categoria = ?, marca = ?, destaque = ? WHERE id = ?",
            [nome, imagem, preco, preco_antigo, categoria, marca, destaque, id]
        );

        const info = { msg: "" };

        if (atualiza[0].affectedRows === 0) {
            info.msg = "Nenhum produto encontrado";
        } else {
            info.msg = "Produto atualizado com sucesso";
        }

        res.status(200).json(info).end();

    } catch (error) {
        res.status(500).json({ msg: "Erro ao atualizar produto" }).end();
    }
};

const listarOfertas = async (req, res) => {
    const lista = await db.query("SELECT * FROM produtos WHERE destaque = 'oferta'");
    res.json(lista[0]).end();
};

const listarVendidos = async (req, res) => {
    const lista = await db.query("SELECT * FROM produtos WHERE destaque = 'vendido'");
    res.json(lista[0]).end();
};

const listarLancamentos = async (req, res) => {
    const lista = await db.query("SELECT * FROM produtos WHERE destaque = 'lancamento'");
    res.json(lista[0]).end();
};

module.exports = {
    listarProdutos,
    buscarProduto,
    cadastrarProduto,
    apagarProduto,
    atualizarProduto,
    listarOfertas,
    listarVendidos,
    listarLancamentos
};