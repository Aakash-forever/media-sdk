# Media React SDK

## Purpose

`@media-sdk/react` provides React bindings for `@media-sdk/core`.

It provides:

- `MediaProvider`
- `useMediaClient`
- `useMediaSearch`
- `useMediaCurated`
- `useMediaItem`
- `useMediaEvents`

## Installation

```bash
npm install @media-sdk/react
```

## Provider

```
import { MediaProvider } from "@media-sdk/react";

<MediaProvider apiKey="PEXELS_API_KEY">
  <App />
</MediaProvider>
```

## Search

```
const {
  data,
  loading,
  error,
  search,
  loadMore,
  hasMore,
} = useMediaSearch();
```

Start a search:

```
await search({
  query: "mountains",
  page: 1,
  perPage: 20,
});
```

Load another page:

```
await loadMore();
```

## Video Search

```
await searchVideos({
  query: "nature",
  page: 1,
  perPage: 10,
});
```

## Architecture Rules

`media-react` is a thin React adapter.

Business/API logic belongs in `@media-sdk/core`.

UI components belong in `@media-sdk/ui-react`.

Do not import UI components into this package.

## Common Mistakes

- Do not instantiate `MediaClient` directly in application components.
- Wrap the application with `MediaProvider`.
- Do not put visual styling in this package.
