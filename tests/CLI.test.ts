import { execSync } from "child_process";
import fs from "fs";
import path from "path";

describe("CLI file mode", () => {
    it("executes commands from file", () => {
        const tmpFile = path.join(__dirname, "input.txt");
        fs.writeFileSync(
            tmpFile,
            `create_parking_lot 1\n` +
            `park KA-01-HH-1234 White\n` +
            `status\n`
        );

        const output = execSync(`node dist/cli.js ${tmpFile}`, { timeout: 200 }).toString();
        expect(output).toContain("Created a parking lot");
        expect(output).toContain("Allocated slot number: 1");

        fs.unlinkSync(tmpFile);
    });
});
