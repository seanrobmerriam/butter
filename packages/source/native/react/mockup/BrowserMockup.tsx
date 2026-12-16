import type { ComponentPropsWithRef } from "react";
import { cx } from "../_unframework/cx";

export interface BrowserMockupProps extends ComponentPropsWithRef<"div"> {
  url?: string;
}

export default function BrowserMockup({ url = "example.com", className, children, ...attrs }: BrowserMockupProps) {
  return (
    <div
      data-slot="browser-mockup"
      className={cx("w-full overflow-hidden rounded-xl border bg-background shadow-sm", className)}
      {...attrs}
    >
      <div className="grid grid-cols-[1fr_4fr_1fr] items-center gap-2 border-b bg-muted px-3 py-2">
        <div aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-red-400"></span>
          <span className="size-2.5 rounded-full bg-amber-400"></span>
          <span className="size-2.5 rounded-full bg-green-400"></span>
        </div>
        <div className="truncate rounded-md bg-background px-2 py-1 text-center text-xs text-muted-foreground">
          {url}
        </div>
      </div>
      <div data-slot="browser-screen" className="relative min-h-32">
        {children}
      </div>
    </div>
  );
}
