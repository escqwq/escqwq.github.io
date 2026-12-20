import { pbkdf2Sync, randomBytes, createCipheriv } from 'node:crypto';

export interface EncryptedPayload {
  salt: string;
  iv: string;
  data: string; // ciphertext + 16-byte GCM auth tag (base64)
  iter: number;
}

/**
 * 构建时使用 PBKDF2-SHA256 + AES-256-GCM 加密文章 HTML。
 * 浏览器端可通过 Web Crypto API 原生解密，无需任何外部依赖。
 */
export function encryptHtml(html: string, password: string): EncryptedPayload {
  const iter = 100000;
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const key = pbkdf2Sync(password, salt, iter, 32, 'sha256');
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(html, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  const combined = Buffer.concat([encrypted, tag]);

  return {
    salt: salt.toString('base64'),
    iv: iv.toString('base64'),
    data: combined.toString('base64'),
    iter,
  };
}
