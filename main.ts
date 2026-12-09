import { mkdir, writeFile } from "node:fs/promises";

const joke = "Our office printer finally joined the wellness program: it takes a paper break every time someone needs a deadline.";
const destination = "/output";

try {
  await mkdir(destination, { recursive: true });
} catch {
  await mkdir("./output", { recursive: true });
}

let outputPath = `${destination}/entry.txt`;
try {
  await writeFile(outputPath, `${joke}\n`, "utf8");
} catch {
  outputPath = "./output/entry.txt";
  await mkdir("./output", { recursive: true });
  await writeFile(outputPath, `${joke}\n`, "utf8");
}

console.log([...joke].length);
