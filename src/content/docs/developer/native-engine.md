---
title: Native engine
description: How memorylab-engine inspects processes and serves requests.
---

## Command line

```text
memorylab-engine --pipe \\.\pipe\<name> [--client-pid <pid>]
```

The engine serves exactly one client and then exits. With `--client-pid`, any
other process that connects is rejected. The host always passes it. An
unrecognised argument or invalid process ID ends the engine with exit code 2.

## Modules

| Path | Purpose |
| --- | --- |
| `engine/core` | Entry point and request dispatcher |
| `engine/ipc` | Named pipe transport |
| `engine/process` | Read-only process inspection |

## Inspection

| Task | Windows API |
| --- | --- |
| List processes | `CreateToolhelp32Snapshot`, `Process32FirstW` / `Process32NextW` |
| Path, architecture, working set, start time | `OpenProcess` with `PROCESS_QUERY_LIMITED_INFORMATION` |
| Modules | `CreateToolhelp32Snapshot` with module flags |
| Regions | `VirtualQueryEx` on a handle opened with `PROCESS_QUERY_INFORMATION` and `SYNCHRONIZE` |

The engine requests no debug privilege and no right to read or write another
process's memory.

A process lifetime is identified by PID plus creation time. While collecting
details, the engine holds a handle so the PID cannot be reused underneath it.
