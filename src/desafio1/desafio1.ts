function formatarPreco(valor: number | string): string {
    const num = typeof valor === 'string' ? parseFloat(valor) : valor;
    return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

console.log(formatarPreco(10.5));