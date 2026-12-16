import type { ComponentPropsWithRef } from "react";
import { cx } from "../_unframework/cx";

export type IPadMockupProps = ComponentPropsWithRef<"div">;

export default function IPadMockup({ className, children, ...attrs }: IPadMockupProps) {
  return (
    <div
      data-slot="ipad-mockup"
      className={cx("@container w-full max-w-3xl", className)}
      {...attrs}
    >
      <div className="relative rounded-[5cqw] bg-zinc-950 p-[4cqw] ring-2 ring-zinc-500 shadow-lg">
        <div aria-hidden="true" className="absolute top-[1.5cqw] left-1/2 size-[1cqw] -translate-x-1/2 rounded-full bg-zinc-700"></div>
        <div data-slot="ipad-screen" className="relative aspect-4/3 overflow-hidden rounded-[2cqw] bg-background">
          {children}
        </div>
      </div>
    </div>
  );
}
