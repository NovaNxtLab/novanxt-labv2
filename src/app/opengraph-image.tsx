import { ogCard, ogSize } from "@/lib/og/card";

export const alt = "NovaNxt Lab — hands-on computer courses in Kandivali West, Mumbai";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    eyebrow: "Computer courses",
    title: "Learn tech by building real things.",
    sub: "AI, Python, Web Development, Excel, Tally, Design & Kids Computer courses — free demo class.",
    chips: ["AI + ML", "Python", "Full Stack", "Excel", "Tally", "Kids"],
  });
}
