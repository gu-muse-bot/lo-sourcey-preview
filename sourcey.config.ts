import { defineConfig, markdown, godoc } from "sourcey";

export default defineConfig({
  name: "lo",
  siteUrl: "https://gu-muse-bot.github.io/lo-sourcey-preview",
  repo: "https://github.com/samber/lo",
  navigation: {
    tabs: [
      { tab: "Docs", slug: "", source: markdown({ groups: [
        { group: "Start", pages: ["index"] },
      ] }) },
      { tab: "API Reference", slug: "reference", source: godoc({ snapshot: "./godoc.json", mode: "snapshot" }) },
    ],
  },
});
