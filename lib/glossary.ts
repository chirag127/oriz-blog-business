// Build-time glossary: the first use of each term in a post gets a native HTML popover (no JS).
// Definitions are short, plain and general. Posts carry the detail and the sources.

export interface GlossaryEntry {
  readonly id: string;
  /** Exact, case-sensitive forms that match in text. */
  readonly match: readonly string[];
  readonly term: string;
  readonly definition: string;
}

export const GLOSSARY: readonly GlossaryEntry[] = [
  {
    id: 'gst',
    match: ['GST'],
    term: 'GST (Goods and Services Tax)',
    definition:
      "India's tax on the supply of goods and services, collected at each step and credited onward.",
  },
  {
    id: 'gstin',
    match: ['GSTIN'],
    term: 'GSTIN',
    definition: 'The 15-character GST registration number given to each registered business in each state.',
  },
  {
    id: 'itc',
    match: ['ITC'],
    term: 'ITC (input tax credit)',
    definition:
      'GST paid on business purchases that a registered business can subtract from the GST it owes on sales.',
  },
  {
    id: 'lut',
    match: ['LUT'],
    term: 'LUT (Letter of Undertaking)',
    definition: 'A yearly GST filing (form RFD-11) that lets exporters supply without paying IGST up front.',
  },
  {
    id: 'hsn',
    match: ['HSN'],
    term: 'HSN code',
    definition: 'The international product classification code used on GST invoices for goods.',
  },
  {
    id: 'sac',
    match: ['SAC'],
    term: 'SAC (services accounting code)',
    definition: 'The code that classifies a service on GST invoices, like HSN does for goods.',
  },
  {
    id: 'rcm',
    match: ['RCM'],
    term: 'RCM (reverse charge)',
    definition: 'A GST rule under which the buyer, not the seller, pays the tax to the government.',
  },
  {
    id: 'qrmp',
    match: ['QRMP'],
    term: 'QRMP scheme',
    definition: 'Quarterly returns with monthly tax payment, for GST taxpayers with turnover up to ₹5 crore.',
  },
  {
    id: 'ims',
    match: ['IMS'],
    term: 'IMS (Invoice Management System)',
    definition:
      'The GST portal screen where buyers accept, reject or hold supplier invoices before claiming credit.',
  },
  {
    id: 'tds',
    match: ['TDS'],
    term: 'TDS (tax deducted at source)',
    definition:
      'Income tax that the payer deducts from a payment and deposits with the government for the payee.',
  },
  {
    id: 'tcs',
    match: ['TCS'],
    term: 'TCS (tax collected at source)',
    definition: 'Tax that a seller or platform collects on a transaction and deposits for the other party.',
  },
  {
    id: 'msme',
    match: ['MSME', 'MSMEs'],
    term: 'MSME',
    definition: 'Micro, small and medium enterprises, classified in India by investment and turnover limits.',
  },
  {
    id: 'udyam',
    match: ['Udyam'],
    term: 'Udyam registration',
    definition: 'The free online registration that gives a business its MSME status and certificate.',
  },
  {
    id: 'treds',
    match: ['TReDS'],
    term: 'TReDS',
    definition: 'RBI-regulated platforms where MSMEs sell unpaid invoices of large buyers to financiers.',
  },
  {
    id: 'mudra',
    match: ['MUDRA'],
    term: 'MUDRA loan',
    definition: 'Collateral-free loans for small non-farm businesses under the Pradhan Mantri MUDRA Yojana.',
  },
  {
    id: 'cgtmse',
    match: ['CGTMSE'],
    term: 'CGTMSE',
    definition:
      'A government trust that guarantees bank loans to micro and small enterprises so no collateral is needed.',
  },
  {
    id: 'pmegp',
    match: ['PMEGP'],
    term: 'PMEGP',
    definition: 'A government scheme that gives a capital subsidy on bank loans for new micro enterprises.',
  },
  {
    id: 'gem',
    match: ['GeM'],
    term: 'GeM (Government e-Marketplace)',
    definition: 'The online portal through which government buyers purchase goods and services from sellers.',
  },
  {
    id: 'dpiit',
    match: ['DPIIT'],
    term: 'DPIIT recognition',
    definition: 'Startup India recognition from the Department for Promotion of Industry and Internal Trade.',
  },
  {
    id: 'esop',
    match: ['ESOP', 'ESOPs'],
    term: 'ESOP',
    definition:
      'An employee stock option plan: the right for employees to buy company shares at a set price later.',
  },
  {
    id: 'fira',
    match: ['FIRA', 'FIRC'],
    term: 'FIRA / FIRC',
    definition:
      'A bank advice or certificate that proves money was received from abroad in foreign exchange.',
  },
  {
    id: 'fema',
    match: ['FEMA'],
    term: 'FEMA',
    definition:
      "The Foreign Exchange Management Act, India's law on cross-border payments and foreign exchange.",
  },
  {
    id: 'roc',
    match: ['ROC'],
    term: 'ROC (Registrar of Companies)',
    definition: 'The office under the Ministry of Corporate Affairs where companies and LLPs file returns.',
  },
  {
    id: 'llp',
    match: ['LLP', 'LLPs'],
    term: 'LLP',
    definition:
      'Limited liability partnership: partners share the business but their personal liability is limited.',
  },
  {
    id: 'ais',
    match: ['AIS'],
    term: 'AIS (Annual Information Statement)',
    definition: 'The income tax portal statement that shows income, TDS and transactions reported about you.',
  },
];

