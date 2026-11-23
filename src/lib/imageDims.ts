/**
 * Intrinsic dimensions for every static image in /public.
 * Spread onto <img> tags as {...imgDims(src)} so the browser can reserve
 * space before the image loads (prevents cumulative layout shift / CLS).
 */

type Dims = { width: number; height: number };

const IMAGE_DIMS: Record<string, Dims> = {
  // Page / section imagery (WebP)
  '/assets/about.webp': { width: 1920, height: 1280 },
  '/assets/about_factory.webp': { width: 1200, height: 896 },
  '/assets/clients.webp': { width: 1920, height: 1439 },
  '/assets/demolition.webp': { width: 1376, height: 768 },
  '/assets/fab_01.webp': { width: 1920, height: 1280 },
  '/assets/fab_02.webp': { width: 1920, height: 3410 },
  '/assets/fab_03.webp': { width: 1920, height: 1280 },
  '/assets/fab_04.webp': { width: 1920, height: 2880 },
  '/assets/home_02.webp': { width: 1920, height: 1280 },
  '/assets/home_access_1.webp': { width: 1920, height: 1281 },
  '/assets/home_corporate_1.webp': { width: 1920, height: 1280 },
  '/assets/home_recovery_1.webp': { width: 1920, height: 1279 },
  '/assets/home_supply_1.webp': { width: 1920, height: 1282 },
  '/assets/industrial_hero.webp': { width: 1376, height: 768 },
  '/assets/industrial_project.webp': { width: 1376, height: 768 },
  '/assets/industries.webp': { width: 1920, height: 1282 },
  '/assets/peb_construction.webp': { width: 1376, height: 768 },
  '/assets/pexels_steel_structure.webp': { width: 1376, height: 768 },
  '/assets/pexels_warehouse.webp': { width: 1376, height: 768 },
  '/assets/pexels_welding.webp': { width: 1376, height: 768 },
  '/assets/quote.webp': { width: 1920, height: 2560 },
  '/assets/scaffolding.webp': { width: 1376, height: 768 },
  '/assets/scaffolding_01.webp': { width: 899, height: 1600 },
  '/assets/scaffolding_02.webp': { width: 600, height: 900 },
  '/assets/scaffolding_03.webp': { width: 736, height: 1308 },
  '/assets/scaffolding_04.webp': { width: 625, height: 833 },
  '/assets/scrap_01.webp': { width: 1920, height: 1280 },
  '/assets/scrap_02.webp': { width: 1920, height: 1624 },
  '/assets/scrap_03.webp': { width: 1920, height: 1280 },
  '/assets/scrap_04.webp': { width: 1920, height: 1280 },
  '/assets/steel_01.webp': { width: 1920, height: 1281 },
  '/assets/steel_02.webp': { width: 1920, height: 1317 },
  '/assets/steel_03.webp': { width: 1920, height: 2560 },
  '/assets/steel_04.webp': { width: 1920, height: 1277 },

  // Scrap procurement hero slideshow (converted from supplied site photos)
  '/assets/scrap_hero_1.webp': { width: 1200, height: 1600 },
  '/assets/scrap_hero_2.webp': { width: 1200, height: 1600 },
  '/assets/scrap_hero_3.webp': { width: 720, height: 960 },
  '/assets/scrap_hero_4.webp': { width: 736, height: 981 },
  '/assets/scrap_hero_5.webp': { width: 960, height: 1280 },

  // Brand logo (header / footer)
  '/ironex-logo.png': { width: 2126, height: 740 },

  // Client logos
  '/logos/allcargo.png': { width: 1459, height: 667 },
  '/logos/bpcl.png': { width: 1540, height: 1916 },
  '/logos/jnpt.png': { width: 753, height: 753 },
  '/logos/jsw.png': { width: 1547, height: 486 },
  '/logos/lnt.png': { width: 1551, height: 288 },
  '/logos/lodha.png': { width: 1577, height: 209 },
  '/logos/ongc.png': { width: 1500, height: 1500 },
  '/logos/runwal.png': { width: 1200, height: 630 },
  '/logos/reliance.svg': { width: 2560, height: 1772 },
  '/logos/tata.svg': { width: 451, height: 414 },
};

/** Returns intrinsic width/height for a known image path, or {} if unknown. */
export function imgDims(src: string): Dims | Record<string, never> {
  return IMAGE_DIMS[src] ?? {};
}
