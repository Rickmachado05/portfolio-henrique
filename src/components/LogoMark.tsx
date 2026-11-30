type LogoMarkProps = {
  className?: string;
  label?: string;
};

export function LogoMark({ className = "", label = "Símbolo do portfólio" }: LogoMarkProps) {
  return (
    <img
      src="/logo-cafe-d20.svg"
      alt={label}
      className={className}
      width={128}
      height={128}
    />
  );
}
