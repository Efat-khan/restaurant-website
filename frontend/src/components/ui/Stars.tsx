import { StarIcon } from "./icons";

export function Stars({
  rating,
  className = "",
}: {
  rating: number;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center gap-0.5 ${className}`}
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon
          key={i}
          className={`h-3.5 w-3.5 ${
            i < rating ? "text-brand-500" : "text-brand-100"
          }`}
        />
      ))}
    </div>
  );
}
