---
'@tanstack/start-server-core': patch
---

Respond with a `404` instead of an unhandled `500` when a server function is requested with an id that is no longer in the manifest (e.g. a stale id cached by a CDN or crawler after a new build). The resolver error is caught in `handleServerAction` so the request resolves cleanly without logging a stack trace.
