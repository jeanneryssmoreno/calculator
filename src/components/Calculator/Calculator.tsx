import { useCalculator } from '../../hooks/useCalculator';
import Display from '../Display/Display';
import ButtonGrid from '../ButtonGrid/ButtonGrid';
import './Calculator.css';

// 🏗️ Calculator — el componente principal que ensambla todo
// Aquí llamamos al hook y pasamos el estado/funciones hacia abajo (props)
const Calculator = () => {
  // Llamamos al custom hook → nos devuelve estado + funciones
  const {
    display,
    theme,
    handleNumber,
    handleOperator,
    handleEquals,
    handleClear,
    handleDecimal,
    handleBackspace,
  } = useCalculator();

  return (
    // La clase del tema se aplica aquí → cambia --accent para toda la UI
    <div className={`calculator calculator--${theme}`}>
      {/* Brillo de fondo decorativo que cambia de color */}
      <div className="calculator__glow" />

      {/* La pantalla recibe el valor y el tema */}
      <Display value={display} theme={theme} />

      {/* La grilla recibe todas las funciones del hook */}
      <ButtonGrid
        onNumber={handleNumber}
        onOperator={handleOperator}
        onEquals={handleEquals}
        onClear={handleClear}
        onDecimal={handleDecimal}
        onBackspace={handleBackspace}
      />
    </div>
  );
}

export default Calculator;
