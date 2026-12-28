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

## Scan methods

A scan is read-only. The engine holds **one scan session**; a successful
`scan.start` replaces it, and a failed one leaves it in place. Passes run in the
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

Result: `{ "scanId": 1 }`.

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

## Limits

| Limit | Value |
| --- | --- |
| Request size | 64 KiB |
| Response size | 8 MiB |
| JSON nesting depth in requests | 16 |
| Regions per response | 20,000 |
| Scan sessions per engine | 1 |
| Results per `scan.results` response | 500 |
| Text or byte pattern | 256 bytes |
| Scan results in memory | 512 MiB, at most 384 MiB added by one pass |
| Scan temporary files | 64 GiB by default, at most three quarters used by one pass |
| Free disk space kept | 8 GiB |
| Requests queued in the host | 32 |
| Interface timeout | 10 seconds |
