import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

import type { TrackerSnapshot } from "@/types/tracker";

const repoRoot = process.cwd();
const bundledPythonPath = "C:\\Users\\Vishnu Prakash\\.cache\\codex-runtimes\\codex-primary-runtime\\dependencies\\python\\python.exe";

function withPyArgs(pythonCommand: string, scriptPath: string, inputPath: string, outputPath: string) {
  if (pythonCommand.toLowerCase().endsWith("py.exe") || path.basename(pythonCommand).toLowerCase() === "py") {
    return [pythonCommand, ["-3", scriptPath, inputPath, outputPath]] as const;
  }

  return [pythonCommand, [scriptPath, inputPath, outputPath]] as const;
}

async function runPythonScript(scriptRelativePath: string, inputPath: string, outputPath: string) {
  const scriptPath = path.join(repoRoot, scriptRelativePath);
  const candidates = [process.env.PYTHON_EXECUTABLE, bundledPythonPath, "python", "py"].filter(Boolean) as string[];
  let lastError = "No Python runtime was available.";

  for (const candidate of candidates) {
    try {
      await new Promise<void>((resolve, reject) => {
        const [command, args] = withPyArgs(candidate, scriptPath, inputPath, outputPath);
        const child = spawn(command, args, { stdio: ["ignore", "pipe", "pipe"] });
        let stderr = "";

        child.stderr.on("data", (chunk) => {
          stderr += chunk.toString();
        });

        child.on("error", (error) => reject(error));
        child.on("close", (code) => {
          if (code === 0) {
            resolve();
            return;
          }

          reject(new Error(stderr || `Python script exited with code ${code}.`));
        });
      });

      return;
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
  }

  throw new Error(lastError);
}

export async function snapshotToWorkbookBuffer(snapshot: TrackerSnapshot) {
  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "questify-export-"));
  const inputPath = path.join(tempDir, "snapshot.json");
  const outputPath = path.join(tempDir, "backup.xlsx");

  try {
    await fs.writeFile(inputPath, JSON.stringify(snapshot), "utf-8");
    await runPythonScript("scripts/backup_to_excel.py", inputPath, outputPath);
    return await fs.readFile(outputPath);
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true });
  }
}

export async function workbookBufferToSnapshot(fileBuffer: Buffer) {
  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "questify-import-"));
  const inputPath = path.join(tempDir, "backup.xlsx");
  const outputPath = path.join(tempDir, "snapshot.json");

  try {
    await fs.writeFile(inputPath, fileBuffer);
    await runPythonScript("scripts/backup_from_excel.py", inputPath, outputPath);
    const text = await fs.readFile(outputPath, "utf-8");
    return JSON.parse(text) as TrackerSnapshot;
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true });
  }
}
