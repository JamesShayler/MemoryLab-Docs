---
title: Understanding the interface
description: The parts of the MemoryLab window.
---

## Top bar

| Control | What it does |
| --- | --- |
| **Explorer** / **Scanner** / **Editor** / **Pointers** / **Debugger** / **Workspace** / **Monitor** | Switches between the Process Explorer, the [memory scanner](/user-guide/memory-scanner/), the [memory editor](/user-guide/memory-editor/), your [saved pointers](/user-guide/pointers/), the [debugger](/user-guide/debugger/), the selected program's [workspace](/user-guide/workspaces/) and the [Monitor](/user-guide/runtime-tools/). |
| **Auto-refresh** | Updates the process list and the selected process every three seconds. On at each start. |
| **Refresh** | Updates them now. |
| **Simple** / **Advanced** | Chooses how much detail is shown. The pressed button is the current mode. |
| **Light theme** / **Dark theme** | Names the theme you will switch to. |
| **Show tour** | Opens the four-step introduction. |

## Process list

The left side has a search box, a count of processes, and one row per process
with its name, process ID (PID) and memory in use. In Advanced mode, the
**Name**, **PID** and **Memory** buttons sort the list. You can drag the lower
corner of this column to make it wider or narrower.

## Details

The right side describes the selected process. Until you select one, it asks you
to choose a process. The **?** buttons beside labels explain them.

- **Scan this process's memory** opens the scanner for the selected process.
- **Open in memory editor** shows its memory in the editor.
- **Simple** shows a summary.
- **Advanced** adds tables of memory regions and loaded modules. Select a column
  heading to sort, and open **What do these columns mean?** for explanations.

## Scanner view

The Scanner view replaces the list and details with the scan form, progress and
[results](/user-guide/memory-scanner/#results). **Simple** asks what you are
looking for in plain words; **Advanced** shows the value type, comparison and
other options.

## Editor view

The [memory editor](/user-guide/memory-editor/) replaces the list and details
with a warning, the hex view, the form for a new value, the watchlist, frozen
values, bookmarks and write history. If a change is waiting for confirmation, or
has a result you have not seen, the other views show a banner with **Show
editor**. While anything is [frozen](/user-guide/memory-editor/#freezing-a-value),
every view shows a banner with **Stop all**.

## Pointers view

The [Pointers view](/user-guide/pointers/#the-pointers-view) replaces the list
and details with your saved pointers and where each one leads. **Make pointer**
opens a panel above whichever view you are in.

## Debugger view

The [Debugger view](/user-guide/debugger/) lists what writes to the value being
watched; **Advanced** adds pausing, stepping and breakpoints. While the debugger
is attached, every view shows a banner with **Detach**.

## Workspace view

The [Workspace view](/user-guide/workspaces/) saves and loads the watchlist,
bookmarks, notes and pointers of the selected program.

## Monitor view

The [Monitor view](/user-guide/runtime-tools/) charts the selected program's CPU,
memory, handles and threads, and lists DLLs it loads or unloads.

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
