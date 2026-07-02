import type { MetadataRoute } from "next";
import { profile } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} Portfolio`,
    short_name: profile.firstName,
    description: `${profile.name} — ${profile.role}`,
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAFC",
    theme_color: "#8B7CF6",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
