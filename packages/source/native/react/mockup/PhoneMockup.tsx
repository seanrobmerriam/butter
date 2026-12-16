import type { ComponentPropsWithRef } from "react";
import { cx } from "../_unframework/cx";

export type PhoneMockupProps = ComponentPropsWithRef<"div">;

export default function PhoneMockup({ className, children, ...attrs }: PhoneMockupProps) {
  return (
    <div
      data-slot="phone-mockup"
      className={cx("@container relative w-full max-w-xs", className)}
      {...attrs}
    >
      <div className="rounded-[15cqw] bg-zinc-950 p-[3cqw] ring-2 ring-zinc-500 shadow-lg">
        <div data-slot="phone-screen" className="relative aspect-[9/19.5] overflow-hidden rounded-[12cqw] bg-background">
          {children}
        </div>
      </div>
      <div aria-hidden="true" className="absolute top-[5cqw] left-1/2 h-[7cqw] w-[28cqw] -translate-x-1/2 rounded-full bg-black"></div>
    </div>
  );
}
