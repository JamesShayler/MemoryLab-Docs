---
title: Debugger
description: Find what writes to a value, stop one instruction writing, and pause and step a program.
---

The debugger shows which code in a program writes a value. It can switch off one
writing instruction until you turn it back on, and in Advanced mode it can also
find reads, pause and step the program and set breakpoints.

:::danger[New and never tried on a real game]
The debugger has only been tested on MemoryLab's own test programs. **It can
crash the program it is attached to**, make it slow or close it. Save your work
in the program first. See [the limits](#what-cannot-be-guaranteed) before you use
it on anything you care about.
:::

It is an ordinary Windows user-mode debugger. It does not hide, does not work
around programs that detect or refuse a debugger, and does not touch protected
processes. Do not use it on online games.

## Find what writes to this

1. Find the address of the value, for example with the
   [memory scanner](/user-guide/memory-scanner/), and show it in the
   [memory editor](/user-guide/memory-editor/).
2. Set **Kind of value** to match it.
3. Select **Find what writes to this**. The button is under **Change or freeze**
   in the editor and, in Advanced mode, on each entry of the watchlist.
4. If the debugger is not attached to the program yet, answer the Windows dialog
   **MemoryLab - Confirm debugger**. It is attached only if you choose **Attach
   debugger**; the default is **Cancel**.

   ![Windows dialog titled MemoryLab - Confirm debugger, asking to attach a debugger to find what writes to 4 bytes. It warns that the program can notice, slow down, close or crash, names practice.exe and its path, and offers Attach debugger and Cancel.](../../../assets/screenshots/debugger-confirm.png)

5. The **Debugger** screen opens and says **Watching. Go to the program and make
   the value change.** Do something in the program that changes the value.
6. Each instruction that wrote it appears under **Instructions found**, with the
   place in the program (such as `game.exe+0x1050`) and how often it wrote.
   The most frequent come first.
7. Open **Details** for the address, instruction, bytes, thread and the
   processor registers just after the latest time.
8. Select **Stop watching** when you have what you need, then **Detach** when you
   have finished with the program.

![The Debugger screen in Simple mode: a bar reading Debugger attached to practice.exe with Detach, a warning, What writes to this value with the address and Watching, 3 times so far, and under Instructions found practice.exe+0x14B1, wrote 3 times, with Stop this instruction writing and Details.](../../../assets/screenshots/debugger.png)

Watching does not pause the program. Each write holds up the writing thread for
some 50 to 100 microseconds, so a value written in a tight loop slows the program
down until you stop watching.

A watch covers 1 to 8 bytes, according to the kind of value or the number of
bytes selected. One value is watched at a time: watching another stops the first.

In Advanced mode, **Find what reads this** in the editor also finds reads. Instructions that only write are listed too, because the processor cannot
report reads alone.

### What can be missed

- A row marked **Not certain: this is the likeliest instruction** may name the
  wrong instruction. **The instruction itself could not be found** means only the
  place where the program went on is known.
- A place described as **code outside any program file** is code the program
  generated while running, as some game engines do.
- Writes made by Windows for the program (such as reading a file into the value),
  by other programs including MemoryLab, by the graphics card, and by threads
  hidden from debuggers are not seen.
- A value can move to another address. Nothing more is then found at the old one.
- At most 100 instructions are listed for a watch.

## Stop this instruction writing

On a row under **Instructions found**, select **Stop this instruction writing**,
and in the dialog **MemoryLab - Confirm code change** choose **Stop this
instruction**. MemoryLab replaces the instruction with one that does nothing.

![Windows dialog titled MemoryLab - Confirm code change: the address, place, instruction and bytes, a warning that the same instruction may write other values, and Stop this instruction and Cancel.](../../../assets/screenshots/debugger-stop-confirm.png)

:::caution
One instruction often writes many values, for example the same field of every
object of a kind. All of them then stop changing, not only the value you watched.
The program may misbehave, crash or save wrong data.
:::

To undo it, select **Let it write again**. It is also turned back on when you
detach or close MemoryLab normally. A switched-off instruction that is not in the
current list appears under **Switched-off instructions**.

The button is offered only where MemoryLab can do this safely. It is not offered
or is refused if:

- the instruction is not certain, or the memory no longer holds the same bytes;
- the instruction does more than write memory and set processor flags, such as a
  `push`, `call`, string or exchange instruction;
- a breakpoint is in it, or a thread is in the middle of it;
- the program has a thread hidden from debuggers, or the code is in mapped memory
  that is not a program file (including code generated by some runtimes, such as
  recent .NET).

If the program replaces that code while it is switched off, MemoryLab leaves the
program's new code alone and says so.

## While the debugger is attached

Every view shows a bar reading **Debugger attached to** the program's name, with
**Detach** (and **Resume** if the program is paused). From other views,
**Show debugger** returns to the Debugger screen. MemoryLab attaches to one program
at a time.

## Pause, step and breakpoints (Advanced mode)

Choose **Advanced** in the top bar. To attach without watching a value, select a
program in the Explorer, open the **Debugger** tab and, under **Attach without
watching a value**, select **Attach to** *name*. Once attached, the screen has
**Pause and step** and **Breakpoints** parts.

![Pause and step while paused: the thread list, Step one instruction, twelve lines of code each with Break here, the registers and the call stack, above the Breakpoints part with an address and bytes form.](../../../assets/screenshots/debugger-advanced.png)

| Control | What it does |
| --- | --- |
| **Pause the program** | Suspends every thread. |
| **Resume** | Lets the program run again (in the bar at the top). |
| **Thread** | Chooses whose code, registers and call stack are shown. |
| **Step one instruction** | Runs one instruction in that thread while the others wait. If it has not finished after 250 ms, the others run too until it does. |
| **Break here** | Sets a breakpoint on a line of the code shown. |
| **Set breakpoint** | Sets one from an **Address** and the **Bytes of the instruction there**. |
| **Remove** | Removes a breakpoint. |

While paused you see up to 12 instructions from the current one, the registers
and up to 64 frames of the call stack. The stack can be incomplete or wrong,
especially in generated code and some 32-bit code.

Each breakpoint is confirmed in its own dialog (**Set breakpoint**). It changes
the first byte of the instruction, so the program can see it if it checks its own
code, and the memory editor shows the changed byte. The address must be the start
of an instruction; MemoryLab cannot check this fully, and a breakpoint elsewhere
can crash the program. At most 32 can be set.

## When a program is refused

MemoryLab says why and does nothing more, for example if the program already has a
debugger, hides threads from debuggers, cannot be debugged by your account or
processor, or (for a watch) uses the processor's debug registers itself. It
attaches only to programs you could already open. Some programs close themselves
when they notice a debugger.

## What cannot be guaranteed

Detaching, reloading the page or closing MemoryLab removes every watch,
breakpoint and switched-off instruction. If the MemoryLab window or engine crashes,
the separate debugger process notices and cleans up by itself.

| What happens | Result |
| --- | --- |
| `memorylab-debugger.exe` crashes or is killed | **Cleanup cannot run.** Windows lets the program run on, but watches, breakpoints and switched-off instructions stay. The next hit of a watch or breakpoint normally crashes the program, a switched-off instruction stays off until you restart it, and a paused program stays suspended. |
| The program makes itself unreadable or suspends itself | Cleanup may fail. MemoryLab reports what may remain. |
| The program notices the debugger | It may do whatever it was written to do, including closing. |
| A thread is hidden from debuggers after a breakpoint is set | The program ends if that thread reaches it. |

When in doubt, restart the program.

## The debugger log

Attaching, detaching, breakpoints and switched-off instructions, with their
outcome, are recorded in:

```text
%LOCALAPPDATA%\SHARLAB\MemoryLab\logs\debugger.jsonl
```

An attach, breakpoint or switch-off that cannot be recorded is refused. The file
can be read only by your Windows account.
