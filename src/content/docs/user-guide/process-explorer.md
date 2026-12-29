---
title: Process Explorer
description: Browse processes, search them and inspect memory regions and modules.
---

The Process Explorer is where you choose and examine a process. Looking here
changes nothing. To search the selected process's memory, select **Scan this
process's memory** to open the [memory scanner](/user-guide/memory-scanner/). To
view it byte by byte, select **Open in memory editor** to open the
[memory editor](/user-guide/memory-editor/), which can also change it after you
confirm. To see how it behaves over time, select **Monitor** in the top bar to
open the [Monitor](/user-guide/runtime-tools/).

## Process list

The search box matches any part of the name (ignoring case) or of the process
ID. <kbd>Esc</kbd> clears it.

In Simple mode the list is sorted by name. In Advanced mode you can sort by
name, PID or memory in use; selecting the active button again reverses the
order.

With **Auto-refresh** on, the list updates every three seconds. You can also
press <kbd>F5</kbd> or select **Refresh**. If an update fails, a banner says why
and the previous list stays, labelled with the time it was taken.

## Process summary

Select a process to see:

![Process Explorer in Simple mode, dark theme. The list is filtered to a demo program, practice.exe, and the details show its process ID, location C:\Dev\demo\practice.exe, x64 architecture, memory in use, threads, committed memory and loaded modules, with Scan this process's memory and Open in memory editor buttons.](../../../assets/screenshots/explorer-simple.png)

| Field | Meaning |
| --- | --- |
| Process ID | The number Windows gives the running program |
| Location | Full path of the executable |
| Architecture | `x64`, `x86`, `arm64` or `unknown` |
| Memory in use | Working set: memory currently held in physical RAM |
| Threads | Number of threads |
| Committed memory | Total committed memory and the number of committed regions |
| Loaded modules | Number of DLLs and executables loaded into the process |

"Not available" means Windows did not provide that value, usually because the
process could not be opened.

The details of the selected process are collected again after each successful
list refresh. If collecting them fails, the last successful details stay on
screen with a message and a **Try again** button. Errors that will not resolve by
themselves, such as access denied, are not retried automatically.

## Advanced mode

Both tables can be sorted by selecting a column heading. **View** beside a
committed region opens it in the [memory editor](/user-guide/memory-editor/).

![Process Explorer in Advanced mode with practice.exe selected. Below the summary, the Memory regions tab lists each region's base address, size, protection, state and type, with a View link on committed regions.](../../../assets/screenshots/explorer-advanced.png)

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
