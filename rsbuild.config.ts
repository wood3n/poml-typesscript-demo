import { defineConfig } from "@rsbuild/core";
import { pluginNodePolyfill } from "@rsbuild/plugin-node-polyfill";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginSvgr } from "@rsbuild/plugin-svgr";

export default defineConfig({
  plugins: [pluginReact(), pluginSvgr(), pluginNodePolyfill()],
  html: {
    favicon: "./public/favicon.svg",
    title: "Rsbuild Shadcn Boilerplate"
  }
});
