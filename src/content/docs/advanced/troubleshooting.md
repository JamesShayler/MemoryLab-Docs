---
title: Troubleshooting
description: Fix problems building or starting MemoryLab and inspecting processes.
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

**"The MemoryLab engine has stopped."** Restart MemoryLab.

**"The engine is busy."** Wait a moment and try again.

**"This process has too much information to transfer."** The result was over the
response size limit, so its details cannot be shown.

**"This process has exited."** Choose another, or use the offered button to
switch to a new instance.

**You see "Demo data".** The interface is running in a browser. Start
`memorylab.exe` instead.

Error codes are listed in [Error codes](/reference/error-codes/).
