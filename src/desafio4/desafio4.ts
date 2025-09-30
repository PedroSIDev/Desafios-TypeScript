//Crie uma classe Repositorio<T> que:
// Armazena itens em um array.
// Métodos: adicionar(item: T), remover(id: number), listar().
// Use com Usuario e Produto.

interface Identidade{
    id: number;
}

class Repositorio<T extends Identidade>{
    private itens: T[] = [];

    adicionar(item: T): void {
        this.itens.push(item);
        console.log(`Item ${item.id} adicionado`);
    }

    remover(id: number): void {
        const itemInicialLength = this.itens.length;
        this.itens = this.itens.filter(item => item.id !== id);

        if (this.itens.length < itemInicialLength) {
            console.log(`✅ Item com ID ${id} foi removido.`);
        } else {
            console.log(`⚠️ Item com ID ${id} não encontrado.`);
        }
    }

    listar(): void {
        console.log(this.itens);
    }
}

class Usuario implements Identidade {
    constructor(public id: number, public nome: string) {}
}

class Produto implements Identidade {
    constructor(public id: number, public nome: string, public preco: number) {}
}

const repositorioDeUsuarios = new Repositorio<Usuario>();
const repositorioDeProdutos = new Repositorio<Produto>();

console.log("--- Gerenciando Usuários ---");
repositorioDeUsuarios.adicionar(new Usuario(1, "Pedro"));
repositorioDeUsuarios.adicionar(new Usuario(2, "Ana"));
repositorioDeUsuarios.listar(); // Lista [Usuario { id: 1, nome: 'Pedro' }, Usuario { id: 2, nome: 'Ana' }]
repositorioDeUsuarios.remover(1); // Remove Pedro
repositorioDeUsuarios.remover(99); // Tenta remover um ID que não existe
repositorioDeUsuarios.listar(); // Lista [Usuario { id: 2, nome: 'Ana' }]

console.log("\n--- Gerenciando Produtos ---");
repositorioDeProdutos.adicionar(new Produto(101, "Notebook", 5000));
repositorioDeProdutos.adicionar(new Produto(102, "Mouse", 150));
repositorioDeProdutos.listar();
repositorioDeProdutos.remover(101);
repositorioDeProdutos.listar();