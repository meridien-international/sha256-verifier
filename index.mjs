/**
 * Méridien International — Document Integrity & Parametric Erosion Engine
 * Zero-dependency ES module (Browser Web Crypto API & Node.js >= 20)
 * License: MIT
 */

/**
 * Computes the hexadecimal SHA-256 digest of an ArrayBuffer or Uint8Array.
 * @param {ArrayBuffer | Uint8Array} buffer
 * @returns {Promise<string>} Lowercase 64-character hex SHA-256 digest
 */
export async function sha256Hex(buffer) {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Verifies a document buffer against an expected SHA-256 hex digest.
 * @param {ArrayBuffer | Uint8Array} buffer
 * @param {string} expectedHex
 * @returns {Promise<{ valid: boolean, actual: string, expected: string }>}
 */
export async function verifyDocumentHash(buffer, expectedHex) {
  const normalizedExpected = String(expectedHex).trim().toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(normalizedExpected)) {
    throw new Error("Invalid SHA-256 hex digest format (expected 64 hex chars).");
  }
  const actual = await sha256Hex(buffer);
  return {
    valid: actual === normalizedExpected,
    actual,
    expected: normalizedExpected,
  };
}

/**
 * Pure parametric annual EBITDA erosion model (Hard-Cash flows only):
 * F = E * Q * 12 * tau * c * P * m
 * Excludes notional administrative time savings at constant payroll.
 */
export function computeAnnualEbitdaLeakage({ E, Q, tau, c, P, m }) {
  const params = { E, Q, tau, c, P, m };
  for (const [key, val] of Object.entries(params)) {
    if (typeof val !== "number" || !Number.isFinite(val) || val < 0) {
      throw new RangeError(`Invalid non-negative finite parameter: ${key}`);
    }
  }
  if (tau > 1 || c > 1 || m > 1) {
    throw new RangeError("Ratios tau, c, and m must lie within [0, 1].");
  }
  return E * Q * 12 * tau * c * P * m;
}
