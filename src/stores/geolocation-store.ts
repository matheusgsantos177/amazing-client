import { create } from "zustand";

interface GeolocationStore {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
  loading: boolean;
  requestLocation: () => void;
  setLocation: (lat: number, lng: number) => void;
  setError: (error: string) => void;
}

export const useGeolocationStore = create<GeolocationStore>((set) => ({
  latitude: null,
  longitude: null,
  error: null,
  loading: false,

  requestLocation: () => {
    if (!navigator.geolocation) {
      set({ error: "Geolocation is not supported by your browser", loading: false });
      return;
    }

    set({ loading: true, error: null });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        set({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          loading: false,
          error: null,
        });
      },
      (error) => {
        let errorMessage = "Failed to get your location";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location access denied. Please enable location permissions.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable.";
            break;
          case error.TIMEOUT:
            errorMessage = "Location request timed out.";
            break;
        }
        set({ error: errorMessage, loading: false });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  },

  setLocation: (lat, lng) =>
    set({ latitude: lat, longitude: lng, error: null, loading: false }),

  setError: (error) => set({ error, loading: false }),
}));
