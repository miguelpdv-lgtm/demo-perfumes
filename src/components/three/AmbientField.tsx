"use client";

/**
 * Fragrance atmosphere — pure CSS so it never touches the WebGL budget.
 * Soft, slowly drifting blurred blobs (screen-blended) read as scented mist and
 * take on the mood colour of whichever fragrance is in focus.
 */
export function AmbientField({
  className,
  color = "#6d49b5",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div
      className={`pointer-events-none overflow-hidden ${className ?? ""}`}
      aria-hidden
    >
      <div
        className="absolute left-[-10%] top-[8%] h-[55vmin] w-[55vmin] rounded-full opacity-50 mix-blend-screen blur-[110px] animate-[float-y_11s_ease-in-out_infinite]"
        style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }}
      />
      <div
        className="absolute right-[-8%] top-[30%] h-[48vmin] w-[48vmin] rounded-full opacity-40 mix-blend-screen blur-[120px] animate-[float-y_15s_ease-in-out_infinite] [animation-delay:-4s]"
        style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }}
      />
      <div
        className="absolute bottom-[6%] left-[35%] h-[40vmin] w-[40vmin] rounded-full opacity-30 mix-blend-screen blur-[100px] animate-[float-y_13s_ease-in-out_infinite] [animation-delay:-7s]"
        style={{ background: `radial-gradient(circle, ${color}, transparent 72%)` }}
      />
    </div>
  );
}
