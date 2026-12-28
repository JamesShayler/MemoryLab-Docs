---
title: Changelog
description: Changes in each version of MemoryLab.
---

Nothing has been released yet.

## Unreleased (0.1.0)

### Added

- Read-only memory scanner: integer, floating point, text and byte-pattern
  searches, unknown initial values, and narrowing over later passes, with
  progress, cancel and a live result list.
- Large scans keep results in private temporary files, deleted when closed, with
  limits on size and on the free space left.
- `scan.*` methods and the `scan_not_found`, `scan_busy` and `scan_failed` error
  codes in protocol version 1.
- Engine serving read-only process listing and process details over a named
  pipe, using protocol version 1.
- WebView2 desktop host.
- Process Explorer interface with search, sorting, Simple and Advanced modes,
  light and dark themes, inline explanations and a short tour.
