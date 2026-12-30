---
title: Error codes
description: Error codes returned by the engine, host and interface, including scanner, pointer, debugger, workspace, Monitor and editor errors.
---

## Engine errors

Returned in the `error.code` field of a [protocol](/developer/ipc-protocol/)
response.

| Code | Meaning |
| --- | --- |
| `invalid_request` | The request is too large, too deeply nested, not a JSON object, or has a missing or wrong `id`, `v`, `method` or `params`. |
| `unsupported_version` | `v` is not a supported protocol version. |
| `unknown_method` | The method does not exist. |
| `invalid_params` | A parameter is missing or malformed, or a scan value or comparison does not suit the value type. |
| `process_not_found` | The process is no longer running. |
| `process_changed` | The process ID now belongs to a different process. |
| `access_denied` | Windows denied access to the process. |
| `response_too_large` | The result exceeds the response size limit. |
| `internal_error` | The engine could not complete the request. |

## Scan errors

| Code | Meaning | What to do |
| --- | --- | --- |
| `scan_not_found` | The `scanId` is unknown, closed or replaced by a newer scan. | Start a new scan. |
| `scan_busy` | `scan.next` was sent while a pass was running, a scan and a pointer search were asked for at once, or `pointers.save` named a search that is still running. | Wait for the pass or search to end, or cancel it. |
| `scan_failed` | A pass could not finish, for example because the engine ran out of memory or stored results could not be read back from the disk. Reported in the `error` field of `scan.status`, with a message. | Try again. Close other programs or search for something more specific; if it was a disk error, check the drive. |

A scan can also report `access_denied` (starting it), `process_changed`
(starting it), `process_not_found` (starting it, narrowing, or in `scan.status`
when the program exits during a pass) and `invalid_params`.

Running out of room for [results](/advanced/performance/#result-limit), in memory
or on disk, is not an error: the pass completes and is marked as incomplete, and
`truncatedBy` says which ran out. If stored results cannot be read back while
`scan.results` is being answered, that request fails with `internal_error`.

## Pointer errors

| Code | Meaning | What to do |
| --- | --- | --- |
| `search_not_found` | The `searchId` is unknown or replaced by a newer search. | Search again. |
| `pointer_not_found` | No saved pointer has this `id`. | Reopen the Pointers screen. |
| `pointer_unresolved` | No path leads to this address now. Nothing was saved or changed. | Find the value again with the scanner. |
| `pointers_unavailable` | `pointers.json` cannot be read or written. It is left as it was. | Check the file and its folder. |

The pointer methods can also report `scan_busy`, `invalid_params` (for example an
address with no readable memory, a pointer saved for another program, or more
than 500 pointers), `process_not_found`, `process_changed` and `access_denied`.

## Debugger errors

| Code | Meaning | What to do |
| --- | --- | --- |
| `debug_refused` | The program or this address cannot be debugged that way. The message says why. | See [when a program is refused](/user-guide/debugger/#when-a-program-is-refused). |
| `debug_busy` | A program is attached already. | Detach it first. |
| `debug_detached` | No program is attached, or not the one named. | Attach again. |
| `not_paused` | The program has to be paused for this. | Pause it first. |
| `debug_not_found` | No such watch, breakpoint, patch or thread. | Look at the current state. |

The `debug.*` methods can also report `invalid_params`, `value_changed` (the code
no longer holds the expected bytes), and for confirmed actions `write_declined`,
`write_expired`, `write_refused`, `process_not_found`, `process_changed`,
`access_denied` and `busy`. An attach, breakpoint or patch that cannot be logged
is refused.

## Workspace errors

| Code | Meaning | What to do |
| --- | --- | --- |
| `workspace_not_found` | `workspaces.delete` named a program with no saved workspace. | Open the Workspace screen again. |
| `workspaces_unavailable` | `workspaces.json` cannot be read or written. It is left as it was. | Check the file and its folder. |

`workspaces.save` answers `invalid_params` for anything that is not valid,
including a 101st program, and saves nothing.

## Monitor errors

`diagnostics.sample` has no codes of its own. It reports `invalid_params`,
`process_not_found` (also if the program closes during the reading),
`process_changed` and `access_denied`.

## Editor errors

Each of these means **nothing was written**. So do `invalid_request`,
`unsupported_version`, `unknown_method`, `invalid_params`, `process_not_found`,
`process_changed`, `access_denied` and `busy` in reply to a write. After a write,
any other error, or no reply, means the outcome is **unknown**.

The same codes answer a request to [freeze a value](/user-guide/memory-editor/#freezing-a-value),
where they mean that no freeze was started. After any other error, or no reply,
it is unknown whether the value is frozen: check the list of frozen values.
For a request to [keep values](/user-guide/keep-after-closing/), an error means that
nothing new is kept.

| Code | Sent by | Meaning | What to do |
| --- | --- | --- | --- |
| `write_declined` | host | You did not confirm the change, freeze or keeping. | Nothing, or try again. |
| `write_expired` | engine | The approval was more than 5 seconds old when the engine came to write. | Try again. |
| `write_refused` | engine, host | MemoryLab does not write to this memory or process, could not record the write, or the request conflicts with a frozen or kept value or their limits, or values could not be kept. The message says which. | See [what is refused](/user-guide/memory-editor/#what-is-refused-and-why). |
| `value_changed` | engine | The memory no longer held the expected bytes. | Read it again and review the change. |

## Host errors

Sent by the desktop host.

| Code | Meaning |
| --- | --- |
| `engine_unavailable` | The engine has stopped. Restart MemoryLab. |
| `engine_restarted` | The engine gave no answer for 30 seconds and was replaced. Any scan or pointer search is lost, and nothing stays frozen. Kept values, saved pointers and workspaces are kept. |
| `busy` | 32 requests are already queued, or another write, freeze, keep or debugger action is waiting for confirmation. Retry later. |

The host also answers a request over 64 KiB with `invalid_request`. It checks
`memory.write` and `memory.freeze` itself, so it can also send `invalid_params`,
`process_not_found`, `process_changed`, `access_denied`, `write_refused` and
`internal_error`.

## Interface errors

Produced by the user interface itself.

| Code | Meaning |
| --- | --- |
| `timeout` | No response within 10 seconds. Requests awaiting your confirmation have no such time limit. |
| `invalid_response` | The response did not have the expected form. |

The scanner also checks what you type before sending it, and shows a plain
message such as "Enter a value to look for."

## Engine exit codes

| Code | Meaning |
| --- | --- |
| `0` | A client was served and disconnected. |
| `1` | The pipe could not be created, or no permitted client was served. |
| `2` | Invalid command line. |
| `3` | Refused to run as administrator. |
