# Headless Media React UI

## Purpose

`@media-sdk/ui-react` provides headless React interaction primitives.

It does not fetch media and does not depend on `@media-sdk/core` or `@media-sdk/react`.

## Installation

```bash
npm install @media-sdk/ui-react
```

## Media Grid

Use `useMediaGrid()` for:

- grid accessibility
- item interaction
- keyboard interaction
- load-more behavior

Example:

```
const {
  getGridProps,
  getItemProps,
  loadMore,
} = useMediaGrid({
  items,
  onItemPress: (_, index) => {
    open(index);
  },
});
```

The application owns the markup and styling.

## Lightbox

```
const {
  isOpen,
  activeItem,
  open,
  close,
  next,
  previous,
  getDialogProps,
} = useMediaLightbox({
  items,
});
```

Supports:

- open/close
- previous/next
- Escape
- keyboard navigation
- focus handling

## Reel Swiper

```
const {
  activeIndex,
  getContainerProps,
  getItemProps,
  next,
  previous,
} = useMediaReelSwiper({
  items,
});
```

The consumer controls layout and CSS.

## Headless Rules

Do not add:

- API requests
- Pexels-specific logic
- SDK dependencies
- shipped CSS
- application-specific layouts

The UI package provides behavior and accessibility only.

## Common Mistakes

Do not import:

```
@media-sdk/core
```

or:

```
@media-sdk/react
```

into this package.

Pass data through props instead.
