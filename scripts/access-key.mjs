#!/usr/bin/env node
/*
 * Code d'accès SOPP Agents — génération et changement.
 *
 *   node scripts/access-key.mjs init      Crée un nouveau code d'accès ET une nouvelle paire de clés.
 *                                         Affiche le code (une seule fois) et la clé publique.
 *   node scripts/access-key.mjs rewrap    Change le code d'accès en gardant la même paire de clés
 *                                         (les applications n'ont rien à mettre à jour).
 *                                         Variables : SOPP_ACCESS_OLD (ancien code), SOPP_ACCESS_NEW (optionnel).
 *
 * Principe : la clé privée de signature est chiffrée (PBKDF2-SHA-256 + AES-256-GCM) avec le code
 * d'accès, puis publiée dans access.json. Sans le code, elle est inutilisable : le dépôt public
 * ne contient donc aucun secret exploitable. Le code n'est écrit dans aucun fichier.
 * Les applications ne contiennent que la clé publique (vérification des jetons).
 */
import { webcrypto as crypto } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ITERATIONS = 1_000_000;
const AAD = new TextEncoder().encode("sopp-agents-access-v1");
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 symboles, sans 0/O/1/I
const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "access.json");

const b64u = (bytes) => Buffer.from(bytes).toString("base64url");
const unb64u = (text) => new Uint8Array(Buffer.from(text, "base64url"));

function newCode() {
  // 20 symboles de 5 bits = 100 bits d'entropie, affichés par groupes de 4.
  const bytes = crypto.getRandomValues(new Uint8Array(20));
  const chars = [...bytes].map((byte) => ALPHABET[byte & 31]);
  return [0, 4, 8, 12, 16].map((i) => chars.slice(i, i + 4).join("")).join("-");
}

export function normalizeCode(code) {
  return String(code).toUpperCase().replace(/[^A-Z0-9]/g, "");
}

async function wrapKey(code, salt) {
  const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(normalizeCode(code)), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function seal(pkcs8, code) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await wrapKey(code, salt);
  const data = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: AAD }, key, pkcs8));
  return {
    kdf: { name: "PBKDF2", hash: "SHA-256", iterations: ITERATIONS, salt: b64u(salt) },
    wrap: { name: "AES-GCM", iv: b64u(iv), data: b64u(data) },
  };
}

async function unseal(config, code) {
  const key = await wrapKey(code, unb64u(config.kdf.salt));
  return new Uint8Array(await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: unb64u(config.wrap.iv), additionalData: AAD },
    key,
    unb64u(config.wrap.data),
  ));
}

async function init() {
  const code = newCode();
  const pair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const pkcs8 = new Uint8Array(await crypto.subtle.exportKey("pkcs8", pair.privateKey));
  const jwk = await crypto.subtle.exportKey("jwk", pair.publicKey);
  const publicKey = { kty: jwk.kty, crv: jwk.crv, x: jwk.x, y: jwk.y };
  const config = { v: 1, ...(await seal(pkcs8, code)), publicKey };
  await writeFile(FILE, JSON.stringify(config, null, 2) + "\n");
  console.log("access.json écrit : " + FILE);
  console.log("");
  console.log("CODE D'ACCÈS (à noter maintenant, il ne sera plus jamais affiché) :");
  console.log("  " + code);
  console.log("");
  console.log("Clé publique à placer dans la constante OWNER_PUBLIC_KEY de sopp-gate.js de chaque application :");
  console.log(JSON.stringify(publicKey));
}

async function rewrap() {
  const oldCode = process.env.SOPP_ACCESS_OLD;
  if (!oldCode) throw new Error("Définis SOPP_ACCESS_OLD avec l'ancien code d'accès.");
  const config = JSON.parse(await readFile(FILE, "utf8"));
  let pkcs8;
  try {
    pkcs8 = await unseal(config, oldCode);
  } catch {
    throw new Error("Ancien code d'accès incorrect.");
  }
  const code = process.env.SOPP_ACCESS_NEW || newCode();
  const next = { v: 1, ...(await seal(pkcs8, code)), publicKey: config.publicKey };
  await writeFile(FILE, JSON.stringify(next, null, 2) + "\n");
  console.log("access.json mis à jour (même paire de clés, nouveau code).");
  if (!process.env.SOPP_ACCESS_NEW) {
    console.log("");
    console.log("NOUVEAU CODE D'ACCÈS (à noter maintenant) :");
    console.log("  " + code);
  }
}

const command = process.argv[2];
try {
  if (command === "init") await init();
  else if (command === "rewrap") await rewrap();
  else {
    console.error("Usage : node scripts/access-key.mjs init | rewrap");
    process.exitCode = 1;
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
