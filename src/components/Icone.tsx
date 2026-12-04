// Ícones dos itens, desenhados para o site. O preenchimento usa a cor de destaque (var(--acento)).

const A = "var(--acento)";

const desenhos = {
  xicara: (
    <>
      <path d="M22 17c0-3 3-3 3-6M31 17c0-3 3-3 3-6" />
      <path d="M13 24h32v11a16 16 0 0 1-16 16h0a16 16 0 0 1-16-16z" fill={A} />
      <path d="M45 28h3a6.5 6.5 0 0 1 0 13h-4.5" />
      <path d="M7 56h44" />
    </>
  ),
  copo: (
    <>
      <path d="M35 21l6-13" />
      <path d="M19 27h26l-3.5 29h-19z" fill={A} />
      <path d="M19 27a13 9 0 0 1 26 0" fill="#fff" />
      <path d="M16 27h32M21 40h22" />
    </>
  ),
  croissant: (
    <>
      <path d="M6 42c3-15 15-24 26-24s23 9 26 24c-6-2.5-10-.5-12.5 4C41 40 36.5 37 32 37s-9 3-13.5 9C16 41.5 12 39.5 6 42z" fill={A} />
      <path d="M23 21l4.5 15M41 21l-4.5 15" />
    </>
  ),
  "pao-chocolate": (
    <>
      <rect x="5" y="28" width="9" height="10" rx="2.5" fill="currentColor" />
      <rect x="50" y="28" width="9" height="10" rx="2.5" fill="currentColor" />
      <rect x="10" y="19" width="44" height="28" rx="11" fill={A} />
      <path d="M22 20.5c-3.5 7-3.5 18 0 25M32 19.5c-3.5 7.5-3.5 19.5 0 27M42 20.5c-3.5 7-3.5 18 0 25" />
    </>
  ),
  "pao-de-queijo": (
    <>
      <circle cx="32" cy="23" r="11" fill={A} />
      <circle cx="20" cy="41" r="11" fill={A} />
      <circle cx="44" cy="41" r="11" fill={A} />
      <path d="M28 20h.01M35 25h.01M17 39h.01M23 44h.01M41 39h.01M47 44h.01" strokeWidth={4} />
    </>
  ),
  coxinha: (
    <>
      <path d="M17 56h30" />
      <path d="M32 7c2 6 8 12 13 19 4 5 6 10 6 15a19 14 0 0 1-38 0c0-5 2-10 6-15 5-7 11-13 13-19z" fill={A} />
      <path d="M25 32h.01M37 30h.01M31 39h.01M41 41h.01M22 43h.01M32 47h.01" strokeWidth={3.5} />
    </>
  ),
  sanduiche: (
    <>
      <path d="M10 30a9 9 0 0 1 3-17.5h38a9 9 0 0 1 3 17.5v21a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill={A} />
      <path d="M17 30.5a4.5 4.5 0 0 1 0-9h30a4.5 4.5 0 0 1 0 9v16H17z" fill="#fff" />
      <path d="M21 27h.01M35 25h.01M28 36h.01M41 33h.01M24 42h.01M38 42h.01" strokeWidth={3.5} />
    </>
  ),
  cookie: (
    <>
      <circle cx="32" cy="32" r="21" fill={A} />
      <path d="M24 24h.01M38 22h.01M42 36h.01M28 40h.01M33 31h.01M21 34h.01" strokeWidth={5.5} />
    </>
  ),
  brownie: (
    <>
      <rect x="9" y="22" width="46" height="32" rx="5" fill={A} />
      <path d="M9 27a5 5 0 0 1 5-5h36a5 5 0 0 1 5 5v5c-2 0-3 4-5 4s-2-5-5-5-3 7-6 7-3-6-6-6-3 4-6 4-3-6-6-6-3 5-6 5-2-4-6-4z" fill="currentColor" />
      <path d="M19 45h.01M32 47h.01M44 43h.01" strokeWidth={4} />
    </>
  ),
  choux: (
    <>
      <path d="M14 56h36" />
      <circle cx="32" cy="35" r="19" fill={A} />
      <path d="M13.5 33A19 19 0 0 1 50.5 33c-2 0-2.5 5-4.5 5s-2-7-5-7-2.5 9-5 9-2.5-7-4.5-7-2.5 6-5 6-2.5-8-5-8-2 4-4.5 4-1.5-2-3.5-2z" fill="currentColor" />
      <path d="M23 24a12 12 0 0 1 7-4" stroke="#fff" />
    </>
  ),
  cannoli: (
    <g transform="rotate(-30 32 32)">
      <path d="M17 21h30l3 3v16l-3 3H17l-3-3V24z" fill={A} />
      <path d="M23 22l-3 20M30 22l-3 20M37 22l-3 20M44 22l-3 20" strokeWidth={2.5} />
      <path d="M14 23c-8 0-10 6-10 9s2 9 10 9z" fill="#fff" />
      <path d="M50 23c8 0 10 6 10 9s-2 9-10 9z" fill="#fff" />
      <path d="M8 30h.01M10 36h.01M56 29h.01M54 35h.01" strokeWidth={3.5} />
    </g>
  ),
  empanada: (
    <>
      <path d="M7 46A4.6 4.6 0 0 1 8.5 37.4A4.6 4.6 0 0 1 12.8 29.9A4.6 4.6 0 0 1 19.5 24.3A4.6 4.6 0 0 1 27.7 21.4A4.6 4.6 0 0 1 36.3 21.4A4.6 4.6 0 0 1 44.5 24.3A4.6 4.6 0 0 1 51.2 29.9A4.6 4.6 0 0 1 55.5 37.4A4.6 4.6 0 0 1 57 46Z" fill={A} />
      <path d="M14 46a18 17 0 0 1 36 0" />
      <path d="M26 37h.01M33 34h.01M39 38h.01" strokeWidth={3.5} />
    </>
  ),
};

export type IconeChave = keyof typeof desenhos;

// Escolhe o ícone pelo nome do item. A ordem importa: a primeira regra que bater vale.
const regras: [RegExp, IconeChave][] = [
  [/frappuccino|gelad|frapp/i, "copo"],
  [/caf[eé]|cappuccino|latte|espresso|expresso|mocha|ch[aá]\b/i, "xicara"],
  [/pain au chocolat/i, "pao-chocolate"],
  [/croissant/i, "croissant"],
  [/p[aã]o de queijo/i, "pao-de-queijo"],
  [/coxinha|salgad|esfiha|kibe|quibe/i, "coxinha"],
  [/queijo quente|p[aã]o com|sandu[ií]che|misto|toast|tostad/i, "sanduiche"],
  [/cookie|biscoito/i, "cookie"],
  [/brownie|bolo/i, "brownie"],
  [/cannoli/i, "cannoli"],
  [/choux|carolina|[eé]clair|bomba/i, "choux"],
  [/empanada|pastel/i, "empanada"],
];

export function iconeDoItem(item: { item: string; icone?: IconeChave }): IconeChave {
  if (item.icone) return item.icone;
  return regras.find(([re]) => re.test(item.item))?.[1] ?? "xicara";
}

export function Icone({ nome, className = "icone" }: { nome: IconeChave; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {desenhos[nome]}
    </svg>
  );
}
