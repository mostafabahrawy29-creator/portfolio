import { useTilt } from '../hooks/useTilt';

/**
 * TiltCard — wraps any children in a 3D-tilt div.
 * Pass className and style for the outer wrapper.
 */
export function TiltCard({ children, className = '', style = {}, max = 12, scale = 1.025 }) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt({ max, scale });

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`tilt-card ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
