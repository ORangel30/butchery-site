"use client"

import "leaflet/dist/leaflet.css"
import { MapContainer, TileLayer, CircleMarker, Popup, ZoomControl, useMap } from "react-leaflet"
import type { LatLngBoundsExpression } from "leaflet"
import type { SDLocation } from "./sd-live-map"
import { useEffect } from "react"

function FitToLocations({ locations }: { locations: SDLocation[] }) {
  const map = useMap()
  useEffect(() => {
    if (!locations.length) return
    if (locations.length === 1) {
      map.setView(locations[0].position, 15, { animate: true }) // Updated zoom level to 15
      return
    }
    const bounds: LatLngBoundsExpression = locations.map((l) => l.position) as LatLngBoundsExpression
    map.fitBounds(bounds, { padding: [30, 30] })
  }, [locations, map])
  return null
}

export default function MapInner({ locations }: { locations: SDLocation[] }) {
  const center: [number, number] = [32.7157, -117.1611] // San Diego

  return (
    <div className="relative w-full overflow-hidden rounded-xl border">
      <MapContainer
        center={center}
        zoom={11}
        scrollWheelZoom
        style={{ height: 420, width: "100%" }}
        zoomControl={false}
        attributionControl
      >
        <ZoomControl position="bottomright" />
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <FitToLocations locations={locations} />
        {locations.map((loc) => (
          <CircleMarker
            key={loc.id}
            center={loc.position}
            radius={10}
            pathOptions={{ color: "#b91c1c", fillColor: "#dc2626", fillOpacity: 0.9 }}
          >
            <Popup>
              <div className="space-y-1">
                <div className="font-medium">{loc.name}</div>
                {loc.address ? <div className="text-sm text-muted-foreground">{loc.address}</div> : null}
                {loc.phone ? (
                  <div className="text-sm">
                    <a href={`tel:${loc.phone.replace(/[^0-9#*+]/g, "")}`} className="underline underline-offset-4">
                      {loc.phone}
                    </a>
                  </div>
                ) : null}
                <a
                  className="text-sm underline underline-offset-4"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    loc.address || `${loc.position[0]},${loc.position[1]}`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in Google Maps
                </a>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  )
}
