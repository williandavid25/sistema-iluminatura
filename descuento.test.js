const { calcularDescuento } = require('./descuento');

describe('calcularDescuento', () => {
  test('debe aplicar descuento del 10% si cantidad > 12', () => {
    const resultado = calcularDescuento(15, 10); // 15 * 10 = 150, con descuento 135
    expect(resultado).toBe(135);
  });

  test('no debe aplicar descuento si cantidad <= 12', () => {
    const resultado = calcularDescuento(12, 10); // 12 * 10 = 120, sin descuento
    expect(resultado).toBe(120);
  });

  test('debe lanzar error si cantidad no es número positivo', () => {
    expect(() => calcularDescuento(-1, 10)).toThrow('Cantidad y precio unitario deben ser números positivos');
  });

  test('debe lanzar error si precioUnitario no es número positivo', () => {
    expect(() => calcularDescuento(10, -5)).toThrow('Cantidad y precio unitario deben ser números positivos');
  });

  test('debe lanzar error si cantidad no es entero', () => {
    expect(() => calcularDescuento(10.5, 10)).toThrow('La cantidad debe ser un número entero');
  });

  test('debe calcular correctamente sin descuento', () => {
    const resultado = calcularDescuento(10, 5); // 10 * 5 = 50
    expect(resultado).toBe(50);
  });

  test('debe manejar precios con decimales y aplicar descuento', () => {
    const resultado = calcularDescuento(15, 10.5); // 15 * 10.5 = 157.5, con descuento 141.75
    expect(resultado).toBe(141.75);
  });

  test('debe redondear correctamente a 2 decimales', () => {
    const resultado = calcularDescuento(2, 10.333); // 2 * 10.333 = 20.666, redondea a 20.67
    expect(resultado).toBe(20.67);
  });