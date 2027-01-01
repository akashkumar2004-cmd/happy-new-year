import { useReveal } from '../hooks/useReveal.js';

/**
 * Wraps children in an element that fades / rises in when scrolled into view.
 * `delay` is in milliseconds; the optional `variant` adds a CSS modifier.
 */
export default function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  delay = 0,
  variant = 'up',
  style,
  ...rest
}) {
  const ref = useReveal();

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
