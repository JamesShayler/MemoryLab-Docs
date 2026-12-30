---
title: Keeping values after closing
description: Keep frozen values in a program after MemoryLab closes, change them with the Insert menu, release them, and understand the risks.
---

A [freeze](/user-guide/memory-editor/#freezing-a-value) ends when MemoryLab
closes. **Keep after closing** hands frozen values to a small library,
`memorylab-keeper.dll`, which MemoryLab loads into the program. The library puts
the values back from inside the program, about every 2 milliseconds, until you
release them or the program exits. It is new in MemoryLab 0.1.1.

:::danger[Read this first]
- **You can be banned.** Anti-cheat may treat a loaded library as cheating.
  MemoryLab refuses a program that has a known anti-cheat library loaded, but
  that list is not complete. Do not use this on online games or other software
  whose rules forbid it.
- **The program can crash or damage its saves.** The library holds fixed
  addresses. If the program frees one and uses the memory for something else,
  that is overwritten too. Back up save files first.
:::

Keeping values in a game has been confirmed to work. The
[Insert menu](#the-insert-menu) has not been tried on a real game.

Nothing about the library is hidden: it appears in the program's list of loaded
modules. It changes no code and no memory protection.

## Keep values

1. [Freeze](/user-guide/memory-editor/#freezing-a-value) the values you want.
2. In the bar above every view that says how many values are frozen, select
   **Keep after closing** beside the program's name. It covers that program's
   active freezes.
3. A window titled **MemoryLab - Confirm keeping values** shows the program, its
   path and every address and value. Select **Load and keep**; **Cancel** is the
   default.
4. The values move from the frozen list to **Kept after closing**. You can now
   close MemoryLab.

When you open MemoryLab again while the program is still running, **Kept after
closing** lists the values again, with how often each was put back.

While a value is kept, MemoryLab refuses to change or freeze the same bytes.
Release it first.

## The Insert menu

Press <kbd>Insert</kbd> while the program is in front to open a small window
titled **MemoryLab - kept values (Insert closes)**. It works whether or not
MemoryLab is open.

For each kept value it shows the type, the address, a box with the value and
whether it is being put back.

- To change a value, type a new one and press <kbd>Enter</kbd> or select
  **Set**. Text that does not fit the value's type and size is shown as **not
  accepted**. A value of a type that is neither a number nor text is shown and
  typed as hexadecimal bytes.
- **Release** gives up one value; **Release all** gives up all of them.
- <kbd>Insert</kbd> or <kbd>Esc</kbd> closes the window.

The menu asks for no confirmation. Changes and releases made there are recorded
in the [write log](/user-guide/memory-editor/#the-write-log).

The menu is an ordinary window belonging to the program; nothing is drawn into
the program's own picture. So:

- It may not show over **exclusive full screen**. Use windowed or borderless
  mode.
- It takes the focus while open, and **some games pause** then.
- **Insert is taken** while the program is in front, so the program's own use of
  that key does not work while values are kept.
- **Console programs do not get the Insert key.** Change or release their values
  from MemoryLab.

## Release values

Do any of these:

- In MemoryLab, under **Kept after closing**, select **Release** beside a value
  or **Release all** beside the program.
- In the program, open the [Insert menu](#the-insert-menu) and select
  **Release** or **Release all**.
- Close the program.

No confirmation is needed. A released value stays as it was last written until
the program changes it. When no value is left, the library unloads.

## Limits

- **64-bit programs only.**
- **At most 16 values** in one program, each at most 16 bytes, and no two
  covering the same byte.
- Values are kept at **fixed addresses**. They do not follow a value that moves.
- They **end when the program closes**. They are not saved for its next run.
- A value **stops** by itself if its memory can no longer be written, and never
  resumes. It cannot tell that memory has been reused for something else while
  it stays writable.
- The program can still show or use its own value for a moment before yours is
  put back.

## When it is refused or does not work

MemoryLab refuses to keep values in a program that is not 64-bit, has a known
anti-cheat library loaded, does not give its list of loaded modules, or cannot be
opened with the access needed. It also refuses its own processes and any memory
it [does not write to](/user-guide/memory-editor/#what-is-refused-and-why).

**Antivirus software may block it**, because an unsigned program is loading a
library into another program. MemoryLab then reports that the values were not
kept.

The library is loaded from a copy in a `keeper-` folder under
`%LOCALAPPDATA%\SHARLAB\MemoryLab`, so that a running program does not get in the
way of updating MemoryLab.
