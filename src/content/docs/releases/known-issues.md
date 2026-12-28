---
title: Known issues
description: Current limitations of MemoryLab 0.1.0.
---

These limitations apply to the 0.1.0 pre-release.

## Scanner

- Values can be found and watched but not changed. Memory editing is planned.
- Only one scan can exist at a time, and it cannot be saved or exported.
- There is no undo of a narrowing step, and no wildcard in byte patterns.
- [Stored results are limited](/advanced/performance/#result-limit): 384 MiB per
  pass and 512 MiB in all. Beyond that the list is incomplete.
- The program keeps running during a pass, so the values are not a snapshot of
  one instant.

## General

- Protected and elevated processes cannot be inspected or scanned.
- The region list stops at 20,000 entries.
- Details that exceed the 8 MiB response limit cannot be shown.
- If the engine stops, you must restart MemoryLab.
- Auto-refresh is on again at every start, and the process list width and sort
  order are not remembered.
- The theme does not follow later changes to the Windows theme.
- There is no installer, download or automatic update.
