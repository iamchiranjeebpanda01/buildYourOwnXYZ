import process from "node:process";
import {
  getInputBufferSize,
  countNumberOfLines,
  countCharacters,
  countWords,
  getAllFileDetails,
} from "./utils.ts";

export default function handlePipingTerminalInput(): void {
  const inputBufferStream = process.stdin;
  const terminalInput: string[] = process.argv;

  switch (terminalInput[2]) {
    case "-c": {
      const buffersize = getInputBufferSize(inputBufferStream)
        .then((bufferSize) => {
          console.log(bufferSize, " ");
          process.exitCode = 0;
        })
        .catch((err) => {
          console.error(err);
          process.exitCode = 1;
        });
      break;
    }

    case "-l": {
      countNumberOfLines(null, inputBufferStream)
        .then((count) => {
          console.log(count);
          process.exitCode = 0;
        })
        .catch((err) => {
          console.error(err);
          process.exitCode = 1;
        });
      break;
    }

    case "-w": {
      countWords(null, inputBufferStream)
        .then((count) => {
          console.log(count);
          process.exitCode = 0;
        })
        .catch((err) => {
          console.error(err);
          process.exitCode = 1;
        });
      break;
    }

    case "-m": {
      countCharacters(null, inputBufferStream)
        .then((count) => {
          console.log(count);
          process.exitCode = 0;
        })
        .catch((err) => {
          console.error(err);
          process.exitCode = 1;
        });
      break;
    }

    case undefined: {
      getAllFileDetails(null, inputBufferStream);
      break;
    }

    default: {
      console.error("Usage: ccwc [-clmw] file");
      process.exitCode = 1;
    }
  }
}
