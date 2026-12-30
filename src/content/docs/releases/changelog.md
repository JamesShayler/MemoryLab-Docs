---
title: Changelog
description: Changes in each version of MemoryLab.
---

## 0.1.1 (30 December 2026)

A [preview release](https://github.com/JamesShayler/MemoryLab-Docs/releases/tag/v0.1.1). The files are not signed
and the source code is not public.

### Added

- [Keep after closing](/user-guide/keep-after-closing/): hands frozen values to a
  small library loaded into the program, so that they stay after MemoryLab
  closes, until released or the program exits. Confirmed in a native window and
  refused where a known anti-cheat library is loaded. Press <kbd>Insert</kbd> in
  the program for a menu to change or release them there. New `memory.keep`,
  `memory.commitKeep`, `memory.kept` and `memory.release` methods.

## 0.1.0 (30 December 2026)

The first [preview release](https://github.com/JamesShayler/MemoryLab-Docs/releases/tag/v0.1.0).
The files are not signed, the debugger has not been tested on real games and the
source code is not public.

### Added

- [Debugger](/user-guide/debugger/): **Find what writes to this** (in Advanced
  mode also what reads it), a reversible **Stop this instruction writing**, and in
  Advanced mode pause, resume, step, breakpoints, registers, threads and call
  stack. Attaching, breakpoints and switching off an instruction are each
  confirmed in a native window and logged.
- `memorylab-debugger.exe`, a separate process that detaches and cleans up by
  itself when MemoryLab closes or crashes. New `debug.*` methods and the
  `debug_refused`, `debug_busy`, `debug_detached`, `not_paused` and
  `debug_not_found` error codes in protocol version 1.
- Per-user [installer and portable zip](/getting-started/install/). Programs
  show their version in their file properties.
- [Monitor](/user-guide/runtime-tools/) screen: a read-only live view of a
  process's CPU, memory, handles and threads, its thread list and the DLLs it
  loads or unloads. New `diagnostics.sample` method.
- [Workspaces](/user-guide/workspaces/): save a program's watchlist, bookmarks,
  notes and pointers and load them in a later session. Addresses from an earlier
  run are marked **Possibly stale**. New `workspaces.*` methods and the
  `workspace_not_found` and `workspaces_unavailable` error codes.
- [Saved pointers](/user-guide/pointers/): **Make pointer** searches for a way to
  reach a value, and the **Pointers** screen finds it again after a restart, with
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

- A simpler, square design: every screen is a stack of titled parts. Simple mode
  shows a hint under each tab and leaves out the hex view, the process details
  beyond location and memory in use, sorting and the auto-refresh controls.
  Some labels changed, for example **Find a value in this program** and
  **Change or freeze**.
- MemoryLab can now change another process's memory, after you confirm each
  change or freeze. Exploring, scanning and pointers still only read.
- The host's job object lets child processes break away, which only the debugger
  does.
- A scan cannot start or be narrowed while a pointer search is running.
- The host and engine refuse to run as administrator.
- An engine that does not answer within 30 seconds is restarted.

### Fixed

- Running out of memory while starting threads for a pointer search or scan is
  reported, instead of ending the engine or leaving the scan running for ever.
- A checked pointer to which fewer than a quarter of its saved paths lead is
  shown as **Not sure right now**.
- A pointer search ends after five minutes or 512 GiB, with what it has found.
- One saved pointer with an unknown value type no longer hides all the others,
  the last three damaged `pointers.json` files are kept, and confirming a pointer
  cannot undo a change by a second MemoryLab.
- Freezes end when the page stops responding, not only when its process exits.
