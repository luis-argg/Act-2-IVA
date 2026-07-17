export function calculateSubtotal(prices: number[]): number {
  let subtotal = 0;

  for (const price of prices) {
    subtotal = subtotal + price;
  }

  return subtotal;
}

export function calculateIVA(subtotal: number, taxRate: number): number {
  const iva = subtotal * taxRate;
  return iva;
}

export function calculateTotal(subtotal: number, iva: number): number {
  const total = subtotal + iva;
  return total;
}