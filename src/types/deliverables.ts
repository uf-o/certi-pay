export interface StoredDeliverableFile {
  id: string;
  name: string;
  sizeBytes: number;
  formattedSize: string;
  mimeType: string;
  category: 'archive' | 'audio' | 'video' | 'image' | '3d' | 'document' | 'code' | 'other';
  uploadedAt: string;
  uploaderName: string;
  uploaderId?: string;
  jobTitle?: string;
  companyName?: string;
  notes?: string;
  sha256Seal: string;
  // In-browser preview / download url (Blob URL or simulated persistent URI)
  downloadUrl?: string;
  isSimulatedStorage?: boolean;
}

export const DELIVERABLE_MAX_SIZE_BYTES = 1024 * 1024 * 1024; // 1 GB exactly: 1,073,741,824 bytes
export const DELIVERABLE_MAX_SIZE_LABEL = "1 Go (1 GB)";
