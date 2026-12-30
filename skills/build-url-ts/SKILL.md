---
name: build-url-ts
description: Build URLs and query strings in TypeScript or JavaScript with build-url-ts. Use when a project depends on build-url-ts, when code imports buildUrl, or when query parameters, array parameters or path segments are joined by hand with string templates in a project that already has this package.
---

# build-url-ts

`buildUrl(baseUrl, options)` returns a string. It has no dependencies and runs in Node.js, Bun, Deno, edge runtimes and browsers.

```ts
import { buildUrl } from "build-url-ts";

buildUrl("https://api.example.com", {
  paths: ["v1", "orders"],
  queryParams: { status: "open", page: 2, owner: undefined },
  hash: "top",
});
// https://api.example.com/v1/orders?status=open&page=2#top
```

## Options

| Option        | Use                                              |
| ------------- | ------------------------------------------------ |
| `path`        | One path, appended to the base URL               |
| `paths`       | Several path segments, in order                  |
| `queryParams` | Object with the query parameters                 |
| `hash`        | Fragment, without `#`                            |
| `disableCSV`  | Array format, see below                          |
| `lowerCase`   | Lowercases the added path, keys, values and hash |

Leave out the base URL, or pass `null`, to get a relative URL: `buildUrl({ path: 'docs' })` gives `/docs`.

## Arrays

For `queryParams: { id: [1, 2, 3] }`:

| `disableCSV`   | Result                     |
| -------------- | -------------------------- |
| not set        | `?id=1%2C2%2C3`            |
| `true`         | `?id=1&id=2&id=3`          |
| `'array'`      | `?id[]=1&id[]=2&id[]=3`    |
| `'order_asc'`  | `?id[0]=1&id[1]=2&id[2]=3` |
| `'order_desc'` | `?id[2]=1&id[1]=2&id[0]=3` |

Check which format the API expects. Most frameworks do not split the default comma format.

## Rules

- Query keys and values are encoded. Do not encode them first, or they are encoded twice.
- Paths are not encoded. Wrap user input in `encodeURIComponent()` before you put it in `path` or `paths`.
- `undefined` and empty arrays are left out, so optional filters need no condition. `null` and `''` give `key=`.
- Pass dates as `date.toISOString()`. A `Date` object is written in the machine's local format.
- A plain object becomes JSON.
- Parameters that are already in the base URL stay as written. A parameter with the same key replaces all of them.
- The base URL is not validated. Use `new URL()` when it comes from a user.
