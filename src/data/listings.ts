import boat1 from "@/assets/boat-1.jpg";
import boat2 from "@/assets/boat-2.jpg";
import boat3 from "@/assets/boat-3.jpg";
import boat4 from "@/assets/boat-4.jpg";
import boat5 from "@/assets/boat-5.jpg";
import boat6 from "@/assets/boat-6.jpg";
import listing2 from "@/assets/boat-listing-2.jpg";
import listing3 from "@/assets/boat-listing-3.jpg";
import listing4 from "@/assets/boat-listing-4.jpg";

export type Listing = {
  id: string;
  title: string;
  tagline: string;
  year: number;
  manufacturer: string;
  model: string;
  type: string;
  length: string;
  color: string;
  condition: string;
  
  status: "Available" | "Reserved" | "Project";
  highlights: string[];
  description: string;
  price: number;
  inspectionFee: number;
  images: string[];
};

export const listings: Listing[] = [
  {
    id: "cobia-1968",
    title: "1968 Cobia 16ft Classic",
    tagline: "Original American runabout, trailer included",
    year: 1968,
    manufacturer: "Cobia Boats",
    model: "16ft Classic",
    type: "Runabout",
    length: "16 ft",
    color: "Light Blue",
    condition: "Used — Project",
    status: "Available",
    price: 1200,
    inspectionFee: 250,
    highlights: [
      "Single-axle trailer included",
      "Original dash & steering wheel",
      "Hull intact, project ready",
      "Title in hand (GA6013HT)",
    ],
    description:
      "A genuine 1968 Cobia 16ft Classic Runabout — a piece of American boating history. The hull retains its original lines and registration markings. Comes with a single-axle trailer for easy transport. Ideal for a full restoration or as a parts donor for a serious collector. Inspection welcome by appointment.",
    images: [boat1, boat2, boat3, boat4, boat5, boat6],
  },
  {
    id: "chriscraft-runabout",
    title: "Classic Mahogany Runabout",
    tagline: "Hand-finished wood hull, show-quality candidate",
    year: 1962,
    manufacturer: "Chris-Craft style",
    model: "Mahogany Runabout",
    type: "Wooden Runabout",
    length: "17 ft",
    color: "Mahogany",
    condition: "Used — Restored",
    status: "Available",
    price: 4800,
    inspectionFee: 250,
    highlights: [
      "Varnished mahogany hull",
      "Trailer with US flag mast",
      "Chrome hardware",
      "Show-ready condition",
    ],
    description:
      "A stunning hand-finished mahogany runabout in the classic 1960s style. Glass-smooth varnish on the hull, chrome hardware throughout. Trailer included. A turn-key collector piece for boat shows and weekend cruising on calm water.",
    images: [listing2],
  },
  {
    id: "redwhite-bowrider",
    title: "Vintage Red & White Bowrider",
    tagline: "Family-friendly weekend cruiser",
    year: 1978,
    manufacturer: "American",
    model: "Bowrider",
    type: "Bowrider",
    length: "18 ft",
    color: "Red / White",
    condition: "Used — Good",
    status: "Available",
    price: 2600,
    inspectionFee: 250,
    highlights: [
      "Bimini top included",
      "Outboard motor",
      "Single-axle trailer",
      "Open bow seating",
    ],
    description:
      "A classic late-70s fiberglass bowrider with iconic red and white livery. Bimini top, outboard motor and trailer included. A solid weekend boat for families looking for a tested, ready-to-use platform.",
    images: [listing3],
  },
  {
    id: "center-console",
    title: "Center Console Sportfisher",
    tagline: "Offshore-ready hull with hardtop",
    year: 1986,
    manufacturer: "American",
    model: "Center Console",
    type: "Sportfisher",
    length: "24 ft",
    color: "White / Blue",
    condition: "Used — Very Good",
    status: "Reserved",
    price: 3900,
    inspectionFee: 250,
    highlights: [
      "Hardtop with rod holders",
      "Tandem-axle trailer",
      "Full electronics nook",
      "Self-bailing deck",
    ],
    description:
      "A capable mid-80s center console sportfisher with hardtop, rod holders and tandem-axle trailer. Built for serious fishing days offshore. Currently reserved — get in touch to be added to the waitlist or for similar inventory.",
    images: [listing4],
  },
];
