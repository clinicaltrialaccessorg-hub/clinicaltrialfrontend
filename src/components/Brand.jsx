export default function Brand({ brand, href = '/', ariaLabel }) {
  const name = [brand?.name ?? 'Clinical Trial', brand?.suffix ?? 'Access'].join(' ');
  return (
    <a className="brand" href={href} aria-label={ariaLabel}>
      <img className="brand-logo" src="/logo.svg" alt={ariaLabel ? '' : name} width="937" height="320" />
    </a>
  );
}
