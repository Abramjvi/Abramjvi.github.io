import PictureRailGallery from "@/components/ui/picture-rail-gallery";
import type { PictureRailItem } from "@/components/ui/picture-rail-gallery";

const ARTIST = "Abram Januar Putra Wibowo";

/** Selected works on the homepage wall. `aspect` = width ÷ height of the source file. */
export const FEATURED_PRINTS: PictureRailItem[] = [
  {
    id: "within-the-earth",
    title: "Within the Earth",
    artist: ARTIST,
    year: "2025",
    image: "/photos/cave01.jpg",
    aspect: 1,
    frame: "black",
    mat: true,
    drop: 0.04,
    tag: "Landscape",
    details: ["Series 01 · Landscape", "Alam Indonesia"],
  },
  {
    id: "live-current",
    title: "Live Current",
    artist: ARTIST,
    year: "2026",
    image: "/photos/concert01.jpg",
    aspect: 2048 / 1152,
    frame: "oak",
    drop: 0.1,
    tag: "Night",
    details: ["Series 03 · Night", "Indoor & Outdoor"],
  },
  {
    id: "the-quiet-coast",
    title: "The Quiet Coast",
    artist: ARTIST,
    year: "2025",
    image: "/photos/sea01.jpg",
    aspect: 851 / 1280,
    frame: "white",
    mat: true,
    drop: -0.02,
    tag: "Landscape",
    details: ["Series 01 · Landscape", "Alam Indonesia"],
  },
  {
    id: "city-afterglow",
    title: "City Afterglow",
    artist: ARTIST,
    year: "2025",
    image: "/photos/city01.jpg",
    aspect: 1152 / 2048,
    frame: "black",
    drop: 0.02,
    tag: "Street",
    details: ["Series 02 · Street", "Indonesia"],
  },
  {
    id: "urban-lines",
    title: "Urban Lines",
    artist: ARTIST,
    year: "2025",
    image: "/photos/city03.jpg",
    aspect: 2048 / 1152,
    frame: "white",
    mat: true,
    drop: 0.14,
    tag: "Street",
    details: ["Series 02 · Street", "Indonesia"],
  },
  {
    id: "underground-falls",
    title: "Underground Falls",
    artist: ARTIST,
    year: "2025",
    image: "/photos/cav02.jpg",
    aspect: 960 / 1280,
    frame: "oak",
    mat: true,
    drop: 0.03,
    tag: "Landscape",
    details: ["Series 01 · Landscape", "Alam Indonesia"],
  },
];

export default function HeroGallery() {
  return (
    <PictureRailGallery
      items={FEATURED_PRINTS}
      caption="Select a print to light it, then open it to turn it over and read the label."
      autoplay
      interval={3200}
      labels={{ front: "Front", back: "Back", close: "Close", open: "Click to view" }}
    />
  );
}
