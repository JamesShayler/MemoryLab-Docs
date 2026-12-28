---
title: Memory regions
description: The state, type and protection of a region, as MemoryLab shows them.
---

A **region** is a run of neighbouring pages that share the same properties.
In [Advanced mode](/user-guide/process-explorer/) MemoryLab lists the committed
and reserved regions of a process.

The [memory scanner](/user-guide/memory-scanner/#what-can-be-scanned) searches
only committed memory that can be read, skipping guard pages, and by default only
memory that can be written to.

## State

| Value | Meaning |
| --- | --- |
| `committed` | Backed by storage and usable, subject to protection |
| `reserved` | Addresses set aside, not yet usable |

## Type

| Value | Meaning |
| --- | --- |
| `private` | Belongs to this process, such as heap and stack memory |
| `mapped` | A view of a file or of shared memory |
| `image` | Loaded from an executable or DLL |

## Protection

Protection says what the process may do with the memory.

| Value | Meaning |
| --- | --- |
| `---` | No access. Reserved regions show this too. |
| `R--` | Read |
| `RW-` | Read and write |
| `RC-` | Read and copy-on-write |
| `--X` | Execute |
| `R-X` | Read and execute |
| `RWX` | Read, write and execute |
| `RCX` | Read, execute and copy-on-write |

A trailing `guard` marks a guard page, which raises an exception the first time
it is touched. Windows uses guard pages, for example, to grow thread stacks.

**Copy-on-write** means the memory is shared until the process writes to it, at
which point it gets its own copy.
