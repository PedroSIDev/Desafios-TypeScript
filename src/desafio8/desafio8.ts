// Desafio Final
// Monte um mini sistema simulando um e-commerce:
// Lista de Produtos (interface).
// Carrinho que permite adicionar/remover produtos.
// Pedido que guarda os produtos e o total.
// Função assíncrona que “salva” o pedido (simula API com setTimeout).

interface Produtos {
    id: number;
    nome: string;
    preco: number;
}

function validarProduto(produto: Produtos): boolean {
    if (!produto.nome || produto.nome.trim() === "") {
        console.log("Erro: o produto precisa ter um nome válido.");
        return false;
    }
    if (produto.preco <= 0) {
        console.log("Erro: o preço precisa ser maior que zero.");
        return false;
    }
    if (produto.id <= 0 || !Number.isInteger(produto.id)) {
        console.log("Erro: o ID precisa ser um número inteiro positivo.");
        return false;
    }
    return true;
}


class Carrinho {
    private produtos: Produtos[] = [];
    private total: number = 0;
    

    adicionarProduto(produto: Produtos): void {
        if (!validarProduto(produto)) {
            console.log("Produto inválido, não adicionado ao carrinho.");
            return;
        }
    
        this.produtos.push(produto);
        this.total += produto.preco;
        console.log(`Produto ${produto.nome} adicionado ao carrinho.`);
    }
    

    removerProduto(produtoId: number): void {
        if (produtoId <= 0 || !Number.isInteger(produtoId)) {
            console.log("Erro: ID inválido para remoção.");
            return;
        }
    
        const index = this.produtos.findIndex(p => p.id === produtoId);
        if (index !== -1) {
            const produtoRemovido = this.produtos.splice(index, 1)[0];
            this.total -= produtoRemovido.preco;
            console.log(`Produto ${produtoRemovido.nome} removido do carrinho.`);
        } else {
            console.log(`Produto com ID ${produtoId} não encontrado no carrinho.`);
        }
    }
    

    getTotal(): number {
        return this.total;
    }
    getProdutos(): Produtos[] {
        return this.produtos;
    }

    async salvarPedido(): Promise<void> {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Pedido salvo com sucesso!");
                resolve();
            }, 2000);
        });
    }
}

// Exemplo de uso
const produto1: Produtos = { id: 1, nome: "Camiseta", preco: 50 };
const produto2: Produtos = { id: 2, nome: "Calça", preco: 100 };
const produto3: Produtos = { id: 3, nome: "Tênis", preco: 150 };
const carrinho = new Carrinho();
carrinho.adicionarProduto(produto1);
carrinho.adicionarProduto(produto2);
carrinho.adicionarProduto(produto3);
console.log(`Total do carrinho: R$ ${carrinho.getTotal()}`);
carrinho.removerProduto(2);
console.log(`Total do carrinho após remoção: R$ ${carrinho.getTotal()}`);
carrinho.salvarPedido().then(() => {
    console.log("Processo de pedido concluído.");
});