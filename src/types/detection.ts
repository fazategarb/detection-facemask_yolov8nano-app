// Kontrak tipe data untuk koordinat boks wajah [x1, y1, x2, y2]
export interface BoundingBox {
  bbox: [number, number, number, number];
  confidence: number;
  // Menyesuaikan tepat dengan 3 kelas dari dataset Roboflow kamu
  class: 'incorrect_mask' | 'with_mask' | 'without_mask';
}

// Kontrak struktur data respons JSON yang datang dari server FastAPI
export interface WSResponse {
  status: string;
  data: BoundingBox[];
}