// Cinco estrelas no estilo dos ícones, com preenchimento proporcional à nota (de 0 a 5).

const ESTRELA = "M32 7.5L39.3 24.4L57.7 26.2L43.9 38.4L47.9 56.3L32 47L16.1 56.3L20.1 38.4L6.3 26.2L24.7 24.4Z";
const BRILHO = "M21.5 30.5l7-1.2 2.6-6.2";
const LADO = 64;

export function Estrelas({ valor, id }: { valor: number; id: string }) {
  const preenchido = Math.max(0, Math.min(5, valor)) * LADO;
  const em = (filho: (i: number) => React.ReactNode) =>
    [0, 1, 2, 3, 4].map((i) => (
      <g key={i} transform={`translate(${i * LADO} 0)`}>
        {filho(i)}
      </g>
    ));

  return (
    <svg className="estrelas" viewBox={`0 0 ${LADO * 5} ${LADO}`} aria-hidden="true">
      <defs>
        <clipPath id={id}>
          <rect width={preenchido} height={LADO} />
        </clipPath>
      </defs>
      {/* vazias */}
      <g fill="var(--acento-claro)">{em(() => <path d={ESTRELA} />)}</g>
      {/* cheias, cortadas na nota */}
      <g clipPath={`url(#${id})`}>
        {em(() => (
          <>
            <path d={ESTRELA} fill="var(--acento)" />
            <path d={BRILHO} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
          </>
        ))}
      </g>
      {/* contorno */}
      <g fill="none" stroke="currentColor" strokeWidth={4.5} strokeLinejoin="round">
        {em(() => <path d={ESTRELA} />)}
      </g>
    </svg>
  );
}
