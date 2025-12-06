import { ApiResponse } from '../types/index.js';
import { HttpClient } from './httpClient.js';

export interface OcrResult {
  text: string;
  confidence: number;
}

export class OcrService {
  constructor(private http: HttpClient) {}

  async extractText(imageBase64: string): Promise<ApiResponse<OcrResult>> {
    return this.http.post<ApiResponse<OcrResult>, { image: string }>(
      '/ocr/extract',
      { image: imageBase64 },
    );
  }
}
