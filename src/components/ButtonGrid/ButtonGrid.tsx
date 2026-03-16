import type { Operator } from '../../types/calculator.types';
import Button from '../Button/Button';
import './ButtonGrid.css';

interface ButtonGridProps {
  onNumber: (num: string) => void;
  onOperator: (op: Operator) => void;
  onEquals: () => void;
  onClear: () => void;
  onDecimal: () => void;
  onBackspace: () => void;
}

// 🔢 Componente ButtonGrid — la grilla de botones
// Recibe todas las funciones del hook como props y las pasa a cada Button
const ButtonGrid = ({ onNumber, onOperator, onEquals, onClear, onDecimal, onBackspace }: ButtonGridProps) => {
  return (
    <div className="button-grid">
      {/* Fila 1 — C ocupa 2 cols, luego ← y ÷ */}
      <Button label="C"  onClick={onClear}               variant="action"   />
      <Button label="⌫"  onClick={onBackspace}            variant="action"   />
      <Button label="÷"  onClick={() => onOperator('/')} variant="operator" />

      {/* Fila 2 */}
      <Button label="7" onClick={() => onNumber('7')} />
      <Button label="8" onClick={() => onNumber('8')} />
      <Button label="9" onClick={() => onNumber('9')} />
      <Button label="×" onClick={() => onOperator('*')} variant="operator" />

      {/* Fila 3 */}
      <Button label="4" onClick={() => onNumber('4')} />
      <Button label="5" onClick={() => onNumber('5')} />
      <Button label="6" onClick={() => onNumber('6')} />
      <Button label="−" onClick={() => onOperator('-')} variant="operator" />

      {/* Fila 4 */}
      <Button label="1" onClick={() => onNumber('1')} />
      <Button label="2" onClick={() => onNumber('2')} />
      <Button label="3" onClick={() => onNumber('3')} />
      <Button label="+" onClick={() => onOperator('+')} variant="operator" />

      {/* Fila 5 — el 0 ocupa 2 columnas, luego . y = */}
      <Button label="0"  onClick={() => onNumber('0')} />
      <Button label="."  onClick={onDecimal}            />
      <Button label="="  onClick={onEquals}              variant="equals"   />
    </div>
  );
}

export default ButtonGrid;
