const products = [
  {
    id: 'sd-001',
    name: 'Gold Linked Structured Deposit',
    description: 'A structured deposit linked to the performance of gold prices, offering capital protection with potential upside.',
    currency: 'USD',
    minInvestment: 10000,
    tenor: '12 months',
    protectionRatio: '100%',
    expectedYield: '4.5% - 8.2%',
    riskLevel: 'Medium',
    termsheetUrl: {
      en: 'https://av.sc.com/cn/en/content/docs/Attachment-2.pdf',
      zh_CN: 'https://av.sc.com/cn/content/docs/Attachment-1.pdf',
    },
  },
  {
    id: 'sd-002',
    name: 'Equity Linked Structured Deposit',
    description: 'A structured deposit linked to a basket of equity indices, providing enhanced returns in stable or rising markets.',
    currency: 'USD',
    minInvestment: 25000,
    tenor: '18 months',
    protectionRatio: '95%',
    expectedYield: '6.0% - 12.5%',
    riskLevel: 'Medium-High',
    termsheetUrl: {
      en: 'https://av.sc.com/cn/en/content/docs/cn-online-trading-declaration-en.pdf',
      zh_CN: 'https://av.sc.com/cn/content/docs/cn-online-trading-declaration-cn.pdf',
    },
  },
  {
    id: 'sd-003',
    name: 'Interest Rate Structured Deposit',
    description: 'A structured deposit linked to interest rate movements, suitable for investors seeking yield enhancement.',
    currency: 'HKD',
    minInvestment: 50000,
    tenor: '24 months',
    protectionRatio: '100%',
    expectedYield: '3.8% - 5.5%',
    riskLevel: 'Low-Medium',
    termsheetUrl: {
      en: 'https://av.sc.com/cn/content/docs/personal-sensitive-information-authorization-en.pdf',
      zh_CN: 'https://av.sc.com/cn/content/docs/personal-sensitive-information-authorization-cn.pdf',
    },
  },
  {
    id: 'sd-004',
    name: 'FX Linked Structured Deposit',
    description: 'A structured deposit linked to foreign exchange rate movements between major currency pairs.',
    currency: 'USD',
    minInvestment: 15000,
    tenor: '6 months',
    protectionRatio: '100%',
    expectedYield: '5.2% - 9.0%',
    riskLevel: 'Medium',
    termsheetUrl: {
      en: 'https://av.sc.com/cn/content/docs/suitability-assessment-result-en.pdf',
      zh_CN: 'https://av.sc.com/cn/content/docs/suitability-assessment-result-cn.pdf',
    },
  },
];

export const tncUrl = {
  en: 'https://av.sc.com/cn/en/content/docs/Attachment-2.pdf',
  zh_CN: 'https://av.sc.com/cn/content/docs/Attachment-1.pdf',
};

export default products;
