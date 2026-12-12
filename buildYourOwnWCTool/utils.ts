import fs from "node:fs";
import readline from "node:readline";
import { type  Readable, PassThrough } from "node:stream";

export function getFileSize(filePath: string): number {
  return fs.statSync(filePath as string).size;
}

export async function getInputBufferSize(input: Readable): Promise<number> {
  let size = 0;
  for await (const chunk of input) {
    size +=
      typeof chunk === "string"
        ? Buffer.byteLength(chunk, "utf8")
        : chunk.length;
  }
  return size;
}

export async function countNumberOfLines(
  filePath: string | null,
  input?: Readable,
): Promise<number> {
  let source: NodeJS.ReadableStream;
  if (filePath) {
    source = fs.createReadStream(filePath);
  } else if (input) {
    source = input;
  } else {
    throw new Error("Either filePath or input must be provided");
  }

  const rl = readline.createInterface({
    input: source,
    crlfDelay: Infinity,
  });

  let lineCount = 0;
  for await (const _ of rl) {
    lineCount++;
  }

  return lineCount;
}

export async function countCharacters(
  filePath: string | null,
  inputStream?: Readable,
): Promise<number> {
  let text = "";
  if (filePath) {
    text = fs.readFileSync(filePath, "utf8");
  } else {
    if (inputStream) {
      inputStream.setEncoding("utf8");
      for await (const chunk of inputStream) {
        text += chunk;
      }
    } else {
      throw new Error("Either filePath or input must be provided");
    }
  }
  const systemLocale = Intl.DateTimeFormat().resolvedOptions().locale;
  const segmenter = new Intl.Segmenter(systemLocale, {
    granularity: "grapheme",
  });
  let characterCount = 0;

  for (const _ of segmenter.segment(text)) {
    characterCount++;
  }

  return characterCount;
}

export async function countWords(
  filePath: string | null,
  inputStream?: Readable,
): Promise<number> {
  let count = 0;
  let inWord = false;
  let inputFileReadStream: NodeJS.ReadableStream;

  if (filePath) {
    inputFileReadStream = fs.createReadStream(filePath, {
      encoding: "utf8",
    });
  } else {
    if (inputStream) {
      inputFileReadStream = inputStream.setEncoding("utf8");
    } else {
      throw new Error("Either filePath or input must be provided");
    }
  }

  for await (const chunk of inputFileReadStream) {
    for (const ch of chunk as string) {
      const isSpace = /\s/.test(ch);
      if (!isSpace && !inWord) count++;
      inWord = !isSpace;
    }
  }

  return count;
}

export async function getAllFileDetails(
  filePath: string | null,
  inputStream?: Readable,
) {

  if (!filePath && !inputStream) {
    throw new Error("Either filePath or input must be provided");
  }
  
  let lineCount: number | undefined;
  let wordCount: number | undefined;
  let fileSize: number | undefined;

  if (filePath) {
    lineCount = await countNumberOfLines(filePath);
    wordCount = await countWords(filePath);
    fileSize = getFileSize(filePath as string);
    console.log(lineCount, " ", wordCount, " ", fileSize, " ", filePath);
    process.exitCode = 0;
    return;  
  }
  

  if (inputStream) {
    const inputSreamForLine = new PassThrough();
    const inputSreamForWords = new PassThrough();
    const inputStreamForSize = new PassThrough();
  
    for (const copy of [inputSreamForLine, inputSreamForWords, inputStreamForSize]) {
      inputStream.pipe(copy);
    }
    inputStream.on("error", (err) => {
      inputSreamForLine.destroy(err);
      inputSreamForWords.destroy(err);
      inputStreamForSize.destroy(err);
    });
  
    // Must be consumed concurrently, otherwise backpressure deadlocks
     [lineCount, wordCount, fileSize] = await Promise.all([
      countNumberOfLines(null, inputSreamForLine as Readable),
      countWords(null, inputSreamForWords as Readable),
      getInputBufferSize(inputStreamForSize as Readable),
    ]);
  
    console.log(lineCount, " ", wordCount, " ", fileSize);
    process.exitCode = 0;
    return;
  }
  
}
