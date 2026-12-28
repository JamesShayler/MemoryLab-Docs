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
| `engine/scanner` | Read-only memory scanner |

## Inspection

| Task | Windows API |
| --- | --- |
| List processes | `CreateToolhelp32Snapshot`, `Process32FirstW` / `Process32NextW` |
| Path, architecture, working set, start time | `OpenProcess` with `PROCESS_QUERY_LIMITED_INFORMATION` |
| Modules | `CreateToolhelp32Snapshot` with module flags |
| Regions | `VirtualQueryEx` on a handle opened with `PROCESS_QUERY_INFORMATION` and `SYNCHRONIZE` |

The engine requests no debug privilege and never asks for the right to write to
another process.

## Scanning

The scanner opens the target with `PROCESS_QUERY_INFORMATION`, `PROCESS_VM_READ`
and `SYNCHRONIZE`, lists memory with `VirtualQueryEx` and reads it with
`ReadProcessMemory`. Inspection in the Process Explorer does not ask for read
access.

A pass runs on background threads, so status, results and cancel requests are
answered while it works. Results are stored per block of memory in a compact
form, within a [fixed limit](/advanced/performance/#result-limit). Parts that
cannot be read are counted and skipped. The session ends with the engine.

A process lifetime is identified by PID plus creation time. While collecting
details, the engine holds a handle so the PID cannot be reused underneath it.
