import React from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
  light?: boolean;
}

export function SectionTitle({ title, subtitle, align = "center", className, light = false }: SectionTitleProps) {
  return (
    <div className={cn(
      "mb-12 flex flex-col",
      align === "center" && "items-center text-center",
      align === "left" && "items-start text-left",
      align === "right" && "items-end text-right",
      className
    )}>
      {subtitle && (
        <span className={cn(
          "text-sm font-bold tracking-wider uppercase mb-3",
          light ? "text-primary/90" : "text-primary"
        )}>
          {subtitle}
        </span>
      )}
      <h2 className={cn(
        "text-3xl md:text-4xl lg:text-5xl font-extrabold",
        light ? "text-white" : "text-foreground"
      )}>
        {title}
      </h2>
      <div className={cn(
        "h-1.5 w-20 bg-primary mt-6 rounded-full",
        light && "opacity-80"
      )} />
    </div>
  );
}
