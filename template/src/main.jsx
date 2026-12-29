import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import App from "./App.jsx";
import "./styles.css";

// VITE_CONVEX_URL is written to .env.local by `npx convex dev`. Without it the page still renders,
// and the form says plainly that it is not connected yet.
const url = import.meta.env.VITE_CONVEX_URL;
const app = <App backend={Boolean(url)} />;

createRoot(document.getElementById("root")).render(
  <StrictMode>{url ? <ConvexProvider client={new ConvexReactClient(url)}>{app}</ConvexProvider> : app}</StrictMode>
);
