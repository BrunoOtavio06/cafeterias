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
      <rect x="8" y="20" width="48" height="26" rx="9" fill={A} />
      <path d="M20 21v24M44 21v24" />
      <rect x="28" y="28" width="8" height="10" rx="1.5" fill="currentColor" />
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
      <path d="M32 8c5 9 19 19 19 32a19 15 0 0 1-38 0c0-13 14-23 19-32z" fill={A} />
      <path d="M25 34h.01M38 31h.01M31 43h.01M42 44h.01M22 46h.01" strokeWidth={4} />
    </>
  ),
  sanduiche: (
    <>
      <path d="M13 31a9 9 0 0 1 5-17h28a9 9 0 0 1 5 17v21H13z" fill={A} />
      <path d="M13 38h38" />
      <path d="M21 38v6a2.5 2.5 0 0 0 5 0v-6M36 38v9a2.5 2.5 0 0 0 5 0v-9" fill="#fff" />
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
      <path d="M10 28l10-10h34v26L44 54H10z" fill={A} />
      <path d="M10 28h34v26M44 28l10-10" />
      <path d="M15 23c3-2 5 2 8 0s5 2 8 0 5 2 8 0" />
    </>
  ),
  choux: (
    <>
      <path d="M9 39c0-13 10.5-21 23-21s23 8 23 21z" fill={A} />
      <path d="M9 39c4 4 8-1 11.5 2.5S28 38 32 41.5s8-3 11.5 0S51 37 55 39" />
      <path d="M11 44h42l-3 9H14z" fill={A} />
    </>
  ),
  cannoli: (
    <g transform="rotate(-28 32 32)">
      <rect x="13" y="23" width="38" height="18" rx="6" fill={A} />
      <ellipse cx="11" cy="32" rx="5" ry="9" fill="#fff" />
      <ellipse cx="53" cy="32" rx="5" ry="9" fill="#fff" />
      <path d="M24 24v16M32 24v16M40 24v16" />
    </g>
  ),
  empanada: (
    <>
      <path d="M7 44a25 23 0 0 1 50 0z" fill={A} />
      <path d="M12 41a20 18 0 0 1 40 0" strokeDasharray="1 6" />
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
