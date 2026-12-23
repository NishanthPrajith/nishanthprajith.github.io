import './button.scss';

type ButtonProps = {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  onClick: () => void;
  style?: React.CSSProperties;
};

export default function Button({
  children,
  onClick,
  style,
  variant = 'primary',
}: ButtonProps) {
  return (
    <button
      className={`button ${variant === 'secondary' ? 'secondary' : ''}`}
      onClick={onClick}
      style={style ?? {}}
    >
      {children}
    </button>
  );
}
