/**
 * Baremes fiscais para Portugal, Ano 2026
 * Fontes : Lei n.º 73-A/2025 (Orçamento do Estado para 2026) para os escalões de IRS ;
 * Despacho n.º 233-A/2026, de 6 de janeiro, para as tabelas de retenção na fonte (continente) ;
 * Decreto-Lei da RMMG 2026 (920 €) ; IAS 2026 = 537,13 €.
 * Até 2026-10-01 este ficheiro continha os escalões de 2024, o salário mínimo de 2025 e o IRS Jovem antigo.
 */

/* ──────────────────────────── Escalões de IRS 2026 ──────────────────────────── */

export interface EscalaoIRS {
  /** Limite superior do escalão (Infinity para o último) */
  limiteMax: number;
  /** Taxa marginal (ex: 0.125 = 12,5%) */
  taxa: number;
  /** Parcela a abater acumulada */
  parcelaAbater: number;
}

/* Taxas dos seis primeiros escalões baixadas para os rendimentos de 2026 pelo Decreto-Lei n.º 212/2026, de 4 de novembro
   (ao abrigo da Lei n.º 64-B/2026), em vigor a 5 de novembro, aplicadas na liquidação de 2026 (Circular AT n.º 5/2026).
   Limites inalterados. Antes : 12,5 / 15,7 / 21,2 / 24,1 / 31,1 / 34,9 %. Lido em 2026-11-22. */
const ESCALOES_BASE: Array<[number, number]> = [
  [8_342, 0.122],
  [12_587, 0.152],
  [17_838, 0.207],
  [23_089, 0.236],
  [29_397, 0.306],
  [43_090, 0.346],
  [46_566, 0.431],
  [86_634, 0.446],
  [Infinity, 0.48],
];
/** A parcela a abater de cada escalão resulta dos limites e das taxas : não se escreve à mão. */
const comParcela = (base: Array<[number, number]>): EscalaoIRS[] => base.reduce<EscalaoIRS[]>((acc, [limiteMax, taxa], i) => {
  const ant = acc[i - 1];
  const parcelaAbater = i === 0 ? 0 : Math.round((ant.parcelaAbater + ant.limiteMax * (taxa - ant.taxa)) * 100) / 100;
  acc.push({ limiteMax, taxa, parcelaAbater });
  return acc;
}, []);
export const ESCALOES_IRS_2026: EscalaoIRS[] = comParcela(ESCALOES_BASE);

/**
 * Escalões de 2027 PROPOSTOS : Proposta de Lei n.º 110/XVII/2.ª (Orçamento do Estado para 2027), artigo 60.º, nova redação
 * do artigo 68.º do CIRS : limites atualizados em 3,88 %, taxas de 2026. Aprovada em votação final global a 24 de novembro
 * de 2026 (RTP, relu le 2026-12-10), promulguée le 2026-12-23 (presidencia.pt, lu le 2026-12-24), pas encore lue au Diário da República. Mínimo de existência proposto (art. 70.º) : o maior entre 13 580 € e 1,5 × 14 × IAS.
 * Fonte : https://app.parlamento.pt/OE2027/HTML/OrcamentoEstado2027.html, lido em 2026-11-22.
 */
export const ESCALOES_IRS_2027_PROPOSTA: EscalaoIRS[] = comParcela([
  [8_666, 0.122],
  [13_075, 0.152],
  [18_530, 0.207],
  [23_985, 0.236],
  [30_538, 0.306],
  [44_762, 0.346],
  [48_373, 0.431],
  [89_995, 0.446],
  [Infinity, 0.48],
]);
export const MINIMO_EXISTENCIA_2027_PROPOSTA = 13_580;

/* ────────────────────────── Segurança Social (TSU) ─────────────────────────── */

/** Taxa contributiva do trabalhador (regime geral) */
export const TSU_TRABALHADOR = 0.11;

/** Taxa contributiva da entidade empregadora (regime geral) */
export const TSU_EMPREGADOR = 0.2375;

/* ──────────────────────────── Deduções e valores ────────────────────────────── */

/** Indexante dos Apoios Sociais 2026 */
export const IAS_2026 = 537.13;

/** Dedução específica (rendimentos categoria A) : 8,54 × IAS */
export const DEDUCAO_ESPECIFICA = Math.round(8.54 * IAS_2026 * 100) / 100;

