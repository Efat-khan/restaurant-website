"use client";

import NextImage, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Drop-in replacement for next/image that degrades gracefully: if the remote
 * photo fails to load, we render an elegant forest→gold gradient instead of a
 * broken-image icon. Keeps the site looking intentional even if a CDN URL 404s.
 */
export default function SmartImage(props: ImageProps) {
  const [failed, setFailed] = useState(false);
  const { className, alt, fill, width, height, onError, priority, ...rest } = props;

  if (failed) {
    return (
      <span
        role="img"
        aria-label={typeof alt === "string" ? alt : undefined}
        className={cn(
          "block bg-[linear-gradient(135deg,#103621_0%,#245c3c_45%,#b0863c_100%)]",
          fill ? "absolute inset-0 h-full w-full" : "",
          className
        )}
        style={!fill ? { width, height } : undefined}
      />
    );
  }

  return (
    <NextImage
      {...rest}
      alt={alt}
      fill={fill}
      width={width}
      height={height}
      priority={priority}
      className={className}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
    />
  );
}
