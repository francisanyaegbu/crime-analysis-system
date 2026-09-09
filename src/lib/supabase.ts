import { createClient, SupabaseClient, User, Session } from '@supabase/supabase-js';

/**
 * Normalizes a user-supplied Supabase URL to ensure it points to the project base.
 * Automatically strips common accidental suffixes like '/rest/v1/', '/auth/v1/', or trailing slashes.
 */
export function normalizeSupabaseUrl(rawUrl: string): string {
  if (!rawUrl) return '';
  const trimmed = rawUrl.trim();
  try {
    const parsed = new URL(trimmed);
    // For standard supabase.co projects, base URL is simply the origin (scheme + hostname)
    if (parsed.hostname.endsWith('.supabase.co')) {
      return parsed.origin;
    }
    // For custom domains or proxies, remove /rest/v1, /auth/v1, etc.
    return trimmed.replace(/\/(rest|auth)(\/v[0-9]+)?\/?$/i, '').replace(/\/+$/, '');
  } catch {
    // If not parseable as a full URL yet, strip any /rest/v1 path
    return trimmed.replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
  }
}

// Retrieve Supabase credentials from client-side environment variables (supports both VITE_ and standard prefix)
const rawSupabaseUrl = (
  import.meta.env.VITE_SUPABASE_URL ||
  import.meta.env.SUPABASE_URL ||
  ''
).trim();
export const supabaseUrl = normalizeSupabaseUrl(rawSupabaseUrl);
export const supabaseAnonKey = (
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.SUPABASE_ANON_KEY ||
  ''
).trim();

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== '' && 
  supabaseAnonKey !== ''
);

// Fallback dummy client if credentials have not yet been provided by user
let client: SupabaseClient;

if (isSupabaseConfigured) {
  client = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
    },
  });
} else {
  // Graceful dummy initialization so the application does not crash before keys are provided
  // Uses standard format dummy URL to satisfy URL constructor validation
  client = createClient('https://placeholder.supabase.co', 'placeholder-anon-key', {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
}

export const supabase = client;

// ==========================================
// AUTHENTICATION UTILITIES
// ==========================================

export async function signInWithEmail(email: string, password: string) {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is not configured yet. Please provide VITE_SUPABASE_URL (or SUPABASE_URL) and VITE_SUPABASE_ANON_KEY (or SUPABASE_ANON_KEY) in your environment settings.');
  }
  return await supabase.auth.signInWithPassword({ email, password });
}

export async function signUpWithEmail(email: string, password: string, metadata?: { full_name?: string; role?: string }) {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is not configured yet. Please provide VITE_SUPABASE_URL (or SUPABASE_URL) and VITE_SUPABASE_ANON_KEY (or SUPABASE_ANON_KEY) in your environment settings.');
  }
  return await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata || { role: 'Researcher' },
    },
  });
}

export async function signOutUser() {
  if (!isSupabaseConfigured) {
    return { error: null };
  }
  return await supabase.auth.signOut();
}

export async function getCurrentUser(): Promise<User | null> {
  if (!isSupabaseConfigured) return null;
  const { data } = await supabase.auth.getUser();
  return data.user;
}

export async function getCurrentSession(): Promise<Session | null> {
  if (!isSupabaseConfigured) return null;
  const { data } = await supabase.auth.getSession();
  return data.session;
}

// ==========================================
// STORAGE UTILITIES
// ==========================================

export interface StorageUploadResult {
  path?: string;
  url?: string;
  error?: Error | null;
}

/**
 * Upload an evidence file, incident attachment, or analytical export to a Supabase bucket.
 * Bucket defaults to 'enugu-crs-evidence' or custom bucket.
 */
export async function uploadEvidenceFile(
  file: File | Blob,
  path: string,
  bucket: string = 'evidence-files'
): Promise<StorageUploadResult> {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase Storage is not configured yet. Please provide VITE_SUPABASE_URL (or SUPABASE_URL) and VITE_SUPABASE_ANON_KEY (or SUPABASE_ANON_KEY).');
  }

  const { data, error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: true,
  });

  if (error) {
    return { error };
  }

  // Get public URL
  const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(data.path);

  return {
    path: data.path,
    url: urlData.publicUrl,
    error: null,
  };
}

/**
 * Download a file from Supabase storage
 */
export async function downloadEvidenceFile(path: string, bucket: string = 'evidence-files') {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase Storage is not configured.');
  }
  return await supabase.storage.from(bucket).download(path);
}

/**
 * List files in a Supabase storage directory
 */
export async function listEvidenceFiles(prefix: string = '', bucket: string = 'evidence-files') {
  if (!isSupabaseConfigured) {
    return { data: [], error: null };
  }
  return await supabase.storage.from(bucket).list(prefix, {
    limit: 100,
    offset: 0,
    sortBy: { column: 'name', order: 'asc' },
  });
}

/**
 * Delete one or more files in Supabase storage
 */
export async function deleteEvidenceFiles(paths: string[], bucket: string = 'evidence-files') {
  if (!isSupabaseConfigured) {
    return { data: null, error: null };
  }
  return await supabase.storage.from(bucket).remove(paths);
}
