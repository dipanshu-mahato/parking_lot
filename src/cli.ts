#!/usr/bin/env node

import { createInterface } from 'node:readline';
import { stdin } from 'process';
import fs from 'fs';
import { App } from '.';

class CLI {
    private readonly app = new App();

    constructor(readonly arg?: string) { }

    async run(): Promise<void> {
        /**
         * In file mode, we want to throw an error and stop execution on unknown command.
         * In interactive mode, we want to print an error message and continue.
         */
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

            try {
                const result = this.app.execute(commmand);
                console.log(result);
            }
            catch (err) {
                if (err instanceof Error) {
                    console.error("Error:", err.message);
                } else {
                    console.error("Error:", err);
                }
                rl.close();
                process.exit(1); // Exit on first error in file mode
            }
        }
    }

    private runInteractive(): void {
        const rl = createInterface({ input: stdin });
        rl.on("line", (line: string) => {
            const commmand = line.trim();
            if (!commmand) return;

            try {
                if (commmand === "exit") {
                    rl.close();
                    return;
                }

                const result = this.app.execute(commmand);
                console.log(result);
            }
            catch (err) {
                if (err instanceof Error) {
                    console.error("Error:", err.message);
                } else {
                    console.error("Error:", err);
                }
            }
        });

        rl.on("close", () => {
            process.exit(0);
        });
    }
}

const cli = new CLI(process.argv[2]);
cli.run();
