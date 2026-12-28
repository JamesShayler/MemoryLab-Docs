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

## Limits

| Limit | Value |
| --- | --- |
| Request size | 64 KiB |
| Response size | 8 MiB |
| JSON nesting depth in requests | 16 |
| Regions per response | 20,000 |
| Requests queued in the host | 32 |
| Interface timeout | 10 seconds |
