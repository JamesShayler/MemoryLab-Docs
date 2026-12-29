---
title: Addresses
description: How memory addresses are written and why they change.
---

An **address** is the number of a byte in a process's virtual address space.
Addresses are usually written in hexadecimal with a `0x` prefix, for example
`0x140000000`.

## Base addresses

The **base address** of a region or module is where it starts. A position inside
it can be described as base plus **offset**: if a module starts at
`0x140000000`, then offset `0x1000` is at `0x140001000`.

## Why addresses change

An address is only meaningful within one run of one process. Windows can load
modules at different places (address space layout randomisation), and data
created while a program runs can be placed anywhere the allocator chooses. An
offset from a module's base often stays the same between runs of the same build,
but an update to the program can change it.

## Finding a value again

Data created while a program runs often has to be found by the program itself
from somewhere fixed. A **static** address, inside a module, may hold a
**pointer** (an address stored in memory) to a block of data, which may hold a
pointer to another, and so on. Such a chain is written as a **path**: a module,
an offset in it, then an offset to add after reading each pointer.

```text
game.exe+0x1A2B0 → +0x10 → +0x8
```

The module may load somewhere else next time, and the blocks may be somewhere
else too, but the same path can still arrive at the value. MemoryLab can search
for such paths and keep them as [saved pointers](/user-guide/pointers/). Some
paths found by a search only worked by chance, and an update to the program can
change the offsets, so a path has to be tested.

## Large numbers

A 64-bit address can exceed the range that JavaScript numbers hold exactly, so
MemoryLab's [protocol](/developer/ipc-protocol/) sends addresses as strings.
