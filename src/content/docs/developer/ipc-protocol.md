---
title: IPC protocol
description: MemoryLab's JSON protocol version 1 over named pipes.
---

The protocol is at version 1 and belongs to a pre-release, so it may still
change.

## Framing

Each message on the pipe is a 4-byte little-endian length followed by that many
bytes of UTF-8 JSON. The engine answers requests one at a time, in order. A frame
announcing a request over the size limit makes it disconnect without replying.

Between the interface and the host, the same JSON travels as WebView2 string
messages without the length prefix.

## Request

```json
{ "v": 1, "id": 1, "method": "process.list", "params": {} }
```

| Field | Rule |
| --- | --- |
| `v` | Integer, must be `1` |
| `id` | Positive integer, echoed in the response |
| `method` | String |
| `params` | Object; optional |

## Response

A response has either `result` or `error`:

```json
{ "v": 1, "id": 1, "error": { "code": "unknown_method", "message": "Unknown method." } }
```

`id` is `0` when no request ID could be recovered. Other fields in a request are
ignored, and clients should ignore fields they do not know in a response. See
[Error codes](/reference/error-codes/).

## Methods

### `engine.hello`

No parameters.

```json
{ "name": "memorylab-engine", "version": "0.1.0" }
```

### `process.list`

No parameters. The result is `{ "processes": [ ... ] }`, where each item has:

| Field | Type |
| --- | --- |
| `pid`, `parentPid`, `threadCount` | number |
| `name` | string |
| `path`, `architecture` | string or `null` |
| `workingSetBytes` | number or `null` |
| `startTime` | decimal string or `null` |

### `process.details`

| Parameter | Rule |
| --- | --- |
| `pid` | Required unsigned integer |
| `startTime` | Optional decimal string from `process.list`; the call fails with `process_changed` if it does not match |

Result:

| Field | Type |
| --- | --- |
| `modules` | array of `{ name, path, base, size }` |
| `modulesAvailable` | boolean |
| `regions` | array of `{ base, size, state, type, protect }` |
| `regionsTruncated` | boolean |
| `committedBytes` | number |

`base` is a hexadecimal string such as `"0x140000000"`. 64-bit values that could
lose precision in JavaScript are sent as strings.

### `diagnostics.sample`

One read-only reading of a process, for the [Monitor](/user-guide/runtime-tools/).
`{ pid, startTime, threads?, modules? }`; `pid` and `startTime` are required, and
`threads` and `modules` (default `false`) add those lists.

```json
{
  "clockUs": 81234567, "processors": 16, "cpuTimeUs": 1500000,
  "workingSetBytes": 104857600, "privateBytes": 73400320,
  "handleCount": 412, "threadCount": 23,
  "threads": [
    { "tid": 4100, "name": "Render", "cpuTimeUs": 900000, "priority": 0, "createdAt": 1798500000000 }
  ],
  "threadsTruncated": false,
  "modules": [
    { "name": "a.dll", "path": "C:\\a\\a.dll", "base": "0x7FF800000000", "size": 65536 }
  ],
  "modulesAvailable": true,
  "modulesTruncated": false
}
```

| Field | Meaning |
| --- | --- |
| `clockUs` | A steady clock in microseconds, only for the time between two readings |
| `processors` | Active logical processors |
| `cpuTimeUs` | Processor time used since the process started, all threads together |
| `workingSetBytes`, `privateBytes`, `handleCount` | `null` if Windows does not tell |
| `threads` | At most 2,000. `name`, `cpuTimeUs`, `priority` and `createdAt` (Unix ms) are `null` when the thread cannot be opened or has ended; `name` also when it has none. |
| `modules` | At most 2,000, the program file first |
| `modulesAvailable` | `false` if the list could not be read; `modules` is then empty |
| `threadsTruncated`, `modulesTruncated` | Present with their list |

The engine keeps nothing between readings: the client works out rates from two of
them. Errors are `invalid_params`, `process_not_found`, `process_changed` and
`access_denied`.

## Scan methods

A scan is read-only. The engine holds **one scan session**; a successful
`scan.start` replaces it, and a failed one leaves it in place. Scan IDs start at a random number, so an ID from before an engine restart is not found. Passes run in the
background: nothing is pushed, so the client polls `scan.status`. 64-bit counts,
addresses, offsets and scanned values travel as strings.

