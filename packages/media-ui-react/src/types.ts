import type React from "react";

export interface MediaItem {
  id: string | number;
  type: "image" | "video";
  src: string;
  thumbnail?: string;
  alt?: string;
  width?: number;
  height?: number;
}
export interface MediaGridItemProps {
  role: "gridcell";
  tabIndex: number;
  "aria-label"?: string;
  onClick: () => void;
  onKeyDown: (
    event: React.KeyboardEvent
  ) => void;
}

export interface MediaGridProps {
  role: "grid";
  "aria-busy"?: boolean;
}