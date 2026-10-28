export type WorkItem = {
  src: string;
  alt: string;
  category: string;
};

export const workCategories = [
  "School uniforms",
  "Made to order",
  "Clothing line",
];

// Add one entry per photo. Put the photo files in public/work/
// Example:
// { src: "/work/uniform-1.jpg", alt: "Green school sweater with embroidered badge", category: "School uniforms" },
export const work: WorkItem[] = [];
