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

// Función para validar email
function validarEmail(email) {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regexEmail.test(email);
}

// Función para validar teléfono
function validarTelefono(telefono) {
  // Verificar que sea una cadena de números con longitud entre 10 y 15
  const regexTelefono = /^\d{10,15}$/;
  return regexTelefono.test(String(telefono));
}

// Exportar las funciones
module.exports = { validarStock, validarEmail, validarTelefono };
