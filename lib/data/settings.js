import { getAdminDb, isFirebaseAdminConfigured } from "../firebaseAdmin";
import { MOCK_PRODUCTS, warnMockData } from "../mockData";
import { serializeDoc } from "./serialize";

export const RECOMMENDED_MAX = 3;
export const RECOMMENDED_DEFAULT_TITLE = "RECOMMENDED";
const TITLE_MAX_LENGTH = 40;

const SETTINGS_COLLECTION = "settings";
const RECOMMENDED_DOC = "homeRecommended";

function cleanConfig(raw) {
  const title = String(raw?.title ?? "").trim().slice(0, TITLE_MAX_LENGTH) || RECOMMENDED_DEFAULT_TITLE;
  const ids = Array.isArray(raw?.productIds) ? raw.productIds.filter((id) => typeof id === "string" && id) : [];
  return { title, productIds: [...new Set(ids)].slice(0, RECOMMENDED_MAX) };
}

// { title, productIds[] } — what the admin configured.
export async function getRecommendedConfig() {
  if (!isFirebaseAdminConfigured()) {
    warnMockData("recommended products config");
    return { title: RECOMMENDED_DEFAULT_TITLE, productIds: MOCK_PRODUCTS.filter((p) => !p.isArchived).slice(0, RECOMMENDED_MAX).map((p) => p.id) };
  }

  const db = getAdminDb();
  const doc = await db.collection(SETTINGS_COLLECTION).doc(RECOMMENDED_DOC).get();
  return cleanConfig(doc.exists ? doc.data() : null);
}

export async function saveRecommendedConfig(raw) {
  const config = cleanConfig(raw);
  const db = getAdminDb();
  await db.collection(SETTINGS_COLLECTION).doc(RECOMMENDED_DOC).set(config);
  return config;
}

function firstImage(product) {
  if (product.images?.length) return product.images[0];
  const group = Object.values(product.colourImages || {}).find((urls) => urls?.length);
  return group ? group[0] : null;
}

// Minimal shape for the home page: configured order is kept, archived/missing products are skipped.
export async function getRecommendedForHome() {
  const config = await getRecommendedConfig();
  if (!config.productIds.length) return { title: config.title, products: [] };

  let found;
  if (!isFirebaseAdminConfigured()) {
    found = config.productIds.map((id) => MOCK_PRODUCTS.find((p) => p.id === id));
  } else {
    const db = getAdminDb();
    const refs = config.productIds.map((id) => db.collection("products").doc(id));
    const docs = await db.getAll(...refs);
    found = docs.map((d) => (d.exists ? serializeDoc(d) : null));
  }

  const products = found
    .filter((p) => p && !p.isArchived)
    .map((p) => ({
      id: p.id,
      name: p.name || "UNNAMED",
      price: p.price || 0,
      comparePrice: p.comparePrice || null,
      image: firstImage(p),
    }));

  return { title: config.title, products };
}
