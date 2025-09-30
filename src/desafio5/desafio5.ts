type Admin = { id: number; role: "admin"; permissoes: string[] }
type User = { id: number; role: "user"; email: string }

function mostrarInfo(pessoa: Admin | User): void {
    console.log(`ID: ${pessoa.id}`);
    console.log(`Role: ${pessoa.role}`);
    if (pessoa.role === "admin") {
        console.log(`Permissões: ${pessoa.permissoes.join(", ")}`);
    } else {
        console.log(`Email: ${pessoa.email}`);
    }
}

const admin: Admin = { id: 1, role: "admin", permissoes: ["ler", "escrever"] };
const user: User = { id: 2, role: "user", email: "usuario@example.com" };

mostrarInfo(admin);
console.log('\n')
mostrarInfo(user);