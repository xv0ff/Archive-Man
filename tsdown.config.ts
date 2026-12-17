import { defineConfig } from "tsdown";

export default defineConfig([
    {
        entry: ["src/index.ts"],
        outDir: "dist",
        format: ["esm"],
        target: "node24",
        clean: true
    },
    {
        entry: ["src/Client/main.ts"],
        outDir: "public/scripts",
        format: ["esm"],
        target: "esnext",
        clean: true,
        minify: true
    }
]);
