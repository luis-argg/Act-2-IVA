import { calculateSubtotal, calculateIVA, calculateTotal } from "./services/basicsFunctions.js";
import promptSync from "prompt-sync";

const prompt = promptSync();

function getPrices(): number[] {
  const prices: number[] = [];
  const quantity = parseInt(prompt("Ingresa la cantidad de productos: "));

  for (let i = 0; i < quantity; i++) {
    const price = parseFloat(prompt("El precio de los productos es " + (i + 1) + ": Q "));
    prices.push(price);
  }

  return prices;
}

function showMenu(): number {
  console.log("\n=====   MENU   =====");
  console.log("1. Calcular subtotal");
  console.log("2. Calcular IVA");
  console.log("3. Calcular total");
  console.log("4. Salir");
  const option = prompt("Escoge una opcion: ");
  return parseInt(option);
}

let running = true;

while (running) {
  const option = showMenu();

  switch (option) {
    case 1: {
      const prices = getPrices();
      const subtotal = calculateSubtotal(prices);

      console.log("\n----- RESULTADO -----");
      console.log("Subtotal: Q " + subtotal.toFixed(2));
      break;
    }

    case 2: {
      const subtotal = parseFloat(prompt("Ingresa el subtotal: Q "));
      const taxRate = parseFloat(prompt("Ingresa la tasa de IVA: "));
      const iva = calculateIVA(subtotal, taxRate);

      console.log("\n----- RESULTADO -----");
      console.log("IVA: Q " + iva.toFixed(2));
      break;
    }

    case 3: {
      const subtotal = parseFloat(prompt("Ingresa el subtotal: Q "));
      const taxRate = parseFloat(prompt("Ingresa la tasa de IVA"));
      const iva = calculateIVA(subtotal, taxRate);
      const total = calculateTotal(subtotal, iva);

      console.log("\n----- RESULTADO -----");
      console.log("Subtotal: Q " + subtotal.toFixed(2));
      console.log("IVA (" + (taxRate * 100) + "%): Q" + iva.toFixed(2));
      console.log("Total: Q " + total.toFixed(2));
      break;
    }

    case 4:
      console.log("Gracias por estar aqui");
      running = false;
      break;

    default:
      console.log("Esta opcion no existe, escoge otradale");
  }
}