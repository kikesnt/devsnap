/**
 * Local JWT generator & HMAC signer using the browser's native Web Crypto API.
 * Supports HS256, HS384, and HS512 without sending secrets over the network.
 */

export type JwtAlg = 'HS256' | 'HS384' | 'HS512';

const HASH_MAP: Record<JwtAlg, string> = {
  HS256: 'SHA-256',
  HS384: 'SHA-384',
  HS512: 'SHA-512',
};

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i] ?? 0);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function signJwt(
  payload: Record<string, unknown>,
  secret: string,
  alg: JwtAlg = 'HS256'
): Promise<string> {
  const enc = new TextEncoder();
  const header = { alg, typ: 'JWT' };
  const headerB64 = base64UrlEncode(enc.encode(JSON.stringify(header)));
  const payloadB64 = base64UrlEncode(enc.encode(JSON.stringify(payload)));
  const signingInput = `${headerB64}.${payloadB64}`;

  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: HASH_MAP[alg] },
    false,
    ['sign']
  );

  const signature = await crypto.subtle.sign('HMAC', key, enc.encode(signingInput));
  const sigB64 = base64UrlEncode(new Uint8Array(signature));
  return `${signingInput}.${sigB64}`;
}
