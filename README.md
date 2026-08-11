# Media SDK

A framework-agnostic media SDK with React bindings and headless React UI primitives, powered by the Pexels API.

## Packages

### `@media-sdk/core`

Framework-agnostic SDK containing:

- Pexels API client
- Photo/video search
- Pagination
- Caching
- Request deduplication
- Error handling
- Events

### `@media-sdk/react`

React adapter providing:

- `MediaProvider`
- `useMediaClient`
- `useMediaSearch`
- `useMediaCurated`
- `useMediaItem`
- `useMediaEvents`

### `@media-sdk/ui-react`

Headless React UI primitives:

- Media Grid
- Lightbox
- Vertical Reel Swiper

The UI package does not depend on the SDK or React wrapper.

## Architecture

```text
                    React Application
                    /               \
                   /                 \
        @media-sdk/react       @media-sdk/ui-react
                 |                    ^
                 |                    |
                 v             data + callbacks
           @media-sdk/core
                 |
                 v
             Pexels API
```

## Setup

Install dependencies:

```
npm install
```

Create:

```
apps/web/.env.local
```

Add:

```
VITE_PEXELS_API_KEY=your_api_key
```

Run the web demo:

```
npm run dev --workspace web
```

## Features

- Photo search
- Video search
- Pagination / Load More
- Image/video Lightbox
- Vertical media Reels
- Keyboard accessibility
- Request caching
- Request deduplication
- Normalized media models
- Headless UI primitives

## Headless UI

`@media-sdk/ui-react` provides behavior without imposing visual styling.

Consumers control:

- HTML structure
- CSS
- layout
- colors
- animations
- media presentation

## AI Skills

Agent-friendly package instructions are available in:

```
skills/
├── media-core/SKILL.md
├── media-react/SKILL.md
└── media-ui-react/SKILL.md
```

## Scope

React Native packages were not implemented within the available development scope.

The core SDK remains framework-agnostic so that native adapters can be added independently.

## Development

Type-check:

```
npm run typecheck
```

Build:

```
npm run build
```

## Security

Never commit API keys.

Use environment variables for the Pexels API key.
