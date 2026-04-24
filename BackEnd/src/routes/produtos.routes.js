const express = require("express");
const router = express.Router();

const produtosController = require("../controllers/produtos.controller");

router.get("/produtos", produtosController.listarProdutos);
router.get("/produto/:id", produtosController.buscarProduto);
router.post("/produto", produtosController.cadastrarProduto);
router.delete("/produto/:id", produtosController.apagarProduto);
router.put("/produtos", produtosController.atualizarProduto);

router.get("/produtos/ofertas", produtosController.listarOfertas);
router.get("/produtos/vendidos", produtosController.listarVendidos);
router.get("/produtos/lancamentos", produtosController.listarLancamentos);

module.exports = router;