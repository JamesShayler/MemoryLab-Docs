---
title: Troubleshooting
description: Fix problems building or starting MemoryLab, inspecting processes, scanning and editing.
---

## Building

**The script is blocked by execution policy.** Run it with
`powershell -ExecutionPolicy Bypass -File .\scripts\build.ps1`.

**A command is not found.** Check that `cmake`, `ninja`, `node`, `npm` and
`clang++` (or `cl` for MSVC) are on `PATH` in the same terminal.

**Downloads fail.** The first configure step downloads pinned dependencies and
needs internet access.

**You changed compiler.** Each preset builds into its own folder
(`build\llvm`, `build\msvc`). Delete the folder to configure again from scratch.

## Starting the app

| Message | What to do |
| --- | --- |
| MemoryLab does not run as administratorâ€¦ | Start it normally. See [what is refused](/user-guide/memory-editor/#what-is-refused-and-why). |
| The user interface files are missing. | Run `scripts\build.ps1`, which copies them into place. |
| The MemoryLab engine could not be started. | Check that `memorylab-engine.exe` is beside `memorylab.exe` and was not blocked by security software. |
| The Microsoft Edge WebView2 Runtime is required. | Install the WebView2 Runtime and check that `WebView2Loader.dll` is beside the app. |
| Please update the Microsoft Edge WebView2 Runtime. | Update the runtime. |
| WebView2 could not start / could not create the view / could not be configured. | Repair or update the runtime, then restart. |
| The WebView2 browser process stopped unexpectedly. | Start MemoryLab again. |

## While using it

**"Windows did not allow MemoryLab to inspect this process."** This is expected
for protected and elevated processes. Choose a process you started yourself.

**"The engine did not respond."** A request got no answer within 10 seconds.
MemoryLab tries again on later refreshes. If it continues, close and reopen it.

**"The engine stopped responding and was restarted."** It gave no answer for 30
seconds and MemoryLab replaced it. Any scan and the write history on screen are
gone. The [write log](/user-guide/memory-editor/#the-write-log) is kept.

**"The MemoryLab engine has stopped."** Restart MemoryLab.

**"The engine is busy."** Wait a moment and try again.

**"This process has too much information to transfer."** The result was over the
response size limit, so its details cannot be shown.

**"This process has exited."** Choose another, or use the offered button to
switch to a new instance.

**You see "Demo data".** The interface is running in a browser. Start
`memorylab.exe` instead.

## Scanning

**Nothing matched.** Check that the value is the one on screen now. Then try
other forms of it: **A number with decimals** (or `f32`, `f64`), wide text (or
UTF-16), or, in Advanced mode, turn off **Aligned addresses only** or
**Writable memory only**. Some programs store a value multiplied, offset or
encoded; try an unknown initial value.

**The result disappeared after narrowing.** The value may not have been updated
yet when the pass read it, or the program may have moved it. Start a new scan and
narrow after the program shows the new value.

**"The result list is incomplete".** A
[result limit](/advanced/performance/#result-limit) was reached; the message says
which.

- *The temporary files reached their size limit, or the disk could not take
  more:* free space on the drive that holds your user profile (8 GiB is always
  left free) and start a new scan, or search for something more specific.
- *More matches than MemoryLab can keep in memory:* start a new scan with a more
  specific value or type.
- *Temporary disk use was off:* search for something more specific, or turn
  **Use temporary disk space for large scans** on in Advanced mode.

**The drive filled up, or was written to heavily.** Large scans use
[temporary files](/advanced/performance/#temporary-files). Select **New scan** or
close MemoryLab to release them.

**Files remain in the `scan` folder.** While a scan is open this is expected.
After a power cut or system crash, MemoryLab removes them the next time it
starts.

**Some memory "could not be read and was skipped".** This is normal for memory
that changes while a scan runs.

**"Windows did not allow MemoryLab to read this process."** Protected and
elevated processes are off limits by design.

**"The program being scanned has exited."** Its addresses no longer mean
anything. Start it again and start a new scan.

**"The engine no longer has this scan."** Start a new scan.

**"The scan could not finish."** The message after it says why. If the engine ran
out of memory, close other programs or search for something more specific.

**"This engine does not support scanning."** The app and the engine are from
different builds. Build both again.

## Editing

**"This memory cannot be changed"** or **"refused and nothing was written".** The
address is read-only, holds code, is mapped or shared, or belongs to a process
MemoryLab does not write to. See
[what is refused](/user-guide/memory-editor/#what-is-refused-and-why).

**"The value changed before it could be written".** The program updated it. Select
**Read again**. A value that changes constantly may never match; pause the program
from inside it, if it can.

**"The confirmation took too long to reach the engine".** Nothing was written. Try
again.

**"Another change is already waiting for confirmation".** Answer the open
confirmation window first.

**"The write could not be recorded in the log".** Check that the drive is not full
and that the `logs` folder under `%LOCALAPPDATA%\SHARLAB\MemoryLab` can be
written to.

**"The outcome is unknown".** Read the value in the editor and check the
[write log](/user-guide/memory-editor/#the-write-log) before trying again.

**The value goes back.** The program writes it again. You can
[freeze it](/user-guide/memory-editor/#freezing-a-value), which keeps putting your
value back.

**A frozen value still snaps back or flickers.** The program can show its own
value briefly before MemoryLab replaces it. If it keeps returning, the address is
probably a copy and the real value is elsewhere: turn the freeze off and scan for
other addresses.

**The program misbehaves after changing level or screen.** A freeze may be writing
into memory that is now used for something else. Select **Stop all**, and restart
the program if needed.

**"Freeze stopped".** The program exited, or the address can no longer be read or
written; the message says which. Find the address again and freeze it anew.

**"This value is frozen".** Turn the freeze off before changing it.

**The program crashed or behaves strangely.** Restart it. If it saved the damage,
restore your backup.

Error codes are listed in [Error codes](/reference/error-codes/).
