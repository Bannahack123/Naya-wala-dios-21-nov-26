export interface MasterProduct {
  sn: number;
  name: string;
  pack?: string;
  pts: number;
  ptr: number;
  mrp?: number;
  keywords: string[];
}

export const BUILTIN_MASTER_PRODUCTS: MasterProduct[] = [
  { sn: 1, name: "CALGYM 60K CAPS", pack: "1x4", pts: 90.16, ptr: 100.18, keywords: ["CALGYM 60K", "CALGYM-60K", "CALGYM 60 K", "CALGYM 60"] },
  { sn: 2, name: "CALGYM TAB", pack: "1x10", pts: 81.78, ptr: 90.86, keywords: ["CALGYM TAB", "CALGYM"] },
  { sn: 3, name: "CILDIOS 10 TAB", pack: "1x10", pts: 77.08, ptr: 94.21, keywords: ["CILDIOS 10", "CILDIOS-10", "CILDIOS 10 S"] },
  { sn: 4, name: "CILDIOS 20 TAB", pack: "1X10", pts: 94.29, ptr: 104.76, keywords: ["CILDIOS 20", "CILDIOS-20", "CILDIOS 20 TAB"] },
  { sn: 5, name: "CITICURE 500 TAB", pack: "1x10", pts: 505.60, ptr: 599.24, keywords: ["CITICURE 500", "CITICURE-500"] },
  { sn: 6, name: "CITICURE PLUS TAB", pack: "1x10", pts: 517.28, ptr: 614.86, keywords: ["CITICURE PLUS"] },
  { sn: 7, name: "DIOFLAM TAB", pack: "1x10", pts: 41.72, ptr: 46.35, keywords: ["DIOFLAM"] },
  { sn: 8, name: "DIOMILIN NT TABLET", pack: "1x15", pts: 138.36, ptr: 169.10, keywords: ["DIOMILIN NT", "DIOMILIN-NT"] },
  { sn: 9, name: "DIOSGLT 10 TAB", pack: "5x2x15", pts: 145.84, ptr: 162.05, keywords: ["DIOSGLT 10", "DIOSGLT-10", "DIOSGLT"] },
  { sn: 10, name: "DIOZAM 10 TAB", pack: "1x10", pts: 60.75, ptr: 67.50, keywords: ["DIOZAM 10", "DIOZAM-10"] },
  { sn: 11, name: "DIOZAM 5 TAB", pack: "1x10", pts: 35.03, ptr: 38.93, keywords: ["DIOZAM 5", "DIOZAM-5"] },
  { sn: 12, name: "ESIPRAM 10MG TAB", pack: "1x10", pts: 65.46, ptr: 73.14, keywords: ["ESIPRAM 10", "ESIPRAM 10MG", "ESIPRAM 10 MG"] },
  { sn: 13, name: "ESIPRAM PLUS TAB", pack: "1x10", pts: 105.39, ptr: 117.10, keywords: ["ESIPRAM PLUS"] },
  { sn: 14, name: "FITJEE CAPS", pack: "1x10", pts: 105.16, ptr: 116.85, keywords: ["FITJEE CAPS", "FITJEE CAP"] },
  { sn: 15, name: "FITJEE CAPSULE", pack: "1x10", pts: 74.08, ptr: 116.85, keywords: ["FITJEE CAPSULE"] },
  { sn: 16, name: "FITJEE DM TABLET", pack: "1X 10", pts: 174.98, ptr: 194.42, keywords: ["FITJEE DM", "FITJEE-DM"] },
  { sn: 17, name: "FITJEE Q10 TAB", pack: "1x10", pts: 365.46, ptr: 406.06, keywords: ["FITJEE Q10", "FITJEE Q 10", "FITJEE-Q10"] },
  { sn: 18, name: "ISIRON CAPS", pack: "1x10", pts: 63.65, ptr: 70.72, keywords: ["ISIRON"] },
  { sn: 19, name: "LINAGET DM TAB", pack: "5X3X10", pts: 121.50, ptr: 148.50, keywords: ["LINAGET DM", "LINAGET-DM"] },
  { sn: 20, name: "LINAGET-5 TAB", pack: "1x10", pts: 66.47, ptr: 73.86, keywords: ["LINAGET 5", "LINAGET-5"] },
  { sn: 21, name: "LINAGET-D TAB", pack: "5X3X10", pts: 112.44, ptr: 124.93, keywords: ["LINAGET D", "LINAGET-D", "LINAGET- D"] },
  { sn: 22, name: "LINAGET-E25", pack: "10x10", pts: 77.08, ptr: 85.65, keywords: ["LINAGET E 25", "LINAGET-E25", "LINAGET-E 25", "LINAGET E25", "LINAGET E", "LINAGET-E"] },
  { sn: 23, name: "LINAGET-M-OD5/1000 TAB", pack: "1x10", pts: 91.93, ptr: 102.14, keywords: ["LINAGET M OD 5 1000", "LINAGET M OD 5/1000", "LINAGET-M-OD5/1000"] },
  { sn: 24, name: "LINAGET-M-OD5/500 TAB", pack: "1x10", pts: 76.82, ptr: 80.72, keywords: ["LINAGET M OD 500", "LINAGET M OD 5 500", "LINAGET M OD 500 TA", "LINAGET M OD", "LINAGET-M-OD5/500", "LINAGET M-OD 5/500", "LINAGET-M-OD5/500 TABS"] },
  { sn: 25, name: "LINAGET-M1000 TAB", pack: "1x10", pts: 82.93, ptr: 92.14, keywords: ["LINAGET M 1000", "LINAGET-M 1000", "LINAGET-M1000"] },
  { sn: 26, name: "LINAGET-M500 TAB", pack: "1x10", pts: 62.93, ptr: 64.96, keywords: ["LINAGET M 500", "LINAGET-M 500", "LINAGET-M500"] },
  { sn: 27, name: "METDIOS25", pack: "1X 10", pts: 31.32, ptr: 34.80, keywords: ["METDIOS 25", "METDIOS25"] },
  { sn: 28, name: "METDIOS50", pack: "1X 10", pts: 37.71, ptr: 41.90, keywords: ["METDIOS 50", "METDIOS50"] },
  { sn: 29, name: "NEUTOCID DSR CAPS", pack: "1X 10", pts: 66.12, ptr: 73.46, keywords: ["NEUTOCID DSR"] },
  { sn: 30, name: "NEUTOCID LS TAB", pack: "1x10", pts: 123.24, ptr: 136.94, keywords: ["NEUTOCID LS"] },
  { sn: 31, name: "PREMYLIN M 75 TAB", pack: "1x10", pts: 121.42, ptr: 134.91, keywords: ["PREMYLIN M 75", "PREMYLIN-M 75", "PREMYLIN M75", "PREMYLIN 75"] },
  { sn: 32, name: "PREMYLIN MSR TAB", pack: "1x10", pts: 116.68, ptr: 129.65, keywords: ["PREMYLIN MSR", "PREMYLIN-M SR", "PREMYLIN M SR", "PREMYLIN MSR TAB"] },
  { sn: 33, name: "PROSTADO D TAB", pack: "1x10", pts: 184.46, ptr: 204.95, keywords: ["PROSTADO D", "PROSTADO-D"] },
  { sn: 34, name: "PROSTADO TAB", pack: "1x10", pts: 60.23, ptr: 73.61, keywords: ["PROSTADO TAB", "PROSTADO"] },
  { sn: 35, name: "SOLEM 250 TAB", pack: "1x10", pts: 39.39, ptr: 43.76, keywords: ["SOLEM 250", "SOLEM-250"] },
  { sn: 36, name: "SOLEM 500 TAB", pack: "1x10", pts: 83.06, ptr: 92.29, keywords: ["SOLEM 500", "SOLEM-500", "SOLEM-500 TABS"] },
  { sn: 37, name: "VALROS 10 TAB", pack: "1x10", pts: 93.17, ptr: 103.52, keywords: ["VALROS 10", "VALROS-10"] },
  { sn: 38, name: "VALROS 20 TAB", pack: "1x10", pts: 139.46, ptr: 154.96, keywords: ["VALROS 20", "VALROS-20"] },
  { sn: 39, name: "VALROS 40TAB", pack: "10X3X10", pts: 185.07, ptr: 205.64, keywords: ["VALROS 40", "VALROS-40"] },
  { sn: 40, name: "VALROS ASP CAPS", pack: "1x10", pts: 52.11, ptr: 57.90, keywords: ["VALROS ASP CAP", "VALROS ASP CAPS", "VALROS ASP"] },
  { sn: 41, name: "VALROS ASP150 CAPS", pack: "1X 10", pts: 52.68, ptr: 58.54, keywords: ["VALROS ASP 150", "VALROS ASP150"] },
  { sn: 42, name: "VALROS EZ-10", pack: "10X3X10", pts: 171.36, ptr: 190.40, keywords: ["VALROS EZ 10", "VALROS-EZ-10", "VALROS-EZ 10", "VALROS EZ10", "VALROS EZ"] },
  { sn: 43, name: "VALROS EZ-20", pack: "10X3X10", pts: 171.36, ptr: 190.40, keywords: ["VALROS EZ 20", "VALROS-EZ-20", "VALROS-EZ 20", "VALROS EZ20"] },
  { sn: 44, name: "VALROS EZ-40", pack: "10X3X10", pts: 171.36, ptr: 190.40, keywords: ["VALROS EZ 40", "VALROS-EZ-40", "VALROS-EZ 40", "VALROS EZ40"] },
  { sn: 45, name: "VALROS F TAB", pack: "1x10", pts: 115.90, ptr: 128.78, keywords: ["VALROS F TAB", "VALROS-F TAB", "VALROS F"] },
  { sn: 46, name: "VALROS GOLD 10 CAPS", pack: "1x10", pts: 108.20, ptr: 120.22, keywords: ["VALROS GOLD 10", "VALROS GOLD10", "VALROS GOLD CAP", "VALROS GOLD"] },
  { sn: 47, name: "VALROS GOLD 20 CAPS", pack: "1x10", pts: 108.20, ptr: 131.81, keywords: ["VALROS GOLD 20", "VALROS GOLD20"] },
  { sn: 48, name: "VALROS-F20 TAB", pack: "1X 10", pts: 250.07, ptr: 277.86, keywords: ["VALROS F 20", "VALROS-F 20", "VALROS-F20", "VALROS F20"] },
  { sn: 49, name: "VIDGLIT M FOTRE TAB", pack: "1x10", pts: 110.80, ptr: 123.11, keywords: ["VIDGLIT M FORTE", "VIDGLIT M FOTRE", "VIDGLIT-M FORTE", "VIDGLIT FORTE", "VIDGLIT FOTRE", "VIDGLIT M FORTE TAB"] },
  { sn: 50, name: "VIDGLIT M TAB", pack: "1x10", pts: 98.82, ptr: 109.80, keywords: ["VIDGLIT M TAB", "VIDGLIT-M", "VIDGLIT M"] },
  { sn: 51, name: "VIDGLIT TAB", pack: "1x10", pts: 74.35, ptr: 82.61, keywords: ["VIDGLIT 20", "VIDGLIT TAB", "VIDGLIT"] },
  { sn: 52, name: "VIDMET G 80 TAB", pack: "1x10", pts: 81.68, ptr: 99.81, keywords: ["VIDMET G 80", "VIDMET-G 80", "VIDMET G80"] },
  { sn: 53, name: "VIDMET SR 1000MG TAB", pack: "1x10", pts: 27.40, ptr: 30.45, keywords: ["VIDMET SR 1000", "VIDMET-SR 1000", "VIDMET SR 1GM", "VIDMET SR 1GM TAB"] },
  { sn: 54, name: "VIDMET SR 500MG TAB", pack: "1x10", pts: 13.19, ptr: 14.65, keywords: ["VIDMET SR 500", "VIDMET-SR 500", "VIDMET SR500"] },
  { sn: 55, name: "VINTEL 20 TAB", pack: "1X 10", pts: 26.37, ptr: 29.30, keywords: ["VINTEL 20", "VINTEL-20"] },
  { sn: 56, name: "VINTEL 40 TAB", pack: "1x15", pts: 73.00, ptr: 81.11, keywords: ["VINTEL 40 TAB", "VINTEL-40 TAB", "VINTEL 40 TABS NEW", "VINTEL 40 TAB NEW", "VINTEL 40"] },
  { sn: 57, name: "VINTEL 80 TAB", pack: "1x10", pts: 72.35, ptr: 80.39, keywords: ["VINTEL 80", "VINTEL-80"] },
  { sn: 58, name: "VINTEL AM40 TAB", pack: "1x15", pts: 103.84, ptr: 115.38, keywords: ["VINTEL AM 40", "VINTEL 40 AM", "VINTEL-40AM", "VINTEL AM40", "VINTEL-40 AM"] },
  { sn: 59, name: "VINTEL CD TAB", pack: "1x10", pts: 62.93, ptr: 69.93, keywords: ["VINTEL CD", "VINTEL-CD"] },
  { sn: 60, name: "VINTEL CT TAB", pack: "1x10", pts: 80.90, ptr: 89.89, keywords: ["VINTEL CT", "VINTEL-CT"] },
  { sn: 61, name: "VINTEL CTC 6.25 TAB", pack: "10X3X10", pts: 126.17, ptr: 140.19, keywords: ["VINTEL CTC 6.25", "VINTEL-CTC 6.25", "VINTEL-CTC6.25", "VINTEL CTC 6 25"] },
  { sn: 62, name: "VINTEL CTC TAB", pack: "1x10", pts: 126.30, ptr: 154.37, keywords: ["VINTEL CTC", "VINTEL-CTC"] },
  { sn: 63, name: "VINTEL H40 TAB", pack: "1x15", pts: 124.07, ptr: 137.85, keywords: ["VINTEL H 40", "VINTEL 40 H", "VINTEL-H-40", "VINTEL-H 40", "VINTEL 40H", "VINTEL-40H", "VINTEL H40", "VINTEL H40 TAB NEW", "VINTEL H 40 TAB NEW"] },
  { sn: 64, name: "VINTEL H80 TAB", pack: "1x10", pts: 104.78, ptr: 116.43, keywords: ["VINTEL H 80", "VINTEL-H80", "VINTEL H80"] },
  { sn: 65, name: "Vintel M25 TAB", pack: "1x10", pts: 69.23, ptr: 76.92, keywords: ["VINTEL M 25", "VINTEL M25", "VINTEL-M25"] },
  { sn: 66, name: "Vintel M50 TAB", pack: "1x10", pts: 76.15, ptr: 84.61, keywords: ["VINTEL M 50", "VINTEL M50", "VINTEL-M50"] },
  { sn: 67, name: "VINVES-100 TAB", pack: "1X14", pts: 304.72, ptr: 338.58, keywords: ["VINVES 100", "VINVES-100"] },
  { sn: 68, name: "VINVES-50 TAB", pack: "1X14", pts: 178.72, ptr: 198.58, keywords: ["VINVES 50", "VINVES-50", "VINVSE-50", "VINVSE 50"] },
  { sn: 69, name: "XILDA 50 TAB", pack: "5x2x15", pts: 85.99, ptr: 95.54, keywords: ["XILDA 50", "XILDA-50", "XILDA TAB"] },
  { sn: 70, name: "XILDA M 1000 TAB", pack: "5x2x15", pts: 78.17, ptr: 86.86, keywords: ["XILDA M 1000", "XILDA-M1000", "XILDA M 1000 TAB"] },
  { sn: 71, name: "XILDA M 500 TAB", pack: "5x2x15", pts: 85.99, ptr: 95.54, keywords: ["XILDA M 500", "XILDA-M 500", "XILDA M TAB", "XILDA M"] },
  { sn: 72, name: "XILDA P TAB", pack: "1x10", pts: 82.93, ptr: 92.14, keywords: ["XILDA P", "XILDA-P"] },
  { sn: 73, name: "ZIRON CAPS", pack: "1x10", pts: 18.64, ptr: 20.72, keywords: ["ZIRON"] },
  { sn: 74, name: "SILTADO D", pack: "1X 10", pts: 274.22, ptr: 304.69, keywords: ["SILTADO D", "SILTADO-D", "SILTADO D TAB"] },
  { sn: 75, name: "SILTADO-8", pack: "1X 10", pts: 205.65, ptr: 228.50, keywords: ["SILTADO-8", "SILTADO 8", "SILTADO8"] },
  { sn: 76, name: "CLOPAGET-A150", pack: "10x10", pts: 52.37, ptr: 58.19, keywords: ["CLOPAGET-A150", "CLOPAGET A 150", "CLOPAGET A150", "CLOPAGET 150"] },
  { sn: 77, name: "CLOPAGET-A75", pack: "10x10", pts: 49.14, ptr: 54.60, keywords: ["CLOPAGET-A75", "CLOPAGET A 75", "CLOPAGET A75", "CLOPAGET 75"] }
];

