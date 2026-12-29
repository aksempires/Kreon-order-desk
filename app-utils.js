// Shared security, GPS/routing, ETA, offline handling, QR, and audit utilities
import { doc, getDoc, addDoc, collection, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

export const OSM_TILE_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
export const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';

/**
 * Server-authoritative Super Admin verification.
 * Checks Firebase Auth custom claim `superAdmin === true`, then `/platform_admins/{uid}` doc.
 * Never relies on hardcoded frontend email arrays.
 */
export async function verifySuperAdmin(user, db) {
  if (!user) return false;
  try {
    const tokenRes = await user.getIdTokenResult();
    if (tokenRes?.claims?.superAdmin === true) return true;
  } catch {}
  try {
    const snap = await getDoc(doc(db, "platform_admins", user.uid));
    if (snap.exists() && snap.data()?.active === true) return true;
  } catch {}
  return false;
}

/**
 * Mounts an automatic Offline / Reconnected banner at the top of the page.
 */
export function initNetworkBanner() {
  if (document.getElementById("odNetBanner")) return;
  const bar = document.createElement("div");
  bar.id = "odNetBanner";
  bar.style.cssText = "display:none;position:sticky;top:0;z-index:9998;padding:8px 14px;text-align:center;font-size:12.5px;font-weight:800;";
  document.body.prepend(bar);

  const sync = (justReconnected = false) => {
    if (!navigator.onLine) {
      bar.style.display = "block";
      bar.style.background = "#991b1b";
      bar.style.color = "#fff";
      bar.textContent = "⚠️ You are offline. Live updates paused — changes will retry once internet reconnects.";
    } else if (justReconnected) {
      bar.style.display = "block";
      bar.style.background = "#166534";
      bar.style.color = "#fff";
      bar.textContent = "🟢 Back online — syncing live data...";
      setTimeout(() => { if (navigator.onLine) bar.style.display = "none"; }, 2800);
    } else {
      bar.style.display = "none";
    }
  };
  window.addEventListener("offline", () => sync(false));
  window.addEventListener("online", () => sync(true));
  sync(false);
}

export function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = d => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistance(km) {
  if (!Number.isFinite(km)) return "";
  return km < 1 ? `${Math.max(10, Math.round(km * 1000))} m` : `${km.toFixed(1)} km`;
}

export function formatAgo(ms) {
  if (!ms) return "—";
  const sec = Math.max(0, Math.floor((Date.now() - Number(ms)) / 1000));
  if (sec < 10) return "Just now";
  if (sec < 60) return `${sec}s ago`;
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m ago`;
  return `${Math.floor(min / 60)}h ago`;
}

export function isGpsStale(updatedAtMs, thresholdMs = 90000) {
  if (!updatedAtMs) return true;
  return (Date.now() - Number(updatedAtMs)) > thresholdMs;
}

const routeCache = new Map();

/**
 * Fetches approximate road route via public OSRM demo server with automatic Haversine fallback.
 * Public OSRM is rate-limited and NOT live traffic-aware.
 */
export async function fetchApproxRoute(fromLat, fromLng, toLat, toLng, prepBufferMins = 0) {
  const straightKm = haversineKm(fromLat, fromLng, toLat, toLng);
  const fallbackKm = straightKm * 1.28;
  const fallbackMins = Math.max(2, Math.round((fallbackKm / 22) * 60) + prepBufferMins);
  const fallback = {
    source: "estimate",
    distanceKm: fallbackKm,
    etaMins: fallbackMins,
    coords: [[fromLat, fromLng], [toLat, toLng]]
  };

  if (!navigator.onLine || straightKm < 0.05 || straightKm > 100) return fallback;

  const key = `${fromLat.toFixed(3)},${fromLng.toFixed(3)}->${toLat.toFixed(3)},${toLng.toFixed(3)}`;
  const cached = routeCache.get(key);
  if (cached && (Date.now() - cached.ts) < 25000) {
    return { ...cached.data, etaMins: Math.max(2, cached.data.baseMins + prepBufferMins) };
  }

  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3500);
    const url = `https://router.project-osrm.org/route/v1/driving/${fromLng},${fromLat};${toLng},${toLat}?overview=simplified&geometries=geojson`;
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return fallback;
    const json = await res.json();
    const route = json?.routes?.[0];
    if (!route || !Number.isFinite(route.distance) || !Number.isFinite(route.duration)) return fallback;
    const distKm = route.distance / 1000;
    const baseMins = Math.max(2, Math.round((route.duration / 60) * 1.15));
    const coords = Array.isArray(route.geometry?.coordinates)
      ? route.geometry.coordinates.map(([lng, lat]) => [lat, lng])
      : fallback.coords;
    const data = { source: "osrm", distanceKm: distKm, baseMins, coords };
    routeCache.set(key, { ts: Date.now(), data });
    return { ...data, etaMins: Math.max(2, baseMins + prepBufferMins) };
  } catch {
    return fallback;
  }
}

export function generateLocalQrDataUrl(text, targetSize = 260) {
  if (typeof window.qrcode !== "function" || !text) return "";
  try {
    const qr = window.qrcode(0, "M");
    qr.addData(text);
    qr.make();
    const count = qr.getModuleCount();
    const margin = 4;
    const cell = Math.max(4, Math.floor(targetSize / (count + margin * 2)));
    const size = (count + margin * 2) * cell;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#000000";
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) ctx.fillRect((c + margin) * cell, (r + margin) * cell, cell, cell);
      }
    }
    return canvas.toDataURL("image/png");
  } catch {
    return "";
  }
}

export function csvSafeCell(val) {
  let s = String(val ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function logStoreAudit(db, storeId, action, details, actor) {
  try {
    await addDoc(collection(db, "stores", storeId, "audit_logs"), {
      action,
      details: String(details || "").slice(0, 300),
      actorUid: actor?.uid || "",
      actorEmail: actor?.email || "",
      actorName: actor?.name || actor?.email || "Admin",
      createdAtMs: Date.now(),
      createdAt: serverTimestamp()
    });
  } catch {}
}

export async function logPlatformAudit(db, action, storeId, details, actor) {
  try {
    await addDoc(collection(db, "platform_audit_logs"), {
      action,
      storeId: storeId || "",
      details: String(details || "").slice(0, 300),
      actorUid: actor?.uid || "",
      actorEmail: actor?.email || "",
      createdAtMs: Date.now(),
      createdAt: serverTimestamp()
    });
  } catch {}
}

export function maskAddressForQueue(addr) {
  const s = String(addr || "").trim();
  if (!s) return "GPS Drop Pin";
  const parts = s.split(",").map(p => p.trim()).filter(Boolean);
  if (parts.length >= 2) return parts.slice(-2).join(", ");
  return s.length > 32 ? s.slice(0, 32) + "…" : s;
}
