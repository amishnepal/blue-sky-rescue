const variants = {
  primary:
    'bg-orange text-navy border-orange hover:bg-orange-dark hover:border-orange-dark',
  outline:
    'bg-transparent text-white border-white hover:bg-white/10',
};

function Button({ children, href, variant = 'primary', className = '' }) {
  const base =
    'inline-flex items-center justify-center h-12 px-8 font-body text-base font-semibold rounded-lg no-underline cursor-pointer whitespace-nowrap border-2 transition-colors duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-3 max-sm:w-full max-sm:justify-center';
  const cls = `${base} ${variants[variant]} ${className}`.trim();

  if (href) {
    return <a href={href} className={cls}>{children}</a>;
  }
  return <button type="button" className={cls}>{children}</button>;
}

export default Button;
