import type { ComponentPropsWithRef } from "react";
import { cx } from "../_unframework/cx";

export interface CreditCardMockupProps extends ComponentPropsWithRef<"div"> {
  variant?: "credit" | "debit";
  lastFour?: string;
  cardholder?: string;
  expiry?: string;
}

export default function CreditCardMockup({
  variant = "credit",
  lastFour = "4242",
  cardholder = "Alex Morgan",
  expiry = "12/30",
  className,
  children,
  ...attrs
}: CreditCardMockupProps) {
  return (
    <div
      data-slot="credit-card-mockup"
      className={cx("@container w-full max-w-sm text-white", className)}
      {...attrs}
    >
      <div className="aspect-[1.586] overflow-hidden rounded-[5cqw] bg-linear-to-br from-slate-700 via-slate-900 to-indigo-950 shadow-lg">
        {children ?? (
          <div className="flex h-full flex-col justify-between p-[7cqw] uppercase">
            <div className="flex items-center justify-between text-[4cqw] font-semibold tracking-widest">
              <svg aria-hidden="true" viewBox="0 0 48 36" className="w-[14cqw] fill-amber-200 stroke-amber-700">
                <rect x="1" y="1" width="46" height="34" rx="6" />
                <path d="M16 1v34M32 1v34M1 12h15M1 24h15M32 12h15M32 24h15" />
              </svg>
              {variant}
            </div>
            <div className="font-mono text-[6cqw] tracking-wide">•••• •••• •••• {lastFour}</div>
            <div className="flex justify-between gap-4 text-[4cqw] font-medium tracking-wider">
              <span className="truncate">{cardholder}</span>
              <span>{expiry}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
