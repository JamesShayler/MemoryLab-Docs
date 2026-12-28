---
title: Performance
description: How MemoryLab limits its work, and what you can turn off.
---

No benchmarks have been published for MemoryLab.

## How the current version limits work

- Native inspection runs in a separate engine process.
- The host talks to the engine on a background thread, not the window's thread.
- The process, region and module lists draw only the rows near the visible area.
- Regions and modules are collected only for the selected process, and a new
  collection does not start while the previous one is still running.

## What you can do

Turn **Auto-refresh** off to stop the process list and the selected process's
details updating every three seconds, and refresh with <kbd>F5</kbd> when you
need to.

## Limits

The protocol caps request and response sizes, and the region list is capped at
20,000 entries. See [IPC protocol](/developer/ipc-protocol/#limits).
