type ServiceBodyProps = {
  text: string;
};

export function ServiceBody({ text }: ServiceBodyProps) {
  const paragraphs = text.trim().split(/\n\n+/);
  return (
    <div className="space-y-4 text-base leading-relaxed text-slate-700">
      {paragraphs.map((p, i) => (
        <p key={i}>{p.trim()}</p>
      ))}
    </div>
  );
}
