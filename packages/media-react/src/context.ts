import { createContext } from "react";

import type { MediaClient } from "@media-sdk/core";

export const MediaClientContext = createContext<MediaClient | null>(null);
