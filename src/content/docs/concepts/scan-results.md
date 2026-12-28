---
title: Understanding scan results
description: How scanning and narrowing work, what a match means, and how numbers with decimals are compared.
---

A **memory scan** looks through a process's memory for bytes that match a value
of a chosen [data type](/concepts/data-types/). MemoryLab's
[scanner](/user-guide/memory-scanner/) only reads; changing a value is done in the [editor](/user-guide/memory-editor/).

## Passes

A scan is a series of **passes**:

1. The **first pass** searches the memory and records every match.
2. Each **later pass** looks again at those matches only, and keeps the ones that
   meet your new condition.

A first scan for a common value can match many addresses. Change the value in
the program, narrow down, and repeat until few remain.

Results that do not fit in memory are kept in
[temporary files](/advanced/performance/#temporary-files) on disk, which hold
data copied from the scanned program.

## Unknown values

If you cannot see the number, the first pass records what every candidate
address holds instead of looking for one value. You then narrow by comparing
with that record: increased, decreased, changed or not changed.

## Value now and at last scan

**At last scan** is what a match held when the last finished pass read it.
**Value now** is read again while you look at it, so the two differ when the
program has changed the value since.

"Increased", "decreased", "changed" and "not changed" compare with the value
recorded with the results you are narrowing, which is normally the **last
pass**. It is not the previous screen refresh or the first pass. If you cancel a
narrowing step, the earlier results and their recorded values stay.

Changed and not changed compare the stored bytes exactly. For numbers with
decimals, that means a tiny difference you cannot see still counts as a change.

## Floating point matching

A program that shows `3.14` may store 3.14159 or 3.1400001. So for `f32` and
`f64`, **Is exactly** accepts values within half a unit of the last decimal
place **you type**:

| You type | Matches values from about |
| --- | --- |
| `3` | 2.5 to 3.5 |
| `3.0` | 2.95 to 3.05 |
| `3.14` | 3.135 to 3.145 |

More digits make a narrower search. If an exact search finds nothing, the
program may round differently from what you expect: try fewer digits, or
**Is between**.

With an exponent, the last digit typed counts: `1.5e3` matches about 1450 to
1550, while `1500` matches 1499.5 to 1500.5.

**Is greater than** and **Is less than** are strict, and **Is between** includes
both bounds; none of them adds any tolerance beyond rounding what you type to the
chosen type. The special value *not a number* (NaN) never matches a typed value,
**increased** or **decreased**.

## Reading results with care

- A match only means the bytes fit. It does not mean the address holds the thing
  you are looking for.
- A program may keep several copies of a value, such as one it uses and one it
  only displays.
- The value may be stored in a different type, or be transformed, for example
  multiplied by 100.
- An [address](/concepts/addresses/) can stop being valid when the program frees
  or moves the data, or restarts.
- A pass is not a snapshot of one instant. The program keeps running while
  memory is read.
