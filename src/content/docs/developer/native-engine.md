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
| `engine/editor` | Reads for the editor, checked writes, history and write log |
| `engine/platform` | Windows security helpers for the pipe, scan files and log |

## Inspection

| Task | Windows API |
| --- | --- |
| List processes | `CreateToolhelp32Snapshot`, `Process32FirstW` / `Process32NextW` |
| Path, architecture, working set, start time | `OpenProcess` with `PROCESS_QUERY_LIMITED_INFORMATION` |
| Modules | `CreateToolhelp32Snapshot` with module flags |
| Regions | `VirtualQueryEx` on a handle opened with `PROCESS_QUERY_INFORMATION` and `SYNCHRONIZE` |

The engine requests no debug privilege. It asks for the right to write to another
process only for the moment of a confirmed write.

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

## Writing

`memory.commitWrite` first opens the target for reading and checks the deadline,
identity, region and current bytes (see the
[protocol](/developer/ipc-protocol/#memorycommitwrite)). It then opens a second
handle with `PROCESS_VM_WRITE` and `PROCESS_QUERY_LIMITED_INFORMATION`, appends a
line to the write log, calls `WriteProcessMemory`, closes the handle, reads the
bytes back and records the outcome.

A process lifetime is identified by PID plus creation time. While collecting
details, the engine holds a handle so the PID cannot be reused underneath it.
