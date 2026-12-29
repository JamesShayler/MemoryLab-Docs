---
title: Your first memory scan
description: Write a tiny practice program, then find its score in memory with MemoryLab.
---

In this tutorial you find one number in the memory of a program you wrote
yourself. It takes three ideas: scan for the value you can see, change the
value, and narrow down.

Scanning only **reads**: nothing in this tutorial changes the other program.

This tutorial assumes you have [installed MemoryLab](/getting-started/install/) or
[built it](/getting-started/installation/), and can
[start it](/getting-started/first-launch/). You also need a C++ compiler for the
practice program.

## 1. Make a practice program

A small program of your own is the safest thing to practise on, and you know
exactly what it holds. Save this as `practice.cpp`:

```cpp
#include <iostream>
#include <string>

int main() {
  volatile int score = 5000;  // volatile: keep the number in memory
  std::string line;
  while (true) {
    std::cout << "Score: " << score << "  (type a new score, then press Enter)\n";
    if (!std::getline(std::cin, line)) break;
    try {
      score = std::stoi(line);
    } catch (...) {
      // Not a number: keep the old score.
    }
  }
}
```

Build and run it, here with `clang++` from
[llvm-mingw](https://github.com/mstorsjo/llvm-mingw):

```powershell
clang++ -static practice.cpp -o practice.exe
.\practice.exe
```

With MSVC, use `cl /EHsc practice.cpp` in a developer shell instead. Leave the
program running.

## 2. Choose the process

1. Start MemoryLab and stay in **Simple** mode.
2. Press <kbd>Ctrl</kbd>+<kbd>F</kbd>, type `practice` and select
   `practice.exe` in the list.
3. Select **Find a value in this program**.

The **Scanner** screen opens, headed **practice.exe** with its process ID.

## 3. Take the first scan

1. Under **What are you looking for?**, keep **A whole number I can see**.
2. In **The number on screen right now**, type `5000`.
3. Select **First scan**.

![The Find a value part of the scanner in Simple mode. A whole number I can see is selected under What are you looking for, 5000 is typed as the number on screen, and the First scan button is below.](../../../assets/screenshots/scan-setup.png)

When the pass ends, **This scan** reads "Pass 1 finished:" followed by the number
of matches, with **Narrow down** and a table of **Results** below it. A program this small may give
only one match. In most programs there are many, because other parts of their
memory hold the same number by chance; the next steps are how you tell them
apart.

![Simple mode after the first pass: 1 match. The Narrow down choices sit above a results table with one address showing 5000 under Value now, with Change or freeze and Make pointer actions.](../../../assets/screenshots/scan-results.png)

## 4. Change the value and narrow down

1. In the practice program, type `6250` and press <kbd>Enter</kbd>.
2. In MemoryLab, under **Narrow down**, keep **I know it: it is now…**.
3. In **Value**, type `6250`.
4. Select **Narrow down**.

Only addresses that held 5000 before and hold 6250 now are kept.

## 5. Repeat until few remain

Type another score in the practice program and narrow down again with the new
number. Stop when one or a few results are left.

You can also narrow without typing the number: type a larger score and choose
**It has increased**, or a smaller one and choose **It has decreased**.

## 6. Confirm what you found

Change the score once more and watch the table. MemoryLab re-reads the visible
rows about every one and a half seconds. The address that holds your score shows
the new number in **Value now**, marked **changed**.

![Simple mode after narrowing to 6250: pass 2 finished with 1 match, and its row now reads 7100 under Value now, marked changed.](../../../assets/screenshots/scan-narrowed.png)

## What you learned

- A first scan finds every place that holds a value.
- Narrowing keeps the places that follow the value as it changes.
- An address is only valid while that run of the program lasts. Close the
  practice program, start it again, and the score may be somewhere else.

Select **New scan** when you want to start over.

Next: [change the score you found](/getting-started/first-memory-edit/). The
[memory scanner guide](/user-guide/memory-scanner/) describes every control, and [Understanding scan results](/concepts/scan-results/) explains how
matching works.

## If you find nothing

- Check that the number you typed is the one on screen now.
- Make sure you selected `practice.exe` itself.
- In other programs, a number may be stored with decimals even if none are
  shown. Start a new scan and choose **A number with decimals**.

See [Troubleshooting](/advanced/troubleshooting/#scanning) for more.
