export interface Produto {
    id: number;
    nome: string;
    preco: number;
    categoria?: string;
}

function listarProdutos(produtos: Produto[]): void {
    produtos.forEach(produto => {
        console.log(`${produto.nome} - ${produto.preco}`);
    });
}

const produtos: Produto[] = [
    { id: 1, nome: 'Produto 1', preco: 10.5 },
    { id: 2, nome: 'Produto 2', preco: 20.5 },
    { id: 3, nome: 'Produto 3', preco: 30.5 },
];

console.log(listarProdutos(produtos));
console.log(produtos.length + ' produtos encontrados');