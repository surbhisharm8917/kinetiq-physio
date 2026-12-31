import { ArrowUpRight } from "lucide-react";

function Button({
  children,
  to,
  variant = "primary",
  type = "button",
  onClick,
}) {
  const className = `button button-${variant}`;

  if (to) {
    return (
      <a href={to} className={className}>
        {children}
        <ArrowUpRight size={18} />
      </a>
    );
  }

  return (
    <button type={type} className={className} onClick={onClick}>
      {children}
      <ArrowUpRight size={18} />
    </button>
  );
}

export default Button;
