// Función para validar que el stock no sea negativo
function validarStock(stock) {
  // Verificar que stock sea un número
  if (typeof stock !== 'number') {
    return {
      valido: false,
      mensaje: 'El stock debe ser un número'
    };
  }

  // Verificar que el stock no sea negativo
  if (stock < 0) {
    return {
      valido: false,
      mensaje: 'El stock no puede ser negativo'
    };
  }

  // Verificar que sea un número entero
  if (!Number.isInteger(stock)) {
    return {
      valido: false,
      mensaje: 'El stock debe ser un número entero'
    };
  }

  return {
    valido: true,
    mensaje: 'Stock válido'
  };
}

// Exportar la función
module.exports = { validarStock };
