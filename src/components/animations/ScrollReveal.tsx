interface Props { children: React.ReactNode; delay?: number; y?: number; className?: string }

export function ScrollReveal({ children, className }: Props) {
  return <div className={className}>{children}</div>;
}
