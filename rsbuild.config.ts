import { defineConfig } from "@rsbuild/core";

export default defineConfig({
  output: {
    minify: false,
  },
  tools: {
    rspack: {
      output: {
        webassemblyModuleFilename: "[name].wasm",
      },
    },
  },
});
