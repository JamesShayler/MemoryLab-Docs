---
title: Changelog
description: Changes in each version of MemoryLab.
---

Nothing has been released yet.

## Unreleased (0.1.0)

### Added

- [Saved pointers](/user-guide/pointers/): **Make pointer** searches for a way to
  reach a value, and the **Pointers** view finds it again after a restart, with
  View/Edit, Watch and Freeze. A pointer is marked **Not checked yet** until you
  confirm its value after a restart. New `pointer.*` and `pointers.*` methods and the
  `search_not_found`, `pointer_not_found`, `pointer_unresolved` and
  `pointers_unavailable` error codes in protocol version 1.
- [Freeze](/user-guide/memory-editor/#freezing-a-value) toggle: keeps writing a
  confirmed value of up to 16 bytes until turned off, with a list of frozen
  values and **Stop all**. New `memory.freeze`, `memory.commitFreeze`,
  `memory.freezes`, `memory.unfreeze` and `memory.unfreezeAll` methods.
- Memory editor: hex view, typed editing with a native confirmation window,
  watchlist, bookmarks, write history, undo and a
  [write log](/user-guide/memory-editor/#the-write-log).
- `memory.*` methods and the `write_declined`, `write_expired`, `write_refused`,
  `value_changed` and `engine_restarted` error codes in protocol version 1.
- Memory scanner: integer, floating point, text and byte-pattern
  searches, unknown initial values, and narrowing over later passes, with
  progress, cancel and a live result list.
- Large scans keep results in private temporary files, deleted when closed, with
  limits on size and on the free space left.
- `scan.*` methods and the `scan_not_found`, `scan_busy` and `scan_failed` error
  codes in protocol version 1.
- Engine serving read-only process listing and process details over a named
  pipe, using protocol version 1.
- WebView2 desktop host.
- Process Explorer interface with search, sorting, Simple and Advanced modes,
  light and dark themes, inline explanations and a short tour.

### Changed

- MemoryLab can now change another process's memory, after you confirm each
  change or freeze. Exploring, scanning and pointers still only read.
- A scan cannot start or be narrowed while a pointer search is running.
- The host and engine refuse to run as administrator.
- An engine that does not answer within 30 seconds is restarted.
