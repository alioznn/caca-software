import { create } from 'zustand';
import { Feature } from '../lib/validators';
import api from '../lib/api';

interface FeaturesState {
  features: Feature[];
  loading: boolean;
  error: string | null;
  fetchFeatures: () => Promise<void>;
}

export const useFeaturesStore = create<FeaturesState>((set) => ({
  features: [],
  loading: false,
  error: null,

  fetchFeatures: async () => {
    set({ loading: true, error: null });
    
    try {
      const response = await api.get('/features');
      set({ 
        features: response.data, 
        loading: false 
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Özellikler yüklenirken hata oluştu';
      
      set({ 
        error: errorMessage,
        loading: false 
      });
    }
  },
}));
