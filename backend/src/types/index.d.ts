export interface Feature {
  id: number;
  title: string;
  desc: string;
  icon?: string;
}

export interface ContactFormData {
  name?: string;
  email: string;
  message: string;
}

export interface ApiResponse {
  ok: boolean;
  error?: string;
}

export interface StatusResponse extends ApiResponse {
  service: string;
  time: string;
}
