---
title: Understanding the interface
description: The parts of the MemoryLab window, and what Simple and Advanced mode show.
---

The window has a top bar, a row of tabs and one screen below them. Each screen is
a stack of bordered parts with a title.

![The window in Simple mode: the top bar with Simple and Advanced, Light theme and Show tour; seven tabs, each with a short hint; the process list filtered to one practice program; and its Next step and About this program parts.](../../../assets/screenshots/explorer-simple.png)

## Top bar

| Control | What it does |
| --- | --- |
| **Simple** / **Advanced** | Chooses how much detail is shown. The pressed button is the current mode. |
| **Light theme** / **Dark theme** | Names the theme you will switch to. |
| **Show tour** | Opens the four-step introduction. |
| **Auto-refresh** | Advanced mode. Updates the process list and the selected process every three seconds. On at each start, and always on in Simple mode. |
| **Refresh** | Advanced mode. Updates them now. <kbd>F5</kbd> does the same in either mode. |

## Tabs

In Simple mode each tab has a hint under its name.

| Tab | Hint | What it shows |
| --- | --- | --- |
| **Explorer** | 1. Pick a program | The [Process Explorer](/user-guide/process-explorer/) |
| **Scanner** | 2. Find the value | The [memory scanner](/user-guide/memory-scanner/) |
| **Editor** | 3. Change or freeze it | The [memory editor](/user-guide/memory-editor/) |
| **Pointers** | Find it again later | Your [saved pointers](/user-guide/pointers/) |
| **Debugger** | See what changes it | The [debugger](/user-guide/debugger/) |
| **Workspace** | Save your work | The selected program's [workspace](/user-guide/workspaces/) |
| **Monitor** | Watch a program run | The [Monitor](/user-guide/runtime-tools/) |

## What Simple and Advanced show

| Screen | Simple | Advanced adds |
| --- | --- | --- |
| Explorer | Names and process IDs; process ID, location and memory in use; **Find a value in this program** | Sorting and a memory column, **Open in memory editor**, architecture, threads, committed memory, modules, and the **Inside this program** tables |
| Scanner | Questions in plain words; results with the value now | Value type, comparison and scan options; the value at the last scan, protection and region type; **Copy** and **Watch** |
| Editor | The **Change or freeze** part, and lists that have something in them | **Memory bytes** (the hex view), all value types, **Bookmark**, **Find what reads this**, and every list |
| Pointers | Value, check and repair, **Change**, **Watch**, **Freeze** | Value type and path counts, search settings, typed paths |
| Debugger | What writes to a value | Attaching without a watch, pause, step, breakpoints |
| Workspace | **Load** or **Save** and notes | Choosing pointers, replacing, deleting and listing workspaces |
| Monitor | Four charts and the newest loaded files | Pausing, chart scales and tables of threads, files and readings |

## Explorer

The left part, **Programs running now**, has a search box, a count of processes
and one row per process. You can drag its lower corner to change its width. The
right side describes the selected process; until you select one it asks you to
**Choose a program**. The **?** buttons beside labels explain them.

## Bars above every screen

- **Make pointer** opens a panel above whichever screen you are on.
- While anything is [frozen](/user-guide/memory-editor/#freezing-a-value), a bar
  offers **Stop all** and, for each program,
  [Keep after closing](/user-guide/keep-after-closing/). Kept values are listed
  below it.
- While the debugger is attached, a bar offers **Detach**.
- If a change is waiting for confirmation, or has a result you have not seen,
  the other screens offer **Show editor**.

## Messages

A highlighted banner reports a problem, for example that a process has exited or
that the engine did not respond. Some banners offer a button, such as **Try
again** or a switch to a new instance of the program.

A banner reading "Demo data: no engine is connected" means the interface is
running in an ordinary web browser, as happens during frontend development. The
processes shown then are invented, and so are the addresses and values of any
scan, the memory in the editor, the saved pointers and workspaces, the debugger's
instructions and the Monitor's figures. Changes there affect nothing real.

See also [Keyboard shortcuts](/reference/keyboard-shortcuts/).
