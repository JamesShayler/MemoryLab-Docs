---
title: Known issues
description: Current limitations of MemoryLab 0.1.1.
---

These limitations apply to the 0.1.1 pre-release.

## Scanner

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

## Editor

- A write is **not atomic**: MemoryLab compares the bytes and then writes, and the
  program can change them in between.
- Changes can crash the target or corrupt its saves. Undo restores bytes only.
- A frozen value is put back about every 10 milliseconds, so the program can
  still use or show its own value briefly.
- The frozen address may be only a copy of the value, and then what the program
  shows snaps back.
- If the program frees a frozen address and reuses the memory, the freeze keeps
  writing there. Turn freezes off before the program changes level or screen.
- A freeze covers at most 16 bytes, at most 16 can be active, and they are not
  saved.
- Individual rewrites are not logged, and freezes are not in the write history.
- Code, read-only, mapped and shared memory cannot be changed, and at most 256
  bytes at once.
- The watchlist and bookmarks are lost when MemoryLab closes unless you save a
  [workspace](/user-guide/workspaces/).
- A hung window is only noticed while you try to use it; until then its freezes
  go on.
- Undo works only for changes made from the current window to a program still
  running.
- The write log is not encrypted and grows without limit.
- The confirmation window shows text as UTF-8, so UTF-16 text can look odd there.

## Keep after closing

- Anti-cheat may ban you for it. MemoryLab's list of anti-cheat libraries is not
  complete.
- Addresses are fixed. If the program reuses one, it is overwritten, which can
  crash the program or damage its saves.
- Kept values end when the program closes. At most 16 per program, 64-bit
  programs only.
- The Insert menu has not been tried on a real game. It may not show over
  exclusive full screen, some games pause while it is open, and console programs
  do not get the Insert key.
- While values are kept, Insert is taken from the program when it is in front.
- Antivirus software may block it.

See [Keeping values after closing](/user-guide/keep-after-closing/).

## Debugger

- It is new and has only been tested on MemoryLab's own test programs, never on a
  real game.
- It can slow down, close or crash the program, and the program can notice it.
- If `memorylab-debugger.exe` is killed or crashes, cleanup cannot run: watches,
  breakpoints and switched-off instructions stay, and a paused program stays
  suspended. See
  [what cannot be guaranteed](/user-guide/debugger/#what-cannot-be-guaranteed).
- One program at a time, and one watched value at a time in the interface.
- Some writes are not seen, and a found instruction is sometimes only the
  likeliest one. See [what can be missed](/user-guide/debugger/#what-can-be-missed).
- Switching off an instruction affects every value it writes, not only the one
  watched.
- Programs that refuse a debugger, and protected or elevated ones, cannot be
  debugged.
- Some code cannot be given a breakpoint or switched off, such as code generated
  by recent .NET.

## Pointers

- After a restart a new pointer can lead to a wrong address, even when most of its
  paths agree. It is marked **Not checked yet** and asks you to confirm the value,
  which removes the paths that only worked by chance.
- An update to the program can break a pointer that worked, also one marked
  **Checked after a restart**.
- Some values have no path, such as local variables on the stack.
- A search can reach a limit and miss paths, and can take minutes on a large
  program. Only one scan or pointer search runs at a time.
- A freeze does not follow a pointer: it stays at the address it was turned on
  at, even if the value moves.
- Pointers are matched by the program's file name, and cannot be renamed or
  exported.
- A pointer with few working paths can show a wrong value. A checked one is then
  marked **Not sure right now**, but this cannot catch every wrong address.
- A search stops reading after five minutes or 512 GiB, and can miss paths in a
  very large program.
- Backups of `pointers.json` are made only when damaged entries are dropped.

## Workspaces

- Nothing is saved automatically, and MemoryLab does not warn about unsaved
  changes when it closes.
- Programs are matched by file name, so two with the same name share a workspace.
- Saved addresses usually go stale when the program restarts. The editor's own
  controls are not blocked at a stale address.
- The file is not encrypted, and there is no export or import.
- With two MemoryLab windows, the last save of a program's workspace wins.

## Monitor

- Readings are samples, so short-lived threads and DLLs can be missed.
- Only the last five minutes or so are kept, and nothing can be saved or exported.
- CPU figures may differ from Task Manager's.

## General

- Protected and elevated processes cannot be inspected, scanned, edited or
  debugged.
- MemoryLab does not start with administrator rights, which includes the built-in
  Administrator account and systems with User Account Control turned off.
- Hardware shadow stack (CET) compatibility is set only in MSVC builds, not in
  llvm-mingw builds.
- The region list stops at 20,000 entries.
- Details that exceed the 8 MiB response limit cannot be shown.
- If the engine exits, you must restart MemoryLab. One that stops answering is restarted after 30 seconds, and its scan is lost.
- Auto-refresh is on again at every start, and the process list width and sort
  order are not remembered.
- The theme does not follow later changes to the Windows theme.
- There are no automatic updates.
- The [release files](https://github.com/JamesShayler/MemoryLab-Docs/releases/tag/v0.1.1)
  are not signed, so Windows SmartScreen warns about them.
- The source code is not public.
