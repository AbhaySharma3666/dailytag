// src/hooks/useLocation.js
import { useLocationContext } from "../context/LocationContext";

export default function useLocation() {
  return useLocationContext();
}
