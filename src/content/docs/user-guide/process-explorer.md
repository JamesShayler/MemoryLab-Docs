---
title: Process Explorer
description: Browse processes, search them and inspect memory regions and modules.
---

The Process Explorer is where you choose and examine a process. Looking here
changes nothing. To search the selected process's memory, select **Find a value
in this program** to open the [memory scanner](/user-guide/memory-scanner/). In
Advanced mode, **Open in memory editor** shows it byte by byte in the
[memory editor](/user-guide/memory-editor/), which can also change it after you
confirm. To see how it behaves over time, select the **Monitor** tab to open the
[Monitor](/user-guide/runtime-tools/).

## Process list

The search box matches any part of the name (ignoring case) or of the process
ID. <kbd>Esc</kbd> clears it.

In Simple mode the list shows names and process IDs, sorted by name. Advanced
mode adds the memory each process uses, and you can sort by name, PID or memory;
selecting the active button again reverses the order.

The list updates every three seconds. In Advanced mode you can turn
**Auto-refresh** off or select **Refresh**; <kbd>F5</kbd> refreshes in either
mode. If an update fails, a banner says why
and the previous list stays, labelled with the time it was taken.

## About this program

Select a process to see:

![Process Explorer in Simple mode. The list is filtered to practice.exe; the right side has a Next step part with Find a value in this program, and About this program with the process ID, location C:\\Dev\\demo\\practice.exe and memory in use.](../../../assets/screenshots/explorer-simple.png)

| Field | Mode | Meaning |
| --- | --- | --- |
| Process ID | Both | The number Windows gives the running program |
| Location | Both | Full path of the executable |
| Memory in use | Both | Working set: memory currently held in physical RAM |
| Architecture | Advanced | `x64`, `x86`, `arm64` or `unknown` |
| Threads | Advanced | Number of threads |
| Committed memory | Advanced | Total committed memory and the number of committed regions |
| Loaded modules | Advanced | Number of DLLs and executables loaded into the process |

"Not available" means Windows did not provide that value, usually because the
process could not be opened.

The details of the selected process are collected again after each successful
list refresh. If collecting them fails, the last successful details stay on
screen with a message and a **Try again** button. Errors that will not resolve by
themselves, such as access denied, are not retried automatically.

## Advanced mode

**Inside this program** shows one table at a time: **Memory regions** or
**Modules**. Both tables can be sorted by selecting a column heading. **View** beside a
committed region opens it in the [memory editor](/user-guide/memory-editor/).

![Process Explorer in Advanced mode with practice.exe selected: Auto-refresh and Refresh in the top bar, sort buttons above the list, the full About this program part and, under Inside this program, the memory regions table with View links on committed regions.](../../../assets/screenshots/explorer-advanced.png)

### Memory regions

Each row shows a region's base address, size, protection (for example `RW-`),
state (`committed` or `reserved`) and type (`private`, `mapped` or `image`).
Free address space is not listed. At most 20,000 regions are listed; if there are
more, the summary says "list truncated" and gives the region count as "at
least". The committed memory total still counts all of them.

See [Memory regions](/concepts/memory-regions/) for what these mean.

### Modules

Each row shows a module's base address, size, name and path. If Windows does not
provide the module list, MemoryLab says so.

## Processes that exit

A process ID can be reused by Windows. MemoryLab identifies a process by its ID
together with its start time, so it does not silently show you a different
program.

If the selected process exits, a banner says so and the details collected before
it closed remain. If exactly one newer process is running from the same location,
the banner offers to switch to it.

## Access limits

MemoryLab does not request the debug privilege. Processes your user account
cannot open, such as protected and elevated processes, show limited information
and cannot be inspected.
