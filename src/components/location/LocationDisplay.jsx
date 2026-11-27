import useLocation from "../../hooks/useLocation";

export default function LocationDisplay() {
  const { location, hydrated } = useLocation();

  if (!hydrated) return null;

  return (
    <span className="text-sm font-medium text-text max-w-40 truncate">
      {location?.landmark || "Select location"}
    </span>
  );
}
