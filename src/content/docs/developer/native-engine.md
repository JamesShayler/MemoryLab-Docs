---
title: Native engine
description: How memorylab-engine inspects, scans and writes process memory and serves requests.
---

## Command line

```text
memorylab-engine --pipe \\.\pipe\<name> --client-pid <pid>
```

Both arguments are required. The engine serves exactly one client, the process
named by `--client-pid`, and then exits. An unrecognised argument or invalid
process ID ends it with exit code 2. It refuses to run as administrator, with
exit code 3.

## Modules

| Path | Purpose |
| --- | --- |
| `engine/core` | Entry point and request dispatcher |
| `engine/ipc` | Named pipe transport |
| `engine/process` | Read-only process inspection |
| `engine/scanner` | Memory scanner (read access only) |
| `engine/editor` | Reads for the editor, checked writes, freezes, history and write log |
| `engine/pointers` | Pointer search, path resolution and the saved pointer file (read access only) |
| `engine/diagnostics` | Read-only readings of a running process for the Monitor |
| `engine/workspaces` | The saved workspace file; opens no process |
| `engine/debugger` | `memorylab-debugger.exe`, a [separate process](/developer/architecture/#the-debugger-process) using the Windows debug API |
| `engine/keeper` | `memorylab-keeper.dll`, loaded into a target to keep values |
| `engine/platform` | Windows security helpers for the pipe, scan files, log, saved pointers and workspaces |

## Inspection

| Task | Windows API |
| --- | --- |
| List processes | `CreateToolhelp32Snapshot`, `Process32FirstW` / `Process32NextW` |
| Path, architecture, working set, start time | `OpenProcess` with `PROCESS_QUERY_LIMITED_INFORMATION` |
| Modules | `CreateToolhelp32Snapshot` with module flags |
| Regions | `VirtualQueryEx` on a handle opened with `PROCESS_QUERY_INFORMATION` and `SYNCHRONIZE` |

The engine requests no debug privilege. It asks for the right to write to another
process only for the moment of each write: a confirmed change, or a rewrite of a
confirmed freeze. [Keeping values](#keeping) asks for more: the right to start a
thread and load a library.

## Diagnostics

A reading opens the process with `PROCESS_QUERY_LIMITED_INFORMATION` and
`SYNCHRONIZE` only, and threads with `THREAD_QUERY_LIMITED_INFORMATION`. Threads
and modules come from Windows snapshots; the module snapshot reads the target and
is refused for some processes. Nothing is attached, suspended or written, and the
engine keeps nothing between readings.

## Scanning

The scanner opens the target with `PROCESS_QUERY_INFORMATION`, `PROCESS_VM_READ`
and `SYNCHRONIZE`, lists memory with `VirtualQueryEx` and reads it with
`ReadProcessMemory`. Inspection in the Process Explorer does not ask for read
access.

A pass runs on background threads, so status, results and cancel requests are
answered while it works. Results are stored per block of memory in a compact
form in memory and, beyond a [fixed limit](/advanced/performance/#result-limit),
in private [temporary files](/advanced/performance/#temporary-files) that Windows
deletes when they are closed. At start the engine removes any left by a crash of
the system. Parts that
cannot be read are counted and skipped. The session ends with the engine.

## Pointer search

The search works backwards from the address on background threads. One pass over
the readable committed memory finds the aligned pointer-sized values that point
to at most `maxOffset` bytes before it, the next those that point to just before
these, and so on. A path is complete at an address inside a loaded module. Device
memory and files mapped for reading are skipped, and stacks are not treated as
static. Memory, time and result counts are bounded; when there are too many, the
smallest offsets are kept. Reading stops after five minutes or 512 GiB.

## Writing
`memory.commitWrite` first opens the target for reading and checks the deadline,
identity, region and current bytes (see the
[protocol](/developer/ipc-protocol/#memorycommitwrite)). It then opens a second
handle with `PROCESS_VM_WRITE` and `PROCESS_QUERY_LIMITED_INFORMATION`, appends a
line to the write log, calls `WriteProcessMemory`, closes the handle, reads the
bytes back and records the outcome.

## Freezing

`memory.commitFreeze` applies the same checks, except for current bytes, and logs
the start. One thread then visits the active freezes about every 10 ms, using a
high-resolution waitable timer. For each it checks that the process is running and
the region still allows writing, reads the bytes, and if they differ opens a write
handle, writes and closes it. Each active freeze keeps a handle to its target, so
the PID cannot be reused while it lasts.

## Keeping

`memory.commitKeep` applies the checks of a freeze, refuses a target that is not
64-bit or has a known anti-cheat library loaded, logs each value, and loads
`memorylab-keeper.dll` with `CreateRemoteThread` and `LoadLibraryW`. The engine
and the library share a table that only the current user can open. The library
checks the memory and puts values back about every 2 ms, and unloads when it
holds no value. See [Keeping values after closing](/user-guide/keep-after-closing/).

A process lifetime is identified by PID plus creation time. While collecting
details, the engine holds a handle so the PID cannot be reused underneath it.
