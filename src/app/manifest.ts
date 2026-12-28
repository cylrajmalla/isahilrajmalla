import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sahil Raj Malla",
    short_name: "Sahil Raj Malla",
    description:
      "HR leader and pioneer specializing in talent acquisition, people operations, employee experience, organizational development and business leadership.",
    start_url: "/",
    display: "standalone",
    background_color: "#070706",
    theme_color: "#070706",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
