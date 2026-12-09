import type { User } from '../types';
import { StorageAdapter, generateId } from './helpers';

const ACCOUNTS_KEY = 'edumate_local_accounts_v1';
const PBKDF2_ITERATIONS = 180_000;

interface LocalAccount {
  id: string;
  email: string;
  name: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

function isLocalAccount(value: unknown): value is LocalAccount {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === 'string'
    && typeof item.email === 'string'
    && typeof item.name === 'string'
    && typeof item.salt === 'string'
    && typeof item.passwordHash === 'string'
    && typeof item.createdAt === 'string';
}

function readAccounts(): LocalAccount[] {
  const stored = StorageAdapter.get<unknown>(ACCOUNTS_KEY, []);
  return Array.isArray(stored) ? stored.filter(isLocalAccount) : [];
}

function toBase64(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function fromBase64(value: string): Uint8Array {
  const binary = atob(value);
  return Uint8Array.from(binary, character => character.charCodeAt(0));
}

async function derivePasswordHash(password: string, salt: Uint8Array): Promise<string> {
  if (!globalThis.crypto?.subtle) {
    throw new Error('رمزنگاری امن در این مرورگر در دسترس نیست. برنامه را روی localhost یا HTTPS اجرا کنید.');
  }
  const passwordKey = await globalThis.crypto.subtle.importKey(
    'raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'],
  );
  const bits = await globalThis.crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: Uint8Array.from(salt).buffer, iterations: PBKDF2_ITERATIONS },
    passwordKey,
    256,
  );
  return toBase64(new Uint8Array(bits));
}

function constantTimeEqual(left: Uint8Array, right: Uint8Array): boolean {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) difference |= left[index] ^ right[index];
  return difference === 0;
}

export async function registerLocalAccount(name: string, email: string, password: string): Promise<User> {
  const normalizedEmail = email.trim().toLocaleLowerCase();
  const cleanName = name.trim();
  if (!cleanName || cleanName.length > 60) throw new Error('نام باید بین ۱ تا ۶۰ نویسه باشد.');
  if (normalizedEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) throw new Error('نشانی ایمیل معتبر نیست.');
  if (password.length < 6 || password.length > 256) throw new Error('رمز عبور باید بین ۶ تا ۲۵۶ نویسه باشد.');
  const accounts = readAccounts();
  if (accounts.some(account => account.email === normalizedEmail)) {
    throw new Error('برای این ایمیل قبلاً حساب محلی ساخته شده است. وارد شوید.');
  }
  if (!globalThis.crypto?.getRandomValues || !globalThis.crypto.subtle) {
    throw new Error('رمزنگاری امن در این مرورگر در دسترس نیست. برنامه را روی localhost یا HTTPS اجرا کنید.');
  }

  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const user: User = {
    id: generateId(),
    email: normalizedEmail,
    name: cleanName,
    createdAt: new Date().toISOString(),
  };
  const account: LocalAccount = {
    ...user,
    salt: toBase64(salt),
    passwordHash: await derivePasswordHash(password, salt),
  };
  if (!StorageAdapter.set(ACCOUNTS_KEY, [...accounts, account])) {
    throw new Error('حساب ذخیره نشد. فضای ذخیره‌سازی مرورگر را بررسی کنید و دوباره تلاش کنید.');
  }
  return user;
}

export async function authenticateLocalAccount(email: string, password: string): Promise<User | null> {
  const normalizedEmail = email.trim().toLocaleLowerCase();
  const account = readAccounts().find(item => item.email === normalizedEmail);
  if (!account) return null;
  try {
    const candidate = await derivePasswordHash(password, fromBase64(account.salt));
    const matched = constantTimeEqual(fromBase64(candidate), fromBase64(account.passwordHash));
    if (!matched) return null;
    return { id: account.id, email: account.email, name: account.name, createdAt: account.createdAt };
  } catch {
    return null;
  }
}
