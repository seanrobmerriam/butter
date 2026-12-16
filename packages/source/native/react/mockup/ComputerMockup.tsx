import type { ComponentPropsWithRef } from "react";
import { cx } from "../_unframework/cx";

export type ComputerMockupProps = ComponentPropsWithRef<"div">;

export default function ComputerMockup({ className, children, ...attrs }: ComputerMockupProps) {
  return (
    <div
      data-slot="computer-mockup"
      className={cx("@container w-full", className)}
      {...attrs}
    >
      <div className="rounded-[2cqw] bg-zinc-900 p-[1.6cqw] shadow-md">
        <div data-slot="computer-screen" className="relative aspect-video overflow-hidden rounded-[0.6cqw] bg-background">
          {children}
        </div>
      </div>
      <div aria-hidden="true" className="mx-auto h-[10cqw] w-1/6 bg-linear-to-b from-zinc-500 to-zinc-300"></div>
      <div aria-hidden="true" className="mx-auto h-[1.5cqw] w-1/3 rounded-t-full bg-zinc-400"></div>
    </div>
  );
}
