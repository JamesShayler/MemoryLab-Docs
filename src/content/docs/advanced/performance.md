---
title: Performance
description: What affects scan time, the result limit, and how MemoryLab limits its work.
---

No benchmark results have been published for MemoryLab.

## Making a scan quicker

The first pass takes the longest, because it reads all the memory in scope.

| Choice | Effect |
| --- | --- |
| **Writable memory only** on (the default) | Less memory to read |
| **Aligned addresses only** on (the default) | Fewer positions to test for numbers larger than one byte |
| A specific value instead of an unknown one | Fewer results to store |
| A wider type, such as `i32` rather than `u8` | Usually far fewer chance matches |

Later passes only revisit the parts of memory that still hold results, so they
tend to get quicker as the list shrinks.

## Threads

A pass uses several threads: normally one fewer than the number of logical
processors (at least one, at most 64), which leaves room for the program being
scanned and the interface. The number cannot be changed in MemoryLab.

## Result limit

The engine keeps at most **512 MiB** of stored results, and **one pass can add at
most 384 MiB** of that. So a first pass stops at 384 MiB, which leaves room to
narrow: while a later pass runs, the old and the new results exist side by side.
The limit covers addresses and recorded values. There is no fixed number of
matches: how many fit depends on the type, on how the matches are spread, and on
what they hold. The limit cannot be changed.

When it is reached, the pass ends early, keeps what it has, and MemoryLab warns
that **the result list is incomplete**. The warning stays for later passes of the
same scan. Start a new scan with a specific value, a narrower type, or writable
memory only.

Scans with an unknown initial value use the most, because they record what the
memory holds.

## Watching results

Only the rows on screen are read again, about every 1.5 seconds. A long result
list does not make this more expensive.

## How the rest of MemoryLab limits its work

- Native inspection runs in a separate engine process.
- The host talks to the engine on a background thread, not the window's thread.
- The process, region, module and result lists draw only the rows near the
  visible area.
- Regions and modules are collected only for the selected process, and not while
  the Scanner view is shown.

Turn **Auto-refresh** off to stop the process list and the selected process's
details updating every three seconds, and refresh with <kbd>F5</kbd> when you
need to. It does not affect the refreshing of scan results.

## Limits

The protocol caps request and response sizes, a result page holds at most 500
entries, and the region list is capped at 20,000 entries. See
[IPC protocol](/developer/ipc-protocol/#limits).
