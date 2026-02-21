"use client";

import { useEffect } from "react";
import { MapPin, Loader2, AlertCircle } from "lucide-react";
import { useGeolocationStore } from "@/stores/geolocation-store";

export function GeolocationBanner() {
  const { latitude, longitude, error, loading, requestLocation } =
    useGeolocationStore();

  useEffect(() => {
    requestLocation();
  }, [requestLocation]);

  if (latitude && longitude) {
    return null;
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-hungry-primary/10 p-3 text-sm text-hungry-primary">
        <Loader2 className="size-4 animate-spin" />
        <span>Detecting your location...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-700">
        <AlertCircle className="size-4 shrink-0" />
        <span>{error}</span>
        <button
          onClick={requestLocation}
          className="ml-auto shrink-0 font-medium underline underline-offset-2 hover:no-underline"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={requestLocation}
      className="flex w-full items-center gap-2 rounded-xl bg-hungry-primary/10 p-3 text-sm text-hungry-primary transition-colors hover:bg-hungry-primary/15"
    >
      <MapPin className="size-4" />
      <span>Enable location to find restaurants near you</span>
    </button>
  );
}
