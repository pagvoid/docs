import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://www.pagvoid.com/",
    title: "Pagvoid",
    description: "Notes on how browsers work and how to learn English.",
    author: "Pagvoid",
    lang: "en",
    timezone: "Asia/Shanghai",
  },
  features: {
    search: "pagefind",
    toc: true,
    dynamicOgImage: true,
  },
});
