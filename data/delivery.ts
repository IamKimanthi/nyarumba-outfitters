export type DeliveryZone = { name: string; fee: number };

// SAMPLE zones and fees: replace with Brian's real delivery fees.
export const deliveryZones: DeliveryZone[] = [
  { name: "Pickup at Uhuru Market(free)", fee: 0 },
  { name: "Within Nairobi (sample fee)", fee: 300 },
  { name: "Outside Nairobi (sample fee)", fee: 600 },
];
