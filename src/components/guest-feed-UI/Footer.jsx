export default function Footer() {
  return (
    <footer className="bg-page border-t-2 sm:border-t border-borderc">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-row items-center justify-between gap-2 text-xs sm:text-sm">

        <span className="text-text">
          © {new Date().getFullYear()} Dailytag.in All rights reserved.
        </span>

        <span className="text-muted">
          Developed by Craftclix
        </span>

      </div>
    </footer>
  );
}