/** Finds the first glossary match in a text that has not been used yet. */
export function findTerm(
  text: string,
  used: ReadonlySet<string>,
): { entry: GlossaryEntry; index: number; length: number } | undefined {
  let best: { entry: GlossaryEntry; index: number; length: number } | undefined;
  for (const entry of GLOSSARY) {
    if (used.has(entry.id)) continue;
    for (const form of entry.match) {
      const re = new RegExp(`(?<![\\w-])${form.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`);
      const hit = re.exec(text);
      if (hit && (!best || hit.index < best.index)) best = { entry, index: hit.index, length: form.length };
    }
  }
  return best;
}

interface MdNode {
  type: string;
  value?: string;
  children?: MdNode[];
  name?: string | null;
  attributes?: { type: 'mdxJsxAttribute'; name: string; value: string }[];
}

const SKIP = new Set([
  'heading',
  'link',
  'linkReference',
  'inlineCode',
  'code',
  'mdxJsxFlowElement',
  'mdxJsxTextElement',
  'tableCell',
]);

/** remark plugin: wraps the first use of each glossary term in `<GlossaryTerm id="...">`. */
export function remarkGlossary() {
  return (tree: unknown): void => {
    const used = new Set<string>();
    const visit = (parent: MdNode): void => {
      const children = parent.children;
      if (!children) return;
      for (let i = 0; i < children.length; i += 1) {
        const node = children[i];
        if (!node) continue;
        if (node.type === 'text' && node.value) {
          const hit = findTerm(node.value, used);
          if (!hit) continue;
          used.add(hit.entry.id);
          const before = node.value.slice(0, hit.index);
          const word = node.value.slice(hit.index, hit.index + hit.length);
          const after = node.value.slice(hit.index + hit.length);
          const replacement: MdNode[] = [];
          if (before) replacement.push({ type: 'text', value: before });
          replacement.push({
            type: 'mdxJsxTextElement',
            name: 'GlossaryTerm',
            attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: hit.entry.id }],
            children: [{ type: 'text', value: word }],
          });
          if (after) replacement.push({ type: 'text', value: after });
          children.splice(i, 1, ...replacement);
          // Continue with the text after the term (it may hold more terms).
          i += before ? 1 : 0;
          continue;
        }
        if (!SKIP.has(node.type)) visit(node);
      }
    };
    visit(tree as MdNode);
  };
}

export function glossaryEntry(id: string): GlossaryEntry | undefined {
  return GLOSSARY.find((entry) => entry.id === id);
}
