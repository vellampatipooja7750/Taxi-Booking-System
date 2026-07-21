export const LOCATION_MAPPING = {
  A: 'Miyapur',
  B: 'Kukatpally',
  C: 'Hitech City',
  D: 'Gachibowli',
  E: 'Madhapur',
  F: 'Secunderabad',
};

export const LOCATIONS_LIST = [
  { code: 'A', name: 'Miyapur' },
  { code: 'B', name: 'Kukatpally' },
  { code: 'C', name: 'Hitech City' },
  { code: 'D', name: 'Gachibowli' },
  { code: 'E', name: 'Madhapur' },
  { code: 'F', name: 'Secunderabad' },
];

/**
 * Returns the human-readable location name for a given code (e.g. 'A' -> 'Miyapur').
 */
export function getLocationName(code) {
  if (!code) return 'N/A';
  const cleanCode = String(code).trim().toUpperCase();
  return LOCATION_MAPPING[cleanCode] || code;
}

/**
 * Formats a route from pickup and drop points (e.g. 'Miyapur → Kukatpally')
 */
export function formatRoute(pickup, drop) {
  const pName = getLocationName(pickup);
  const dName = getLocationName(drop);
  return `${pName} → ${dName}`;
}

/**
 * Formats date into '21 Jul 2026'
 */
export function formatDate(isoString) {
  if (!isoString) return '—';
  const d = new Date(isoString);
  if (isNaN(d.getTime())) return '—';

  const day = d.getDate().toString().padStart(2, '0');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = monthNames[d.getMonth()];
  const year = d.getFullYear();

  return `${day} ${month} ${year}`;
}

/**
 * Formats time into '01:00 PM'
 */
export function formatTime(isoString) {
  if (!isoString) return '—';
  const d = new Date(isoString);
  if (isNaN(d.getTime())) return '—';

  let hours = d.getHours();
  const minutes = d.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12;
  hours = hours ? hours : 12;
  const strHours = hours.toString().padStart(2, '0');

  return `${strHours}:${minutes} ${ampm}`;
}

/**
 * Formats YYYY-MM-DDTHH:mm to dd-MM-yyyy HH:mm
 */
export function formatToInputDisplay(isoString) {
  if (!isoString) return '';
  const parts = isoString.split('T');
  if (parts.length !== 2) return isoString;
  const dateParts = parts[0].split('-');
  if (dateParts.length !== 3) return isoString;
  const timeParts = parts[1].split(':');
  if (timeParts.length < 2) return isoString;

  const yyyy = dateParts[0];
  const mm = dateParts[1];
  const dd = dateParts[2];
  const hh = timeParts[0];
  const min = timeParts[1];

  return `${dd}-${mm}-${yyyy} ${hh}:${min}`;
}

/**
 * Parses dd-MM-yyyy HH:mm to YYYY-MM-DDTHH:mm
 */
export function parseFromInputDisplay(displayString) {
  if (!displayString) return '';
  const match = displayString.trim().match(/^(\d{2})-(\d{2})-(\d{4})\s+(\d{2}):(\d{2})$/);
  if (!match) return null;
  const [, dd, mm, yyyy, hh, min] = match;
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}
