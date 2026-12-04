const criterios = [
  { chave: "sabor", nome: "Sabor" },
  { chave: "valor", nome: "Valor" },
  { chave: "aparencia", nome: "Aparência" },
];

const meses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
  "agosto", "setembro", "outubro", "novembro", "dezembro"];

const nota = (n) => n.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const media = (lista) => lista.reduce((a, b) => a + b, 0) / lista.length;

function lerData(iso) {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return { ano, mes: mes - 1, dia };
}

// "4 de setembro" ou "14 e 18 de setembro"
function formatarVisitas(datas) {
  const unicas = [...new Set(datas)].sort().map(lerData);
  const porMes = [];
  for (const d of unicas) {
    const ultimo = porMes[porMes.length - 1];
    if (ultimo && ultimo.mes === d.mes && ultimo.ano === d.ano) ultimo.dias.push(d.dia);
    else porMes.push({ mes: d.mes, ano: d.ano, dias: [d.dia] });
  }
  const juntar = (partes) => partes.length > 1
    ? partes.slice(0, -1).join(", ") + " e " + partes[partes.length - 1]
    : partes[0];
  return juntar(porMes.map((g) => `${juntar(g.dias)} de ${meses[g.mes]}`));
}

function montarRanking() {
  const lista = cafeterias.map((c) => {
    const provados = itens.filter((i) => i.cafeteria === c.nome);
    const medias = Object.fromEntries(criterios.map(({ chave }) => [chave, media(provados.map((i) => i[chave]))]));
    const total = criterios.reduce((soma, { chave }) => soma + medias[chave], 0);
    return { ...c, provados, medias, total, visitas: provados.map((i) => i.data) };
  }).filter((c) => c.provados.length > 0);

  const primeiraVisita = (c) => [...c.visitas].sort()[0];
  lista.sort((a, b) => b.total - a.total || primeiraVisita(a).localeCompare(primeiraVisita(b)));

  // Empates dividem a posição: 1, 2, 3, 4, 5, 5, 7...
  const chaveTotal = (c) => Math.round(c.total * 1000);
  lista.forEach((c, i) => {
    c.posicao = i > 0 && chaveTotal(c) === chaveTotal(lista[i - 1]) ? lista[i - 1].posicao : i + 1;
  });
  return lista;
}

function el(tag, classe, texto) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto !== undefined) e.textContent = texto;
  return e;
}

function desenhar() {
  const lista = montarRanking();
  const ol = document.getElementById("ranking");

  lista.forEach((c, i) => {
    const li = el("li", "cafe");
    li.style.setProperty("--ordem", i);
    const idDetalhe = `detalhe-${i}`;

    const botao = el("button", "linha");
    botao.type = "button";
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-controls", idDetalhe);

    botao.append(el("span", "pos", String(c.posicao)), el("span", "nome", c.nome));

    const notas = el("span", "notas");
    for (const { chave, nome } of criterios) {
      const n = el("span", "nota");
      const topo = el("span", "nota-topo");
      topo.append(el("span", "rotulo", nome), el("span", "valor", nota(c.medias[chave])));
      const barra = el("span", "barra");
      const preenchido = el("i");
      preenchido.style.setProperty("--v", c.medias[chave] / 10);
      barra.append(preenchido);
      n.append(topo, barra);
      notas.append(n);
    }
    botao.append(notas);

    const total = el("span", "total", nota(c.total));
    total.append(el("small", null, "/30"));
    botao.append(total);

    const detalhe = el("div", "detalhe");
    detalhe.id = idDetalhe;
    const dentro = el("div", "detalhe-dentro");

    const tabela = el("table", "itens");
    const cab = el("tr");
    cab.append(el("th", null, "O que provei"));
    criterios.forEach(({ nome }) => cab.append(el("th", "num", nome)));
    const thead = el("thead");
    thead.append(cab);
    const tbody = el("tbody");
    for (const item of c.provados) {
      const tr = el("tr");
      tr.append(el("td", null, item.item));
      criterios.forEach(({ chave }) => tr.append(el("td", "num", nota(item[chave]))));
      tbody.append(tr);
    }
    tabela.append(thead, tbody);

    const rodape = el("p", "detalhe-rodape");
    rodape.append(el("span", null, `Visitei em ${formatarVisitas(c.visitas)}.`));
    const link = el("a", "mapa", "Abrir no Google Maps");
    link.href = c.mapa;
    link.target = "_blank";
    link.rel = "noopener";
    rodape.append(link);

    dentro.append(tabela, rodape);
    detalhe.append(dentro);

    botao.addEventListener("click", () => {
      const aberto = botao.getAttribute("aria-expanded") === "true";
      botao.setAttribute("aria-expanded", String(!aberto));
      li.classList.toggle("aberto", !aberto);
    });

    li.append(botao, detalhe);
    ol.append(li);
  });

  const ultima = itens.map((i) => i.data).sort().at(-1);
  if (ultima) {
    const d = lerData(ultima);
    document.getElementById("rodape").textContent =
      `${lista.length} cafeterias. Última visita em ${d.dia} de ${meses[d.mes]} de ${d.ano}.`;
  }
}

desenhar();
