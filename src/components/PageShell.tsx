type PageShellProps = {
  children: React.ReactNode;
  className?: string;
};

export function PageShell({ children, className = "" }: PageShellProps) {
  return (
    <div className={`mx-auto max-w-6xl px-4 py-8 pb-24 md:py-12 md:pb-28 ${className}`}>
      {children}
    </div>
  );
}
