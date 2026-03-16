import type { Theme } from '../../types/calculator.types';
import './Display.css';

interface DisplayProps {
  value: string;
  theme: Theme;
}

// 📺 Componente Display — la pantalla de la calculadora
// Recibe el valor a mostrar y el tema activo como props
const Display = ({ value, theme }: DisplayProps) => {
  // Etiqueta descriptiva que se muestra sobre el número
  const themeLabels: Record<Theme, string> = {
    sum:      'Sumando',
    subtract: 'Restando',
    multiply: 'Multiplicando',
    divide:   'Dividiendo',
    neutral:  'Calculadora',
  };

  return (
    <div className={`display display--${theme}`}>
      <span className="display__label">{themeLabels[theme]}</span>
      {/* Si el número es muy largo, el tamaño se reduce con CSS */}
      <span className={`display__value ${value.length > 9 ? 'display__value--small' : ''}`}>
        {value}
      </span>
    </div>
  );
}

export default Display;
