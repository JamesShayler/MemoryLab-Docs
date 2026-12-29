---
title: Performance
description: What affects scan time, result limits, temporary files on disk, and how MemoryLab limits its work.
---

No benchmark results have been published for MemoryLab.

## Making a scan quicker

The first pass takes the longest, because it reads all the memory in scope.

| Choice | Effect |
| --- | --- |
| **Writable memory only** on (the default) | Less memory to read |
| **Aligned addresses only** on (the default) | Fewer positions to test for numbers larger than one byte |
| A specific value instead of an unknown one | Fewer results to store |
| A wider type, such as `i32` rather than `u8` | Usually far fewer chance matches |

Later passes only revisit the parts of memory that still hold results, so they
tend to get quicker as the list shrinks.

## Threads

A pass uses several threads: normally one fewer than the number of logical
processors (at least one, at most 64), which leaves room for the program being
scanned and the interface. The number cannot be changed in MemoryLab.

## Result limit

The engine keeps stored results in memory up to **512 MiB**, and writes what does
not fit to [temporary files](#temporary-files) on disk. Small scans never touch
the disk.

| Limit | Value |
| --- | --- |
| Results held in memory | 512 MiB, of which one pass adds at most 384 MiB before using the disk |
| Temporary files | 64 GiB in all, of which one pass uses at most 48 GiB |
| Free space | Never less than 8 GiB is left free on the drive |

A pass takes at most three quarters of each limit so that the next pass has room:
while a later pass runs, the old and the new results exist side by side. The
sizes of these limits cannot be changed in MemoryLab. You can turn disk use off
with **Use temporary disk space for large scans** in Advanced mode; then only the
memory limit applies.

When a pass runs out of room, it ends early, keeps what it has, and MemoryLab
warns that **the result list is incomplete**. The warning stays for later passes
of the same scan. Usually the cause is the disk: the drive is nearly full, the
limit was reached, or a temporary file could not be created or written. Free some
space, or start a new scan with a specific value or a narrower type.

## Temporary files

Scans that produce a lot of results, mostly those with an **unknown initial
value**, store them in:

```text
%LOCALAPPDATA%\SHARLAB\MemoryLab\scan
```

:::caution[These files hold the scanned program's memory]
Whatever was in that memory, including passwords, keys or personal data, can be
in them.

- They are **not encrypted** by MemoryLab.
- Only your user account is given access, and no other program can open a file
  while MemoryLab has it open.
- Windows deletes a file when MemoryLab closes it, and also when the engine
  exits or is killed. A file left behind by a power cut or system crash is
  deleted the next time MemoryLab's engine starts.
- Deleting is **not a secure wipe**. The data may be recoverable from the drive
  afterwards.
:::

A file is closed when no current result needs it, for example after **New scan**
or when you close MemoryLab.

### Disk space and SSD wear

While files exist, the scanner shows how much disk space they are using.

**Large scans write many gigabytes to your drive.** A first pass for an unknown
value can write about as much as the memory it scans, and later passes write
again while the list is still large. On an SSD this counts towards its write
endurance, and it adds up if you repeat such scans often. To write less, search
for a known value where you can, choose the narrowest scope that will do (keep
**Writable memory only** on), and select **New scan** when you have finished so
that the files are released.

## Watching results

Only the rows on screen are read again, about every 1.5 seconds. A long result
list does not make this more expensive.

## How the rest of MemoryLab limits its work

- Native inspection runs in a separate engine process.
- The host talks to the engine on a background thread, not the window's thread.
- The process, region, module and result lists draw only the rows near the
  visible area.
- Regions and modules are collected only for the selected process, and only
  while the Process Explorer is shown.
- A [pointer search](/user-guide/pointers/#search-limits) stops reading after five
  minutes or 512 GiB.
- The [Monitor](/user-guide/runtime-tools/) takes a reading about once a second,
  also while another screen is shown, once you have opened it.

In Advanced mode, turn **Auto-refresh** off to stop the process list and the selected process's
details updating every three seconds, and refresh with <kbd>F5</kbd> when you
need to. It does not affect the refreshing of scan results.

## Limits

The protocol caps request and response sizes, a result page holds at most 500
entries, and the region list is capped at 20,000 entries. See
[IPC protocol](/developer/ipc-protocol/#limits).
