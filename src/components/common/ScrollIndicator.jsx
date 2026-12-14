export default function ScrollIndicator({ label = "Scroll", className = "" }) {
  return (
    <div className={`flex items-center gap-3 text-xs font-bold tracking-[0.25em] ${className}`}>
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-current">
        <span className="h-2 w-2 animate-bounce rounded-full bg-brand" />
      </span>
      {label}
    </div>
  );
}
