type Pedido = {
    id: number
    cliente: string
    valor: number
    pago: boolean
}
  
type PartialPedido = Partial<Pedido>; // Partial faz com que todos os campos sejam opcionais

type PedidoPago = Omit<Pedido, 'pago'> & { pago: true }; // Omit faz com que o campo pago seja omitido e o campo pago seja true

const pedido: Pedido = { id: 1, cliente: 'João', valor: 100, pago: false };
const pedidoParcial: PartialPedido = { cliente: 'Maria', valor: 200 };
const pedidoPago: PedidoPago = { id: 3, cliente: 'Carlos', valor: 300, pago: true };

console.log(pedido);
console.log(pedidoParcial);
console.log(pedidoPago);