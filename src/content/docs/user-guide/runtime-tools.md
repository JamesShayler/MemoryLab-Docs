---
title: Monitor
description: Watch a running program's CPU, memory, handles, threads and loaded files. The Monitor only reads.
---

The **Monitor** screen shows how a running program behaves over time. It only
reads: it does not attach to the program, suspend it, inject anything or write
to it, and it saves nothing to disk. It is not a debugger or a profiler.

## Watching a program

1. Select the program in the [Process Explorer](/user-guide/process-explorer/).
2. Select the **Monitor** tab.

A reading is taken about once a second. Watching starts when you open the screen,
and carries on while you look at another one. Returning to **Monitor** with a
different process selected starts again for that one, and the earlier readings
are discarded. Watching stops when the program closes; the figures from before
remain on screen.

## What it shows

![The Monitor in Simple mode watching practice.exe: charts of processor, memory in use, open handles and threads, each with the latest figure and its change, and a Files loaded or unloaded (DLLs) part.](../../../assets/screenshots/monitor.png)

| Chart | Meaning |
| --- | --- |
| **Processor (CPU)** | Share of the whole computer's processors used between two readings. It may not match Task Manager exactly. |
| **Memory in use** | Memory the program holds in RAM (its working set) |
| **Open handles** | Things Windows holds open for the program, such as files |
| **Threads** | Number of threads |

The last 300 readings, about five minutes, are kept. Point at a chart to read the
value at that moment. A dash means Windows did not provide the figure.

**Files loaded or unloaded (DLLs)** lists changes since watching began. The list
of files is read about every third second. Simple mode shows the five newest
changes.

## Advanced mode

- **Pause watching** and **Resume watching**. Switching to Simple mode resumes.
- The top of each chart's scale, the highest CPU and memory figures, and
  **Private** memory (memory committed to this program alone).
- All the recorded changes, up to 200.
- A **Details** part with one of three tables: **Threads**, **Loaded files** or
  **Readings**.

![The Monitor in Advanced mode: Pause watching, chart scales, highest and private figures, and the Details part showing the Readings table with time, CPU, memory, private memory, handles and threads.](../../../assets/screenshots/monitor-advanced.png)

The thread table shows **Thread ID**, **Name**, **CPU (one core)**, **CPU
time**, **Priority** and **Started**. A thread's CPU figure is a share of **one**
processor, unlike the chart, which is a share of them all. Up to 2,000 threads
are listed.

## Limits

- These are samples. A thread or DLL that appears and goes again between two
  readings is not seen, so the list of changes is **not a complete record**.
- Changes are not followed while Windows does not provide the list of files, or
  if there are more than 2,000.
- A steady rise in memory or handles can be a sign of a leak, but the Monitor
  cannot tell you so, or where it is.
- Protected and elevated processes cannot be watched.
- Readings cannot be saved or exported.
- Watching uses a little processor time, also while another view is shown. In
  Advanced mode you can pause it.
