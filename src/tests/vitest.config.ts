import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        root: "./",
        setupFiles: [
            "./src/setup.ts" 
        ],
        coverage: {
            provider: "v8",
            reporter: ["text", "text-summary", "html"],
            reportsDirectory: "./coverage"
        },
    },
});
