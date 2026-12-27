import { defineSlots, type Element } from "@uxfront/unframework";

export type CreditCardMockupVariant = "credit" | "debit";

export interface CreditCardMockupProps {
	/** The card type printed in the top corner. */
	variant?: CreditCardMockupVariant;
	/** The last four digits of the card number. */
	lastFour?: string;
	/** The name on the card. */
	cardholder?: string;
	/** The expiry date, as MM/YY. */
	expiry?: string;
}

export default function CreditCardMockup({ variant = "credit", lastFour = "4242", cardholder = "Alex Morgan", expiry = "12/30" }: CreditCardMockupProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="@container w-full max-w-sm text-white" data-slot="credit-card-mockup" data-variant={variant}>
			<div class="aspect-[1.586] overflow-hidden rounded-[5cqw] bg-linear-to-br from-slate-700 via-slate-900 to-indigo-950 shadow-lg">
				{slots.default?.() ?? (
					<div class="flex h-full flex-col justify-between p-[7cqw] uppercase">
						<div class="flex items-center justify-between text-[4cqw] font-semibold tracking-widest">
							<svg aria-hidden="true" viewBox="0 0 48 36" class="w-[14cqw] fill-amber-200 stroke-amber-700">
								<rect x="1" y="1" width="46" height="34" rx="6" />
								<path d="M16 1v34M32 1v34M1 12h15M1 24h15M32 12h15M32 24h15" />
							</svg>
							{variant}
						</div>
						<div class="font-mono text-[6cqw] tracking-wide">•••• •••• •••• {lastFour}</div>
						<div class="flex justify-between gap-4 text-[4cqw] font-medium tracking-wider">
							<span class="truncate">{cardholder}</span>
							<span>{expiry}</span>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
