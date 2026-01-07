
export interface ImageState {
  original: string | null;
  edited: string | null;
  isLoading: boolean;
  error: string | null;
}

export interface TransformationOption {
  id: string;
  label: string;
  prompt: string;
  icon: string;
}
