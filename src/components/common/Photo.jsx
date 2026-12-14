// Background-image wrapper with a charcoal fallback so missing photos never break layout.
export default function Photo({ src, className = "", style = {}, children, ...rest }) {
  return (
    <div className={`bg-ink bg-cover bg-center ${className}`} style={{ backgroundImage: `url(${src})`, ...style }} {...rest}>
      {children}
    </div>
  );
}
