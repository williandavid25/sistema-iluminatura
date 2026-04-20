const { validarEmail, validarTelefono } = require('./validaciones');

test('validarEmail debe retornar true para un email válido', () => {
	expect(validarEmail('test@example.com')).toBe(true);
});

test('validarEmail debe retornar false para un email inválido', () => {
	expect(validarEmail('test@.com')).toBe(false);
});

test('validarTelefono debe retornar true para un teléfono válido', () => {
	expect(validarTelefono('1234567890')).toBe(true);
});

test('validarTelefono debe retornar false para un teléfono inválido', () => {
	expect(validarTelefono('12345')).toBe(false);
});