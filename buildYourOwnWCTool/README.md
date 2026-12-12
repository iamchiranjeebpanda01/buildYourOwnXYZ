# ccwc — Custom `wc` CLI Tool

A Node.js implementation of the Unix `wc` (word, line, character, and byte count) command-line utility built for the [Coding Challenges — Build Your Own `wc` Tool](https://codingchallenges.fyi/challenges/challenge-wc).

## Overview

`ccwc` reads text from a file path or standard input (`stdin`) and outputs byte, line, word, or character counts according to passed flags. It follows the Unix philosophy of single-purpose tools that compose cleanly with pipes and other CLI utilities.

## Prerequisites

- [Node.js](https://nodejs.org/) installed on your system (with TypeScript execution support / shebang configured on `index.ts`).
- **Platform note:** The shebang in `index.ts` is currently configured for Linux.

## Installation & Setup

1. Clone the repository and navigate to the project directory:
```bash
git clone https://github.com/iamchiranjeebpanda01/buildYourOwnXYZ.git
cd buildYourOwnWCTool
```



2. Install dependencies (if applicable):
```bash
npm install

```


3. Make the entry script executable and link the CLI globally:
```bash
chmod +x index.ts
npm link

```


## Usage

```bash
ccwc -c test.txt
ccwc -l test.txt
ccwc -w test.txt
ccwc -m test.txt
ccwc test.txt
cat test.txt | ccwc -l

```

## Implementation Roadmap

* **Step Zero — Setup:** Configure your Node.js/TypeScript environment and download the sample test file as `test.txt`.
* **Step One (`-c`):** Count and print the number of bytes in a given file.
* **Step Two (`-l`):** Count and print the number of lines in a given file.
* **Step Three (`-w`):** Count and print the number of words in a given file.
* **Step Four (`-m`):** Count and print the number of characters, accounting for locale and multibyte encodings.
* **Step Five (Default):** Handle invocations with no flags by outputting line, word, and byte counts.
* **Final Step (`stdin`):** Support reading from standard input when no filename is passed.