export const CUSTOM_PRODUCTS_STORAGE_KEY = 'dios_custom_master_products_v1';
export const CUSTOM_ALIASES_STORAGE_KEY = 'dios_custom_product_aliases_v1';
export const CUSTOM_MASTER_CLOUD_KEY = 'master/custom_products';

export interface CustomAliasMap {
  [aliasKey: string]: number; // normalized rawName -> target sn
}

function loadCustomProductsFromStorage(): MasterProduct[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CUSTOM_PRODUCTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

export function getCustomProductAliases(): CustomAliasMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(CUSTOM_ALIASES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (e) {
    return {};
  }
}

export function getCustomMasterProducts(): MasterProduct[] {
  return loadCustomProductsFromStorage();
}

export const MASTER_PRODUCTS: MasterProduct[] = [...BUILTIN_MASTER_PRODUCTS];

function refreshMasterProductsInPlace(customList: MasterProduct[]) {
  const seen = new Set(BUILTIN_MASTER_PRODUCTS.map(p => p.sn));
  MASTER_PRODUCTS.length = 0;
  BUILTIN_MASTER_PRODUCTS.forEach(p => MASTER_PRODUCTS.push(p));
  customList.forEach(cp => {
    if (cp && cp.name && !seen.has(cp.sn)) {
      seen.add(cp.sn);
      MASTER_PRODUCTS.push(cp);
    }
  });
}

// Hydrate immediately on load
refreshMasterProductsInPlace(loadCustomProductsFromStorage());

export function getNextCustomSn(): number {
  const maxSn = MASTER_PRODUCTS.reduce((acc, p) => Math.max(acc, p.sn), 77);
  return maxSn + 1;
}

export async function syncCustomMasterToCloud(customProducts: MasterProduct[], aliases: CustomAliasMap) {
  if (typeof window === 'undefined') return;
  try {
    await fetch('/api/cloud-storage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        key: CUSTOM_MASTER_CLOUD_KEY,
        data: { customProducts, aliases },
        device: 'iPad Safari',
        createSnapshot: false
      })
    });
  } catch (e) {}
}

