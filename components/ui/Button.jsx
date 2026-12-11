const variants = {
  primary: "border-brand bg-brand text-white",
  outline: "border-brand bg-white text-brand",
  whatsapp: "border-transparent bg-[#25D366] text-white shadow-[0_4px_16px_#25d36660]",
};

const hoverVariants = {
  primary: "hover:border-brand hover:bg-white hover:text-brand",
  outline: "hover:border-brand hover:bg-brand hover:text-white",
  whatsapp: "hover:bg-[#1EBE5D]",
};

const sizes = {
  sm: "min-h-11 px-5 py-2.5 text-sm",
  md: "min-h-12 px-6 py-3 text-base",
  form: "min-h-11 px-3 py-2.5 text-sm sm:px-6 sm:text-base",
  icon: "size-14 shrink-0 p-0",
};

const shapes = {
  pill: "rounded-full",
  rounded: "rounded-[10px]",
};

// Native anchors for navigation, native buttons for actions and forms.
export default function Button({
  href,
  type = "button",
  variant = "primary",
  size = "md",
  shape = "pill",
  className = "",
  disabled = false,
  onClick,
  children,
  ...props
}) {
  const classes = [
    "inline-flex items-center justify-center gap-2 border-2 text-center font-bold leading-snug shadow-sm transition-all duration-200 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-amber-500 motion-reduce:transition-none",
    variants[variant],
    sizes[size],
    shapes[shape],
    disabled
      ? "cursor-not-allowed opacity-60"
      : `cursor-pointer hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 ${hoverVariants[variant]}`,
    className,
  ].filter(Boolean).join(" ");

  if (href != null) {
    return (
      <a
        {...props}
        className={classes}
        href={disabled ? undefined : href}
        role={disabled ? "link" : props.role}
        aria-disabled={disabled ? true : props["aria-disabled"]}
        tabIndex={disabled ? -1 : props.tabIndex}
        onClick={disabled ? undefined : onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      {...props}
      className={classes}
      type={type}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
