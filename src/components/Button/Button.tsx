import './Button.css';

type ButtonVariant = 'number' | 'operator' | 'action' | 'equals';

interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: ButtonVariant;
}

const Button = ({ label, onClick, variant = 'number' }: ButtonProps) => {
  return (
    <button
      className={`calc-btn calc-btn--${variant}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default Button;
