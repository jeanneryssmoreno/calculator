// Los operadores posibles de la calculadora
export type Operator = '+' | '-' | '*' | '/';

// El tema de color activo según la operación
export type Theme = 'sum' | 'subtract' | 'multiply' | 'divide' | 'neutral';

// La forma del objeto que devuelve nuestro custom hook
export interface CalculatorState {
  display: string;
  theme: Theme;
  handleNumber: (num: string) => void;
  handleOperator: (op: Operator) => void;
  handleEquals: () => void;
  handleClear: () => void;
  handleDecimal: () => void;
  handleBackspace: () => void;
}
