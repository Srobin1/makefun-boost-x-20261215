// Hand the grader our list of Boost X quote posts.
import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const botRoot = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outRoot = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outRoot, { recursive: true });
copyFileSync(resolve(botRoot, "POSTS.json"), resolve(outRoot, "POSTS.json"));
console.log(`Quote post list ready in ${outRoot}.`);
