import { MediaProvider } from "@media-sdk/react";
import { MediaBrowser } from "./components/MediaBrowser"

const apiKey = import.meta.env.VITE_PEXELS_API_KEY;

export default function App() {
  if (!apiKey) {
    return (
      <div>
        Missing VITE_PEXELS_API_KEY
      </div>
    );
  }

  return (
    <MediaProvider apiKey={apiKey}>
      <MediaBrowser />
    </MediaProvider>
  );
}