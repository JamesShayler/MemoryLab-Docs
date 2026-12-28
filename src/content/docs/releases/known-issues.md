---
title: Known issues
description: Current limitations of MemoryLab 0.1.0.
---

These limitations apply to the 0.1.0 pre-release.

## Scanner

- Values can be found and watched but not changed. Memory editing is planned.
- Only one scan can exist at a time, and it cannot be saved or exported.
- There is no undo of a narrowing step, and no wildcard in byte patterns.
- Large scans write many gigabytes to the drive, which counts towards an SSD's
  write endurance.
- [Temporary scan files](/advanced/performance/#temporary-files) contain the
  scanned program's memory. They are deleted when closed but not encrypted or
  securely wiped.
- [Results are limited](/advanced/performance/#result-limit) by memory, a disk
  limit of 64 GiB and the free space on the drive. Beyond that the list is
  incomplete.
- The temporary files are always on the drive that holds your local application
  data.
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
