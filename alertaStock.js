// [Willian David Ushiña] - Implementación con apoyo de Copilot

/**
 * Verifica el stock actual de una variante contra el umbral mínimo definido.
 * Incluye validación humana de integridad de datos (stock negativo).
 */
function verificarStockAlerta(stockActual, umbralMinimo, nombreVariante) {
  // --- REVISIÓN HUMANA (CORRECCIÓN): Validación de Integridad ---
  if (stockActual < 0) {
    return {
      alerta: true,
      mensaje: `ERROR CRÍTICO: Stock negativo detectado en "${nombreVariante}". Valor: ${stockActual}.`,
      tipo: 'error_critico',
      stockActual: stockActual
    };
  }
  // -----------------------------------------------------------------

  // [Código sugerido por la IA que se aceptó sin cambios]
  if (typeof stockActual !== 'number' || typeof umbralMinimo !== 'number') {
    return { alerta: false, mensaje: 'Stock y umbral deben ser números', tipo: 'error' };
  }

  // Verificar si el stock está por debajo del umbral mínimo (Sugerido por IA)
  if (stockActual < umbralMinimo) {
    return {
      alerta: true,
      mensaje: `ALERTA: La variante "${nombreVariante}" tiene stock bajo. Stock actual: ${stockActual}.`,
      tipo: 'alerta',
      stockActual: stockActual,
      umbralMinimo: umbralMinimo,
      recomendacion: 'Se recomienda realizar un reabastecimiento urgente'
    };
  }

  return { alerta: false, mensaje: 'Stock adecuado', tipo: 'ok', stockActual: stockActual };
}

// Función auxiliar para enviar alerta
function enviarAlerta(datosAlerta) {
  if (datosAlerta.alerta) {
    console.warn('⚠️ ' + datosAlerta.mensaje);
    if (datosAlerta.recomendacion) {
      console.log('Recomendación: ' + datosAlerta.recomendacion);
    }
    return true;
  }
  console.log('✓ ' + datosAlerta.mensaje);
  return false;
}

// Exportar funciones
module.exports = { verificarStockAlerta, enviarAlerta };