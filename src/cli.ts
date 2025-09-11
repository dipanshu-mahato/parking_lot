#!/usr/bin/env node
import { createInterface } from 'readline';
import { stdin } from 'process';
import fs from 'fs';

async function runFile(filePath: string): Promise<void> {
    const rl = createInterface({
        input: fs.createReadStream(filePath),
        crlfDelay: Infinity
    });

    for await (const line of rl) {
        const trimmed = line.trim();

        if (trimmed.length === 0) continue;
        // console.log(trimmed);
        // TODO: process the command
    }
}

function runInteractive() {
    const rl = createInterface({
        input: stdin
    });
    rl.on('line', (line: string) => {
        const trimmed = line.trim();
        console.log('trimmed:', trimmed);

        // TODO: process the command
    })
}

const arg = process.argv[2];
if (arg) {
    runFile(arg);
} else {
    runInteractive();
}
