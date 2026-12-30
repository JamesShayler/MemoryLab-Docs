---
title: Release notes
description: Notes for MemoryLab releases.
---

## 0.1.1 (preview, 30 December 2026)

[Download 0.1.1](https://github.com/JamesShayler/MemoryLab-Docs/releases/tag/v0.1.1). The files are not signed,
and the source code is not public.

This release adds [Keep after closing](/user-guide/keep-after-closing/): frozen
values can stay in a running 64-bit program after MemoryLab closes, until you
release them or the program exits. Press <kbd>Insert</kbd> in the program for a
small menu to change or release them there.

It works by loading a small library into the program. **Anti-cheat may ban you
for this**, and a kept address that the program reuses is overwritten, which can
crash it or damage its saves. Antivirus software may block it. Keeping values in
a game has been confirmed to work; the Insert menu has not been tried on a real
game. Read [the limits](/user-guide/keep-after-closing/#limits) first.

## 0.1.0 (preview, 30 December 2026)

[Download 0.1.0](https://github.com/JamesShayler/MemoryLab-Docs/releases/tag/v0.1.0).
The files are not signed, and the source code is not public.

The first preview, for Windows x64, for development, research and authorised
testing. Expect rough edges, and changes to saved files between versions.

It offers a [Process Explorer](/user-guide/process-explorer/), a
[memory scanner](/user-guide/memory-scanner/) and a
[memory editor](/user-guide/memory-editor/) that writes only what you confirm.
The editor can also [freeze a value](/user-guide/memory-editor/#freezing-a-value),
writing it back until you turn the freeze off. This does not stop the program
writing, and a freeze left on can corrupt memory the program has reused.
You can save [pointers](/user-guide/pointers/) to find a value again after a
program restarts. A new one can lead to the wrong place until you have checked it after a
restart, an update can break it, and a freeze does not follow a value that moves.

[Workspaces](/user-guide/workspaces/) keep a program's watchlist, bookmarks,
notes and pointers for a later session. You save and load them yourself, and
addresses from an earlier run are marked as possibly stale. The
[Monitor](/user-guide/runtime-tools/) shows CPU, memory, handles, threads and DLL
changes while a program runs. It takes samples, so it can miss short events.

The [debugger](/user-guide/debugger/) finds what writes to a value and can switch
that instruction off. Advanced mode adds pausing, stepping and breakpoints. There
is no plugin API yet.

## Before you use it

Editing memory can crash programs or corrupt saved files. Back up first. Do not
use MemoryLab on online games or other software whose rules forbid it. It has no
anti-cheat bypass or stealth features.

**The debugger is new and has only been tested on MemoryLab's own test programs,
not on real games.** It asks before it attaches. Save your work in the program
first:

- the program can slow down, close or crash while attached, and can notice the
  debugger;
- if `memorylab-debugger.exe` is killed or crashes, nothing can clean up: see
  [what cannot be guaranteed](/user-guide/debugger/#what-cannot-be-guaranteed).

## Installing

The [release](https://github.com/JamesShayler/MemoryLab-Docs/releases/tag/v0.1.0)
has a per-user installer, a portable zip and checksums. The
files are not signed, so Windows SmartScreen will probably warn about them. They
need the Microsoft Edge WebView2 Runtime. See
[Installing MemoryLab](/getting-started/install/).

See the [Changelog](/releases/changelog/) for details and
[Known issues](/releases/known-issues/) for current limitations.