/** Dedução das despesas gerais familiares, por sujeito passivo (limite) */
export const DEDUCAO_FAMILIAR_POR_PESSOA = 250;

/**
 * Dedução de rendas de habitação permanente (CIRS art. 78.º-E, n.º 1, al. a) : 15 % das rendas,
 * limite para os rendimentos de 2026 = 900 € (Decreto-Lei n.º 97/2026, art. 15.º, n.º 1 ; 1 000 € a
 * partir de 2027). Fonte : Portal das Finanças, CIRS art. 78.º-E, lido em 2026-10-31.
 */
export const DEDUCAO_RENDAS_2026 = 900;

/** Dedução por dependente */
export const DEDUCAO_POR_DEPENDENTE = 600;

/** Salário mínimo nacional mensal em 2026 */
export const SALARIO_MINIMO_2026 = 920;

/** Mínimo de existência 2026 : o rendimento depois de IRS não pode ficar abaixo deste valor */
export const MINIMO_EXISTENCIA_2026 = 12_880;

/** Número de meses de salário por ano (14 meses: 12 + subsídio natal + subsídio férias) */
export const MESES_ANO = 14;

/** Número de meses de vencimento base (sem subsídios) */
export const MESES_VENCIMENTO = 12;

/* ─────────────────────────── IRS Jovem (2026) ──────────────────────────────── */

export interface IrsJovemEscalao {
  ano: number;
  isencaoPercentagem: number;
  limiteIsencao: number;
}

/**
 * IRS Jovem (regime em vigor desde 2025, art. 12.º-B do CIRS) : até aos 35 anos, durante 10 anos.
 * Isenção de 100 % no 1.º ano, 75 % do 2.º ao 4.º, 50 % do 5.º ao 7.º e 25 % do 8.º ao 10.º,
 * sobre o rendimento, até 55 × IAS por ano.
 */
export const IRS_JOVEM_LIMITE = Math.round(55 * IAS_2026 * 100) / 100;
export const IRS_JOVEM_ESCALOES: IrsJovemEscalao[] = [1, 0.75, 0.75, 0.75, 0.5, 0.5, 0.5, 0.25, 0.25, 0.25].map((p, i) => ({ ano: i + 1, isencaoPercentagem: p, limiteIsencao: IRS_JOVEM_LIMITE }));

/* ──────── Tabelas de Retenção na Fonte 2026, continente (Despacho n.º 233-A/2026) ──────── */

export type EstadoCivil = "solteiro" | "casado1titular" | "casado2titulares";

/** Linha de uma tabela de retenção : limite, taxa marginal máxima e parcela a abater (valor fixo ou fórmula em R). */
export interface LinhaRetencao { limiteMax: number; taxa: number; parcela: number | { fator: number; ref: number } }

/** Tabelas I e II : mesmas linhas ; só muda a parcela adicional por dependente. */
export const TABELA_RETENCAO_I: LinhaRetencao[] = [
  { limiteMax: 920, taxa: 0, parcela: 0 },
  { limiteMax: 1_042, taxa: 0.125, parcela: { fator: 2.6, ref: 1_273.85 } },
  { limiteMax: 1_108, taxa: 0.157, parcela: { fator: 1.35, ref: 1_554.83 } },
  { limiteMax: 1_154, taxa: 0.157, parcela: 94.71 },
  { limiteMax: 1_212, taxa: 0.212, parcela: 158.18 },
  { limiteMax: 1_819, taxa: 0.241, parcela: 193.33 },
  { limiteMax: 2_119, taxa: 0.311, parcela: 320.66 },
  { limiteMax: 2_499, taxa: 0.349, parcela: 401.19 },
  { limiteMax: 3_305, taxa: 0.3836, parcela: 487.66 },
  { limiteMax: 5_547, taxa: 0.3969, parcela: 531.62 },
  { limiteMax: 20_221, taxa: 0.4495, parcela: 823.4 },
  { limiteMax: Infinity, taxa: 0.4717, parcela: 1_272.31 },
];
/** Tabela III : casado, único titular. */
export const TABELA_RETENCAO_III: LinhaRetencao[] = [
  { limiteMax: 991, taxa: 0, parcela: 0 },
  { limiteMax: 1_042, taxa: 0.125, parcela: { fator: 2.6, ref: 1_372.15 } },
  { limiteMax: 1_108, taxa: 0.125, parcela: { fator: 1.35, ref: 1_677.85 } },
  { limiteMax: 1_119, taxa: 0.125, parcela: 96.17 },
  { limiteMax: 1_432, taxa: 0.1272, parcela: 98.64 },
  { limiteMax: 1_962, taxa: 0.157, parcela: 141.32 },
  { limiteMax: 2_240, taxa: 0.1938, parcela: 213.53 },
  { limiteMax: 2_773, taxa: 0.2277, parcela: 289.47 },
  { limiteMax: 3_389, taxa: 0.257, parcela: 370.72 },
  { limiteMax: 5_965, taxa: 0.2881, parcela: 476.12 },
  { limiteMax: 20_265, taxa: 0.3843, parcela: 1_049.96 },
  { limiteMax: Infinity, taxa: 0.4717, parcela: 2_821.13 },
];
/** Parcela adicional a abater por dependente : Tabela I (casado, dois titulares), II (não casado), III (casado, único titular). */
export const PARCELA_DEPENDENTE: Record<EstadoCivil, number> = { casado2titulares: 21.43, solteiro: 34.29, casado1titular: 42.86 };

