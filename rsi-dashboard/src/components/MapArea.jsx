import { MapContainer, TileLayer, Polygon, FeatureGroup } from "react-leaflet";

export default function MapArea({ showChangeLayer }) {
  // Dummy location somewhere over a generated area
  const position = [17.385, 78.4867]; // Hyderabad coords

  // Dummy polygons to represent urban expansion/new buildings
  const newBuildings = [
    [
      [17.38, 78.48],
      [17.385, 78.48],
      [17.385, 78.485],
      [17.38, 78.485],
    ],
    [
      [17.39, 78.49],
      [17.392, 78.49],
      [17.392, 78.492],
      [17.39, 78.492],
    ],
  ];

  const floodZones = [
    [
      [17.375, 78.485],
      [17.378, 78.488],
      [17.372, 78.49],
    ],
  ];

  return (
    <div className="map-container">
      <MapContainer
        center={position}
        zoom={13}
        style={{ width: "100%", height: "100%" }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        />

        {showChangeLayer && (
          <FeatureGroup>
            {newBuildings.map((poly, i) => (
              <Polygon
                key={`bldg-${i}`}
                positions={poly}
                pathOptions={{
                  color: "#ef4444",
                  fillColor: "#ef4444",
                  fillOpacity: 0.5,
                }}
              />
            ))}
            {floodZones.map((poly, i) => (
              <Polygon
                key={`flood-${i}`}
                positions={poly}
                pathOptions={{
                  color: "#06b6d4",
                  fillColor: "#06b6d4",
                  fillOpacity: 0.5,
                }}
              />
            ))}
          </FeatureGroup>
        )}
      </MapContainer>
    </div>
  );
}
