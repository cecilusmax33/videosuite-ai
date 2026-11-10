export interface Document {
  id: string;
  name: string;
  filename: string;
  category: string;
  description: string;
  pages: number;
  size: string;
  type: string;
}

export const documents: Document[] = [
  {
    id: "adobe-premiere-manual-1",
    name: "Adobe Premiere Pro Manual - Part 1",
    filename: "AdobePremiereManual_1.pdf",
    category: "Adobe Premiere Pro",
    description:
      "Comprehensive guide covering Premiere Pro interface, basic editing workflows, timeline navigation, and project setup fundamentals.",
    pages: 245,
    size: "12.4 MB",
    type: "Manual",
  },
  {
    id: "adobe-premiere-manual-2",
    name: "Adobe Premiere Pro Manual - Part 2",
    filename: "AdobePremiereManual_2.pdf",
    category: "Adobe Premiere Pro",
    description:
      "Advanced editing techniques, multi-cam editing, dynamic linking with After Effects, and advanced audio workflows.",
    pages: 312,
    size: "15.8 MB",
    type: "Manual",
  },
  {
    id: "adobe-premiere-manual-3",
    name: "Adobe Premiere Pro Manual - Part 3",
    filename: "AdobePremiereManual_3.pdf",
    category: "Adobe Premiere Pro",
    description:
      "Color grading with Lumetri scopes, advanced effects, motion graphics templates, and export/delivery workflows.",
    pages: 198,
    size: "10.2 MB",
    type: "Manual",
  },
  {
    id: "davinci-resolve-beginners-guide",
    name: "DaVinci Resolve 17 Beginner's Guide",
    filename: "DaVinci-Resolve-17_Beginners-Guide.pdf",
    category: "DaVinci Resolve",
    description:
      "Complete beginner's guide to DaVinci Resolve 17 covering all pages: Media, Cut, Edit, Fusion, Color, Fairlight, and Deliver.",
    pages: 428,
    size: "22.1 MB",
    type: "Guide",
  },
];

export function getDocument(id: string): Document | undefined {
  return documents.find((d) => d.id === id);
}

export function getDocumentsByCategory(category: string): Document[] {
  return documents.filter((d) => d.category === category);
}
