import process from "node:process";
import fs from "node:fs";
import {
  getFileSize,
  countNumberOfLines,
  countCharacters,
  countWords,
  getAllFileDetails,
} from "./utils.ts";

export default function handleManualInput(): void {
  const terminalInput: string[] = process.argv;
  const terminalInputSize: number = terminalInput.length;
  if (terminalInputSize === 2) {
    console.error("Usage: ccwc [-clmw] file");
    process.exitCode = 1;
  }

  const isFileInputProvided: boolean | undefined =
    terminalInput.find((input) => !input.startsWith("-")) !== undefined;

  if (!isFileInputProvided) {
    console.error("Not a valid file. Usage: ccwc [-clmw] file");
    process.exitCode = 1;
  }

  const file: string | undefined = terminalInput.pop();

  if (file) {
    if (!fs.statSync(file).isFile()) {
      console.error("Not a valid file. Usage: ccwc [-clmw] file");
      process.exitCode = 1;
    }
  }

  if (terminalInputSize === 3) {
    getAllFileDetails(file as string);
    process.exitCode = 0;
  } else {
    switch (terminalInput[2]) {
      case "-c": {
        const fileSize = getFileSize(file as string);
        console.log(fileSize + " " + file);
        process.exitCode = 0;
        break;
      }

      case "-l": {
        countNumberOfLines(file as string)
          .then((count) => {
            console.log(count, " ", file);
            process.exitCode = 0;
          })
          .catch((err) => {
            console.error(err);
            process.exitCode = 1;
          });
        break;
      }

      case "-m": {
        countCharacters(file as string)
          .then((characterCount) => {
            console.log(characterCount + " " + file);
            process.exitCode = 0;
          })
          .catch((err) => {
            console.error(err);
            process.exitCode = 1;
          });

        break;
      }

      case "-w": {
        countWords(file as string)
          .then((count) => {
            console.log(count + " " + file);
            process.exitCode = 0;
          })
          .catch((err) => {
            console.error(err);
            process.exitCode = 1;
          });
        break;
      }

      default: {
        console.error("Usage: ccwc [-clmw] file");
        process.exitCode = 1;
      }
    }
  }
}
