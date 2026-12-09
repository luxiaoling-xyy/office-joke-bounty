import { mkdir, writeFile } from "node:fs/promises";

export const joke = "Our office introduced focus time: now we ignore Slack with executive approval.";

async function writeEntry(text: string): Promise<void> {
  try {
    await mkdir("/output", { recursive: true });
    await writeFile("/output/entry.txt", `${text}\n`, "utf8");
  } catch {
    await mkdir("./output", { recursive: true });
    await writeFile("./output/entry.txt", `${text}\n`, "utf8");
  }
}

await writeEntry(joke);
console.log([...joke].length);
