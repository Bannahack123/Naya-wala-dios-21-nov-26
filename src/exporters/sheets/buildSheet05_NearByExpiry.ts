import { standardTheme } from '../styles/standardTheme';
import { memoryStore } from '../../data/memoryStore';
import { MASTER_PRODUCTS } from '../../data/masterProducts';

const LEGACY_EXPIRY_ALIASES: Record<string, string> = {
  'CALGYM60KCAP': 'CALGYM60KCAPS',
  'DIOMILINNTTAB': 'DIOMILINNTTABLET',
  'FITJEECAP': 'FITJEECAPS',
  'FITJEEDMTAB': 'FITJEEDMTABLET',
  'ISIRONCAP': 'ISIRONCAPS',
  'NEUTOCIDDSRCAP': 'NEUTOCIDDSRCAPS',
  'NEUTOCIDLSCAP': 'NEUTOCIDLSTAB',
  'VALROSASPTAB': 'VALROSASPCAPS',
  'VALROSGOLD20CAP': 'VALROSGOLD20CAPS',
  'VALROSGOLD10CAP': 'VALROSGOLD10CAPS',
  'VIDGLITMFORTETAB': 'VIDGLITMFOTRETAB',
  'XILDATAB': 'XILDA50TAB',
};

function normExpiryKey(name: string): string {
  const cleaned = (name || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  return LEGACY_EXPIRY_ALIASES[cleaned] || cleaned;
}

export function buildSheet05_NearByExpiry(data?: any) {
  const hqName = data?.hqName || memoryStore.hqName || 'UDAIPUR';
  const rowsData = data?.rows || (memoryStore.expiryData ? Object.values(memoryStore.expiryData) : []);

  const dataMap = new Map<string, any>();
  if (Array.isArray(rowsData)) {
    rowsData.forEach((r: any) => {
      if (r && r.product) {
        dataMap.set(normExpiryKey(r.product), r);
      }
    });
  }

  const expiryProductsMaster = MASTER_PRODUCTS
    .filter(p => !p.name.toUpperCase().includes('CALROS'))
    .map(p => p.name);

  const wsData: any[][] = [];

  // ROW 1: Copper/Brown Banner (Cols A to F merged), Col G blank
  wsData.push([
    { v: 'DETAILS OF PRODUCTS HAVING LESS THAN 8 MONTHS EXPIRY', s: standardTheme.bannerCopper },
    { v: '', s: standardTheme.bannerCopper },
    { v: '', s: standardTheme.bannerCopper },
    { v: '', s: standardTheme.bannerCopper },
    { v: '', s: standardTheme.bannerCopper },
    { v: '', s: standardTheme.bannerCopper },
    { v: '', s: {} }
  ]);

  // ROW 2: Column Headers (Soft Peach Background)
  wsData.push([
    { v: 'S. NO', s: standardTheme.headerLightPeach },
    { v: 'PRODUCT', s: { ...standardTheme.headerLightPeach, alignment: { horizontal: 'left', vertical: 'center' } } },
    { v: 'HQ', s: standardTheme.headerLightPeach },
    { v: 'STOCKIST NAME', s: standardTheme.headerLightPeach },
    { v: 'QUANTITY', s: standardTheme.headerLightPeach },
    { v: 'MONTH OF EXPIRY', s: standardTheme.headerLightPeach },
    { v: 'PLAN OF LIQUIDATION', s: standardTheme.headerLightPeach }
  ]);

  // ROWS 3+: Master Products (excluding CALROS)
  expiryProductsMaster.forEach((prodName, idx) => {
    const sn = idx + 1;
    const item = dataMap.get(normExpiryKey(prodName)) || {};
    wsData.push([
      { v: sn, s: standardTheme.cellCenter },
      { v: prodName, s: standardTheme.cellLeft },
      { v: item.hq || (item.stockistName || item.quantity ? hqName : ''), s: standardTheme.cellCenter },
      { v: item.stockistName || '', s: standardTheme.cellCenter },
      { v: item.quantity !== undefined && item.quantity !== '' ? item.quantity : '', s: standardTheme.cellCenter },
      { v: item.monthOfExpiry || '', s: standardTheme.cellCenter },
      { v: item.planOfLiquidation || '', s: standardTheme.cellLeft }
    ]);
  });

  return {
    wsData,
    sheetName: '5_NEAR BY EXPIRY',
    merges: [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 5 } } // Merge Row 1 Cols A to F
    ],
    cols: [
      { wch: 6 },  // S. NO
      { wch: 26 }, // PRODUCT
      { wch: 10 }, // HQ
      { wch: 20 }, // STOCKIST NAME
      { wch: 12 }, // QUANTITY
      { wch: 18 }, // MONTH OF EXPIRY
      { wch: 26 }  // PLAN OF LIQUIDATION
    ]
  };
}
