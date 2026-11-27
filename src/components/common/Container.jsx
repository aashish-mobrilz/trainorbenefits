export function Container({ children, className = '', as: Component = 'div' }) {
  return <Component className={`theme-container ${className}`}>{children}</Component>;
}
