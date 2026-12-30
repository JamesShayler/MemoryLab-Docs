---
title: Architecture
description: The parts of MemoryLab and how they communicate.
---

```text
+------------------------------+        named pipe        +-----------------------+
| memorylab.exe (host)         |  <-------------------->  | memorylab-engine.exe  |
|   WebView2: React interface  |      JSON, protocol v1   |   inspection, writes  |
+------------------------------+                          +-----------------------+
                                                                     |  named pipe
                                                          +-------------------------+
                                                          | memorylab-debugger.exe  |
                                                          |  Windows debug API      |
                                                          +-------------------------+
```

| Part | Source folder | Role |
| --- | --- | --- |
| Frontend | `apps/frontend` | React and TypeScript interface, built with Vite |
| Host | `apps/desktop-host` | Win32 window holding WebView2; relays messages |
| Engine | `engine` | C++20 process that answers requests |
| Debugger | `engine/debugger` | Separate process, started by the engine at the first attach |
| Keeper | `engine/keeper` | Library loaded into a target to keep values after MemoryLab closes |
| Protocol library | `libraries/protocol` | Request validation and response encoding |
| Tests | `tests` | Native unit and integration tests |

The source is not yet publicly available; the folder names are given for those
who have it.

## Request path

1. The interface posts a JSON string to the host through WebView2.
2. The host writes it to the pipe from a worker thread.
3. The engine validates it, does the work and writes one response.
4. The host posts the response back to the interface, which matches it by `id`.

A write takes one more step. The interface sends `memory.write`; the host does
not forward it. It asks you in a native window and, only if you agree, sends the
engine its own `memory.commitWrite` request. `memory.freeze` works the same way,
ending in `memory.commitFreeze`; the engine then repeats the write itself until
told to stop.

Pointer searches and [saved pointers](/developer/ipc-protocol/#pointer-methods)
are handled by the engine, which only reads the target and keeps the saved file.
Writing to an address a pointer led to is an ordinary confirmed write or freeze.

[Keeping values](/user-guide/keep-after-closing/) follows the same path:
`memory.keep` is confirmed by the host, which sends `memory.commitKeep`. The
engine then loads `memorylab-keeper.dll` into the target with
`CreateRemoteThread` and `LoadLibraryW`. The library rewrites the values from
inside the program, and runs on after the host and engine have ended.

[Workspaces](/developer/ipc-protocol/#workspace-methods) are a file the engine
reads and writes; those methods open no process. The
[Monitor](/developer/ipc-protocol/#diagnosticssample) asks the engine for one
read-only reading at a time, and the page keeps the history.

## The debugger process

The engine passes `debug.*` requests to `memorylab-debugger.exe`, which speaks the
same framing and envelope over a pipe of its own. It is separate so that it
outlives the others: the job object ends the engine at once when the host goes,
but lets the debugger break away. When it loses its pipe, or the engine that
started it, it removes its changes, detaches and exits. It cannot do so if it is
itself killed; see
[what cannot be guaranteed](/user-guide/debugger/#what-cannot-be-guaranteed).

It accepts only the engine that started it, exits if nothing arrives within 10
seconds of the start, and refuses to run elevated.

Attaching, breakpoints and switching off an instruction are approved like writes:
the host asks in a native window and sends its own `debug.commit*` request.

## Security boundaries

- The interface is loaded only from the local `ui` folder. Other navigation, new
  windows and permission requests are refused, and developer tools are disabled.
- Production builds of the interface set a Content Security Policy.
- The engine's pipe has a random name, can be opened only by the current user and
  rejects remote clients. The engine accepts only the host's process ID, and the
  host checks that it reached the engine it started.
- The engine is placed in a job object, so it ends when the host exits. Only the
  debugger breaks away from it.
- The protocol limits message sizes and JSON nesting depth.

### Writing

- The page cannot approve a write or freeze. The confirmation window belongs to
  the host, defaults to **Cancel**, and shows the process name and path that
  Windows reports. A `memory.commitWrite` or `memory.commitFreeze` from the page
  is rejected, and reloading the page discards a pending approval and ends all
  freezes.
- The engine accepts only the host as client, and checks the target again before
  writing. It does not write to itself, the host or the host's descendants.
- The write handle has `PROCESS_VM_WRITE` and query rights only, without
  `PROCESS_VM_OPERATION`, so it cannot change page protection. It is closed after
  the write. Reading and scanning handles cannot write.
- Every attempted write is [logged](/user-guide/memory-editor/#the-write-log),
  or refused if it cannot be. For a freeze, the start and stop are logged, not
  each rewrite.
- Keeping is the one case where MemoryLab loads code into another program. It is
  refused where a known anti-cheat library is loaded. The loaded library hides
  nothing and changes no code or page protection. Changes made in its Insert
  menu are logged but not confirmed by the host.

### Hardening

- The host, engine and debugger refuse to run elevated.
- DLLs that the programs link to are loaded from System32 only, and the WebView2
  loader by full path. The C++ runtime is linked statically.
- Both toolchains build with Control Flow Guard. Only the MSVC build is marked
  compatible with hardware shadow stacks (CET).
- The host clears `WEBVIEW2_*` environment variables, which could otherwise open
  a debugging port into the page.
- The host replaces an engine that does not answer within 30 seconds, and drops
  replies meant for a page that has since been reloaded.
- If the page stops responding, the host ends all freezes and withdraws a pending
  approval. WebView2 reports this only while the user tries to use the page.
- Control and text-direction characters in names from other programs are shown
  visibly.

These guard the boundary between the page, the host, the engine and the target.
They cannot defend against other software already running under your account with
the right to control MemoryLab.
