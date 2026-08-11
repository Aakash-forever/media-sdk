# Media Core SDK

## Purpose

`@media-sdk/core` is the framework-agnostic foundation of the Media SDK.

It provides:

- API client configuration
- Photo search
- Video search
- Curated media
- Single-item lookup
- Pagination
- Caching
- Request deduplication
- Error normalization
- Media event tracking

## Installation

```bash
npm install @media-sdk/core
```

## Basic Usage

```
import { MediaClient } from "@media-sdk/core";

const client = new MediaClient({
  apiKey: "PEXELS_API_KEY",
});

const result = await client.search({
  query: "mountains",
  page: 1,
  perPage: 20,
});
```

## Video Search

```
const result = await client.searchVideos({
  query: "nature",
  page: 1,
  perPage: 10,
});
```

## Important APIs

- `MediaClient`
- `search()`
- `searchVideos()`
- `curated()`
- `getById()`
- `on()`
- `trackView()`
- `trackDownload()`
- `clearCache()`

## Architecture Rules

Do not add React, React Native, UI components, or styling dependencies to this package.

This package must remain framework-agnostic.

## Common Mistakes

- Do not expose API keys in source control.
- Do not implement UI inside this package.
- Do not duplicate API request logic in consumers.
- Use the normalized media types returned by the SDK.