### `scan.start`

| Parameter | Type | Rule |
| --- | --- | --- |
| `pid` | number | Required |
| `startTime` | string | Optional, as in `process.details` |
| `valueType` | string | Required: `i8 u8 i16 u16 i32 u32 i64 u64 f32 f64 string bytes` |
| `comparison` | string | Required: `exact greater less between unknown` |
| `value` | string | For `exact`, `greater`, `less`, `between` |
| `value2` | string | Upper bound, for `between` |
| `encoding` | string | `utf8` (default) or `utf16`; affects `string` only |
| `aligned` | boolean | Default `true`; affects numeric types only |
| `writableOnly` | boolean | Default `true` |
| `maxDiskBytes` | string | Optional decimal limit on [temporary files](/advanced/performance/#temporary-files), default 64 GiB; `"0"` uses memory only |

Result: `{ "scanId": 1 }`. `scan.start` and `scan.next` are `scan_busy` while a
[pointer search](#pointer-methods) is running.

`string` and `bytes` support only `exact`. A `bytes` value is hex pairs with
optional spaces, such as `"DE AD BE EF"`. A pattern is 1 to 256 bytes after
encoding.

### `scan.next`

`{ scanId, comparison, value?, value2? }`, where `comparison` is one of
`exact greater less between increased decreased changed unchanged`. The last four
compare with the value recorded with the results being narrowed. `string` and
`bytes` support `exact`, `changed` and `unchanged`.

It narrows the results that `scan.results` currently returns, and is allowed
after a pass that completed, was cancelled, or failed with the target still
running. If the target has exited, the error is `process_not_found`.

Result: `{ "scanId": 1 }`, the same ID.

### `scan.status`

`{ scanId }` returns:

```json
{
  "state": "running",
  "pass": 1,
  "bytesScanned": "0",
  "bytesTotal": "0",
  "bytesUnreadable": "0",
  "resultCount": "0",
  "truncated": false,
  "truncatedBy": null,
  "diskBytes": "0",
  "elapsedMs": 0,
  "firstResultMs": null,
  "error": null
}
```

`state` is `running`, `completed`, `cancelled` or `failed`. When it is `failed`,
`error` is `{ "code", "message" }`.

- `pass` is the number of the last pass started. Every accepted `scan.next` adds
  one.
- `resultCount` and `truncated` describe what `scan.results` returns. They keep
  describing the earlier results while a later pass runs, and after one that is
  cancelled or fails.
- `bytesScanned` counts bytes read and `bytesUnreadable` those that could not be.
  Together they reach `bytesTotal` unless the pass ends early. `bytesTotal` grows
  at the start of the first pass, while memory is being listed. A later pass
  reads and counts only ranges with results.
- `truncated` means there was no room for more
  [results](/advanced/performance/#result-limit): some matches were dropped and
  the pass ended early, with state `completed`. It stays set for passes that
  narrow those results.
- `truncatedBy` is `null`, `"memory"` (the memory bound, when temporary files are
  off or the target is extremely large) or `"disk"` (`maxDiskBytes` or the free
  space reserve was reached, or a file could not be created or written). It
  follows the same rules as `truncated`.
- `diskBytes` is the current size of the temporary files. It covers both old and
  new results while a later pass runs, and may include up to 256 MiB reserved
  ahead.
- `elapsedMs` and `firstResultMs` refer to the current or last pass.

### `scan.results`

`{ scanId, offset?, limit? }`, where `offset` is a decimal string (default `"0"`)
and `limit` a number from 1 to 500 (default 100). Results are in address order.

```json
{
  "pass": 1,
  "total": "2",
  "observedAt": 1798450000000,
  "items": [
    { "address": "0x1F0", "value": "100", "previous": "100", "protect": "RW-", "type": "private" }
  ]
}
```

| Field | Meaning |
| --- | --- |
| `observedAt` | When the values were read, as Unix time in milliseconds |
| `value` | Read at request time; `null` if unreadable |
| `previous` | As recorded by the last completed pass; `null` if no pass has completed |
| `protect`, `type` | As for [memory regions](/concepts/memory-regions/). `protect` is read at request time and is `---` for memory that no longer exists. |

`pass` is as in `scan.status`. After the target exits, addresses and `previous`
are still returned, with `value` set to `null`.

During the first pass, `items` are the matches found so far. During a later pass,
and after one that was cancelled or failed, they are the previous results.

### `scan.cancel` and `scan.close`

`{ scanId }` returns `{}`. Cancel stops the running pass, and does nothing if
none is running. A first pass that is cancelled or fails keeps its partial
results; a later one leaves the results as they were. Close discards the session.

### Matching rules

- Integers are decimal or `0x` hexadecimal. Out-of-range input is
  `invalid_params`. For signed types, hexadecimal may also be the bit pattern of
  a negative value: `0xFFFFFFFF` is -1 as an `i32`.
- Floating point input is an optional sign, decimals and exponent, such as
  `-1.5e3`. Hexadecimal, infinity and NaN are not accepted.
- Floating point `exact` matches within half a unit of the last decimal typed, so
  `"3.14"` matches 3.135 to 3.145. An exponent moves that decimal: `"1.5e3"`
  matches 1450 to 1550, but `"1500"` matches 1499.5 to 1500.5. The nearest
  representable value always matches.
- `greater`, `less` and `between` first round the typed value to the value type.
- `between` includes both bounds and requires `value <= value2`.
- NaN never matches a comparison with a typed value, nor `increased` or
  `decreased`.
- `changed` and `unchanged` compare bytes: 0.0 differs from -0.0, and an
  identical NaN is unchanged.

### Which memory is scanned

Committed, readable, non-guard regions; with `writableOnly`, only writable ones.
The engine opens the target with query and read access and requests no debug
privilege.

## Pointer methods

These serve [saved pointers](/user-guide/pointers/). They only read the target.
64-bit values are strings, and `startTime` is **required** wherever `pid` is.

A **path** is `{ "module": "game.exe", "offset": "0x1A2B0", "offsets": ["0x10",
"0x8"] }`. To resolve it, start at the module's base plus `offset`, then for each
entry of `offsets` read the pointer there and add the entry. The final address is
the value's. Without `offsets` it is a static value. There are at most 6 offsets,
each at most 65536. Pointers are 4 bytes in a 32-bit target. Module names are
compared ignoring case and `offset` must lie inside the module. A path does not
resolve if its module is missing, a read fails or the final address holds no
readable memory.

### `pointer.start`

`{ pid, startTime, address, maxDepth?, maxOffset? }`, where `maxDepth` is 1 to 6
(default 5) and `maxOffset` 0 to 65536 (default 4096). It returns
`{ searchId }`, a number, at once. It is `invalid_params` if there is no readable
memory at `address`, and `scan_busy` while a scan pass runs. A new search ends
and replaces an earlier one.

### `pointer.status`, `pointer.cancel` and `pointer.results`

`pointer.status` with `{ searchId }` returns
`{ state, progress, found, truncated, message }`. `state` is `running`, `done`,
`cancelled` or `failed`, `progress` is 0 to 1, `found` is 0 until the search is
done, and `message` is empty unless it failed. `truncated` means a bound on
memory, time or result count was reached.

`pointer.cancel` with `{ searchId }` returns `{}`.

`pointer.results` with `{ searchId, limit? }` returns `{ items }`, at most 100
paths, best first: fewer offsets, then the main module, then smaller offsets.

A search reads at most 512 GiB in all, half from modules and half from other
memory, and for at most five minutes. It then ends as `done` with `truncated`
set, with the paths that can be made from what it had read.

### `pointers.list` and `pointers.delete`

`pointers.list` with `{}` returns
`{ items: [{ id, name, exe, valueType, paths, savedAt, checked }] }`, where `id` is
a string, `exe` the target's file name and `paths` a count. `checked` is `true` once
the user has confirmed the value [in a later run](#pointersconfirm). `pointers.delete` with
`{ id }` returns `{}`.

### `pointers.save`

`{ pid, startTime, name, valueType, address, searchId }` saves what a search
found. `{ pid, startTime, name, valueType, path, address? }` saves a path entered
by hand. `name` is 1 to 64 characters and `valueType` a scan value type. It
returns `{ id, paths }`.

Only paths that resolve to `address` at that moment are kept; if none do, it is
`pointer_unresolved`. Of more than 200, the best from each length and starting
point are kept. A 501st pointer is `invalid_params`. The process's `startTime` is
recorded and `checked` starts as `false`.

### `pointers.resolve`

`{ pid, startTime, id }` returns
`{ address, agreeing, resolving, total, checked, sameRun, candidates }`. `candidates` holds at most
10 `{ address, paths }`, most paths first, and `agreeing` is the number of paths
leading to the first. `address` is set only if more than half of the resolving
paths lead to it, and is otherwise `null`. The target's file name must match the
pointer's `exe`, ignoring case (`invalid_params`).

`sameRun` is `true` while the process is the one the pointer was saved from. After a
restart most paths can agree on one wrong address, so do not present `address` as
settled while `checked` is `false`. Nor present a checked one as settled while
fewer than a quarter of its paths (`agreeing` of `total`) lead to `address`.

### `pointers.confirm`

`{ pid, startTime, id, address }` keeps only the paths that now resolve to
`address` and returns `{ paths, checked }`. If none would remain it fails with
`pointer_unresolved` and changes nothing. Paths that another MemoryLab has removed
in the meantime stay removed. `checked` becomes `true` only if `startTime`
differs from the one recorded when the pointer was saved, and then stays `true`.

### The pointer file

Saved pointers are in `%LOCALAPPDATA%\SHARLAB\MemoryLab\pointers.json`. It is
treated as untrusted: invalid entries are skipped, and the file is copied to
`pointers.backup.json` before the next save drops them. The two such copies before
that are `pointers.backup2.json` and `pointers.backup3.json`. The file is at most
16 MiB. An unreadable file is reported as `pointers_unavailable` and never
overwritten. Saves are atomic.

## Workspace methods

These serve [workspaces](/user-guide/workspaces/). They only read and write one
file and open no process.

| Method | Parameters | Result |
| --- | --- | --- |
| `workspaces.list` | `{}` | `{ items: [{ exe, savedAt, watches, bookmarks, pointers }] }`, the last three being counts |
| `workspaces.get` | `{ exe }` | `{ workspace }`, or `{ workspace: null }` |
| `workspaces.save` | `{ exe, notes, watches, bookmarks, pointers }` | `{ savedAt }`. Replaces the program's workspace. |
| `workspaces.delete` | `{ exe }` | `{}` |

| Field | Rule |
| --- | --- |
| `exe` | A file name without a folder, compared ignoring case |
| `savedAt` | Unix time in milliseconds, set by the engine |
| `notes` | At most 4000 characters; line breaks and tabs are the only control characters |
| `watches` | At most 100 of `{ address, startTime, label, type, encoding, length }` |
| `bookmarks` | At most 200 of `{ address, startTime, label }` |
| `pointers` | At most 50 of `{ id, name }`, referring to saved pointers |

`address` is a `0x` string. `startTime` is that of the run the address was **taken
from**, and stays with the entry however often it is saved. `label` is at most 80
characters without control characters, `type` a scan value type, `encoding`
`utf8` or `utf16`, `length` 1 to 256 and `name` at most 64 characters.
Characters are counted as JavaScript counts them.

A client should not treat an address as right when its `startTime` differs from
that of the process it is shown for.

Invalid input is `invalid_params` and nothing is saved, as is a 101st program.
Errors are also `workspace_not_found` (delete only) and
`workspaces_unavailable`. The file is
`%LOCALAPPDATA%\SHARLAB\MemoryLab\workspaces.json`, handled like
`pointers.json`, with one backup, `workspaces.backup.json`.

## Memory methods

These serve the [memory editor](/user-guide/memory-editor/). All 64-bit values
are strings. `startTime` is **required** by every method here that names a
process. Bytes are contiguous upper-case hexadecimal pairs, such as
`"DEADBEEF"`.

### `memory.read`

`{ pid, startTime, address, length }`, with `address` a `0x` string and `length`
a number from 1 to 4096.

```json
{
  "address": "0x1F0",
  "bytes": "88130000",
  "regions": [
    { "base": "0x0", "size": "4096", "state": "committed", "protect": "RW-", "type": "private", "writable": true }
  ]
}
```

`bytes` always holds exactly `length` pairs, with `??` for a byte that cannot be
read. Guard pages are never read. `regions` lists the committed and reserved
regions the range touches; one that starts before the range is reported from the
start of the page holding `address`.

### `memory.readMany`

`{ pid, startTime, items }`, where `items` holds 1 to 100 of
`{ address, length }` with `length` from 1 to 16. The result is
`{ items: [{ address, bytes }] }` in the same order.

### `memory.write`

Sent by the interface to the host:

| Parameter | Rule |
| --- | --- |
| `pid`, `startTime`, `address` | As above |
| `expected` | The bytes the caller believes are there |
| `bytes` | The new bytes; same length as `expected`, 1 to 256 bytes |
| `valueType` | A scan value type. It only affects how the confirmation window shows the values. |

The host checks the request, refuses at once what the engine would refuse, and
otherwise shows its confirmation window. Only one write can await confirmation;
another gets `busy`. Reloading the page discards the approval. If you confirm,
the host builds `memory.commitWrite` from the values it showed. The reply is the
`commitWrite` result.

### `memory.commitWrite`

Sent **only by the host**. From the interface it is `unknown_method`. It carries
the parameters of `memory.write` plus `deadline`, a Unix time in milliseconds 5
seconds after approval. The engine checks, in order:

1. the deadline (`write_expired`);
2. the process identity, and that the target is not the engine, the host or a
   descendant of the host (`write_refused`);
3. that the whole range is in one committed region of `private` or `image`
   memory with plain read-write or write-copy protection (`write_refused`);
4. that the memory still holds `expected` (`value_changed`).

```json
{ "written": 4, "bytes": "0F270000", "verified": true }
```

`bytes` is read back afterwards. Once a write has been attempted the reply is a
result, even if `written` is 0. Comparing and writing are not atomic.

### `memory.writeHistory`

`{}` returns `{ items }`, newest first, at most 200, for this engine session:

| Field | Meaning |
| --- | --- |
| `time` | Unix time in milliseconds |
| `pid`, `startTime`, `name`, `address` | Target |
| `previous`, `bytes` | Bytes before, and bytes to write |
| `outcome` | `written`, `unverified`, `partial` or `failed` |

Writes that were declined or refused are not listed, and neither are freezes.
There is no undo method: undo is a new `memory.write`.

A `memory.commitWrite` that overlaps an active freeze is `write_refused`.

### `memory.freeze`

Sent by the interface to the host: `{ pid, startTime, address, bytes,
valueType }`, where `bytes` is 1 to 16 bytes. There is no `expected`.

The host checks the request and shows its confirmation window (default
**Cancel**), saying that the value will be written repeatedly until turned off.
It shares the one-at-a-time rule with writes (`busy`), a refusal by the user is
`write_declined`, and reloading the page discards the approval. Every freeze is
confirmed separately. If you confirm, the host sends `memory.commitFreeze` and
relays its reply.

### `memory.commitFreeze`

Sent **only by the host**; from the interface it is `unknown_method`. It carries
the parameters of `memory.freeze` plus `deadline`. The engine applies checks 1 to
3 of `memory.commitWrite` and replies:

```json
{ "freezeId": 2841 }
```

IDs start at a random number. It is `write_refused` if 16 freezes are already
active, the range overlaps an active one, or the start cannot be written to the
log. An error means that no freeze was started.

About every 10 ms the engine reads each frozen range and writes only if it
differs, after checking the process and memory again. A freeze stops, keeping a
`reason`, when the process exits or a check, read or write fails. A stopped
freeze never resumes. The program can use or show its own value between passes.

### `memory.freezes`, `memory.unfreeze` and `memory.unfreezeAll`

Sent by the interface; none needs confirmation.

`memory.freezes` with `{}` returns `{ items }`, oldest first:

| Field | Meaning |
| --- | --- |
| `freezeId` | The freeze |
| `pid`, `startTime`, `name`, `address` | Target |
| `bytes`, `valueType` | The frozen value |
| `active` | `false` once it has stopped by itself |
| `reason` | Why it stopped; empty while active |
| `rewrites` | Times the value was put back, not counting the first write |
| `since` | When it started, as Unix time in milliseconds |

Beyond 100 entries the oldest stopped ones are dropped. `memory.unfreeze` with
`{ freezeId }` stops and removes one entry and returns `{}`, also if there is no
such entry. `memory.unfreezeAll` with `{}` does so for all. Once either has
replied, nothing more is written for those entries.

All freezes end when the engine exits. When the page navigates or reloads, or its
process fails, the host sends `memory.unfreezeAll` and discards any pending
approval. If the page stops responding, the host also ends all freezes and
withdraws a pending approval (`write_declined`), but still answers the page's
requests, since it may recover. WebView2 reports this only while the user tries to
use the page.

### Rules for clients

A write or freeze request has no short timeout, because a person is answering.
Without a reply the outcome is unknown, not failed; never retry automatically.
For a freeze, read `memory.freezes` to learn what is active. Request IDs in the
interface start at a random value.

## Methods for keeping values

These serve [Keep after closing](/user-guide/keep-after-closing/).

### `memory.keep`

Sent by the interface to the host: `{ pid, startTime, items: [{ address, bytes,
valueType }] }`, 1 to 16 items of one process, each of 1 to 16 bytes, no two
overlapping. The host shows its confirmation window (default **Cancel**) listing
the program and every value. Only one dialog is open at a time (`busy`), and a
refusal is `write_declined`. On approval the host sends `memory.commitKeep` with
a `deadline`.

### `memory.commitKeep`

Sent **only by the host**; from the interface it is `unknown_method`. It returns
`{}` once the keeper library runs in the program and has the values. Freezes that
overlap them are then stopped and removed. Values already kept stay, and one that
overlaps a new one is replaced. A program keeps at most 16. After an error,
nothing new is kept.

### `memory.kept`

`{}` returns `{ items: [{ pid, startTime, name, address, bytes, valueType, active,
reason, rewrites }] }` for every running program with a keeper, including ones
loaded by an earlier run of MemoryLab. A value whose memory can no longer be
written stops (`active` is `false`, with a `reason`) and never resumes.

### `memory.release`

`{ pid, startTime, address? }` releases one value, or all of the program's without
`address`, and returns `{}`. It needs no confirmation. Once it has replied,
nothing more is written for what was released.

A `memory.write` or freeze that overlaps a kept value is `write_refused`.

## Debugger methods

These serve the [debugger](/user-guide/debugger/). The engine passes them to
`memorylab-debugger`. All 64-bit values are strings and bytes are contiguous
upper-case hexadecimal pairs. One program can be attached at a time.

| Method | Parameters | Result |
| --- | --- | --- |
| `debug.attach` | `{ pid, startTime, watch?: { address, length, kind } }` | As `debug.status` |
| `debug.status` | `{}` | See below |
| `debug.detach` | `{}` | `{ clean, message }` |
| `debug.watch` | `{ address, length, kind }`, `length` 1 to 8, `kind` `write` or `access` | `{ watchId }` |
| `debug.unwatch` | `{ watchId }` | `{}`; its results stay |
| `debug.hits` | `{ watchId }` | `{ items }`, at most 100, most hits first |
| `debug.pause`, `debug.resume` | `{}` | As `debug.status` |
| `debug.step` | `{ threadId }` | As `debug.status` |
| `debug.threads` | `{}` | `{ items: [{ threadId, address, module, offset }] }`, at most 1000 |
| `debug.context` | `{ threadId }` | `{ registers, code, stack, stackComplete }` |
| `debug.breakpoint` | `{ pid, startTime, address, expected }` | `{ breakpointId }` |
| `debug.removeBreakpoint` | `{ breakpointId }` | `{}` |
| `debug.patch` | `{ pid, startTime, address, expected }` | `{ patchId }` |
| `debug.unpatch` | `{ patchId }` | `{ restored, message }` |

`expected` is the whole instruction, 1 to 15 bytes. `step`, `threads`, `context`
and `resume` give `not_paused` while the program runs. `detach` never needs
confirmation, and the host also sends it when the page is reloaded, lost or stops
responding. `clean` is `false` if something may remain, and `message` says what.

### Confirmed methods

`debug.attach`, `debug.breakpoint` and `debug.patch` are sent to the host. It
checks them, asks in a native window (default **Cancel**) and sends
`debug.commitAttach`, `debug.commitBreakpoint` or `debug.commitPatch` with a
`deadline` 5 seconds after approval. The page cannot send these
(`unknown_method`). Only one dialog of any kind is open at a time (`busy`), and a
refusal is `write_declined`. Turning something off needs no confirmation, and nor
do `watch`, `pause`, `resume` and `step`, which the attach dialog names.

### `debug.status`

```json
{ "state": "attached", "pid": 1, "startTime": "1", "name": "app.exe", "since": 0,
  "paused": false, "stop": null, "message": "", "watches": [], "breakpoints": [],
  "patches": [] }
```

| Field | Meaning |
| --- | --- |
| `state` | `detached`, `attached`, `exited` (the target ended) or `lost` (the debugger process ended unexpectedly). Results stay until the next attach. |
| `stop` | While paused, `{ reason, threadId, address, breakpointId }`; `reason` is `pause`, `step` or `breakpoint` |
| `watches` | `{ watchId, address, length, kind, active, hits, instructions, dropped, since }` |
| `breakpoints` | `{ breakpointId, address, module, offset, bytes, text, hits }` |
| `patches` | `{ patchId, address, module, offset, bytes, text, active, message }` |

### A hit

```json
{ "hitId": 1, "address": "0x7FF612341050", "certain": true, "module": "app.exe",
  "offset": "0x1050", "bytes": "8901", "text": "mov [rcx], eax", "access": "write",
  "count": 12, "threadId": 1, "lastAt": 0, "patchable": true,
  "registers": { "rax": "0x1", "rip": "0x7FF612341052" } }
```

The processor stops after the instruction, so MemoryLab works out which one came
before. `certain` is `false` if that leaves doubt; with no guess at all, `address`
is where the program continued, `bytes` is empty and `access` is `unknown`.
`access` is `read`, `write`, `readwrite` or `unknown`. `module` and `offset` are
`null` outside any module. `patchable` says whether `debug.patch` would accept it.

## Limits

| Limit | Value |
| --- | --- |
| Request size | 64 KiB |
| Response size | 8 MiB |
| JSON nesting depth in requests | 16 |
| Regions per response | 20,000 |
| Scan sessions per engine | 1 |
| Results per `scan.results` response | 500 |
| Pointer searches per engine | 1 |
| Offsets per pointer path | 6, each at most 65536 |
| Pointers held during a search | About 12 million (192 MiB) |
| Paths kept during a search | 2,000 of each length |
| Paths per `pointer.results` response | 100 |
| Saved pointers | 500, each with at most 200 paths |
| Pointer search reading | 512 GiB and five minutes |
| Pointer file | 16 MiB |
| Saved workspaces | 100, file at most 16 MiB |
| Entries in a workspace | 100 watches, 200 bookmarks, 50 pointers |
| Threads or modules per `diagnostics.sample` | 2,000 of each |
| Text or byte pattern | 256 bytes |
| Scan results in memory | 512 MiB, at most 384 MiB added by one pass |
| Scan temporary files | 64 GiB by default, at most three quarters used by one pass |
| Free disk space kept | 8 GiB |
| Requests queued in the host | 32 |
| Interface timeout | 10 seconds, none for requests awaiting your confirmation |
| Bytes per `memory.read` | 4096 |
| Items per `memory.readMany` | 100, each up to 16 bytes |
| Bytes per write | 256 |
| Approval of a write or freeze | 5 seconds |
| Bytes per freeze | 16 |
| Active freezes | 16 |
| Freeze entries listed | 100 |
| Interval between freeze passes | About 10 ms |
| Write history | 200 entries |
| Host wait for the engine | 30 seconds, then it is restarted |
| Attached programs | 1 |
| Watches kept | 8, stopped ones giving way |
| Instructions per watch | 100; further hits are counted in `dropped` |
| Breakpoints | 32 |
| Threads per `debug.threads` | 1,000 |
| Instructions and stack frames per `debug.context` | 12 and 64 |
| Approval of a debugger action | 5 seconds |
