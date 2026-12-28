---
title: Glossary
description: Terms used in MemoryLab and these documents.
---

| Term | Meaning |
| --- | --- |
| Address | The number of a byte in a process's virtual address space. |
| Base address | The address where a region or module starts. |
| Committed memory | Virtual memory backed by RAM or the page file. |
| Elevated process | A process running with administrator rights. |
| Engine | `memorylab-engine.exe`, the native process that inspects other processes. |
| Host | `memorylab.exe`, the desktop window that shows the interface and relays messages to the engine. |
| Module | An executable or DLL loaded into a process. |
| Named pipe | A Windows mechanism that lets two processes exchange data. |
| Narrowing | A later scan pass that keeps only the matches meeting a new condition. |
| Pass | One search through memory, or through the previous matches. |
| PID | Process identifier. Windows can reuse it after a process exits. |
| Process | A running program. |
| Region | Neighbouring pages with the same state, type and protection. |
| Reserved memory | Addresses set aside but not yet usable. |
| Scan | A search of a process's memory, made of one or more passes. |
| Thread | A path of execution within a process. |
| Working set | The part of a process's memory currently in physical RAM. |
