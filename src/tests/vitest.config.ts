import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        root: "./", // Set the root to the current directory
        setupFiles: [
            "./src/setup.ts" // Adjust the path to be relative to the root
        ],
        coverage: {
            provider: "v8",
            reporter: ["text", "text-summary", "html"],
            reportsDirectory: "./coverage"
        },
    },
});
