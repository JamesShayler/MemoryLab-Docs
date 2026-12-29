---
title: Memory scanner
description: Search a process's memory for values, text and byte patterns, and every setting that controls it.
---

The scanner searches the memory of one process and then narrows the matches as
the program changes. Scanning only reads. To change a value you have found, open
it in the [memory editor](/user-guide/memory-editor/), which can also
[freeze it](/user-guide/memory-editor/#freezing-a-value).

Scan only software you own or are authorised to test. If you are new to
scanning, start with
[Your first memory scan](/getting-started/first-memory-scan/).

## Opening the scanner

Select a process in the [Process Explorer](/user-guide/process-explorer/), then
select **Find a value in this program**, or select the **Scanner** tab. The
screen is headed with the program's name and process ID.

Switching tabs keeps the scan, and a running pass carries on. There is one scan
at a time. If you select a different process while you have a scan, the scanner
says so and offers **Discard it and scan** the new one. A scan cannot start or be
narrowed while a [pointer search](/user-guide/pointers/) is running.

## First scan in Simple mode

| What are you looking for? | You enter | What is searched |
| --- | --- | --- |
| **A whole number I can see** | The number | 32-bit signed integers (`i32`) equal to it |
| **A number with decimals** | The number | 32-bit floating point (`f32`), [approximately equal](/concepts/scan-results/#floating-point-matching) |
| **Some text** | The text | The text as UTF-8 |
| **Something I cannot see as a number** | Nothing | Every `i32` value, to be narrowed by how it changes |

Two extra choices:

- **Stored as wide text** (with *Some text*) searches as UTF-16 instead of
  UTF-8. Try it if nothing is found; many Windows programs store text this way.
- **It probably has decimals** (with *Something I cannot see*) records `f32`
  values instead of `i32`.

Simple mode always searches aligned addresses in writable memory, and uses
temporary disk space when a scan needs it.

![The Find a value part in Simple mode. A whole number I can see is selected under What are you looking for, 5000 is typed as the number on screen, and the First scan button is below.](../../../assets/screenshots/scan-setup.png)

## First scan in Advanced mode

| Setting | Choices | Default |
| --- | --- | --- |
| **Value type** | `i8`, `u8`, `i16`, `u16`, `i32`, `u32`, `i64`, `u64`, `f32`, `f64`, **Text**, **Byte pattern**. See [Data types](/concepts/data-types/). | `i32` |
| **Comparison** | **Is exactly**, **Is greater than**, **Is less than**, **Is between (inclusive)**, **Unknown initial value**. Text and byte patterns offer only **Is exactly**. | **Is exactly** |
| **Value** | The value to look for. **Is between** shows **Lowest value** and **Highest value**. Hidden for an unknown value. | Empty |
| **Text encoding** | **UTF-8** or **UTF-16**. Shown for text only. | UTF-8 |
| **Aligned addresses only** | For numbers, tests only addresses divisible by the size of the type. Not shown for text or byte patterns, which are searched at every address. | On |
| **Writable memory only** | Searches only memory the program can write to. Turn it off to include read-only data and code. | On |
| **Use temporary disk space for large scans** | Lets results that do not fit in memory go to [temporary files](#large-scans-and-temporary-files). Off keeps everything in memory, so a large scan is cut short sooner. | On |

The **?** buttons explain the value type, encoding, alignment, writable and
temporary disk space settings. Then select **First scan**.

![The first-scan form in Advanced mode: Value type set to i32, Comparison set to Is exactly, an empty Value box, and Aligned addresses only, Writable memory only and Use temporary disk space for large scans all ticked.](../../../assets/screenshots/scan-setup-advanced.png)

Turning off **Aligned addresses only** or **Writable memory only** tests more
places, so it takes longer and can give more matches.

### Entering values

| Type | How to write it |
| --- | --- |
| Whole numbers | Digits, with `-` for negative signed types, or hexadecimal such as `0x1F4`. A number too large for the type is rejected. |
| `f32`, `f64` | A dot for decimals, such as `3.14`; an exponent such as `1.5e3` is accepted. |
| Text | Exactly as stored. Case matters, and spaces at either end are part of the search. |
| Byte pattern | Hex pairs, spaces optional: `DE AD BE EF`. There are no wildcards. |

Text and byte patterns can be up to 256 **bytes**. In UTF-16 that is 128
ordinary characters.

## While a pass runs

A progress bar shows how much has been read, with a count of matches, and
**Cancel** stops the pass. The first pass shows how many matches there are so
far; a later pass shows how many it is narrowing.

- cancelling the **first** pass keeps the matches found before it stopped;
- cancelling a **later** pass keeps the results of the previous pass.

## Narrowing down

Change the value in the program, then describe what happened and select **Narrow
down**. Only addresses that were already results can remain.

| Simple mode | Advanced mode (**Next comparison**) | Keeps addresses whose value now |
| --- | --- | --- |
| **I know it: it is now…** | **Is exactly** | matches the value you enter |
| | **Is greater than** | is greater than the value you enter |
| | **Is less than** | is less than the value you enter |
| | **Is between (inclusive)** | lies between the two values |
| **It has increased** | **Has increased** | is larger than at the last pass |
| **It has decreased** | **Has decreased** | is smaller than at the last pass |
| **It has changed** | **Has changed** | differs from the last pass |
| **It has not changed** | **Has not changed** | is the same as at the last pass |

For text and byte patterns only an exact value, **changed** and **not changed**
are offered. The value type and the other first-scan settings stay as they were;
select **New scan** to choose others.

## Results

![Simple mode after narrowing: pass 2 finished with 1 match. The results table has Address, Value now, showing 7100 marked changed, and the actions Change or freeze and Make pointer.](../../../assets/screenshots/scan-narrowed.png)

![The same screen in Advanced mode after a first pass: a Next comparison list and Value box, and results with At last scan, Protection and Region type columns and Copy, Edit, Watch and Make pointer actions.](../../../assets/screenshots/scan-results-advanced.png)

| Column | Meaning |
| --- | --- |
| **Address** | Where the value is, in hexadecimal |
| **Value now** | Read again about every 1.5 seconds for the rows on screen. **changed** marks a value that differs from the last scan; **unreadable** means it can no longer be read. |
| **At last scan** | Advanced mode. The value recorded by the last finished pass, or a dash if the first pass did not finish |
| **Protection** | Advanced mode. See [Memory regions](/concepts/memory-regions/). |
| **Region type** | Advanced mode: `private`, `mapped` or `image` |
| **Actions** | **Change or freeze** (Simple) or **Edit** (Advanced) opens it in the [memory editor](/user-guide/memory-editor/). Advanced also has **Copy**, which copies the address, and **Watch**, which adds it to the editor's [watchlist](/user-guide/memory-editor/#watchlist). **Make pointer** starts saving a [pointer](/user-guide/pointers/) to it. |

Results are listed in address order. The line above the table gives your
position and the time the values were read. The table loads only the rows near
the ones shown, so a very long list can still be scrolled. Click the table, or
move to it with <kbd>Tab</kbd>, to use the
[keyboard](/reference/keyboard-shortcuts/#in-the-scan-results).

Under the status line, these notes can appear:

- **The result list is incomplete** means some matches were dropped. The message
  says whether memory or the disk ran out, and what to do. See
  [Performance](/advanced/performance/#result-limit).
- Advanced mode: **Temporary files are using** an amount of disk space: the scan is large enough
  to be stored on disk.
- Advanced mode: an amount that **could not be read and was skipped** is normal for memory that
  is freed or protected while a pass runs.

## Large scans and temporary files

Results that do not fit in memory, mostly from an **unknown initial value**, are
written to temporary files in:

```text
%LOCALAPPDATA%\SHARLAB\MemoryLab\scan
```

:::caution
The files contain data copied from the scanned program's memory. They are deleted
when MemoryLab closes them, but they are **not encrypted and not securely wiped**.
Large scans also write **many gigabytes** to your drive.
:::

Before an unknown-value scan, MemoryLab notes that it may write a temporary copy
of the program's memory to disk. The files use at most 64 GiB and always leave
8 GiB free. Read
[Temporary files](/advanced/performance/#temporary-files) for the details.

To keep scan data off the disk, turn off **Use temporary disk space for large
scans** in Advanced mode before the first scan. Choose a specific value or a
narrower type then, because less fits.

## Starting over, and when the program exits

**New scan** discards the results. The settings you chose stay filled in until
you close MemoryLab; scans are not saved between runs.

If the scanned program exits, the scanner says so and its addresses no longer
mean anything. Start a new scan once it is running again.

## What can be scanned

Only committed memory that can be read is searched. Guard pages, reserved memory
and pages with no read access are skipped. MemoryLab does not request the debug
privilege: if Windows does not let your account open a process, such as a
protected or elevated one, the scan is refused.

## Next

- [Understanding scan results](/concepts/scan-results/)
- [Advanced scanning](/advanced/advanced-scanning/)
- [Error codes](/reference/error-codes/#scan-errors)
