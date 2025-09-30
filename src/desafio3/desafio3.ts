class ContaBancaria {
    private saldo: number;

    constructor(saldoInicial: number) {
        saldoInicial = 20000;
        this.saldo = saldoInicial;
    }

    depositar(valor: number): void {
        this.saldo += valor;
        console.log(`Depósito de ${valor} realizado. Novo saldo: ${this.saldo}`);
    }

    sacar(valor: number): void {
        if (valor > this.saldo) {
            console.log('Saldo insuficiente');
        } else {
            this.saldo -= valor;
            console.log(`Saque de ${valor} realizado. Novo saldo: ${this.saldo}`);
        }
    }

    consultarSaldo(): void {
        console.log(`Saldo atual: ${this.saldo}`);
    }

    mostrarSaldo(): void {
        console.log(`Saldo atual: ${this.saldo}`);
    }

    transferir(valor: number, contaDestino: ContaBancaria): void {
        this.sacar(valor);
        contaDestino.depositar(valor);
    }
}

const conta1 = new ContaBancaria(20000);
const conta2 = new ContaBancaria(1000);

conta1.depositar(500);
conta1.sacar(3000);
conta1.transferir(2000, conta2);

console.log('\n')

conta1.consultarSaldo();
conta2.consultarSaldo();