import { ElementType, ReactNode } from 'react';
import { useInView } from 'react-intersection-observer';

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  // Position among siblings; each step delays the reveal by 60ms.
  index?: number;
};

export default function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  index = 0,
}: RevealProps) {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  return (
    <Tag
      ref={ref}
      className={`reveal${inView ? ' is-revealed' : ''} ${className}`.trim()}
      style={{ transitionDelay: `calc(var(--reveal-stagger) * ${index})` }}
    >
      {children}
    </Tag>
  );
}
