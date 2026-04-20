const { verificarAlertaStock } = require('./rutaDelModulo'); // Asegúrate de ajustar la ruta del módulo

test('debería activar la alerta de stock cuando el nivel de stock es bajo', () => {
	expect(verificarAlertaStock(5)).toBe(true);
});

test('no debería activar la alerta de stock cuando el nivel de stock es suficiente', () => {
	expect(verificarAlertaStock(15)).toBe(false);
});