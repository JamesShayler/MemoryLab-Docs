---
title: Glossary
description: Terms used in MemoryLab and these documents.
---

| Term | Meaning |
| --- | --- |
| Address | The number of a byte in a process's virtual address space. |
| Atomic | Done in one step that nothing else can interrupt. |
| Base address | The address where a region or module starts. |
| Committed memory | Virtual memory backed by RAM or the page file. |
| Elevated process | A process running with administrator rights. |
| Engine | `memorylab-engine.exe`, the native process that inspects other processes. |
| Handle | Something Windows holds open for a program, such as a file. |
| Freeze | Writing one value back repeatedly until it is turned off. |
| Keeper | `memorylab-keeper.dll`, the library loaded into a program to [keep values](/user-guide/keep-after-closing/) after MemoryLab closes. |
| Breakpoint | A mark on an instruction that pauses the program when it gets there. |
| Debugger | `memorylab-debugger.exe`, the process that attaches to a program to watch, pause and step it. |
| Bookmark | An address the editor remembers until MemoryLab closes, unless saved in a workspace. |
| Host | `memorylab.exe`, the desktop window that shows the interface and relays messages to the engine. |
| Module | An executable or DLL loaded into a process. |
| Monitor | The screen that charts a running program's CPU, memory, handles and threads. |
| Named pipe | A Windows mechanism that lets two processes exchange data. |
| Narrowing | A later scan pass that keeps only the matches meeting a new condition. |
| Pass | One search through memory, or through the previous matches. |
| PID | Process identifier. Windows can reuse it after a process exits. |
| Pointer | An address stored in memory. A [saved pointer](/user-guide/pointers/) is a named set of pointer paths to one value. |
| Pointer path | A module, an offset in it and further offsets, followed through pointers to reach an address. |
| Process | A running program. |
| Region | Neighbouring pages with the same state, type and protection. |
| Reserved memory | Addresses set aside but not yet usable. |
| Scan | A search of a process's memory, made of one or more passes. |
| Stale address | An address saved in an earlier run of a program, which may now hold something else. |
| Static address | An address at a fixed offset inside a module. |
| Thread | A path of execution within a process. |
| Watch (debugger) | Having the processor report each instruction that writes, or also reads, an address. |
| Watchlist | Addresses whose values the editor keeps reading until MemoryLab closes. |
| Workspace | The saved watchlist, bookmarks, notes and pointer references of one program. |
| Write | A change to a process's memory. |
| Working set | The part of a process's memory currently in physical RAM. |
