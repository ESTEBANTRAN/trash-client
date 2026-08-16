import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export class ProcessWatcher {
  private activeHook = false;
  private timer: NodeJS.Timeout | null = null;
  private readonly TARGETS = ["RotMG Exalt.exe", "Realm of the Mad God.exe"];

  constructor(private onFound: (pid: number) => void) {}

  public start(intervalMs = 1500): void {
    this.timer = setInterval(async () => {
      if (this.activeHook) return;
      try {
        const pid = await this.scanProcesses();
        if (pid) {
          this.activeHook = true;
          this.onFound(pid);
        }
      } catch {
        // En espera de ejecución del proceso
      }
    }, intervalMs);
  }

  public stop(): void {
    if (this.timer) clearInterval(this.timer);
    this.activeHook = false;
  }

  private async scanProcesses(): Promise<number | null> {
    const isWin = process.platform === "win32";
    const cmd = isWin ? "tasklist /FO CSV /NH" : "ps -e -o pid,comm";
    const { stdout } = await execAsync(cmd);

    for (const target of this.TARGETS) {
      if (stdout.toLowerCase().includes(target.toLowerCase())) {
        if (isWin) {
          const lines = stdout.split("\r\n");
          for (const line of lines) {
            if (line.toLowerCase().includes(target.toLowerCase())) {
              const match = line.match(/"([^"]+)"\s*,\s*"(\d+)"/);
              if (match) return parseInt(match[2], 10);
            }
          }
        }
        return 1;
      }
    }
    return null;
  }
}
