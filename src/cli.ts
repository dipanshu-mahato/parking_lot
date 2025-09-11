#!/usr/bin/env node
import { createInterface } from 'node:readline';
import { stdin, stdout } from 'process';
import fs from 'fs';

class CLI {
    constructor(readonly arg?: string) { }

    async run(): Promise<void> {
        if (this.arg) {
            await this.runFile(this.arg);
        } else {
            this.runInteractive();
        }
    }

    private async runFile(filePath: string): Promise<void> {
        const rl = createInterface({
            input: fs.createReadStream(filePath),
            crlfDelay: Infinity,
        });

        for await (const line of rl) {
            const commmand = line.trim();
            if (!commmand) continue;

            console.log("file line:", commmand);
            // TODO: process the command
        }
    }

    private runInteractive(): void {
        const rl = createInterface({ input: stdin });

        rl.on("line", (line: string) => {
            const commmand = line.trim();
            if (!commmand) {
                return;
            }

            console.log("interactive:", commmand);
            // TODO: process the command

            if (commmand === "exit") rl.close();
        });

        rl.on("close", () => {
            console.log("exiting...");
            process.exit(0);
        });
    }
}

const cli = new CLI(process.argv[2]);
cli.run();
