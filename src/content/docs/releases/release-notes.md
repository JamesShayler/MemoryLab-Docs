---
title: Release notes
description: Notes for MemoryLab releases.
---

MemoryLab has not had a public release. Version **0.1.0** is in development;
there are no downloads and the source code is not yet publicly available.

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

There is no debugger and no plugin API yet.

Editing can crash programs or corrupt saved files. See the [Changelog](/releases/changelog/) for details and
[Known issues](/releases/known-issues/) for current limitations.
