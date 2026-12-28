---
title: Error codes
description: Error codes returned by the engine and the interface.
---

## Engine errors

Returned in the `error.code` field of a [protocol](/developer/ipc-protocol/)
response.

| Code | Meaning |
| --- | --- |
| `invalid_request` | The request is too large, too deeply nested, not a JSON object, or has a missing or wrong `id`, `v`, `method` or `params`. |
| `unsupported_version` | `v` is not a supported protocol version. |
| `unknown_method` | The method does not exist. |
| `invalid_params` | A parameter is missing or malformed. |
| `process_not_found` | The process is no longer running. |
| `process_changed` | The process ID now belongs to a different process. |
| `access_denied` | Windows denied access to the process. |
| `response_too_large` | The result exceeds the response size limit. |
| `internal_error` | The engine could not complete the request. |

## Host errors

Sent by the desktop host on the engine's behalf.

| Code | Meaning |
| --- | --- |
| `engine_unavailable` | The engine has stopped. Restart MemoryLab. |
| `busy` | 32 requests are already queued. Retry later. |

The host also answers a request over 64 KiB with `invalid_request`.

## Interface errors

Produced by the user interface itself.

| Code | Meaning |
| --- | --- |
| `timeout` | No response within 10 seconds. |
| `invalid_response` | The response had neither a result nor an error. |

## Engine exit codes

| Code | Meaning |
| --- | --- |
| `0` | A client was served and disconnected. |
| `1` | The pipe could not be created, or no permitted client was served. |
| `2` | Invalid command line. |
