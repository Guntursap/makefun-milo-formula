import { writeFileSync, mkdirSync } from "node:fs";

// Scene-locked: the Milo animation formula. Gate: 1-1000 chars, UTF-8.
// Prompt template, workflow, toolchain + settings, scene-by-scene Milo application.
const ENTRY =
  "MILO LOCK: orange tabby, green eyes, red scarf, lantern glow warm #FFB347. TEMPLATE: [shot] Milo + [action] + [place] + rain + lantern light, same seed, same lens 35mm. WORKFLOW: 1) character sheet first, 2) storyboard 6 scenes, 3) generate keyframes, 4) motion pass, 5) sound pass. TOOLS: image model for keys, video model 24fps, upscaler, DAW for rain + purr + lantern hum. SETTINGS: seed locked, CFG 7, motion 0.4, denoise 0.3. SCENES: S1 rainy street, Milo finds lantern; S2 lantern lights, rain slows; S3 alley chase; S4 rooftop, city glow; S5 lantern dims, Milo shares light; S6 dawn, lantern becomes sunrise. CHECK: same cat every frame, same scarf knot, same glow color, rain direction constant.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
const text = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
