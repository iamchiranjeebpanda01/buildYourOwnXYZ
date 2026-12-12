#!/usr/bin/env node

/*
  !! Requirement !!
    1. Step One
      >ccwc -c test.txt
        342190 test.txt

    2. Step Two
      >ccwc -l test.txt
          7145 test.txt

    3. Step Three
      >ccwc -w test.txt
         58164 test.txt

    4. Step Four
      >wc -m test.txt
        339292 test.txt

      >ccwc -m test.txt
        339292 test.txt

    5. Step Five
      >ccwc test.txt
          7145   58164  342190 test.txt

    6. Step Six
      >cat test.txt | ccwc -l
          7145
*/

/*
!! Key Learnings and Takeaway !!
1. The core is the 17 rules of the Unix philosophy (Chapter 1). Paraphrased, they say:
  * Modularity, composition, separation: build small parts with clean interfaces, design programs to work with other programs,
    and keep policy apart from mechanism and interface apart from engine.
  * Clarity, simplicity, parsimony: prefer clarity to cleverness, add complexity only where unavoidable, and write a big program
    only when nothing else will do.
  * Transparency and robustness: make behavior visible so it can be inspected and debugged. Robustness follows from transparency plus simplicity.
  * Representation: put knowledge in data so the program logic can stay simple.
  * Least surprise and silence: interfaces should behave as expected, and a program with nothing surprising to report should say nothing.
  * Repair: recover where you can, but when you must fail, fail loudly and early.
  * Economy and generation: programmer time is costlier than machine time, so write programs that write programs instead of hand-coding.
  * Optimization: get it working first, then optimize. Chapter 12 adds "measure before optimizing."
  * Diversity and extensibility: distrust claims of "one true way," and design for a future that arrives sooner than expected.

2. Locale - Globalization:
  * A locale is a bundle of user-environment settings. It covers language, country/region, and script. The OS and applications use it to pick
    the right conventions for sort order, keyboard layout, and date, time, number, and currency formats.
  * LCIDs are the older way to identify a locale. Windows and its application APIs formerly used Language Code Identifiers (LCIDs) to specify locales.
  * BCP 47 is the newer standard. Newer API versions support BCP 47 locale names, such as en-US. LCIDs only cover a limited subset of the locales
    BCP 47 can express, which is the main reason to prefer BCP 47 in new code.
*/
import process from "node:process";
import handleManualInput from "./manualInputLogic.ts";
import handlePipingTerminalInput from "./pipingInputLogic.ts";

const main: () => void = () => {
  const isManualInputFromTerminal = process.stdin.isTTY;
  isManualInputFromTerminal ? handleManualInput() : handlePipingTerminalInput();
};

main();
