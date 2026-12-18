// Récupère des produits Amazon.fr via la Creators API au moment du build.
// Identifiants lus dans les variables d'environnement (jamais dans le code) :
//   AMAZON_CLIENT_ID, AMAZON_CLIENT_SECRET
// En cas d'absence ou d'erreur, le site se construit quand même (sans fiches produits).
import { writeFile, mkdir } from 'node:fs/promises';
import { models } from '../src/data/catalog.ts';

const OUT = new URL('../src/data/products.json', import.meta.url);
const TOKEN_URL = 'https://api.amazon.co.uk/auth/o2/token'; // région EU, identifiants v3.2
const API = 'https://creatorsapi.amazon/catalog/v1/searchItems';
const MARKETPLACE = 'www.amazon.fr';
const TAG = process.env.AMAZON_PARTNER_TAG || 'coquesnet-21';
const PER_MODEL = 6;
const RESOURCES = [
  'images.primary.large',
  'itemInfo.title',
  'itemInfo.byLineInfo',
  'offersV2.listings.price',
  'offersV2.listings.availability',
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log('[amazon]', ...a);

async function save(data) {
  await mkdir(new URL('../src/data/', import.meta.url), { recursive: true });
  await writeFile(OUT, JSON.stringify(data, null, 2));
}

async function getToken(id, secret) {
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      grant_type: 'client_credentials',
      client_id: id,
      client_secret: secret,
      scope: 'creatorsapi::default',
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.access_token) throw new Error(`token HTTP ${res.status} ${JSON.stringify(body).slice(0, 300)}`);
  return body.access_token;
}

function pickPrice(item) {
  const l = item?.offersV2?.listings?.[0] ?? item?.offers?.listings?.[0];
  const p = l?.price;
  const m = p?.money ?? p;
  return m?.displayAmount ?? (m?.amount != null ? `${Number(m.amount).toFixed(2).replace('.', ',')} €` : null);
}

function normalize(item) {
  const img = item?.images?.primary?.large ?? item?.images?.primary?.medium;
  return {
    asin: item.asin,
    title: item?.itemInfo?.title?.displayValue ?? '',
    brand: item?.itemInfo?.byLineInfo?.brand?.displayValue ?? null,
    image: img?.url ?? null,
    price: pickPrice(item),
    url: item.detailPageURL,
  };
}

async function search(token, keywords) {
  const res = await fetch(API, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'x-marketplace': MARKETPLACE,
    },
    body: JSON.stringify({
      keywords,
      partnerTag: TAG,
      marketplace: MARKETPLACE,
      itemCount: PER_MODEL,
      languagesOfPreference: ['fr_FR'],
      resources: RESOURCES,
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`searchItems HTTP ${res.status} ${JSON.stringify(body).slice(0, 400)}`);
  return (body?.searchResult?.items ?? []).map(normalize).filter((p) => p.url && p.title);
}

const result = { fetchedAt: null, byModel: {} };
const id = process.env.AMAZON_CLIENT_ID;
const secret = process.env.AMAZON_CLIENT_SECRET;

if (!id || !secret) {
  log('Identifiants absents : build sans fiches produits.');
  await save(result);
  process.exit(0);
}

try {
  const token = await getToken(id, secret);
  log('Jeton obtenu.');
  let ok = 0;
  for (const m of models) {
    try {
      result.byModel[m.slug] = await search(token, `coque ${m.name}`);
      ok++;
      log(`${m.name} : ${result.byModel[m.slug].length} produits`);
    } catch (e) {
      log(`${m.name} : ERREUR ${e.message}`);
      if (ok === 0) throw e; // la première requête échoue : inutile d'insister
    }
    await sleep(1100);
  }
  result.fetchedAt = new Date().toISOString();
  log(`Terminé : ${ok}/${models.length} modèles.`);
} catch (e) {
  log('Creators API indisponible :', e.message);
}
await save(result);
