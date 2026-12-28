// ============================================================================
// KREON ORDER DESK — SINGLE MASTER MULTI-CAFE SAAS CONFIG & HELPERS
// Crafted by Kreon · AKS TECHNOLOGY | An AKS EMPIRE Venture
// ============================================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

export const firebaseConfig = {
  apiKey: "AIzaSyCZALlsiZDQG7QufHvN_qcda2Woog4Ld_A",
  authDomain: "kreon-order-desk.firebaseapp.com",
  projectId: "kreon-order-desk",
  storageBucket: "kreon-order-desk.firebasestorage.app",
  messagingSenderId: "833576006405",
  appId: "1:833576006405:web:8e4a5350ec3650a583bd6c"
};

// KREON MASTER SUPER ADMIN EMAIL (must match firestore.rules isSuperAdmin())
export const SUPER_ADMIN_EMAIL = "aksonline88@gmail.com";

// Default store slug when someone opens root URL without ?store=...
export const DEFAULT_STORE_ID = "vamika";

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Get current store slug from URL (?store=vamika)
export function getStoreId() {
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get("store") || DEFAULT_STORE_ID).trim().toLowerCase();
  const clean = raw.replace(/[^a-z0-9-_]/g, "");
  return clean || DEFAULT_STORE_ID;
}

export function isSuperAdminEmail(email) {
  return String(email || "").trim().toLowerCase() === SUPER_ADMIN_EMAIL.toLowerCase();
}

export const DEFAULT_SETTINGS = {
  storeName: "Vamika Cake & Fast Food",
  tagline: "Fresh Cakes, Pizzas, Burgers & Shakes",
  address: "Main Market, Govindgarh, Dist. Rewa, MP 486550",
  phone: "919999999999",
  upiId: "vamika@upi",
  themeColor: "#c2410c",
  logoUrl: "",
  bannerUrl: "",
  isOpen: true,
  allowNonVegFilter: false,
  deliveryFee: 20,
  freeDeliveryAbove: 299,
  riderLockMinutes: 3,
  requireDeliveryPin: true
};

