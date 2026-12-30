---
title: Troubleshooting
description: Fix problems installing, building or starting MemoryLab, inspecting processes, scanning, editing and debugging.
---

## Installing

**Windows SmartScreen warns about the file.** The files are not signed. See
[SmartScreen will warn you](/getting-started/install/#smartscreen-will-warn-you).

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
| MemoryLab does not run as administrator… | Start it normally. See [what is refused](/user-guide/memory-editor/#what-is-refused-and-why). |
| The user interface files are missing. | Extract the whole portable folder or install again. In a source build, run `scripts\build.ps1`. |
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
gone, and nothing stays frozen.
[Kept values](/user-guide/keep-after-closing/) are not affected. The
[write log](/user-guide/memory-editor/#the-write-log), saved pointers and saved
workspaces are kept.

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

**A value still changes back after closing MemoryLab.** It may be
[kept](/user-guide/keep-after-closing/). Open MemoryLab and release it, use the
Insert menu, or close the program.

**Insert does not open the menu.** The program must be in front and have kept
values. Console programs do not get the key, and the menu may be hidden behind
exclusive full screen: use windowed or borderless mode.

**Keeping values fails.** The message says why. Security software may have
blocked the library. See
[when it is refused](/user-guide/keep-after-closing/#when-it-is-refused-or-does-not-work).

**The frozen values disappeared after MemoryLab hung.** If the window's page
stops responding while you use it, all freezes are ended. Turn on again those you
still want.

**The program crashed or behaves strangely.** Restart it. If it saved the damage,
restore your backup.

## Debugger

**The program is refused.** See
[when a program is refused](/user-guide/debugger/#when-a-program-is-refused).

**Nothing is found while watching.** Make the program change the value. It may
have moved to another address, or be written by something the debugger
[cannot see](/user-guide/debugger/#what-can-be-missed).

**The program slowed down.** A value written very often costs time on each write.
Select **Stop watching**.

**The program closed when the debugger attached.** Some programs close themselves
when they notice a debugger. MemoryLab does not hide from them.

**The debugger was lost.** Changes may remain in the program. Restart it.

## Pointers

See [Pointers](/user-guide/pointers/) for how to check and repair them.

**The pointer shows the wrong value, or is not sure.** This happens after a
restart when some saved paths only worked by chance. Select **No, it's wrong**, then
**This is the right one** beside the right value. If it is not listed, select
**Find it with the scanner** and
[repair the pointer](/user-guide/pointers/#repairing-a-pointer).

**"Not found right now".** The program may not have loaded the value yet, or an
update broke the pointer. Once it is loaded,
[repair the pointer](/user-guide/pointers/#repairing-a-pointer).

**"No way to find this value again was found".** Check that the address still
holds the value. Try **Search harder** (Simple) or a greater depth or offset
(Advanced). Some values have no path at all, such as a function's local variable.

**"Nothing was found before the search reached its limit".** See
[search limits](/user-guide/pointers/#search-limits). Check the address. A search
can also be quicker with a smaller depth or offset (Advanced).

**"Not sure right now".** Few of the saved paths work at the moment. Load the
thing you are looking for in the program, then
[compare the value](/user-guide/pointers/#not-sure-right-now) before answering.

**"Nothing leads to that address any more".** The value moved between the search
and saving. Find it again with the scanner.

**"... has no way to this value".** No saved path leads there. Save it as a new
pointer and delete the old one.

**"Another scan or search is still running".** Wait for it to finish or cancel it.

**"Start ... to use this pointer" or "Several copies ... are running".** Start the
program, or select one copy in the Process Explorer.

**"The file of saved pointers cannot be read or written".** It has been left as it
was. Check `pointers.json` in `%LOCALAPPDATA%\SHARLAB\MemoryLab`.

**"This engine does not support pointers".** The app and the engine are from
different builds. Build both again.

## Workspaces

**"Possibly stale".** The address was saved in an earlier run of the program.
Check what is there before selecting **It is still right**, or find the value
again with the scanner. See
[possibly stale addresses](/user-guide/workspaces/#possibly-stale-addresses).

**Only Load is offered, and the notes cannot be typed in.** A saved workspace has
not been loaded yet. Select **Load**, or use Advanced mode to replace or delete
it.

**"This workspace is too large to save".** Shorten the notes or labels, or remove
some bookmarks.

**"There are already 100 saved workspaces".** Delete one in Advanced mode.

**"The saved workspaces could not be read or written".** The file has been left
as it was. Check `workspaces.json` in `%LOCALAPPDATA%\SHARLAB\MemoryLab`.

**"This engine does not support workspaces".** The app and the engine are from
different builds. Build both again.

## Monitor

**"This process cannot be watched" or "Windows did not allow MemoryLab to look at
this process".** Protected and elevated processes are off limits by design.

**"Watching stopped".** The program closed, or its process ID now belongs to
another. Select it again in the Process Explorer and return to the Monitor.

**A thread or DLL is missing from the list.** The Monitor takes samples, so it
misses anything that comes and goes between two readings.

Error codes are listed in [Error codes](/reference/error-codes/).
