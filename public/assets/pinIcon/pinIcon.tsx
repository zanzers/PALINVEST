import L from "leaflet";

export const pinIcon = L.divIcon({
  className: "",
  html: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="40" viewBox="0 0 24 30" fill="none"><path d="M12 0C5.4 0 0 5.2 0 11.7 0 20 12 30 12 30s12-10 12-18.3C24 5.2 18.6 0 12 0z" fill="#dc2626"/><circle cx="12" cy="11.5" r="4.5" fill="white"/></svg>',
  iconSize: [32, 40],
  iconAnchor: [16, 40],
});