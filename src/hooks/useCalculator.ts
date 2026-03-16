import { useState } from 'react';
import type { Operator, Theme, CalculatorState } from '../types/calculator.types';

// 🧠 Custom Hook — toda la lógica y estado de la calculadora vive aquí
// Los componentes solo llaman a estas funciones, no saben nada de cómo funciona
export const useCalculator = (): CalculatorState => {
  const [display, setDisplay] = useState<string>('0');
  const [firstValue, setFirstValue] = useState<string>('');
  const [operator, setOperator] = useState<Operator | null>(null);
  const [waitingForSecond, setWaitingForSecond] = useState<boolean>(false);
  const [theme, setTheme] = useState<Theme>('neutral');

  // Mapea cada operador al nombre del tema de color
  const operatorToTheme: Record<Operator, Theme> = {
    '+': 'sum',
    '-': 'subtract',
    '*': 'multiply',
    '/': 'divide',
  };

  // El usuario presionó un número (0-9)
  const handleNumber = (num: string) => {
    if (waitingForSecond) {
      // Estamos esperando el segundo número → reemplazamos la pantalla
      setDisplay(num);
      setWaitingForSecond(false);
    } else {
      // Si la pantalla dice '0' y se presiona otro número, lo reemplazamos
      // Si no, le concatenamos el nuevo dígito
      setDisplay(display === '0' ? num : display + num);
    }
  };

  // El usuario presionó un operador (+, -, *, /)
  const handleOperator = (op: Operator) => {
    setFirstValue(display);      // Guardamos el primer número
    setOperator(op);             // Guardamos el operador
    setWaitingForSecond(true);   // La próxima entrada reemplazará la pantalla
    setTheme(operatorToTheme[op]); // 🎨 Cambiamos el color!
  };

  // El usuario presionó =
  const handleEquals = () => {
    if (!operator || !firstValue) return; // Si no hay operador, no hacemos nada

    const a = parseFloat(firstValue);
    const b = parseFloat(display);
    let result = 0;

    switch (operator) {
      case '+': result = a + b; break;
      case '-': result = a - b; break;
      case '*': result = a * b; break;
      case '/': result = b !== 0 ? a / b : 0; break;
    }

    // Mostramos el resultado y limpiamos el estado del operador
    setDisplay(String(parseFloat(result.toFixed(10))));
    setFirstValue('');
    setOperator(null);
    setWaitingForSecond(false);
    setTheme('neutral'); // Volvemos al color neutro después del resultado
  };

  // El usuario presionó C → borramos todo
  const handleClear = () => {
    setDisplay('0');
    setFirstValue('');
    setOperator(null);
    setWaitingForSecond(false);
    setTheme('neutral');
  };

  // El usuario presionó ← → borra el último dígito
  const handleBackspace = () => {
    if (waitingForSecond) return; // Si espero el 2do número, no hago nada
    if (display.length === 1 || display === 'Error') {
      setDisplay('0'); // Si solo hay un dígito (o error), vuelvo a 0
    } else {
      setDisplay(display.slice(0, -1)); // Quito el último carácter
    }
  };

  // El usuario presionó el punto decimal
  const handleDecimal = () => {
    if (waitingForSecond) {
      setDisplay('0.');
      setWaitingForSecond(false);
      return;
    }
    // Solo añadimos el punto si no hay uno ya
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  // Devolvemos el estado y las funciones para que los componentes los usen
  return {
    display,
    theme,
    handleNumber,
    handleOperator,
    handleEquals,
    handleClear,
    handleDecimal,
    handleBackspace,
  };
}
