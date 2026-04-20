// Función para calcular el descuento por volumen en Iluminatura. Si la cantidad de flores es mayor a 12, aplicar un 10% de descuento al total.
function calcularDescuento(cantidad, precioUnitario) {
  // Verificar que cantidad sea un número entero positivo
  if (!Number.isInteger(cantidad)) {
    throw new Error('La cantidad debe ser un número entero');
  }

  let total = cantidad * precioUnitario;

  // Aplicar 10% de descuento si la cantidad es mayor a 12 unidades
  if (cantidad > 12) {
    total *= 0.9; // 10% descuento
  }

  return Math.round(total * 100) / 100;
}

// Exportar la función
module.exports = { calcularDescuento };