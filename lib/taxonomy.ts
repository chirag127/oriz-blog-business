// Business hub taxonomy (grill rounds 20 and 21, blog16/taxonomy.md). Category and subcategory slugs are URL
// segments under /blog/business/, so renaming one breaks its listing URL. Post URLs never use them.

export interface Subcategory {
  readonly slug: string;
  readonly title: string;
}

export interface Category {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly subcategories: readonly Subcategory[];
}

function sub(slug: string, title: string): Subcategory {
  return { slug, title };
}

export const CATEGORIES: readonly Category[] = [
  {
    slug: 'gst',
    title: 'GST',
    description:
      'GST for sellers and service providers: registration, rates, returns, input tax credit, composition, reverse charge, notices and exports.',
    subcategories: [
      sub('registration', 'Registration'),
      sub('rates-hsn', 'Rates and HSN'),
      sub('returns', 'Returns'),
      sub('input-tax-credit', 'Input tax credit'),
      sub('composition-scheme', 'Composition scheme'),
      sub('reverse-charge', 'Reverse charge'),
      sub('notices-appeals', 'Notices and appeals'),
      sub('exports-lut', 'Exports and LUT'),
    ],
  },
  {
    slug: 'invoicing-payments',
    title: 'Invoicing and payments',
    description:
      'Tax invoices, e-invoicing, e-way bills, payment gateways, foreign clients and late payments.',
    subcategories: [
      sub('tax-invoice', 'Tax invoice'),
      sub('e-invoice', 'E-invoice'),
      sub('e-way-bill', 'E-way bill'),
      sub('credit-debit-notes', 'Credit and debit notes'),
      sub('upi-payment-gateways', 'UPI and payment gateways'),
      sub('foreign-client-payments', 'Foreign client payments'),
      sub('late-payments-treds', 'Late payments and TReDS'),
    ],
  },
  {
    slug: 'setup-compliance',
    title: 'Setup and compliance',
    description:
      'Starting and running a business: entity choice, Udyam, licences, presumptive tax, TDS, ROC, books and payroll.',
    subcategories: [
      sub('choosing-entity', 'Choosing an entity'),
      sub('udyam-msme', 'Udyam and MSME'),
      sub('licences-registrations', 'Licences and registrations'),
      sub('presumptive-tax', 'Presumptive tax'),
      sub('tds-for-business', 'TDS for business'),
      sub('roc-compliance', 'ROC compliance'),
      sub('bookkeeping', 'Bookkeeping'),
      sub('hiring-payroll', 'Hiring and payroll'),
    ],
  },
  {
    slug: 'loans-schemes',
    title: 'Loans and schemes',
    description: 'MSME loans, government schemes, business credit cards, GeM tenders and working capital.',
    subcategories: [
      sub('mudra-loans', 'MUDRA loans'),
      sub('cgtmse-pmegp', 'CGTMSE and PMEGP'),
      sub('state-msme-schemes', 'State MSME schemes'),
      sub('business-credit-cards', 'Business credit cards'),
      sub('gem-tenders', 'GeM and tenders'),
      sub('working-capital', 'Working capital'),
    ],
  },
  {
    slug: 'selling-online',
    title: 'Selling online',
    description:
      'Ecommerce, marketplaces and D2C: Amazon, Flipkart, Meesho, ONDC, listings, labelling and exports.',
    subcategories: [
      sub('amazon-flipkart-meesho', 'Amazon, Flipkart and Meesho'),
      sub('ondc', 'ONDC'),
      sub('d2c-website', 'D2C website'),
      sub('product-listings-photos', 'Product listings and photos'),
      sub('ecommerce-compliance', 'Ecommerce compliance'),
      sub('fssai-bis-labelling', 'FSSAI, BIS and labelling'),
      sub('ecommerce-exports', 'Ecommerce exports'),
      sub('cross-border-d2c', 'Cross-border D2C'),
    ],
  },
  {
    slug: 'startups',
    title: 'Startups',
    description:
      'Founding, funding and ESOPs: DPIIT recognition, incorporation, fundraising, cap tables, IP and global SaaS.',
    subcategories: [
      sub('dpiit-recognition', 'DPIIT recognition'),
      sub('incorporation-founders', 'Incorporation and founders'),
      sub('fundraising', 'Fundraising'),
      sub('esop-cap-table', 'ESOPs and cap table'),
      sub('startup-tax-benefits', 'Startup tax benefits'),
      sub('global-saas', 'Global SaaS'),
      sub('ip-patents-trademarks', 'IP, patents and trademarks'),
      sub('data-protection', 'Data protection'),
    ],
  },
  {
    slug: 'marketing',
    title: 'Marketing',
    description:
      'Marketing for small teams: SEO, local SEO, ads, email, WhatsApp, analytics and unit economics.',
    subcategories: [
      sub('seo-ai-search', 'SEO and AI search'),
      sub('local-seo', 'Local SEO'),
      sub('paid-ads', 'Paid ads'),
      sub('email-sms', 'Email and SMS'),
      sub('whatsapp-business', 'WhatsApp Business'),
      sub('analytics-utm', 'Analytics and UTM'),
      sub('ad-creatives', 'Ad creatives'),
      sub('unit-economics', 'Unit economics'),
    ],
  },
  {
    slug: 'creators',
    title: 'Creators',
    description:
      'Creator economy: income, tax, brand deals, disclosure rules, digital products, newsletters and copyright.',
    subcategories: [
      sub('creator-tax-gst', 'Creator tax and GST'),
      sub('youtube-monetisation', 'YouTube monetisation'),
      sub('instagram-short-video', 'Instagram and short video'),
      sub('brand-deals-contracts', 'Brand deals and contracts'),
      sub('disclosure-ai-labels', 'Disclosure and AI labels'),
      sub('digital-products-courses', 'Digital products and courses'),
      sub('newsletters-communities', 'Newsletters and communities'),
      sub('copyright-music', 'Copyright and music'),
    ],
  },
];

export function findCategory(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function findSubcategory(categorySlug: string, subSlug: string): Subcategory | undefined {
  return findCategory(categorySlug)?.subcategories.find((item) => item.slug === subSlug);
}
