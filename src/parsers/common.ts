import * as pdfjsLib from 'pdfjs-dist';
import { MASTER_PRODUCTS, MasterProduct, getCustomProductAliases } from '../data/masterProducts';
export type { MasterProduct };

if (typeof window !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;
}

export interface UnmatchedProductItem {
  rawName: string;
  qty: number;
  closing?: number;
  value?: number;
  source: string;
  partyId: string;
}

export interface PartyParseSummary {
  partyName: string;
  fileName: string;
  itemCount: number;
  totalSales: number;
  totalClosing: number;
  items: Record<number, { sales: number; closing: number }>;
  unmatchedItems?: UnmatchedProductItem[];
}

export interface AggregatedProduct {
  sn: number;
  name: string;
  pts: number;
  netPri: number;
  netSec: number;
  closing: number;
  priValue: number;
  salesValue: number;
  closingValue: number;
  partyBreakdown: Record<string, { partyName: string; sales: number; closing: number }>;
}

export function cleanStr(s: string): string {
  return (s || '')
    .toUpperCase()
    .replace(/([A-Z])(\d)/g, '$1 $2')
    .replace(/(\d)([A-Z])/g, '$1 $2')
    .replace(/[^A-Z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normAlphaNum(s: string): string {
  return (s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function hasWord(text: string, word: string): boolean {
  const cleanW = word.replace(/[^A-Z0-9]/gi, '\\$&');
  const regex = new RegExp(`\\b${cleanW}\\b`, 'i');
  return regex.test(text);
}

function getProdBySn(sn: number): MasterProduct | null {
  return MASTER_PRODUCTS.find(p => p.sn === sn) || null;
}

export function matchMasterProduct(rawName: string): MasterProduct | null {
  if (!rawName) return null;
  const rawUpper = rawName.toUpperCase().trim();
  const normRaw = normAlphaNum(rawUpper);

  // 0. Check User-Linked Custom Aliases First
  const customAliases = getCustomProductAliases();
  if (normRaw && customAliases[normRaw]) {
    const aliasedProd = getProdBySn(customAliases[normRaw]);
    if (aliasedProd) return aliasedProd;
  }

  const c = cleanStr(rawName);

  // 1. VINTEL FAMILY (VINTEL AM40 kept unified as requested)
  if (c.includes('VINTEL')) {
    if (c.includes('6 25') || c.includes('625') || c.includes('6.25')) return getProdBySn(61); // VINTEL CTC 6.25
    if (hasWord(c, 'CTC')) return getProdBySn(62); // VINTEL CTC TAB
    if (hasWord(c, 'CT')) return getProdBySn(60); // VINTEL CT TAB
    if (hasWord(c, 'CD')) return getProdBySn(59); // VINTEL CD TAB
    if (hasWord(c, 'AM') || c.includes('AM 40') || c.includes('40 AM') || c.includes('AM40')) return getProdBySn(58); // VINTEL AM40 TAB
    if (hasWord(c, 'H') && (hasWord(c, '80') || c.includes('H 80') || c.includes('H80'))) return getProdBySn(64); // VINTEL H80 TAB
    if (hasWord(c, 'H') && (hasWord(c, '40') || c.includes('H 40') || c.includes('H40'))) return getProdBySn(63); // VINTEL H40 TAB
    if (hasWord(c, 'M') && hasWord(c, '25')) return getProdBySn(65); // Vintel M25 TAB
    if (hasWord(c, 'M') && hasWord(c, '50')) return getProdBySn(66); // Vintel M50 TAB
    if (hasWord(c, '20')) return getProdBySn(55); // VINTEL 20 TAB
    if (hasWord(c, '80')) return getProdBySn(57); // VINTEL 80 TAB
    return getProdBySn(56); // VINTEL 40 TAB
  }

  // 2. LINAGET FAMILY
  if (c.includes('LINAGET')) {
    if (c.includes('OD') && (c.includes('1000') || c.includes('5 1000') || c.includes('5/1000'))) return getProdBySn(23);
    if (c.includes('OD') || c.includes('5 500') || c.includes('5/500')) return getProdBySn(24);
    if (hasWord(c, 'DM')) return getProdBySn(19);
    if (hasWord(c, 'D')) return getProdBySn(21);
    if (hasWord(c, 'E') || c.includes('E 25') || c.includes('E25')) return getProdBySn(22);
    if (hasWord(c, 'M') && (c.includes('1000') || c.includes('1 000'))) return getProdBySn(25);
    if (hasWord(c, 'M') && c.includes('500')) return getProdBySn(26);
    return getProdBySn(20); // LINAGET-5
  }

  // 3. VIDMET FAMILY
  if (c.includes('VIDMET')) {
    if (hasWord(c, 'G') || c.includes('G 80') || c.includes('G80')) return getProdBySn(52);
    if (c.includes('1000') || c.includes('1GM') || c.includes('1 GM') || c.includes('1000MG')) return getProdBySn(53);
    if (c.includes('500') || c.includes('500MG')) return getProdBySn(54);
    return getProdBySn(54);
  }

  // 4. PREMYLIN FAMILY
  if (c.includes('PREMYLIN')) {
    if (hasWord(c, 'SR') || c.includes('MSR') || c.includes('M SR')) return getProdBySn(32);
    if (c.includes('75') || c.includes('M 75')) return getProdBySn(31);
    return getProdBySn(31);
  }

  // 5. VALROS FAMILY
  if (c.includes('VALROS')) {
    if (c.includes('EZ') && (c.includes('40') || c.includes('EZ 40'))) return getProdBySn(44);
    if (c.includes('EZ') && (c.includes('20') || c.includes('EZ 20'))) return getProdBySn(43);
    if (c.includes('EZ')) return getProdBySn(42);
    if (c.includes('GOLD') && (c.includes('20') || c.includes('GOLD 20'))) return getProdBySn(47);
    if (c.includes('GOLD')) return getProdBySn(46);
    if (c.includes('ASP') && (c.includes('150') || c.includes('ASP 150'))) return getProdBySn(41);
    if (c.includes('ASP')) return getProdBySn(40);
    if (hasWord(c, 'F') && (hasWord(c, '20') || c.includes('F 20') || c.includes('F20'))) return getProdBySn(48);
    if (hasWord(c, 'F')) return getProdBySn(45);
    if (hasWord(c, '40')) return getProdBySn(39);
    if (hasWord(c, '20')) return getProdBySn(38);
    if (hasWord(c, '10')) return getProdBySn(37);
    return getProdBySn(37);
  }

  // 6. VIDGLIT FAMILY
  if (c.includes('VIDGLIT')) {
    if (c.includes('FORTE') || c.includes('FOTRE')) return getProdBySn(49);
    if (hasWord(c, 'M')) return getProdBySn(50);
    return getProdBySn(51);
  }

  // 7. CALGYM FAMILY
  if (c.includes('CALGYM')) {
    if (c.includes('60') || c.includes('60K')) return getProdBySn(1);
    return getProdBySn(2);
  }

  // 8. XILDA FAMILY
  if (c.includes('XILDA')) {
    if (c.includes('1000') || (hasWord(c, 'M') && c.includes('1000'))) return getProdBySn(70);
    if (hasWord(c, 'M') || c.includes('500')) return getProdBySn(71);
    if (hasWord(c, 'P')) return getProdBySn(72);
    return getProdBySn(69);
  }

  // 9. VINVES FAMILY
  if (c.includes('VINVES') || c.includes('VINVSE')) {
    if (c.includes('100')) return getProdBySn(67);
    return getProdBySn(68);
  }

  // 10. SOLEM FAMILY
  if (c.includes('SOLEM')) {
    if (c.includes('250')) return getProdBySn(35);
    return getProdBySn(36);
  }

  // 11. ESIPRAM FAMILY
  if (c.includes('ESIPRAM')) {
    if (c.includes('PLUS')) return getProdBySn(13);
    return getProdBySn(12);
  }

  // 12. FITJEE FAMILY
  if (c.includes('FITJEE')) {
    if (c.includes('Q') || c.includes('Q10')) return getProdBySn(17);
    if (c.includes('DM')) return getProdBySn(16);
    if (c.includes('CAPSULE')) return getProdBySn(15);
    return getProdBySn(14);
  }

  // 13. CITICURE FAMILY
  if (c.includes('CITICURE')) {
    if (c.includes('PLUS')) return getProdBySn(6);
    return getProdBySn(5);
  }

  // 14. SILTADO FAMILY (New)
  if (c.includes('SILTADO')) {
    if (hasWord(c, 'D')) return getProdBySn(74); // SILTADO D
    if (hasWord(c, '8')) return getProdBySn(75); // SILTADO-8
    return getProdBySn(75);
  }

  // 15. CLOPAGET FAMILY (New)
  if (c.includes('CLOPAGET')) {
    if (c.includes('150')) return getProdBySn(76); // CLOPAGET-A150
    if (c.includes('75')) return getProdBySn(77); // CLOPAGET-A75
    return getProdBySn(77);
  }

  // 16. OTHERS (Strict word boundaries to avoid collision)
  if (c.includes('CILDIOS')) {
    if (c.includes('20')) return getProdBySn(4);
    return getProdBySn(3);
  }
  if (c.includes('METDIOS')) {
    if (c.includes('50')) return getProdBySn(28);
    return getProdBySn(27);
  }
  if (c.includes('DIOZAM')) {
    if (c.includes('5')) return getProdBySn(11);
    return getProdBySn(10);
  }
  if (c.includes('NEUTOCID')) {
    if (c.includes('DSR')) return getProdBySn(29);
    return getProdBySn(30);
  }
  if (c.includes('PROSTADO')) {
    if (hasWord(c, 'D')) return getProdBySn(33); // PROSTADO D TAB
    return getProdBySn(34); // PROSTADO TAB
  }

  if (c.includes('DIOFLAM')) return getProdBySn(7);
  if (c.includes('DIOMILIN')) return getProdBySn(8);
  if (c.includes('DIOSGLT')) return getProdBySn(9);
  if (c.includes('ISIRON')) return getProdBySn(18);
  if (c.includes('ZIRON')) return getProdBySn(73);

  // 17. Dynamic Custom Master Products (sn >= 78 added via Quick Add-on)
  const customProds = MASTER_PRODUCTS.filter(p => p.sn >= 78);
  for (const cp of customProds) {
    if (normRaw && normAlphaNum(cp.name) === normRaw) return cp;
    for (const kw of cp.keywords || []) {
      const nkw = normAlphaNum(kw);
      if (nkw && (normRaw === nkw || normRaw.includes(nkw) || c.includes(cleanStr(kw)))) {
        return cp;
      }
    }
  }

  return null;
}