/**
 * Ajustamento excecional de novembro de 2026 (Despacho n.º 12523-A/2026, de 14 de outubro, n.os 1 a 7) :
 * rendimentos pagos entre 1 e 30 de novembro de 2026 (continente) retêm apenas 50 % do valor das tabelas
 * do Despacho n.º 233-A/2026, salvo se a remuneração mensal exceder o limite superior do penúltimo escalão
 * (retenção inalterada). Aplica-se também ao subsídio de Natal pago em novembro (n.º 5).
 * A partir de 1 de dezembro de 2026 voltam as tabelas sem ajustamento (n.º 7).
 * Fonte : Portal das Finanças, despacho-12523-a-2026.pdf, lido em 2026-10-31.
 */
export const AJUSTE_NOVEMBRO_2026 = {
  inicio: "2026-11-01",
  fim: "2026-11-30",
  fator: 0.5,
  /** Limite superior do penúltimo escalão de cada tabela. */
  limitePenultimo: { solteiro: 20_221, casado2titulares: 20_221, casado1titular: 20_265 } as Record<EstadoCivil, number>,
};

/**
 * Retenção mensal em euros : R × taxa marginal máxima − parcela a abater − parcela por dependente × n.º de dependentes.
 * Com três ou mais dependentes, a taxa marginal máxima baixa um ponto percentual. Nunca inferior a zero.
 */
export function retencaoMensal(salarioBrutoMensal: number, estadoCivil: EstadoCivil, dependentes: number): number {
  const R = Math.max(0, salarioBrutoMensal); const n = Math.max(0, Math.floor(dependentes));
  const tabela = estadoCivil === "casado1titular" ? TABELA_RETENCAO_III : TABELA_RETENCAO_I;
  const linha = tabela.find((l) => R <= l.limiteMax)!;
  if (linha.taxa === 0) return 0;
  const taxa = n >= 3 ? linha.taxa - 0.01 : linha.taxa;
  const parcela = typeof linha.parcela === "number" ? linha.parcela : linha.taxa * linha.parcela.fator * (linha.parcela.ref - R);
  const valor = R * taxa - parcela - PARCELA_DEPENDENTE[estadoCivil] * n;
  // Le Despacho n.º 233-A/2026 (n.º 3) donne la formule sans règle de troncature : arrondi au cêntimo
  // le plus proche (1 000 € : 35,99875 → 36,00 €, et non 35,99 €).
  return Math.max(0, Math.round(valor * 100) / 100);
}

/**
 * Taxa efetiva de retenção mensal (retenção ÷ remuneração), para um dado salário bruto, estado civil e n.º de dependentes.
 */
export function getTaxaRetencao(
  salarioBrutoMensal: number,
  estadoCivil: EstadoCivil,
  dependentes: number
): number {
  return salarioBrutoMensal > 0 ? retencaoMensal(salarioBrutoMensal, estadoCivil, dependentes) / salarioBrutoMensal : 0;
}
