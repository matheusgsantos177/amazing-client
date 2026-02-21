"use client";

import { Search, Camera, User } from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = "home" | "scan" | "profile";

interface BottomNavProps {
  activeItem?: NavItem;
}

export function BottomNav({ activeItem = "home" }: BottomNavProps) {
  const items: { id: NavItem; label: string; icon: typeof Search }[] = [
    { id: "home", label: "Home", icon: Search },
    { id: "scan", label: "Scan", icon: Camera },
    { id: "profile", label: "Profile", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-hungry-border bg-hungry-surface-elevated">
      <div className="mx-auto flex max-w-md items-center justify-around py-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isScan = item.id === "scan";
          const isActive = activeItem === item.id;

          if (isScan) {
            return (
              <button
                key={item.id}
                className="flex flex-col items-center gap-1"
              >
                <div className="flex size-12 items-center justify-center rounded-full bg-hungry-nav-scan text-white shadow-lg shadow-hungry-nav-scan/30">
                  <Icon className="size-5" />
                </div>
                <span className="text-xs font-medium text-hungry-nav-scan">
                  {item.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              className="flex flex-col items-center gap-1 px-4 py-1"
            >
              <Icon
                className={cn(
                  "size-5",
                  isActive
                    ? "text-hungry-nav-active"
                    : "text-hungry-nav-inactive"
                )}
              />
              <span
                className={cn(
                  "text-xs font-medium",
                  isActive
                    ? "text-hungry-nav-active"
                    : "text-hungry-nav-inactive"
                )}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
