import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Ensure custom user brand images are copied to public/images
try {
  const destDir = path.resolve(process.cwd(), "public/images");
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  const source1 = "C:\\Users\\hp\\.gemini\\antigravity-ide\\brain\\a55d793a-d7b6-42fa-9fd2-67528040800d\\.user_uploaded\\media_1787823203413.jpg";
  const source2 = "C:\\Users\\hp\\.gemini\\antigravity-ide\\brain\\a55d793a-d7b6-42fa-9fd2-67528040800d\\.user_uploaded\\media_1787823203449.jpg";
  if (fs.existsSync(source1)) {
    fs.copyFileSync(source1, path.join(destDir, "sip-vid-bite-host.jpg"));
  }
  if (fs.existsSync(source2)) {
    fs.copyFileSync(source2, path.join(destDir, "sip-vid-bite-kitchen.jpg"));
  }
} catch (e) {
  console.error("Image sync notice:", e);
}

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
});