// Starter menu presets for 1-click onboarding in Super Admin / Admin
export const MENU_PRESETS = {
  cafe: [
    { name: "Black Forest Cake (500g)", category: "Cakes", price: 349, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Chocolate Truffle Cake (500g)", category: "Cakes", price: 399, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Butterscotch Cake (500g)", category: "Cakes", price: 349, veg: true, inStock: true, popular: false, imageUrl: "" },
    { name: "Pineapple Pastry (1 Pc)", category: "Cakes", price: 49, veg: true, inStock: true, popular: false, imageUrl: "" },
    { name: "Choco Lava Cup", category: "Cakes", price: 79, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Margherita Cheese Pizza (Medium)", category: "Pizza", price: 169, veg: true, inStock: true, popular: false, imageUrl: "" },
    { name: "Paneer Tikka Pizza (Medium)", category: "Pizza", price: 249, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Farmhouse Veggie Pizza (Medium)", category: "Pizza", price: 219, veg: true, inStock: true, popular: false, imageUrl: "" },
    { name: "Cheese Corn Pizza (Medium)", category: "Pizza", price: 189, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Crispy Aloo Tikki Burger", category: "Burgers & Sandwich", price: 59, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Double Cheese Veg Burger", category: "Burgers & Sandwich", price: 99, veg: true, inStock: true, popular: false, imageUrl: "" },
    { name: "Paneer Makhani Burger", category: "Burgers & Sandwich", price: 119, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Veg Cheese Grilled Sandwich", category: "Burgers & Sandwich", price: 89, veg: true, inStock: true, popular: false, imageUrl: "" },
    { name: "Veg Chowmein (Full)", category: "Fast Food", price: 99, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Paneer Chilli Dry", category: "Fast Food", price: 169, veg: true, inStock: true, popular: false, imageUrl: "" },
    { name: "Veg Manchurian (Gravy/Dry)", category: "Fast Food", price: 129, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Peri-Peri French Fries", category: "Fast Food", price: 89, veg: true, inStock: true, popular: false, imageUrl: "" },
    { name: "Classic Cold Coffee", category: "Shakes & Drinks", price: 89, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Oreo Thick Shake", category: "Shakes & Drinks", price: 119, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "KitKat Chocolate Shake", category: "Shakes & Drinks", price: 129, veg: true, inStock: true, popular: false, imageUrl: "" }
  ],
  dhaba: [
    { name: "Shahi Paneer (Full)", category: "Main Course", price: 199, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Kadhai Paneer (Full)", category: "Main Course", price: 219, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Dal Tadka (Full)", category: "Main Course", price: 129, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Mix Veg (Full)", category: "Main Course", price: 149, veg: true, inStock: true, popular: false, imageUrl: "" },
    { name: "Butter Naan (1 Pc)", category: "Breads", price: 39, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Tandoori Butter Roti", category: "Breads", price: 19, veg: true, inStock: true, popular: false, imageUrl: "" },
    { name: "Jeera Rice (Full)", category: "Rice & Thali", price: 99, veg: true, inStock: true, popular: false, imageUrl: "" },
    { name: "Special Veg Thali", category: "Rice & Thali", price: 179, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Paneer Tikka Starter", category: "Starters", price: 189, veg: true, inStock: true, popular: true, imageUrl: "" },
    { name: "Masala Chaas / Lassi", category: "Drinks", price: 49, veg: true, inStock: true, popular: false, imageUrl: "" }
  ]
};

// ============================================================================
// CLIENT-SIDE IMAGE COMPRESSOR (₹0 Firebase Spark Plan — No Blaze Storage needed)
// Compresses uploaded phone/PC photos to lightweight WebP/JPEG Data URLs
// ============================================================================
export function compressImageFile(file, { maxWidth = 480, maxHeight = 480, quality = 0.75 } = {}) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      return reject(new Error("Please select a valid image file (JPG, PNG, WebP)."));
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = (ev) => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        const ratio = Math.min(maxWidth / w, maxHeight / h, 1);
        w = Math.round(w * ratio);
        h = Math.round(h * ratio);

        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        // Try WebP first (smaller size), fallback to JPEG
        let dataUrl = canvas.toDataURL("image/webp", quality);
        if (!dataUrl.startsWith("data:image/webp")) {
          dataUrl = canvas.toDataURL("image/jpeg", quality);
        }
        // If still slightly large, step down quality once
        if (dataUrl.length > 260000) {
          dataUrl = canvas.toDataURL("image/jpeg", 0.55);
        }
        if (dataUrl.length > 420000) {
          return reject(new Error("Image is too large even after compression. Try a smaller photo."));
        }
        resolve(dataUrl);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// ============================================================================
// SUBSCRIPTION & EXPIRY STATUS HELPER
// ============================================================================
export function getSubscriptionState(storeMeta) {
  if (!storeMeta) return { active: true, state: "active", daysLeft: 999, label: "Active" };
  if (storeMeta.status === "paused") {
    return { active: false, state: "paused", daysLeft: 0, label: "Paused by Kreon" };
  }
  if (!storeMeta.expiresAtMs) {
    return { active: true, state: "active", daysLeft: 999, label: "Active" };
  }
  const diffMs = Number(storeMeta.expiresAtMs) - Date.now();
  const daysLeft = Math.ceil(diffMs / (24 * 60 * 60 * 1000));
  if (daysLeft <= 0) {
    return { active: false, state: "expired", daysLeft: 0, label: "Plan Expired" };
  }
  if (daysLeft <= 5) {
    return { active: true, state: "expiring_soon", daysLeft, label: `Expires in ${daysLeft}d` };
  }
  return { active: true, state: "active", daysLeft, label: `${daysLeft}d left` };
}

// Apply cafe's custom theme color dynamically
export function applyThemeColor(hex) {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return;
  document.documentElement.style.setProperty("--primary", hex);
  // Compute darker shade for hover/gradient
  const r = Math.max(0, parseInt(hex.slice(1, 3), 16) - 32);
  const g = Math.max(0, parseInt(hex.slice(3, 5), 16) - 32);
  const b = Math.max(0, parseInt(hex.slice(5, 7), 16) - 32);
  const dark = `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
  document.documentElement.style.setProperty("--primary-dark", dark);
  document.documentElement.style.setProperty("--primary-soft", hex + "1a");
}

// Pure-JS SHA-256 for 4-Digit Delivery PIN hashing
export function sha256Hex(ascii) {
  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = "";
  const words = [];
  const asciiBitLength = ascii.length * 8;
  let hash = sha256Hex.h || [];
  let k = sha256Hex.k || [];
  let primeCounter = k.length;
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  sha256Hex.h = hash.slice(0, 8);
  sha256Hex.k = k;
  hash = hash.slice(0, 8);
  ascii += "\x80";
  while ((ascii.length % 64) - 56) ascii += "\x00";
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;
  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = hash[0], e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
      hash.pop();
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? "0" : "") + b.toString(16);
    }
  }
  return result;
}

export function hashDeliveryPin(orderId, pin, salt) {
  return sha256Hex(`${orderId}:${String(pin).trim()}:${salt}`);
}

export function generatePinAndSalt() {
  const pin = String(Math.floor(1000 + Math.random() * 9000));
  const chars = "abcdef0123456789";
  let salt = "";
  for (let i = 0; i < 16; i++) salt += chars[Math.floor(Math.random() * chars.length)];
  return { pin, salt };
}

export function formatINR(num) {
  return "₹" + Number(num || 0).toLocaleString("en-IN");
}

export function formatTime(ts) {
  if (!ts) return "--:--";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
}

export function formatDateShort(ts) {
  if (!ts) return "";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "2-digit" });
}

export function formatCountdown(msRemaining) {
  const sec = Math.max(0, Math.ceil(msRemaining / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function cleanPhone(p) {
  const digits = String(p || "").replace(/\D/g, "");
  if (digits.length === 10) return "91" + digits;
  return digits;
}

export function buildWaLink(phone, text) {
  return `https://wa.me/${cleanPhone(phone)}?text=${encodeURIComponent(text)}`;
}

// Web Audio Alert Chime
let audioCtx = null;
export function unlockAudio() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return true;
  } catch { return false; }
}

export function playAlertChime(type = "new") {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const notes = type === "rider" ? [660, 880, 1046] : type === "success" ? [523, 784] : [880, 1175, 880];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.14);
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.22, audioCtx.currentTime + idx * 0.14 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.14 + 0.25);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(audioCtx.currentTime + idx * 0.14);
      osc.stop(audioCtx.currentTime + idx * 0.14 + 0.28);
    });
  } catch {}
}

export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function showToast(msg, type = "info") {
  let box = document.getElementById("krn-toast-box");
  if (!box) {
    box = document.createElement("div");
    box.id = "krn-toast-box";
    box.style.cssText =
      "position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;flex-direction:column;gap:8px;max-width:92vw;pointer-events:none;";
    document.body.appendChild(box);
  }
  const el = document.createElement("div");
  const bg = type === "error" ? "#b91c1c" : type === "success" ? "#15803d" : "#111827";
  el.style.cssText = `background:${bg};color:#fff;padding:11px 18px;border-radius:12px;font-size:13.5px;font-weight:600;box-shadow:0 10px 25px rgba(0,0,0,.28);text-align:center;`;
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity .3s";
    setTimeout(() => el.remove(), 300);
  }, 3200);
}
