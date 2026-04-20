const { verificarStockAlerta } = require('./alertaStock');

test('debería activar la alerta de stock cuando el nivel de stock es bajo', () => {
	const resultado = verificarStockAlerta(5, 10, 'Variante Test');
	expect(resultado.alerta).toBe(true);
});

test('no debería activar la alerta de stock cuando el nivel de stock es suficiente', () => {
	const resultado = verificarStockAlerta(15, 10, 'Variante Test');
	expect(resultado.alerta).toBe(false);
});

test('debería detectar stock negativo como error crítico', () => {
	const resultado = verificarStockAlerta(-5, 10, 'Variante Test');
	expect(resultado.alerta).toBe(true);
	expect(resultado.tipo).toBe('error_critico');
});