export function addCustomMasterProduct(input: {
  name: string;
  pack?: string;
  pts: number;
  ptr: number;
  keywords?: string[];
}): MasterProduct {
  const existingCustom = loadCustomProductsFromStorage();
  const cleanName = input.name.trim().toUpperCase();
  const duplicate = MASTER_PRODUCTS.find(p => p.name.trim().toUpperCase() === cleanName);
  if (duplicate) return duplicate;

  const newProd: MasterProduct = {
    sn: getNextCustomSn(),
    name: cleanName,
    pack: (input.pack || '1x10').trim(),
    pts: Number(Number(input.pts || 0).toFixed(2)),
    ptr: Number(Number(input.ptr || 0).toFixed(2)),
    keywords: Array.from(new Set([cleanName, ...(input.keywords || []).map(k => k.trim().toUpperCase()).filter(Boolean)]))
  };
  const updated = [...existingCustom, newProd];
  try {
    localStorage.setItem(CUSTOM_PRODUCTS_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {}
  refreshMasterProductsInPlace(updated);
  syncCustomMasterToCloud(updated, getCustomProductAliases());
  return newProd;
}

export function addCustomProductAlias(rawName: string, targetSn: number): CustomAliasMap {
  const aliases = getCustomProductAliases();
  const normKey = rawName.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (normKey) {
    aliases[normKey] = targetSn;
    try {
      localStorage.setItem(CUSTOM_ALIASES_STORAGE_KEY, JSON.stringify(aliases));
    } catch (e) {}
    syncCustomMasterToCloud(loadCustomProductsFromStorage(), aliases);
  }
  return aliases;
}

export async function loadCustomMasterDataFromCloud(): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  try {
    const res = await fetch(`/api/cloud-storage?key=${encodeURIComponent(CUSTOM_MASTER_CLOUD_KEY)}&t=${Date.now()}&_r=${Math.random()}`, { cache: 'no-store' });
    const json = await res.json();
    if (json?.success && json?.data) {
      const cloudProds: MasterProduct[] = Array.isArray(json.data.customProducts) ? json.data.customProducts : [];
      const cloudAliases: CustomAliasMap = json.data.aliases && typeof json.data.aliases === 'object' ? json.data.aliases : {};
      const localProds = loadCustomProductsFromStorage();
      const mergedProds = [...localProds];
      const existingNames = new Set(mergedProds.map(p => p.name.toUpperCase()));
      cloudProds.forEach(cp => {
        if (cp?.name && !existingNames.has(cp.name.toUpperCase())) {
          existingNames.add(cp.name.toUpperCase());
          mergedProds.push(cp);
        }
      });
      const mergedAliases = { ...cloudAliases, ...getCustomProductAliases() };
      localStorage.setItem(CUSTOM_PRODUCTS_STORAGE_KEY, JSON.stringify(mergedProds));
      localStorage.setItem(CUSTOM_ALIASES_STORAGE_KEY, JSON.stringify(mergedAliases));
      refreshMasterProductsInPlace(mergedProds);
      return true;
    }
  } catch (e) {}
  return false;
}

