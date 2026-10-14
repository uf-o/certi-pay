/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ENABLE_FIRESTORE_SESSION_BACKUP?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
