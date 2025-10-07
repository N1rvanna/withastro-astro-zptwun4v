import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

interface LeafletMapProps {
  className?: string;
  center: {
    lat: number;
    lng: number;
  };
  zoom: number;
  title: string;
  description: string;
}

const LeafletMap: React.FC<LeafletMapProps> = ({ className = '', center, zoom, title, description }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize the map
    const map = L.map(mapRef.current).setView([center.lat, center.lng], zoom);

    // Add OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Create custom icon for the marker
    const customIcon = L.divIcon({
      html: `
        <div style="
          background-color: #0d9488;
          width: 30px;
          height: 30px;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          border: 3px solid #ffffff;
          box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        ">
          <div style="
            width: 10px;
            height: 10px;
            background-color: #ffffff;
            border-radius: 50%;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(45deg);
          "></div>
        </div>
      `,
      className: 'custom-marker',
      iconSize: [30, 30],
      iconAnchor: [15, 30],
      popupAnchor: [0, -30]
    });

    // Add marker with popup
    const marker = L.marker([center.lat, center.lng], { icon: customIcon })
      .addTo(map)
      .bindPopup(`
        <div style="padding: 12px; min-width: 200px;">
          <h3 style="font-size: 16px; font-weight: 600; color: #1f2937; margin-bottom: 8px;">${title}</h3>
          <p style="color: #4b5563; margin: 0; line-height: 1.4;">${description}</p>
        </div>
      `)
      .openPopup();

    // Store map instance for cleanup
    mapInstanceRef.current = map;

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [center.lat, center.lng, zoom, title, description]);

  return (
    <div 
      ref={mapRef} 
      className={`w-full ${className}`}
      style={{ minHeight: '400px' }}
    />
  );
};

export default LeafletMap;