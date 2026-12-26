// Hand-written summaries and examples for each component page, keyed by component directory.
// Examples are framework-neutral trees (see render.mjs) rendered once per framework.
import { e, h, slot, v } from "./render.mjs";

export const CONTENT = {
  accordion: {
    title: "Accordion",
    summary: "A vertically stacked set of sections that each expand to reveal their content.",
    examples: [
      {
        description: "Give each `AccordionItem` a `value`. In `single` mode (the default) opening an item closes the others, and clicking an open item closes it. Each trigger sits in a heading, level 3 unless you set `level`. Up and Down move between triggers, and Home and End jump to the first and last.",
        tree: h("Accordion", { type: "single" },
          h("AccordionItem", { value: "shipping" },
            h("AccordionTrigger", {}, "What are the shipping options?"),
            h("AccordionContent", {}, "Standard shipping takes 3–5 business days. Express arrives the next day."),
          ),
          h("AccordionItem", { value: "returns" },
            h("AccordionTrigger", {}, "Can I return an item?"),
            h("AccordionContent", {}, "Yes. Unused items can be returned within 30 days."),
          ),
        ),
      },
      {
        title: "Multiple open items",
        description: "Set `type` to `\"multiple\"` to let several items stay open at once, and `defaultValue` to open some at first.",
        tree: h("Accordion", { type: "multiple", defaultValue: e('["a"]') },
          h("AccordionItem", { value: "a" },
            h("AccordionTrigger", {},
              h("AccordionLabel", {}, "Account"),
              h("AccordionDescription", {}, "Profile and security"),
            ),
            h("AccordionContent", {}, "Change your name, email and password."),
          ),
          h("AccordionItem", { value: "b" },
            h("AccordionTrigger", {},
              h("AccordionLabel", {}, "Billing"),
              h("AccordionDescription", {}, "Plans and invoices"),
            ),
            h("AccordionContent", {}, "Upgrade your plan or download past invoices."),
          ),
        ),
      },
      {
        title: "Disabled item",
        description: "Set `disabled` on an `AccordionItem` to lock it, or on the `Accordion` to lock them all.",
        tree: h("Accordion", { defaultValue: e('["plan"]') },
          h("AccordionItem", { value: "plan" },
            h("AccordionTrigger", {}, "Your plan"),
            h("AccordionContent", {}, "You're on the Team plan, billed monthly."),
          ),
          h("AccordionItem", { value: "sso", disabled: true },
            h("AccordionTrigger", {}, "Single sign-on (Enterprise only)"),
            h("AccordionContent", {}, "Connect your identity provider."),
          ),
        ),
      },
    ],
  },

  alert: {
    title: "Alert",
    summary: "A callout that draws attention to a short, important message.",
    examples: [
      {
        description: "An alert is static by default, so screen readers read it in place. Set `announce` when the alert appears in response to something, such as a failed save, and it gets `role=\"alert\"` so it's read out at once. Give `AlertTitle` a `level` to make it a heading.",
        tree: h("Alert", { class: "max-w-md" },
          h("AlertTitle", {}, "Heads up"),
          h("AlertDescription", {}, "You can add components to your app using the CLI."),
        ),
      },
      {
        title: "Variants",
        description: "`variant` signals the message's tone: `default`, `destructive`, `success`, `warning` or `info`, each with a `-solid` version for more emphasis.",
        tree: h("div", { class: "flex w-full max-w-md flex-col gap-3" },
          h("Alert", { variant: "default" },
            h("AlertTitle", {}, "Heads up"),
            h("AlertDescription", {}, "Your changes sync across devices."),
          ),
          h("Alert", { variant: "destructive" },
            h("AlertTitle", {}, "Payment failed"),
            h("AlertDescription", {}, "Your card was declined."),
          ),
          h("Alert", { variant: "success" },
            h("AlertTitle", {}, "Saved"),
            h("AlertDescription", {}, "Your profile is up to date."),
          ),
          h("Alert", { variant: "warning" },
            h("AlertTitle", {}, "Storage almost full"),
            h("AlertDescription", {}, "You've used 90% of your space."),
          ),
          h("Alert", { variant: "info" },
            h("AlertTitle", {}, "New version"),
            h("AlertDescription", {}, "Reload to get the latest features."),
          ),
          h("Alert", { variant: "destructive-solid" },
            h("AlertTitle", {}, "Account locked"),
            h("AlertDescription", {}, "Too many sign-in attempts."),
          ),
          h("Alert", { variant: "success-solid" },
            h("AlertTitle", {}, "Deployed"),
            h("AlertDescription", {}, "Your site is live."),
          ),
        ),
      },
      {
        title: "With an icon",
        icons: ["Alert02Icon", "InformationCircleIcon"],
        description: "Pass an icon in the `icon` slot. It sits in its own column, lined up with the title, and takes the variant's colour.",
        tree: h("div", { class: "flex w-full max-w-md flex-col gap-3" },
          h("Alert", { variant: "warning" },
            slot("icon", h("HugeIcon", { icon: v("Alert02Icon") })),
            h("AlertTitle", {}, "Storage almost full"),
            h("AlertDescription", {}, "You've used 90% of your space. Upgrade to keep uploading."),
          ),
          h("Alert", { variant: "info-solid" },
            slot("icon", h("HugeIcon", { icon: v("InformationCircleIcon") })),
            h("AlertTitle", {}, "Scheduled maintenance"),
            h("AlertDescription", {}, "The dashboard is read-only on Sunday from 2 to 3 AM UTC."),
          ),
        ),
      },
    ],
  },

  "alert-dialog": {
    title: "Alert Dialog",
    summary: "A modal dialog that interrupts the user with an important decision and waits for a response.",
    examples: [
      {
        description: "AlertDialogTrigger is a button styled like Button (`variant` and `size`), so put text in it rather than another Button. Opening the dialog focuses AlertDialogCancel, the safe choice, and keeps Tab inside. Only AlertDialogAction, AlertDialogCancel or Escape closes it; a click outside doesn't, so the choice is deliberate. Act on the choice with the action's click handler.",
        tree: h("AlertDialog", {},
          h("AlertDialogTrigger", { variant: "destructive" }, "Delete account"),
          h("AlertDialogOverlay", {}),
          h("AlertDialogContent", {},
            h("AlertDialogHeader", {},
              h("AlertDialogTitle", {}, "Are you absolutely sure?"),
              h("AlertDialogDescription", {}, "This permanently deletes your account and all of its data."),
            ),
            h("AlertDialogFooter", {},
              h("AlertDialogCancel", {}, "Cancel"),
              h("AlertDialogAction", { variant: "destructive" }, "Delete"),
            ),
          ),
        ),
      },
    ],
    extra: "AlertDialogAction and AlertDialogCancel take Button's `variant` and `size` too (`default` and `outline` by default). `defaultOpen` opens the dialog on first render when `v-model:open` isn't bound. In Astro, the AlertDialog root dispatches an `openchange` DOM event with `{ open }` in its `detail`.",
  },

  "aspect-ratio": {
    title: "Aspect Ratio",
    summary: "Keeps its content at a fixed width-to-height ratio as it resizes.",
    examples: [
      {
        description: "`ratio` is width divided by height, as a number such as `4 / 3` or a CSS ratio string such as `\"4 / 3\"`. It defaults to `\"16 / 9\"`. Fill it with a child that has `size-full`, plus `object-cover` for an image. Content is clipped to the box, so a rounded class on the AspectRatio rounds the image too.",
        tree: h("div", { class: "w-full max-w-xs" },
          h("AspectRatio", { ratio: e("4 / 3"), class: "rounded-lg" },
            h("img", { src: "/examples/mountain-lake.svg", alt: "A mountain lake at dawn", class: "size-full object-cover" }),
          ),
        ),
      },
      {
        title: "Square",
        description: "A `ratio` of `1` makes a square, such as for a thumbnail or a cover.",
        tree: h("div", { class: "w-full max-w-40" },
          h("AspectRatio", { ratio: 1, class: "rounded-lg" },
            h("img", { src: "/examples/mountain-lake.svg", alt: "A mountain lake at dawn", class: "size-full object-cover" }),
          ),
        ),
      },
    ],
  },

  avatar: {
    title: "Avatar",
    summary: "An image that represents a user, with a fallback for when the image can't load.",
    examples: [
      {
        description: "Put an `AvatarImage` and an `AvatarFallback` in an `Avatar`. The fallback shows while the image loads, and stays if it fails.",
        tree: h("div", { class: "flex items-center gap-4" },
          h("Avatar", {},
            h("AvatarImage", { src: "https://i.pravatar.cc/80?img=12", alt: "Ada Lovelace" }),
            h("AvatarFallback", {}, "AL"),
          ),
          h("Avatar", {},
            h("AvatarImage", { src: "/examples/missing.png", alt: "Grace Hopper" }),
            h("AvatarFallback", {}, "GH"),
          ),
        ),
      },
      {
        title: "Sizes",
        description: "`size` is `xs`, `sm`, `default`, `lg` or `xl` (24 to 64 px). The initials scale with it.",
        tree: h("div", { class: "flex items-center gap-4" },
          h("Avatar", { size: "xs" }, h("AvatarFallback", {}, "XS")),
          h("Avatar", { size: "sm" }, h("AvatarFallback", {}, "SM")),
          h("Avatar", {}, h("AvatarFallback", {}, "MD")),
          h("Avatar", { size: "lg" }, h("AvatarFallback", {}, "LG")),
          h("Avatar", { size: "xl" }, h("AvatarFallback", {}, "XL")),
        ),
      },
      {
        title: "Group",
        description: "`AvatarGroup` overlaps its avatars, with a ring in the page's colour between them. Its `size` sizes every avatar in it. With `max`, it shows that many and a count of the rest.",
        tree: h("AvatarGroup", { max: 3, size: "lg" },
          h("Avatar", {}, h("AvatarImage", { src: "https://i.pravatar.cc/80?img=12", alt: "Ada Lovelace" }), h("AvatarFallback", {}, "AL")),
          h("Avatar", {}, h("AvatarFallback", {}, "GH")),
          h("Avatar", {}, h("AvatarFallback", {}, "KJ")),
          h("Avatar", {}, h("AvatarFallback", {}, "MH")),
          h("Avatar", {}, h("AvatarFallback", {}, "TB")),
        ),
      },
    ],
  },

  badge: {
    title: "Badge",
    summary: "A small label for a status, count or category.",
    examples: [
      {
        description: "Pass `href` to render the badge as a link; only a link changes colour on hover.",
        tree: [
          h("Badge", {}, "New"),
          h("Badge", { variant: "success" }, "Paid"),
          h("Badge", { variant: "outline", href: "/changelog" }, "v2.0"),
        ],
      },
      {
        title: "Variants",
        description: "`destructive`, `success`, `warning` and `info` are soft tints; add `-solid` for a filled version, as on Button.",
        tree: [
          h("Badge", {}, "Default"),
          h("Badge", { variant: "secondary" }, "Secondary"),
          h("Badge", { variant: "outline" }, "Outline"),
          h("Badge", { variant: "destructive" }, "Destructive"),
          h("Badge", { variant: "success" }, "Success"),
          h("Badge", { variant: "warning" }, "Warning"),
          h("Badge", { variant: "info" }, "Info"),
          h("Badge", { variant: "destructive-solid" }, "Destructive solid"),
          h("Badge", { variant: "success-solid" }, "Success solid"),
          h("Badge", { variant: "warning-solid" }, "Warning solid"),
          h("Badge", { variant: "info-solid" }, "Info solid"),
        ],
      },
      {
        title: "Sizes",
        description: "`size` takes the same names as Button. Set `pill` to round the ends fully.",
        tree: [
          h("Badge", { size: "xs" }, "Extra small"),
          h("Badge", { size: "sm" }, "Small"),
          h("Badge", {}, "Default"),
          h("Badge", { size: "lg" }, "Large"),
          h("Badge", { size: "xl" }, "Extra large"),
          h("Badge", { variant: "secondary", pill: true }, "Pill"),
        ],
      },
      {
        title: "With an icon",
        description: "The badge sizes icons to match. An icon goes where you put it; give it `data-icon=\"inline-start\"` or `data-icon=\"inline-end\"` to pin it to either end.",
        icons: ["CheckmarkCircle01Icon", "ArrowRight01Icon"],
        tree: [
          h("Badge", { variant: "success" }, h("HugeIcon", { icon: v("CheckmarkCircle01Icon") }), "Verified"),
          h("Badge", { variant: "outline", href: "/changelog" }, "Changelog", h("HugeIcon", { icon: v("ArrowRight01Icon"), "data-icon": "inline-end" })),
        ],
      },
    ],
  },


  banner: {
    title: "Banner",
    summary: "A full-width strip for site-wide announcements, optionally dismissible and pinned to the viewport.",
    examples: [
      {
        description: "With a `storageKey`, a dismissed banner stays hidden on later visits. Such a banner shows once the page's script has checked it wasn't dismissed, so it never flashes on screen first. `dismissLabel` names the close button for screen readers.",
        tree: h("Banner", { dismissible: true, storageKey: "launch-2026", variant: "muted" },
          "Butter UI 1.0 is here.",
          slot("actions", h("Button", { size: "sm", variant: "link", href: "/blog/launch" }, "Read the announcement")),
        ),
      },
      {
        title: "Variants",
        description: "`default`, `muted`, `dark` and `outline`, plus Alert's tones (`destructive`, `success`, `warning`, `info`), each with a `-solid` version.",
        tree: h("div", { class: "flex w-full flex-col gap-2" },
          h("Banner", { variant: "default" }, "New: dark mode for every component."),
          h("Banner", { variant: "muted" }, "Docs moved to a new address."),
          h("Banner", { variant: "dark" }, "Black Friday: 40% off Pro."),
          h("Banner", { variant: "outline" }, "Scheduled maintenance on Sunday."),
          h("Banner", { variant: "warning" }, "Your trial ends in 3 days."),
          h("Banner", { variant: "info-solid" }, "Version 2.0 is out."),
        ),
      },
      {
        title: "Floating",
        description: "`floating` lifts the banner off the edge with margins, rounded corners and a shadow, pinned to the bottom unless `position` is `top`. `align` places it: `stretch` (the default), `start`, `center` or `end`. This preview keeps it inside the box.",
        tree: h("div", { class: "relative h-36 w-full overflow-hidden rounded-lg border border-dashed [transform:translateZ(0)]" },
          h("Banner", { floating: true, align: "end", dismissible: true, variant: "dark" },
            "We use cookies to keep you signed in.",
            slot("actions", h("Button", { size: "sm", variant: "secondary" }, "OK")),
          ),
        ),
      },
    ],
    extra: `## Pinned banners

With \`position="top"\` or \`"bottom"\`, the banner is fixed to that edge of the window and covers what's beneath it. Leave room for it, such as with padding on the page's top or bottom that matches the banner's height.`,
  },

  breadcrumb: {
    title: "Breadcrumb",
    summary: "Shows where the current page sits in the site's hierarchy.",
    examples: [
      {
        description: "The items are data. The last item is the current page and never links.",
        data: {
          items: `[
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs/" },
  { label: "Breadcrumb" },
]`,
        },
        tree: h("Breadcrumb", { items: v("items") }),
      },
      {
        title: "Custom separator",
        description: "Replace the arrow with the `separator` slot.",
        data: {
          items: `[
  { label: "Home", href: "/" },
  { label: "Components", href: "/docs/components/" },
  { label: "Breadcrumb" },
]`,
        },
        tree: h("Breadcrumb", { items: v("items") }, slot("separator", h("span", {}, "/"))),
      },
    ],
    extra: `\`BreadcrumbLink\`, \`BreadcrumbPage\` and \`BreadcrumbEllipsis\` are building blocks for Breadcrumb's \`item\` slot, which receives \`{ item, index, current }\` for each item. See [slots](/docs/framework-conventions/#slots) for how to pass a slot in each framework.`,
  },

  button: {
    title: "Button",
    summary: "Triggers an action, or navigates when given an `href`.",
    intro: ":::note\nA Button without `href` defaults to `type=\"button\"`, so it doesn't submit a form. Pass `type=\"submit\"` for a form's submit button.\n:::",
    examples: [
      {
        tree: h("Button", {}, "Save changes"),
      },
      {
        title: "Variants",
        description: "`destructive`, `success`, `warning` and `info` are soft tints; add `-solid` for a filled version. `link` has no height or padding, so it sits inline with text.",
        tree: [
          h("Button", {}, "Default"),
          h("Button", { variant: "secondary" }, "Secondary"),
          h("Button", { variant: "outline" }, "Outline"),
          h("Button", { variant: "ghost" }, "Ghost"),
          h("Button", { variant: "link", href: "/pricing" }, "Link"),
          h("Button", { variant: "destructive" }, "Destructive"),
          h("Button", { variant: "success" }, "Success"),
          h("Button", { variant: "warning" }, "Warning"),
          h("Button", { variant: "info" }, "Info"),
          h("Button", { variant: "destructive-solid" }, "Destructive solid"),
          h("Button", { variant: "success-solid" }, "Success solid"),
          h("Button", { variant: "warning-solid" }, "Warning solid"),
          h("Button", { variant: "info-solid" }, "Info solid"),
        ],
      },
      {
        title: "Sizes",
        description: "Set `pill` to round the ends fully.",
        tree: [
          h("Button", { size: "xs" }, "Extra small"),
          h("Button", { size: "sm" }, "Small"),
          h("Button", {}, "Default"),
          h("Button", { size: "lg" }, "Large"),
          h("Button", { size: "xl" }, "Extra large"),
          h("Button", { variant: "outline", pill: true }, "Pill"),
        ],
      },
      {
        title: "With an icon",
        description: "Use the `leftIcon` and `rightIcon` slots, or set `iconOnly` for a square button (give it an `aria-label`). The button sizes its icons to match its own size.",
        icons: ["MailSend01Icon", "Settings01Icon"],
        tree: [
          h("Button", {}, "Send", slot("leftIcon", h("HugeIcon", { icon: v("MailSend01Icon") }))),
          h("Button", { variant: "outline", iconOnly: true, "aria-label": "Settings" }, h("HugeIcon", { icon: v("Settings01Icon") })),
        ],
      },
      {
        title: "Loading and disabled",
        description: "`loading` shows a spinner in place of the left icon, sets `aria-busy` and disables the button. A disabled or loading link loses its `href`, leaves the tab order and is marked `aria-disabled`.",
        tree: [
          h("Button", { loading: true }, "Saving"),
          h("Button", { disabled: true }, "Disabled"),
          h("Button", { variant: "link", href: "/pricing", disabled: true }, "Disabled link"),
        ],
      },
    ],
  },

  "button-group": {
    title: "Button Group",
    summary: "Joins related buttons into a single attached control.",
    examples: [
      {
        description: "Buttons in a group share their borders and inner corners. `label` names the group for screen readers.",
        tree: h("ButtonGroup", { label: "Message actions" },
          h("Button", { variant: "outline" }, "Archive"),
          h("Button", { variant: "outline" }, "Report"),
          h("Button", { variant: "outline" }, "Snooze"),
        ),
      },
      {
        title: "Vertical with separator",
        description: "`ButtonGroupSeparator` draws a line between buttons that have no border of their own. It runs across the group, whichever way the group is laid out.",
        tree: h("ButtonGroup", { orientation: "vertical", label: "Zoom" },
          h("Button", { variant: "secondary" }, "Zoom in"),
          h("ButtonGroupSeparator", {}),
          h("Button", { variant: "secondary" }, "Zoom out"),
        ),
      },
      {
        title: "With text",
        description: "`ButtonGroupText` adds a non-interactive segment such as a label or unit.",
        tree: h("ButtonGroup", {},
          h("ButtonGroupText", {}, "https://"),
          h("Input", { placeholder: "example.com" }),
        ),
      },
    ],
  },

  calendar: {
    title: "Calendar",
    summary: "A keyboard-accessible month grid for picking a date or a date range.",
    examples: [
      {
        description: "Dates are ISO strings (`YYYY-MM-DD`). Bind the `value` model to read the picked date, and give a `name` to submit it with a form. The arrow keys move by day and week, PageUp and PageDown by month, and Home and End to the ends of the week. Today is marked for screen readers.",
        tree: h("Calendar", { min: "2026-01-01", name: "date" }),
      },
      {
        title: "Range",
        description: "In `range` mode, the `from` and `to` models hold the range's ends. Show several months with `months`.",
        tree: h("Calendar", { mode: "range", months: 2 }),
      },
      {
        title: "Limits and locale",
        description: "`min` and `max` disable the days outside them, and the month buttons stop there. `locale` sets the month and weekday names, and `weekStartsOn` picks Sunday (`0`) or Monday (`1`, the default).",
        tree: h("Calendar", { min: "2026-12-05", max: "2027-01-20", locale: "fr-FR", weekStartsOn: 1 }),
      },
    ],
  },

  card: {
    title: "Card",
    summary: "A container that groups related content and actions.",
    examples: [
      {
        description: "Put `CardTitle`, `CardDescription` and an optional `CardAction` in a `CardHeader`, then a `CardContent` and a `CardFooter`. Every part is optional. Give `CardTitle` a `level` to make it a heading for screen readers.",
        tree: h("Card", { class: "w-full max-w-sm" },
          h("CardHeader", {},
            h("CardTitle", { level: 3 }, "Team plan"),
            h("CardDescription", {}, "For growing teams that need more seats."),
            h("CardAction", {}, h("Badge", {}, "Popular")),
          ),
          h("CardContent", {}, h("p", {}, "$24 per seat, billed monthly.")),
          h("CardFooter", {}, h("Button", { class: "w-full" }, "Upgrade")),
        ),
      },
      {
        title: "Sizes",
        description: "`size` sets the padding and the gap between parts: `xs`, `sm`, `default`, `lg` or `xl`.",
        tree: h("div", { class: "flex flex-wrap items-start gap-4" },
          h("Card", { size: "sm", class: "w-56" },
            h("CardHeader", {}, h("CardTitle", {}, "Small"), h("CardDescription", {}, "Compact padding.")),
            h("CardContent", {}, h("p", { class: "text-sm" }, "For dense lists and sidebars.")),
          ),
          h("Card", { size: "lg", class: "w-64" },
            h("CardHeader", {}, h("CardTitle", {}, "Large"), h("CardDescription", {}, "Roomier padding.")),
            h("CardContent", {}, h("p", { class: "text-sm" }, "For a feature or a hero card.")),
          ),
        ),
      },
      {
        title: "Content only",
        description: "The card spaces whatever parts it holds, so content alone gets the same padding on every side.",
        tree: h("Card", { class: "w-full max-w-sm" },
          h("CardContent", {}, h("p", { class: "text-sm" }, "Your trial ends in 3 days. Add a payment method to keep your projects.")),
          h("CardFooter", { class: "gap-2" },
            h("Button", { size: "sm" }, "Add payment"),
            h("Button", { size: "sm", variant: "ghost" }, "Later"),
          ),
        ),
      },
    ],
    extra: `## Parts

| Part | What it is |
| --- | --- |
| \`Card\` | The bordered container. Spaces its parts evenly. |
| \`CardHeader\` | Holds the title, description and action, at the top. |
| \`CardTitle\` | The card's title. Give it a \`level\` to make it a heading. |
| \`CardDescription\` | Muted supporting text below the title. |
| \`CardAction\` | A button, badge or menu at the top right of the header. |
| \`CardContent\` | The card's main content. |
| \`CardFooter\` | A row of actions at the bottom. Add \`border-t\` to divide it from the content. |`,
  },

  carousel: {
    title: "Carousel",
    summary: "A swipeable, scroll-snapping set of slides with previous/next controls, dots and thumbnails.",
    examples: [
      {
        description: "Left and Right move the slides while focus is in the carousel, and `label` names it for screen readers.",
        tree: h("Carousel", { loop: true, label: "Featured slides", class: "w-full max-w-sm" },
          h("CarouselContent", {},
            h("CarouselItem", {}, h("img", { src: "/examples/slide-1.svg", alt: "Slide 1" })),
            h("CarouselItem", {}, h("img", { src: "/examples/slide-2.svg", alt: "Slide 2" })),
            h("CarouselItem", {}, h("img", { src: "/examples/slide-3.svg", alt: "Slide 3" })),
          ),
          h("CarouselPrevious", {}),
          h("CarouselNext", {}),
          h("CarouselDots", {}),
        ),
      },
      {
        title: "Responsive slides",
        description: "`breakpoints` change `slidesPerView` and `spacing` per media query; later matches win. The side padding makes room for the arrows beside the slides.",
        data: {
          breakpoints: `[
  { query: "(min-width: 640px)", options: { slidesPerView: 2 } },
  { query: "(min-width: 1024px)", options: { slidesPerView: 3, spacing: 24 } },
]`,
        },
        tree: h("Carousel", { breakpoints: v("breakpoints"), class: "w-full min-w-0 px-12" },
          h("CarouselContent", {},
            h("CarouselItem", {}, h("Card", {}, h("CardContent", {}, "One"))),
            h("CarouselItem", {}, h("Card", {}, h("CardContent", {}, "Two"))),
            h("CarouselItem", {}, h("Card", {}, h("CardContent", {}, "Three"))),
            h("CarouselItem", {}, h("Card", {}, h("CardContent", {}, "Four"))),
          ),
          h("CarouselPrevious", {}),
          h("CarouselNext", {}),
        ),
      },
      {
        title: "Thumbnails and autoplay",
        description: "Each CarouselThumbnail jumps to the slide its `index` names. `autoplay` turns the slides every `autoplayDelay` ms; it pauses while the pointer is over the carousel or focus is in it, and doesn't run with reduced motion.",
        tree: h("Carousel", { autoplay: true, loop: true, autoplayDelay: 5000, class: "w-full max-w-sm" },
          h("CarouselContent", {},
            h("CarouselItem", {}, h("img", { src: "/examples/slide-1.svg", alt: "Slide 1" })),
            h("CarouselItem", {}, h("img", { src: "/examples/slide-2.svg", alt: "Slide 2" })),
            h("CarouselItem", {}, h("img", { src: "/examples/slide-3.svg", alt: "Slide 3" })),
          ),
          h("CarouselThumbnails", {},
            h("CarouselThumbnail", { index: 0 }, h("img", { src: "/examples/slide-1.svg", alt: "", class: "h-10 w-16 object-cover" })),
            h("CarouselThumbnail", { index: 1 }, h("img", { src: "/examples/slide-2.svg", alt: "", class: "h-10 w-16 object-cover" })),
            h("CarouselThumbnail", { index: 2 }, h("img", { src: "/examples/slide-3.svg", alt: "", class: "h-10 w-16 object-cover" })),
          ),
        ),
      },
    ],
    extra: "With `orientation: \"vertical\"`, give the Carousel a height; Up and Down move it, and the arrows sit above and below the slides. Each slide is named \"1 of 3\" and so on unless it has an `aria-label` of its own. CarouselPrevious and CarouselNext take a `label`. In Astro, where there is no `v-model`, the Carousel root dispatches an `indexchange` DOM event with `{ index }` in its `detail`.",
  },

  checkbox: {
    title: "Checkbox",
    summary: "A native checkbox, styled, for toggling an option on or off.",
    examples: [
      {
        description: "Pair it with a `Label`. Bind the `checked` model to read or set its state.",
        tree: h("div", { class: "flex items-center gap-2" },
          h("Checkbox", { id: "terms", name: "terms" }),
          h("Label", { for: "terms" }, "Accept the terms and conditions"),
        ),
      },
      {
        title: "Indeterminate",
        description: "`indeterminate` shows a dash for a partly checked state, such as a box that selects all of a list where only some are selected.",
        tree: h("div", { class: "flex items-center gap-2" },
          h("Checkbox", { id: "all", indeterminate: true }),
          h("Label", { for: "all" }, "Select all"),
        ),
      },
      {
        title: "Sizes",
        description: "`size` is `xs`, `sm`, `default`, `lg` or `xl`.",
        tree: h("div", { class: "flex items-center gap-4" },
          h("Checkbox", { size: "xs", checked: true, "aria-label": "Extra small" }),
          h("Checkbox", { size: "sm", checked: true, "aria-label": "Small" }),
          h("Checkbox", { checked: true, "aria-label": "Default" }),
          h("Checkbox", { size: "lg", checked: true, "aria-label": "Large" }),
          h("Checkbox", { size: "xl", checked: true, "aria-label": "Extra large" }),
        ),
      },
    ],
  },

  collapsible: {
    title: "Collapsible",
    summary: "Shows and hides a single region of content.",
    examples: [
      {
        description: "`CollapsibleTrigger` is a button that takes Button's `variant` (default `ghost`) and `size`, and tells screen readers whether the content is open. Bind the `open` model, or set `defaultOpen` to start open.",
        tree: h("Collapsible", { class: "max-w-sm" },
          h("CollapsibleTrigger", { variant: "outline" }, "Show advanced settings"),
          h("CollapsibleContent", {}, h("p", { class: "pt-3 text-sm" }, "These settings are for experienced users.")),
        ),
      },
      {
        title: "Open at first",
        description: "`defaultOpen` starts the content open, and `disabled` locks it as it is.",
        tree: h("Collapsible", { defaultOpen: true, class: "max-w-sm" },
          h("div", { class: "flex items-center justify-between gap-4" },
            h("span", { class: "text-sm font-medium" }, "3 people starred this"),
            h("CollapsibleTrigger", { size: "sm" }, "Toggle"),
          ),
          h("CollapsibleContent", {},
            h("ul", { class: "mt-2 space-y-1 text-sm text-muted-foreground" },
              h("li", {}, "Ada"), h("li", {}, "Grace"), h("li", {}, "Linus"),
            ),
          ),
        ),
      },
    ],
  },

  combobox: {
    title: "Combobox",
    summary: "A searchable select: a button that opens a filterable list of options.",
    examples: [
      {
        description: "Options come in `groups`, each with an optional `heading`.",
        data: {
          groups: `[
  {
    heading: "Frameworks",
    options: [
      { value: "astro", label: "Astro" },
      { value: "react", label: "React" },
      { value: "vue", label: "Vue" },
      { value: "svelte", label: "Svelte", description: "Compiled, no virtual DOM" },
    ],
  },
]`,
        },
        tree: h("Combobox", { groups: v("groups"), name: "framework", placeholder: "Pick a framework", clearable: true }),
      },
      {
        title: "Labelled",
        description: "In a Field, the FieldLabel names the Combobox's trigger. Outside one, give the Combobox an `id` for a label's `for`. `size` takes Input's sizes.",
        data: {
          groups: `[
  {
    options: [
      { value: "light", label: "Light" },
      { value: "dark", label: "Dark" },
      { value: "system", label: "System" },
    ],
  },
]`,
        },
        tree: h("Field", { class: "w-56" },
          h("FieldLabel", {}, "Theme"),
          h("Combobox", { groups: v("groups"), defaultValue: "system", size: "sm" }),
        ),
      },
    ],
    extra: "The search matches each option's `value` and `label`. `ComboboxTrigger` and `ComboboxItem` are the trigger button and the option rows the Combobox renders; they're exported for building a custom combobox. In Astro, where there is no `v-model`, the Combobox root dispatches a `valuechange` DOM event with `{ value }` in its `detail`, and the hidden input named by `name` carries the value in a form.",
  },

  command: {
    title: "Command",
    summary: "A searchable command menu, inline or as a dialog opened with a hotkey.",
    examples: [
      {
        tree: h("Command", { class: "rounded-lg border" },
          h("CommandInput", { placeholder: "Type a command or search…" }),
          h("CommandList", {},
            h("CommandEmpty", {}, "No results found."),
            h("CommandGroup", { heading: "Suggestions" },
              h("CommandItem", { value: "calendar" }, "Calendar"),
              h("CommandItem", { value: "search-emoji", keywords: e('["smiley"]') }, "Search emoji"),
            ),
            h("CommandSeparator", {}),
            h("CommandGroup", { heading: "Settings" },
              h("CommandItem", { value: "profile" }, "Profile", h("CommandShortcut", {}, "⌘P")),
              h("CommandItem", { value: "billing", disabled: true }, "Billing"),
            ),
          ),
        ),
      },
      {
        title: "Dialog",
        description: "`CommandDialog` opens on its trigger or on ⌘/Ctrl + `hotkey` (default `k`; `\"\"` turns it off). The trigger is a button that takes Button's `variant` (default outline) and `size`. Listen to the Command's `select` event to act on a choice.",
        tree: h("CommandDialog", {},
          h("CommandDialogTrigger", {}, "Search…", h("Kbd", {}, "⌘K")),
          h("CommandDialogOverlay", {}),
          h("CommandDialogContent", {},
            h("Command", {},
              h("CommandInput", {}),
              h("CommandList", {},
                h("CommandEmpty", {}, "No results found."),
                h("CommandItem", { value: "docs" }, "Documentation"),
                h("CommandItem", { value: "changelog" }, "Changelog"),
              ),
            ),
          ),
        ),
      },
    ],
    extra: "The query matches each item's `value` and `keywords`, ignoring case and reading hyphens and underscores as spaces, so \"search emoji\" finds `search-emoji`. Separators hide while there's a query. `label` names CommandInput (default: its placeholder), CommandList (default \"Suggestions\") and CommandDialogContent (default \"Command palette\") for screen readers. In Astro, the Command root dispatches an `itemselect` DOM event with `{ value }` in its `detail` when an item is picked, and the CommandDialog root an `openchange` event with `{ open }`.",
  },

  "context-menu": {
    title: "Context Menu",
    summary: "A menu that opens where the user right-clicks inside an area.",
    examples: [
      {
        description: "Right-click inside ContextMenuTrigger to open the menu at the pointer; it moves back inside the window near an edge. `focusable` lets keyboard users reach the area itself and open the menu with the context-menu key or Shift+F10, below the area. Items, submenus, checkbox and radio items, shortcuts and typeahead work as in Dropdown Menu, and closing the menu returns focus to where it was.",
        tree: h("ContextMenu", {},
          h("ContextMenuTrigger", { focusable: true, class: "flex h-36 w-72 items-center justify-center rounded-md border border-dashed" }, "Right-click here"),
          h("ContextMenuContent", {},
            h("ContextMenuItem", {}, "Back", h("ContextMenuShortcut", {}, "⌘[")),
            h("ContextMenuItem", { disabled: true }, "Forward"),
            h("ContextMenuItem", {}, "Reload"),
            h("ContextMenuSub", {},
              h("ContextMenuSubTrigger", {}, "More tools"),
              h("ContextMenuSubContent", {},
                h("ContextMenuItem", {}, "Save page as…"),
                h("ContextMenuItem", {}, "Developer tools"),
              ),
            ),
            h("ContextMenuSeparator", {}),
            h("ContextMenuCheckboxItem", {}, "Show bookmarks bar"),
            h("ContextMenuSeparator", {}),
            h("ContextMenuLabel", { inset: true }, "Theme"),
            h("ContextMenuRadioGroup", { defaultValue: "system" },
              h("ContextMenuRadioItem", { value: "light" }, "Light"),
              h("ContextMenuRadioItem", { value: "dark" }, "Dark"),
              h("ContextMenuRadioItem", { value: "system" }, "System"),
            ),
            h("ContextMenuSeparator", {}),
            h("ContextMenuItem", { destructive: true }, "Delete"),
          ),
        ),
      },
    ],
    extra: "`defaultChecked` on ContextMenuCheckboxItem and `label` on ContextMenuRadioGroup work as in Dropdown Menu. In Astro, the ContextMenu root dispatches `openchange` (`{ open }`), checkbox items `checkedchange` (`{ checked }`) and radio groups `valuechange` (`{ value }`) as DOM events.",
  },

  dialog: {
    title: "Dialog",
    summary: "A modal window over the page, for focused tasks like editing or confirming.",
    examples: [
      {
        description: "DialogTrigger is a button styled like Button (`variant` defaults to `outline`; `size` takes Button's sizes), so put text or an icon in it rather than another Button. Opening the dialog moves focus to its first control and keeps Tab inside; Escape, the overlay, the X button or anything in a DialogClose closes it and returns focus to the trigger. DialogTitle names the dialog and DialogDescription describes it.",
        tree: h("Dialog", {},
          h("DialogTrigger", {}, "Edit profile"),
          h("DialogOverlay", {}),
          h("DialogContent", {},
            h("DialogHeader", {},
              h("DialogTitle", {}, "Edit profile"),
              h("DialogDescription", {}, "Make changes to your profile, then save."),
            ),
            h("Field", {},
              h("FieldLabel", { for: "name" }, "Name"),
              h("Input", { id: "name", name: "name" }),
            ),
            h("DialogFooter", {},
              h("DialogClose", {}, h("Button", { variant: "outline" }, "Cancel")),
              h("DialogClose", {}, h("Button", {}, "Save")),
            ),
          ),
        ),
      },
      {
        title: "Long content",
        description: "The dialog never grows past the screen: longer content scrolls inside it. `showClose: false` hides the X button when the footer already has a way out, and `closeLabel` renames it for other languages.",
        tree: h("Dialog", {},
          h("DialogTrigger", { variant: "ghost" }, "Read the terms"),
          h("DialogOverlay", {}),
          h("DialogContent", { showClose: false },
            h("DialogHeader", {},
              h("DialogTitle", {}, "Terms of service"),
              h("DialogDescription", {}, "Please read these before you continue."),
            ),
            h("div", { class: "space-y-3 text-sm" },
              h("p", {}, "These terms cover your use of the service, including any content you upload, share or create while using it. By creating an account you agree to them."),
              h("p", {}, "You keep the rights to your content. You give us permission to store, copy and show it only as needed to run the service for you."),
              h("p", {}, "We may change these terms. When we do, we will tell you before the change takes effect, and you can close your account if you don't agree."),
              h("p", {}, "The service is provided as is. We work to keep it available and secure, but we can't promise it will always be free of errors or interruptions."),
              h("p", {}, "Either of us can end this agreement at any time. When you close your account, we delete your content within 30 days, apart from what the law requires us to keep."),
            ),
            h("DialogFooter", {},
              h("DialogClose", {}, h("Button", { variant: "outline" }, "Decline")),
              h("DialogClose", {}, h("Button", {}, "Accept")),
            ),
          ),
        ),
      },
    ],
    extra: "`defaultOpen` opens the dialog on first render when `v-model:open` isn't bound. In Astro, the Dialog root dispatches an `openchange` DOM event with `{ open }` in its `detail`.",
  },

  "dropdown-menu": {
    title: "Dropdown Menu",
    summary: "A menu of actions or options that opens from a button.",
    examples: [
      {
        description: "DropdownMenuTrigger is a button styled like Button (`variant` defaults to `outline`; `size` and `iconOnly` work as on Button), so put text or an icon in it rather than another Button. Opening the menu focuses its first item. Arrow keys, Home and End move between items, and typing a letter jumps to the next item that starts with it. Choosing an item, Escape, Tab or a click outside closes the menu.",
        tree: h("DropdownMenu", {},
          h("DropdownMenuTrigger", {}, "Options"),
          h("DropdownMenuContent", { align: "start" },
            h("DropdownMenuLabel", {}, "My account"),
            h("DropdownMenuSeparator", {}),
            h("DropdownMenuItem", { href: "/profile" }, "Profile", h("DropdownMenuShortcut", {}, "⇧⌘P")),
            h("DropdownMenuItem", {}, "Settings", h("DropdownMenuShortcut", {}, "⌘,")),
            h("DropdownMenuSub", {},
              h("DropdownMenuSubTrigger", {}, "Invite users"),
              h("DropdownMenuSubContent", {},
                h("DropdownMenuItem", {}, "Email"),
                h("DropdownMenuItem", {}, "Message"),
              ),
            ),
            h("DropdownMenuSeparator", {}),
            h("DropdownMenuItem", { destructive: true }, "Log out"),
          ),
        ),
      },
      {
        title: "Checkbox and radio items",
        description: "Checkbox and radio items keep the menu open. A DropdownMenuCheckboxItem toggles `v-model:checked` (`defaultChecked` sets it without a binding), and the DropdownMenuRadioItems in a DropdownMenuRadioGroup pick its `v-model:value`. Give the group a `label` when no DropdownMenuLabel names it.",
        icons: ["MoreHorizontalIcon"],
        tree: h("DropdownMenu", {},
          h("DropdownMenuTrigger", { variant: "ghost", iconOnly: true, "aria-label": "View options" }, h("HugeIcon", { icon: v("MoreHorizontalIcon"), size: "sm" })),
          h("DropdownMenuContent", { align: "start" },
            h("DropdownMenuLabel", { inset: true }, "Show"),
            h("DropdownMenuCheckboxItem", { defaultChecked: true }, "Status bar"),
            h("DropdownMenuCheckboxItem", {}, "Activity panel"),
            h("DropdownMenuSeparator", {}),
            h("DropdownMenuRadioGroup", { defaultValue: "comfortable", label: "Density" },
              h("DropdownMenuRadioItem", { value: "compact" }, "Compact"),
              h("DropdownMenuRadioItem", { value: "comfortable" }, "Comfortable"),
            ),
          ),
        ),
      },
    ],
    extra: "`keepOpen` on DropdownMenu keeps it open after any item is chosen, and `defaultOpen` opens it at first. DropdownMenuShortcut only shows a shortcut; handle the keys yourself. In Astro, the DropdownMenu root dispatches `openchange` (`{ open }`), checkbox items `checkedchange` (`{ checked }`) and radio groups `valuechange` (`{ value }`) as DOM events.",
  },

  empty: {
    title: "Empty",
    summary: "A placeholder for when there's nothing to show yet, with a hint about what to do next.",
    examples: [
      {
        description: "Put `EmptyMedia`, `EmptyTitle` and `EmptyDescription` in an `EmptyHeader`, then any actions in `EmptyContent`. Give `EmptyTitle` a `level` to make it a heading for screen readers.",
        icons: ["InboxIcon"],
        tree: h("Empty", {},
          h("EmptyHeader", {},
            h("EmptyMedia", { variant: "icon" }, h("HugeIcon", { icon: v("InboxIcon") })),
            h("EmptyTitle", { level: 3 }, "No messages"),
            h("EmptyDescription", {}, "When someone writes to you, it shows up here."),
          ),
          h("EmptyContent", {}, h("Button", {}, "Compose")),
        ),
      },
      {
        title: "Outline",
        description: "`outline` draws a dashed border around the area, as for an empty list or a place to drop files.",
        icons: ["FolderAddIcon"],
        tree: h("Empty", { outline: true, class: "max-w-md" },
          h("EmptyHeader", {},
            h("EmptyMedia", { variant: "icon" }, h("HugeIcon", { icon: v("FolderAddIcon") })),
            h("EmptyTitle", {}, "No projects yet"),
            h("EmptyDescription", {}, "Create a project to start organising your work."),
          ),
          h("EmptyContent", {},
            h("Button", { size: "sm" }, "New project"),
            h("Button", { size: "sm", variant: "outline" }, "Import"),
          ),
        ),
      },
      {
        title: "Sizes",
        description: "`size` scales the padding, the icon and the text together: `xs`, `sm`, `default`, `lg` or `xl`.",
        icons: ["Search01Icon"],
        tree: h("div", { class: "flex w-full flex-wrap items-start justify-center gap-4" },
          h("Empty", { size: "sm", outline: true, class: "w-56" },
            h("EmptyHeader", {},
              h("EmptyMedia", { variant: "icon" }, h("HugeIcon", { icon: v("Search01Icon") })),
              h("EmptyTitle", {}, "No results"),
              h("EmptyDescription", {}, "Try another search."),
            ),
          ),
          h("Empty", { size: "lg", outline: true, class: "w-72" },
            h("EmptyHeader", {},
              h("EmptyMedia", { variant: "icon" }, h("HugeIcon", { icon: v("Search01Icon") })),
              h("EmptyTitle", {}, "No results"),
              h("EmptyDescription", {}, "Try another search."),
            ),
          ),
        ),
      },
      {
        title: "With an image",
        description: "The `default` media variant shows its content as it is, such as an illustration.",
        tree: h("Empty", {},
          h("EmptyHeader", {},
            h("EmptyMedia", {}, h("img", { src: "/examples/mountain-lake.svg", alt: "", class: "h-24 rounded-lg" })),
            h("EmptyTitle", {}, "Nothing planned"),
            h("EmptyDescription", {}, "Your trips will show up here once you book one."),
          ),
          h("EmptyContent", {}, h("Button", { variant: "outline" }, "Plan a trip")),
        ),
      },
    ],
    extra: `## Parts

| Part | What it is |
| --- | --- |
| \`Empty\` | The centred area. Sets the size and the optional dashed outline. |
| \`EmptyHeader\` | Stacks the media, title and description. |
| \`EmptyMedia\` | An icon in a muted circle (\`variant="icon"\`) or any content, such as an image. |
| \`EmptyTitle\` | A short title. Give it a \`level\` to make it a heading. |
| \`EmptyDescription\` | Muted text saying what to do next. |
| \`EmptyContent\` | Buttons or links below the header. |`,
  },

  field: {
    title: "Field",
    summary: "Lays out a form control with its label, description and error message.",
    examples: [
      {
        description: "A Field links its control to its label, description and error, so there are no ids to write. Set `invalid` on it to show its `FieldError`, colour the label, and mark the control `aria-invalid`.",
        tree: h("FieldGroup", { class: "w-full max-w-sm" },
          h("Field", {},
            h("FieldLabel", { required: true }, "Email"),
            h("Input", { type: "email", name: "email", required: true }),
            h("FieldDescription", {}, "We never share your email."),
          ),
          h("Field", { invalid: true },
            h("FieldLabel", {}, "Username"),
            h("Input", { name: "username" }),
            h("FieldError", {}, "That username is taken."),
          ),
        ),
      },
    ],
  },

  "file-upload": {
    title: "File Upload",
    summary: "Picks files by browsing or by dragging them onto a dropzone, with validation and a preview list.",
    examples: [
      {
        description: "Clicking the dropzone opens the picker, and so do Enter and Space when it has focus. With `multiple`, each pick or drop adds to the list. Files that don't match `accept` or exceed `maxSize` (bytes) are left out, listed under the dropzone, and reported through the `reject` event. Name the `FileUploadInput` to submit the files with a form.",
        tree: h("FileUpload", { multiple: true, accept: "image/*", maxSize: 5_242_880 },
          h("FileUploadDropzone", {}),
          h("FileUploadInput", { name: "photos" }),
          h("FileUploadPreview", {}),
        ),
      },
      {
        title: "Custom dropzone",
        description: "Pass your own content to the dropzone. It acts as a button, so keep links and buttons out of it.",
        tree: h("FileUpload", { accept: ".pdf" },
          h("FileUploadDropzone", {},
            h("p", { class: "text-sm font-medium" }, "Drop your CV here"),
            h("p", { class: "text-xs text-muted-foreground" }, "PDF only"),
          ),
          h("FileUploadInput", { name: "cv" }),
          h("FileUploadPreview", {}),
        ),
      },
      {
        title: "Button only",
        description: "Leave out the dropzone and open the picker with a `FileUploadTrigger`. It takes Button's `variant` and `size` (default: `outline`).",
        tree: h("FileUpload", {},
          h("FileUploadTrigger", {}, "Choose file"),
          h("FileUploadInput", { name: "attachment" }),
          h("FileUploadPreview", {}),
        ),
      },
    ],
  },

  "hover-card": {
    title: "Hover Card",
    summary: "Previews content in a card while the pointer or focus rests on a trigger.",
    examples: [
      {
        description: "Wrap a link or button in HoverCardTrigger. The card opens after `openDelay` ms (200 by default) of hover or keyboard focus and closes `closeDelay` ms (300) after both leave, so the pointer can move onto it. Escape closes it wherever focus is. Touch screens can't hover, so keep anything people need reachable another way, such as the link's own page.",
        tree: h("HoverCard", { openDelay: 300 },
          h("HoverCardTrigger", {}, h("a", { href: "/@butterui", class: "font-medium underline underline-offset-4" }, "@butterui")),
          h("HoverCardContent", { align: "start" },
            h("p", { class: "text-sm" }, "Components for every framework. Joined December 2026."),
          ),
        ),
      },
      {
        title: "Placement",
        description: "`side` takes `top`, `right`, `bottom` or `left`, and `align` lines the card up with the trigger's `start`, `center` or `end`. `sideOffset` sets the gap in pixels.",
        tree: h("div", { class: "flex flex-wrap items-center gap-6 py-28" },
          h("HoverCard", { openDelay: 0 },
            h("HoverCardTrigger", {}, h("a", { href: "#", class: "underline underline-offset-4" }, "Above")),
            h("HoverCardContent", { side: "top", class: "w-56 text-sm" }, "This card opens above the link."),
          ),
          h("HoverCard", { openDelay: 0 },
            h("HoverCardTrigger", {}, h("a", { href: "#", class: "underline underline-offset-4" }, "Beside")),
            h("HoverCardContent", { side: "right", sideOffset: 8, class: "w-56 text-sm" }, "This one opens to the right, 8 px away."),
          ),
        ),
      },
    ],
    extra: "In Astro, the HoverCard root dispatches an `openchange` DOM event with `{ open }` in its `detail`.",
  },

  icon: {
    title: "Icon",
    summary: "Renders a Hugeicons stroke icon from its icon data.",
    intro: "Icon data comes from [`@hugeicons/core-free-icons`](https://hugeicons.com), which every Butter UI package depends on. The icons inside components work without any setup. To use icons in your own code, add it to your app too (`pnpm add @hugeicons/core-free-icons`), then import any icon from it by its official Hugeicons name.",
    extra: `## Sizes

\`size\` takes a name or a number of pixels. A size class you pass (such as \`class="size-10"\`) or the size a Button gives its icons also works.

| Size | Pixels |
| --- | --- |
| \`xs\` | 12 |
| \`sm\` | 16 |
| \`md\` | 20 |
| \`lg\` | 24 |
| \`xl\` | 28 |
| \`2xl\` | 32 |

## Accessibility

An icon is decorative by default: it's hidden from screen readers. Give an icon that stands on its own, with no text beside it, a \`label\`. An icon inside a labelled control, such as an \`iconOnly\` Button with an \`aria-label\`, doesn't need one.`,
    examples: [
      {
        description: "Without a `size`, an icon is 1em, the size of the text around it, and uses the text colour. Set `color` to any CSS colour.",
        icons: ["Rocket01Icon"],
        tree: [
          h("p", { class: "inline-flex items-center gap-2 text-2xl" }, h("HugeIcon", { icon: v("Rocket01Icon") }), "Launch"),
          h("HugeIcon", { icon: v("Rocket01Icon"), size: "xl", color: "tomato" }),
          h("HugeIcon", { icon: v("Rocket01Icon"), size: 40 }),
        ],
      },
    ],
  },

  "image-compare": {
    title: "Image Compare",
    summary: "Compares two images with a draggable divider.",
    examples: [
      {
        tree: h("ImageCompare", {
          before: "/examples/kitchen-before.svg",
          after: "/examples/kitchen-after.svg",
          beforeAlt: "Kitchen before the remodel",
          afterAlt: "Kitchen after the remodel",
          beforeLabel: "Before",
          afterLabel: "After",
          defaultPosition: 40,
        }),
      },
    ],
    extra: "Drag anywhere over the images, or focus the handle and use the arrows (Shift for steps of 10), Page Up and Page Down, Home and End. Bind the `position` model (0 to 100) to read or set the divider; `label` names the handle for screen readers. In Astro, where there is no `v-model`, the root dispatches a `positionchange` DOM event with `{ position }` in its `detail`.",
  },

  input: {
    title: "Input",
    summary: "A styled single-line text field.",
    examples: [
      {
        description: "Bind the `value` model for its text. For `type=\"number\"`, bind `numberValue` to get a number (or `undefined` while empty).",
        tree: [
          h("Input", { type: "email", name: "email", placeholder: "you@example.com", required: true }),
          h("Input", { type: "search", placeholder: "Search…", disabled: true }),
        ],
      },
      {
        title: "Sizes",
        description: "`size` matches Button's heights: `xs`, `sm`, `default`, `lg` or `xl`.",
        tree: h("div", { class: "flex w-full max-w-sm flex-col gap-3" },
          h("Input", { size: "xs", placeholder: "Extra small" }),
          h("Input", { size: "sm", placeholder: "Small" }),
          h("Input", { placeholder: "Default" }),
          h("Input", { size: "lg", placeholder: "Large" }),
          h("Input", { size: "xl", placeholder: "Extra large" }),
        ),
      },
      {
        title: "Invalid",
        description: "Set `aria-invalid` to mark a value as wrong. Inside a `Field`, its `invalid` prop does this for you.",
        tree: h("Input", { type: "email", placeholder: "you@example.com", "aria-invalid": "true" }),
      },
    ],
  },

  "input-group": {
    title: "Input Group",
    summary: "Combines an input or textarea with addons such as icons, text and buttons.",
    examples: [
      {
        icons: ["Search01Icon"],
        tree: h("InputGroup", {},
          h("InputGroupAddon", {}, h("HugeIcon", { icon: v("Search01Icon"), size: "sm" })),
          h("InputGroupInput", { placeholder: "Search…" }),
          h("InputGroupAddon", { align: "inline-end" }, h("InputGroupButton", {}, "Go")),
        ),
      },
      {
        title: "Text addons",
        description: "`InputGroupText` fits a prefix or suffix. Start addons come first and end addons last, wherever they sit in the markup.",
        tree: h("InputGroup", {},
          h("InputGroupAddon", {}, h("InputGroupText", {}, "https://")),
          h("InputGroupInput", { placeholder: "example" }),
          h("InputGroupAddon", { align: "inline-end" }, h("InputGroupText", {}, ".com")),
        ),
      },
      {
        title: "Block layout",
        description: "With `layout=\"block\"`, `block-start` and `block-end` addons sit above and below the control.",
        tree: h("InputGroup", { layout: "block" },
          h("InputGroupTextarea", { placeholder: "Write a comment…", rows: 3 }),
          h("InputGroupAddon", { align: "block-end", class: "gap-3" },
            h("InputGroupText", {}, "Markdown supported"),
            h("InputGroupButton", { variant: "default", size: "sm" }, "Post"),
          ),
        ),
      },
    ],
  },

  "input-otp": {
    title: "Input OTP",
    summary: "A one-time-code field split into single-character slots.",
    examples: [
      {
        description: "Give each slot its `index`. Typing moves to the next slot, Backspace and the arrow keys move back, and pasting a code fills the slots. The `complete` event fires once every slot is filled. `label` names the field for screen readers (default \"One-time code\").",
        tree: h("InputOTP", { maxLength: 6, name: "code" },
          h("InputOTPGroup", {},
            h("InputOTPSlot", { index: 0 }),
            h("InputOTPSlot", { index: 1 }),
            h("InputOTPSlot", { index: 2 }),
          ),
          h("InputOTPSeparator", {}),
          h("InputOTPGroup", {},
            h("InputOTPSlot", { index: 3 }),
            h("InputOTPSlot", { index: 4 }),
            h("InputOTPSlot", { index: 5 }),
          ),
        ),
      },
      {
        title: "Pattern",
        description: "`pattern` takes `digits` (the default, which opens a number pad on phones), `alphanumeric`, or a regex of your own. Characters that don't match are dropped.",
        tree: h("InputOTP", { maxLength: 6, pattern: "alphanumeric" },
          h("InputOTPGroup", {},
            h("InputOTPSlot", { index: 0 }),
            h("InputOTPSlot", { index: 1 }),
            h("InputOTPSlot", { index: 2 }),
            h("InputOTPSlot", { index: 3 }),
            h("InputOTPSlot", { index: 4 }),
            h("InputOTPSlot", { index: 5 }),
          ),
        ),
      },
      {
        title: "Sizes",
        description: "`size` takes the same names as Button: `xs`, `sm`, `default`, `lg` and `xl`.",
        tree: ["sm", "default", "lg"].map((size) =>
          h("InputOTP", { maxLength: 4, size },
            h("InputOTPGroup", {},
            h("InputOTPSlot", { index: 0 }),
            h("InputOTPSlot", { index: 1 }),
            h("InputOTPSlot", { index: 2 }),
            h("InputOTPSlot", { index: 3 }),
            ),
          ),
        ),
      },
      {
        title: "Invalid",
        description: "Set `invalid` on InputOTP to mark every slot, such as after a wrong code, or on one InputOTPSlot to mark only that slot.",
        tree: h("InputOTP", { maxLength: 4, invalid: true, defaultValue: "1234" },
          h("InputOTPGroup", {},
            h("InputOTPSlot", { index: 0 }),
            h("InputOTPSlot", { index: 1 }),
            h("InputOTPSlot", { index: 2 }),
            h("InputOTPSlot", { index: 3 }),
          ),
        ),
      },
    ],
  },

  kbd: {
    title: "Kbd",
    summary: "Displays a keyboard key or shortcut.",
    examples: [
      {
        description: "Wrap the keys of one shortcut in a `KbdGroup`: it renders an outer `<kbd>`, which marks them as one combination. Set `separator` to show text, such as `+`, between the keys.",
        tree: [
          h("KbdGroup", {}, h("Kbd", {}, "⌘"), h("Kbd", {}, "Shift"), h("Kbd", {}, "P")),
          h("KbdGroup", { separator: "+" }, h("Kbd", {}, "Ctrl"), h("Kbd", {}, "C")),
        ],
      },
      {
        title: "Sizes",
        description: "`size` takes the same names as Button: `xs`, `sm`, `default`, `lg` and `xl`.",
        tree: [
          h("Kbd", { size: "xs" }, "Esc"),
          h("Kbd", { size: "sm" }, "Esc"),
          h("Kbd", {}, "Esc"),
          h("Kbd", { size: "lg" }, "Esc"),
          h("Kbd", { size: "xl" }, "Esc"),
        ],
      },
      {
        title: "In text",
        description: "A single key needs no group.",
        tree: h("p", { class: "inline-flex items-center gap-1.5 text-sm text-muted-foreground" }, "Press", h("Kbd", {}, "Esc"), "to close the dialog."),
      },
    ],
  },

  label: {
    title: "Label",
    summary: "An accessible label for a form control.",
    examples: [
      {
        description: "Set `for` to the control's `id`, so clicking the label focuses the control and screen readers announce the label with it.",
        tree: [h("Label", { for: "company" }, "Company"), h("Input", { id: "company", name: "company" })],
      },
      {
        title: "Required",
        description: "`required` adds a red star after the text, hidden from screen readers. It doesn't make the field required: set `required` on the control too, which screen readers announce.",
        tree: [h("Label", { for: "email", required: true }, "Email"), h("Input", { id: "email", name: "email", type: "email", required: true })],
      },
      {
        title: "Disabled",
        description: "The label dims when the control it labels is disabled, whether that control comes right after the label or sits inside it.",
        tree: [h("Label", { for: "username" }, "Username"), h("Input", { id: "username", name: "username", disabled: true })],
      },
    ],
  },

  marquee: {
    title: "Marquee",
    summary: "Scrolls its content horizontally in a continuous loop.",
    examples: [
      {
        description: "`duration` is the seconds one loop takes. It pauses while the pointer is over it or focus is inside it; set `paused` to stop it from your own control. For users who prefer reduced motion, it stands still and wraps its items instead.",
        tree: h("Marquee", { duration: 20, gap: 48 },
          h("span", {}, "Astro"),
          h("span", {}, "React"),
          h("span", {}, "Vue"),
          h("span", {}, "Svelte"),
          h("span", {}, "Solid"),
          h("span", {}, "Qwik"),
          h("span", {}, "Angular"),
        ),
      },
      {
        title: "Direction",
        description: "`direction=\"right\"` runs the loop the other way. `fade` masks the edges; turn it off for a hard edge.",
        tree: h("Marquee", { direction: "right", fade: false, duration: 25 },
          h("span", { class: "rounded-full border px-3 py-1 text-sm" }, "Fast"),
          h("span", { class: "rounded-full border px-3 py-1 text-sm" }, "Accessible"),
          h("span", { class: "rounded-full border px-3 py-1 text-sm" }, "Themeable"),
          h("span", { class: "rounded-full border px-3 py-1 text-sm" }, "Seven frameworks"),
          h("span", { class: "rounded-full border px-3 py-1 text-sm" }, "Open source"),
        ),
      },
    ],
  },

  menubar: {
    title: "Menubar",
    summary: "A horizontal bar of menus, like a desktop application's menu bar.",
    examples: [
      {
        description: "Each MenubarMenu pairs a MenubarTrigger with its MenubarContent. The bar is a single tab stop: Left and Right move between menus (swapped in right-to-left pages), ArrowDown or a click opens one, and while a menu is open, pointing at another trigger switches to it. Inside a menu, items, submenus, checkbox and radio items, shortcuts and typeahead work as in Dropdown Menu.",
        tree: h("Menubar", {},
          h("MenubarMenu", {},
            h("MenubarTrigger", {}, "File"),
            h("MenubarContent", {},
              h("MenubarItem", {}, "New tab", h("MenubarShortcut", {}, "⌘T")),
              h("MenubarItem", {}, "New window"),
              h("MenubarSeparator", {}),
              h("MenubarSub", {},
                h("MenubarSubTrigger", {}, "Share"),
                h("MenubarSubContent", {},
                  h("MenubarItem", {}, "Email link"),
                  h("MenubarItem", {}, "Messages"),
                ),
              ),
            ),
          ),
          h("MenubarMenu", {},
            h("MenubarTrigger", {}, "View"),
            h("MenubarContent", {},
              h("MenubarCheckboxItem", {}, "Show full URLs"),
              h("MenubarSeparator", {}),
              h("MenubarLabel", {}, "Zoom"),
              h("MenubarRadioGroup", { defaultValue: "100", label: "Zoom" },
                h("MenubarRadioItem", { value: "75" }, "75%"),
                h("MenubarRadioItem", { value: "100" }, "100%"),
              ),
            ),
          ),
        ),
      },
      {
        title: "Mega menu",
        description: "A `MenubarContent` with `variant=\"mega\"` lays out `MenubarGroup`s of `MenubarMegaItem`s, each with a title, description and optional icon.",
        icons: ["ZapIcon"],
        tree: h("Menubar", {},
          h("MenubarMenu", {},
            h("MenubarTrigger", {}, "Products"),
            h("MenubarContent", { variant: "mega" },
              h("MenubarGroup", {},
                h("MenubarMegaItem", { title: "Analytics", description: "Understand your traffic", href: "/analytics" },
                  slot("leftIcon", h("HugeIcon", { icon: v("ZapIcon") })),
                ),
                h("MenubarMegaItem", { title: "Automations", description: "Workflows without code", href: "/automations" }),
              ),
            ),
          ),
        ),
      },
    ],
    extra: "In Astro, the Menubar root dispatches `openchange` with `{ menu }` (the open menu's index, or `null`), checkbox items `checkedchange` (`{ checked }`) and radio groups `valuechange` (`{ value }`) as DOM events.",
  },

  mockup: {
    title: "Mockup",
    summary: "Frames for showing a screenshot or demo inside a browser window, a phone, a tablet or a monitor, and a placeholder payment card.",
    examples: [
      {
        title: "Browser",
        description: "`BrowserMockup` draws a window with a toolbar; `url` sets the address it shows. Put the page inside it.",
        tree: h("BrowserMockup", { url: "butterui.cc", class: "max-w-lg" },
          h("div", { class: "grid h-40 place-items-center bg-muted/50 text-sm text-muted-foreground" }, "Your page here"),
        ),
      },
      {
        title: "Phone",
        description: "`PhoneMockup` has a tall screen with rounded corners and a camera notch. It grows to fill its container up to `max-w-xs`; set a width with `class`.",
        tree: h("PhoneMockup", { class: "w-48" },
          h("div", { class: "grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground" }, "App screen"),
        ),
      },
      {
        title: "Tablet",
        description: "`IPadMockup` frames a tablet screen in a 4 by 3 ratio.",
        tree: h("IPadMockup", { class: "max-w-md" },
          h("div", { class: "grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground" }, "Tablet screen"),
        ),
      },
      {
        title: "Computer",
        description: "`ComputerMockup` frames a widescreen monitor (16 by 9) on a stand.",
        tree: h("ComputerMockup", { class: "max-w-md" },
          h("div", { class: "grid size-full place-items-center bg-muted/50 text-sm text-muted-foreground" }, "Desktop screen"),
        ),
      },
      {
        title: "Payment card",
        description: "`CreditCardMockup` shows a placeholder card. `variant` picks credit or debit, and `lastFour`, `cardholder` and `expiry` set its details. Content you pass in replaces the default face.",
        tree: h("CreditCardMockup", { variant: "debit", lastFour: "1234", cardholder: "Ada Lovelace", expiry: "08/29" }),
      },
    ],
  },

  "navigation-menu": {
    title: "Navigation Menu",
    summary: "Site navigation whose items open panels of links.",
    examples: [
      {
        description: "An item without a panel holds a NavigationMenuLink with `variant: \"trigger\"`, styled like a trigger. `active` on a link marks the current page, and `label` names the landmark when the page has more than one navigation.",
        tree: h("NavigationMenu", { label: "Main" },
          h("NavigationMenuList", {},
            h("NavigationMenuItem", {},
              h("NavigationMenuTrigger", {}, "Getting started"),
              h("NavigationMenuContent", {},
                h("NavigationMenuLink", { href: "/docs/" }, "Introduction"),
                h("NavigationMenuLink", { href: "/docs/installation/" }, "Installation"),
              ),
            ),
            h("NavigationMenuItem", {},
              h("NavigationMenuLink", { href: "/docs/components/accordion/", variant: "trigger", active: true }, "Components"),
            ),
          ),
        ),
      },
    ],
    extra: "`align` on NavigationMenuContent lines a panel up with the start, center or end of its trigger. In Astro, the NavigationMenu root dispatches an `openchange` DOM event with `{ open, index }` in its `detail`, `index` being the open item's position, or -1 when every panel is closed.",
  },

  "number-input": {
    title: "Number Input",
    summary: "A number field with increment and decrement buttons.",
    examples: [
      {
        description: "The `value` model is a number, or `undefined` while the field is empty. Wrap it in a `Field` with a `FieldLabel` to label it.",
        tree: h("Field", {},
          h("FieldLabel", {}, "Quantity"),
          h("NumberInput", { name: "quantity", min: 1, max: 10, step: 1 }),
        ),
      },
      {
        title: "Sizes",
        description: "`size` matches Input's heights: `xs`, `sm`, `default`, `lg` or `xl`.",
        tree: h("div", { class: "flex flex-col items-start gap-3" },
          h("NumberInput", { size: "xs", "aria-label": "Extra small" }),
          h("NumberInput", { "aria-label": "Default" }),
          h("NumberInput", { size: "xl", "aria-label": "Extra large" }),
        ),
      },
    ],
  },

  pagination: {
    title: "Pagination",
    summary: "Page navigation with previous and next links and the pages around the current one.",
    examples: [
      {
        description: "With `href`, pages are links, `{page}` in it replaced by each page's number; without it they're buttons that update the `page` model. `siblings` sets how many pages show on each side of the current one before an ellipsis.",
        tree: h("Pagination", { total: 12, siblings: 1, href: "/blog?page={page}" }),
      },
      {
        title: "Buttons",
        description: "Without `href`, the pages are buttons that set the `page` model. Previous and next are disabled at either end.",
        tree: h("Pagination", { total: 8 }),
      },
      {
        title: "Sizes",
        description: "`size` takes Button's sizes: `xs`, `sm`, `default`, `lg` or `xl`.",
        tree: h("div", { class: "flex flex-col gap-4" },
          h("Pagination", { total: 5, size: "xs", href: "#{page}" }),
          h("Pagination", { total: 5, size: "lg", href: "#{page}" }),
        ),
      },
    ],
    extra: "`PaginationLink`, `PaginationPrevious`, `PaginationNext` and `PaginationEllipsis` are the pieces Pagination renders, exported for building a custom pager. The Astro version's page buttons dispatch a `pagechange` event on the nav, with `{ page }`.",
  },

  popover: {
    title: "Popover",
    summary: "Rich content in a floating panel, opened by a trigger.",
    examples: [
      {
        description: "PopoverTrigger is a button styled like Button (`variant` defaults to `outline`; `size` takes Button's sizes), so put text or an icon in it rather than another Button. Opening it moves focus into the panel. A click outside, Escape, or tabbing out closes it, and Escape returns focus to the trigger.",
        tree: h("Popover", {},
          h("PopoverTrigger", {}, "Dimensions"),
          h("PopoverContent", { side: "bottom", align: "start", label: "Dimensions" },
            h("Field", {},
              h("FieldLabel", { for: "width" }, "Width"),
              h("Input", { id: "width", placeholder: "100%" }),
            ),
          ),
        ),
      },
      {
        title: "Placement",
        description: "`side` puts the panel `top`, `right`, `bottom` or `left` of the trigger, and `align` lines it up with the trigger's `start`, `center` or `end` (start and end follow the text direction above and below). `sideOffset` sets the gap in pixels. The panel doesn't flip at the edge of the screen, so pick a side with room.",
        tree: h("div", { class: "flex flex-wrap items-center gap-3 py-24" },
          h("Popover", {},
            h("PopoverTrigger", { size: "sm" }, "Top"),
            h("PopoverContent", { side: "top", class: "w-48 text-sm" }, "Above the trigger, centred."),
          ),
          h("Popover", {},
            h("PopoverTrigger", { size: "sm" }, "Right"),
            h("PopoverContent", { side: "right", class: "w-48 text-sm" }, "To the right of the trigger."),
          ),
          h("Popover", {},
            h("PopoverTrigger", { size: "sm", variant: "ghost" }, "Bottom end"),
            h("PopoverContent", { side: "bottom", align: "end", sideOffset: 8, class: "w-48 text-sm" }, "Below, lined up with the trigger's end."),
          ),
        ),
      },
      {
        title: "Open at first",
        description: "`defaultOpen` opens it on first render when `v-model:open` isn't bound. Bind `v-model:open` (`open` and `onOpenChange` in React) to control it yourself.",
        tree: h("div", { class: "pb-28" },
          h("Popover", { defaultOpen: true },
            h("PopoverTrigger", {}, "Notes"),
            h("PopoverContent", { align: "start", label: "Notes", class: "text-sm" }, "This popover starts open."),
          ),
        ),
      },
    ],
    extra: "In Astro, where there is no `v-model`, the Popover root dispatches an `openchange` DOM event with `{ open }` in its `detail`.",
  },

  progress: {
    title: "Progress",
    summary: "Shows how far a task has progressed.",
    examples: [
      {
        description: "`value` runs from 0 to `max` (100 by default). Name the bar with `aria-label`, or point `aria-labelledby` at a visible label.",
        tree: h("div", { class: "w-full max-w-sm" }, h("Progress", { value: 60, "aria-label": "Upload progress" })),
      },
      {
        title: "Indeterminate",
        description: "Leave out `value` while the task can't say how far it is, and a short bar slides across the track. For users who prefer reduced motion, it pulses in place instead.",
        tree: h("div", { class: "w-full max-w-sm" }, h("Progress", { "aria-label": "Loading" })),
      },
      {
        title: "Sizes and variants",
        description: "`size` sets the thickness (`xs`, `sm`, `default`, `lg` or `xl`: 2 to 12 px). `variant` sets the colour: `default`, `success`, `warning`, `destructive` or `info`.",
        tree: h("div", { class: "flex w-full max-w-sm flex-col gap-4" },
          h("Progress", { value: 30, size: "xs", "aria-label": "Extra small" }),
          h("Progress", { value: 45, size: "sm", variant: "info", "aria-label": "Small" }),
          h("Progress", { value: 60, variant: "success", "aria-label": "Default" }),
          h("Progress", { value: 75, size: "lg", variant: "warning", "aria-label": "Large" }),
          h("Progress", { value: 90, size: "xl", variant: "destructive", "aria-label": "Extra large" }),
        ),
      },
    ],
  },

  radio: {
    title: "Radio Group",
    summary: "A set of native radio buttons where only one can be checked.",
    examples: [
      {
        tree: h("RadioGroup", { name: "plan", defaultValue: "pro" },
          h("div", { class: "flex items-center gap-2" },
            h("RadioGroupItem", { value: "free", id: "plan-free" }),
            h("Label", { for: "plan-free" }, "Free"),
          ),
          h("div", { class: "flex items-center gap-2" },
            h("RadioGroupItem", { value: "pro", id: "plan-pro" }),
            h("Label", { for: "plan-pro" }, "Pro"),
          ),
        ),
      },
      {
        title: "Horizontal",
        description: "`orientation=\"horizontal\"` lays the items out in a row. `size` on each item is `xs`, `sm`, `default`, `lg` or `xl`.",
        tree: h("RadioGroup", { name: "density", defaultValue: "comfortable", orientation: "horizontal", class: "gap-6" },
          h("div", { class: "flex items-center gap-2" },
            h("RadioGroupItem", { value: "compact", id: "density-compact", size: "lg" }),
            h("Label", { for: "density-compact" }, "Compact"),
          ),
          h("div", { class: "flex items-center gap-2" },
            h("RadioGroupItem", { value: "comfortable", id: "density-comfortable", size: "lg" }),
            h("Label", { for: "density-comfortable" }, "Comfortable"),
          ),
        ),
      },
    ],
  },

  rating: {
    title: "Rating",
    summary: "A read-only star rating, including partial stars.",
    examples: [
      {
        description: "Fractional values fill part of a star. Screen readers announce the `label`, or “Rated 3.5 out of 5”.",
        tree: h("Rating", { value: 3.5 }),
      },
      {
        title: "Sizes",
        description: "`size` is `xs`, `sm`, `default`, `lg` or `xl`. `max` sets the number of stars.",
        tree: h("div", { class: "flex flex-col items-center gap-3" },
          h("Rating", { value: 4, size: "xs" }),
          h("Rating", { value: 4 }),
          h("Rating", { value: 7.5, max: 10, size: "xl" }),
        ),
      },
    ],
  },

  "scroll-area": {
    title: "Scroll Area",
    summary: "A scrollable region with thin, styled scrollbars.",
    examples: [
      {
        description: "Give the area a height (or width). Its content scrolls inside it while the page stays put. `label` names it for screen readers.",
        tree: h("ScrollArea", { class: "h-56 w-48 rounded-md border px-4", label: "Releases" },
          h("ul", {},
            h("li", { class: "border-b py-2 text-sm last:border-0" }, "v1.12.0"), h("li", { class: "border-b py-2 text-sm last:border-0" }, "v1.11.0"), h("li", { class: "border-b py-2 text-sm last:border-0" }, "v1.10.0"), h("li", { class: "border-b py-2 text-sm last:border-0" }, "v1.9.0"), h("li", { class: "border-b py-2 text-sm last:border-0" }, "v1.8.0"), h("li", { class: "border-b py-2 text-sm last:border-0" }, "v1.7.0"), h("li", { class: "border-b py-2 text-sm last:border-0" }, "v1.6.0"), h("li", { class: "border-b py-2 text-sm last:border-0" }, "v1.5.0"), h("li", { class: "border-b py-2 text-sm last:border-0" }, "v1.4.0"), h("li", { class: "border-b py-2 text-sm last:border-0" }, "v1.3.0"), h("li", { class: "border-b py-2 text-sm last:border-0" }, "v1.2.0"), h("li", { class: "border-b py-2 text-sm last:border-0" }, "v1.1.0"),
          ),
        ),
      },
      {
        title: "Horizontal",
        description: "`orientation` can be `vertical`, `horizontal` or `both`.",
        tree: h("ScrollArea", { orientation: "horizontal", class: "w-full max-w-sm rounded-md border", label: "Colours" },
          h("div", { class: "flex w-max gap-3 p-4" },
            h("div", { class: "flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm" }, "Butter"), h("div", { class: "flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm" }, "Cream"), h("div", { class: "flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm" }, "Honey"), h("div", { class: "flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm" }, "Lemon"), h("div", { class: "flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm" }, "Saffron"), h("div", { class: "flex h-20 w-28 items-center justify-center rounded-md bg-muted text-sm" }, "Mustard"),
          ),
        ),
      },
    ],
  },

  select: {
    title: "Select",
    summary: "A styled native `<select>` built from option data.",
    examples: [
      {
        description: "`options` come first, then each of `groups` as an `<optgroup>`.",
        data: {
          groups: `[
  {
    label: "Fruit",
    options: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
    ],
  },
  {
    label: "Vegetables",
    options: [{ value: "carrot", label: "Carrot" }],
  },
]`,
        },
        tree: h("Select", { name: "food", placeholder: "Pick one", groups: v("groups"), class: "max-w-xs" }),
      },
      {
        title: "Sizes",
        description: "`size` matches Input's heights: `xs`, `sm`, `default`, `lg` or `xl`.",
        data: {
          options: `[
  { value: "s", label: "Small" },
  { value: "m", label: "Medium" },
  { value: "l", label: "Large" },
]`,
        },
        tree: h("div", { class: "flex w-full max-w-xs flex-col gap-3" },
          h("Select", { options: v("options"), size: "xs", placeholder: "Extra small", "aria-label": "Extra small" }),
          h("Select", { options: v("options"), placeholder: "Default", "aria-label": "Default" }),
          h("Select", { options: v("options"), size: "xl", placeholder: "Extra large", "aria-label": "Extra large" }),
        ),
      },
    ],
  },

  separator: {
    title: "Separator",
    summary: "A thin line that separates content, horizontally or vertically.",
    intro: "Separators are `decorative` by default, so screen readers skip them. Set `decorative` to `false` when the division carries meaning, and it's announced as a separator, with its `label` as its name.",
    examples: [
      {
        tree: h("div", { class: "w-full max-w-xs" },
          h("p", { class: "text-sm" }, "Butter UI"),
          h("Separator", { class: "my-4" }),
          h("p", { class: "text-sm text-muted-foreground" }, "Components for seven frameworks."),
        ),
      },
      {
        title: "Vertical",
        description: "A vertical separator stretches to the height of the flex row it sits in.",
        tree: h("div", { class: "flex items-center gap-4 text-sm" },
          h("span", {}, "Docs"),
          h("Separator", { orientation: "vertical" }),
          h("span", {}, "Blog"),
          h("Separator", { orientation: "vertical" }),
          h("span", {}, "Source"),
        ),
      },
      {
        title: "Labelled",
        description: "`label` puts text, such as \"or\", in the middle of the line.",
        tree: h("div", { class: "w-full max-w-xs" }, h("Separator", { label: "or" })),
      },
    ],
  },


  sheet: {
    title: "Sheet",
    summary: "A modal panel that slides in from an edge of the screen.",
    examples: [
      {
        description: "SheetTrigger is a button styled like Button (`variant` defaults to `outline`; `size` takes Button's sizes), so put text or an icon in it rather than another Button. The sheet works like Dialog: focus moves in and stays inside, and Escape, the overlay, the X button or anything in a SheetClose closes it. Set `duration` to change how long the slide takes, in milliseconds. It's skipped for users who prefer reduced motion.",
        tree: h("Sheet", {},
          h("SheetTrigger", {}, "Open cart"),
          h("SheetOverlay", {}),
          h("SheetContent", { side: "right" },
            h("SheetHeader", {},
              h("SheetTitle", {}, "Your cart"),
              h("SheetDescription", {}, "2 items"),
            ),
            h("SheetFooter", {},
              h("SheetClose", {}, h("Button", { variant: "outline" }, "Keep shopping")),
              h("Button", {}, "Check out"),
            ),
          ),
        ),
      },
      {
        title: "Sides and floating",
        description: "`side` slides the panel in from the `top`, `right`, `bottom` or `left`. `floating` keeps it off the screen's edges with rounded corners. Long content scrolls inside the panel, and SheetFooter stays at the bottom.",
        tree: h("div", { class: "flex flex-wrap gap-3" },
          h("Sheet", {},
            h("SheetTrigger", { size: "sm" }, "Left"),
            h("SheetOverlay", {}),
            h("SheetContent", { side: "left" },
              h("SheetHeader", {}, h("SheetTitle", {}, "Menu"), h("SheetDescription", {}, "Slides in from the left.")),
            ),
          ),
          h("Sheet", {},
            h("SheetTrigger", { size: "sm" }, "Bottom"),
            h("SheetOverlay", {}),
            h("SheetContent", { side: "bottom" },
              h("SheetHeader", {}, h("SheetTitle", {}, "Share"), h("SheetDescription", {}, "Slides up from the bottom.")),
            ),
          ),
          h("Sheet", {},
            h("SheetTrigger", { size: "sm" }, "Floating"),
            h("SheetOverlay", {}),
            h("SheetContent", { side: "right", floating: true },
              h("SheetHeader", {}, h("SheetTitle", {}, "Notifications"), h("SheetDescription", {}, "Keeps a gap from the edges.")),
            ),
          ),
        ),
      },
    ],
    extra: "`showClose: false` on SheetContent hides the X button, and `closeLabel` renames it. `defaultOpen` opens the sheet on first render when `v-model:open` isn't bound. In Astro, the Sheet root dispatches an `openchange` DOM event with `{ open }` in its `detail`.",
  },

  sidebar: {
    title: "Sidebar",
    summary: "A collapsible side panel for app navigation.",
    examples: [
      {
        description: "Give the Sidebar an `id` and point a `SidebarTrigger`'s `target` at it, so the trigger also shows whether it's open. `persist` remembers the open state under that key. Below 768px the sidebar overlays the page, takes focus when it opens, and Escape or the backdrop closes it.",
        icons: ["Home01Icon", "Settings01Icon"],
        tree: [
          h("Sidebar", { id: "app-sidebar", collapsible: "icon", persist: "app-sidebar", label: "App" },
            h("SidebarHeader", {}, "Acme Inc."),
            h("SidebarContent", {},
              h("SidebarGroup", {},
                h("SidebarGroupLabel", {}, "Application"),
                h("SidebarMenu", {},
                  h("SidebarMenuItem", {},
                    h("SidebarMenuButton", { href: "/", isActive: true }, h("HugeIcon", { icon: v("Home01Icon"), size: "sm" }), h("span", {}, "Home")),
                  ),
                  h("SidebarMenuItem", {},
                    h("SidebarMenuButton", { href: "/settings" }, h("HugeIcon", { icon: v("Settings01Icon"), size: "sm" }), h("span", {}, "Settings")),
                  ),
                ),
              ),
            ),
            h("SidebarSeparator", {}),
            h("SidebarFooter", {}, "v1.0"),
          ),
          h("SidebarTrigger", { target: "app-sidebar" }),
        ],
      },
    ],
    extra: "With `collapsible: \"icon\"` the collapsed sidebar keeps an icon rail on desktop; wrap each button's text in a `<span>` so it hides from sight but still names the button for screen readers. A sidebar collapsed to nothing is taken out of the tab order. `label` names the sidebar's landmark, and SidebarTrigger takes a `label` for its button. In Astro, where there is no `v-model`, the Sidebar dispatches an `openchange` DOM event with `{ open }` in its `detail`.",
  },

  skeleton: {
    title: "Skeleton",
    summary: "A pulsing placeholder shown while content loads.",
    examples: [
      {
        description: "Skeleton is an inline-block `<span>`, so it fits inside a paragraph or a button. Stack lines in a flex column. `shape` is `rect` (the default), `circle` or `text`. A `circle` is 40 px wide unless a class sizes it, and a `text` line is one line high and as wide as its container. A `rect` has no size of its own.",
        tree: h("div", { class: "flex w-full max-w-xs items-center gap-4" },
          h("Skeleton", { shape: "circle" }),
          h("div", { class: "flex flex-1 flex-col gap-2" },
            h("Skeleton", { shape: "text" }),
            h("Skeleton", { shape: "text", class: "w-2/3" }),
          ),
        ),
      },
      {
        title: "Card placeholder",
        description: "Classes you pass win over the shape's own size and rounding.",
        tree: h("div", { class: "flex w-full max-w-xs flex-col gap-3 rounded-lg border border-border p-4" },
          h("Skeleton", { class: "h-32 w-full" }),
          h("div", { class: "flex items-center gap-3" },
            h("Skeleton", { shape: "circle", class: "size-8" }),
            h("div", { class: "flex flex-1 flex-col gap-2" },
              h("Skeleton", { shape: "text", class: "w-1/2" }),
              h("Skeleton", { shape: "text", class: "w-1/3" }),
            ),
          ),
        ),
      },
    ],
    extra: `## Accessibility

Skeletons are hidden from screen readers. Put \`aria-busy="true"\` on the region that is loading, and remove it once the content arrives, so assistive technology knows to wait for it.

The pulse stops for users who turn on reduced motion.`,
  },

  slider: {
    title: "Slider",
    summary: "Picks a number, or a range, by dragging thumbs along a track.",
    examples: [
      {
        description: "The value is an array with one number per thumb.",
        tree: [
          h("Slider", { defaultValue: e("[50]"), max: 100, step: 1, "aria-label": "Volume" }),
          h("Slider", { defaultValue: e("[20, 80]"), name: "price", "aria-label": "Price range", thumbLabels: e('["Minimum price", "Maximum price"]') }),
        ],
      },
      {
        title: "Sizes",
        description: "`size` sets the track and thumb: `xs`, `sm`, `default`, `lg` or `xl`.",
        tree: h("div", { class: "flex w-full flex-col gap-6" },
          h("Slider", { defaultValue: e("[30]"), size: "xs", "aria-label": "Extra small" }),
          h("Slider", { defaultValue: e("[50]"), "aria-label": "Default" }),
          h("Slider", { defaultValue: e("[70]"), size: "xl", "aria-label": "Extra large" }),
        ),
      },
    ],
    extra: "`thumbLabels` names each thumb for screen readers. The Astro version's slider dispatches a `valuechange` event with `{ value }`.",
  },

  spinner: {
    title: "Spinner",
    summary: "An animated indicator for work in progress.",
    examples: [
      {
        description: "`size` takes the same names as Icon (`xs` to `2xl`) or a number of pixels, and defaults to `lg` (24 px). The spinner uses the text colour unless you set `color`. `label` is read out to screen readers but not shown, and `class` and `style` go to the spinning icon.",
        tree: [h("Spinner", {}), h("Spinner", { size: "2xl", label: "Saving", color: "tomato" })],
      },
    ],
  },

  stepper: {
    title: "Stepper",
    summary: "Shows progress through a sequence of numbered steps.",
    examples: [
      {
        description: "Put the step's number in its `StepperTrigger`, and the title and description beside it. Here the text is hidden on small screens, leaving the numbers. Steps count from 0. Bind the `step` model to render each step's content. Add `linear` to stop users clicking past the furthest step reached, and advance `step` from a Next button. A completed step shows a tick, and give each `StepperSeparator` the `step` it follows so it fills in once that step is done. `label` names the steps for screen readers (default \"Progress\").",
        tree: h("Stepper", {},
          h("StepperItem", { step: 0 },
            h("StepperTrigger", {}, "1"),
            h("div", { class: "max-sm:hidden" },
              h("StepperTitle", {}, "Account"),
              h("StepperDescription", {}, "Create your login"),
            ),
          ),
          h("StepperSeparator", { step: 0 }),
          h("StepperItem", { step: 1 },
            h("StepperTrigger", {}, "2"),
            h("div", { class: "max-sm:hidden" },
              h("StepperTitle", {}, "Profile"),
              h("StepperDescription", {}, "Tell us about you"),
            ),
          ),
          h("StepperSeparator", { step: 1 }),
          h("StepperItem", { step: 2 },
            h("StepperTrigger", {}, "3"),
            h("div", { class: "max-sm:hidden" },
              h("StepperTitle", {}, "Finish"),
              h("StepperDescription", {}, "Review and confirm"),
            ),
          ),
        ),
      },
      {
        title: "Vertical",
        description: "Set `orientation` to `vertical` to stack the steps, which suits narrow screens and longer descriptions.",
        tree: h("Stepper", { orientation: "vertical" },
          h("StepperItem", { step: 0 },
            h("StepperTrigger", {}, "1"),
            h("div", {},
              h("StepperTitle", {}, "Account"),
              h("StepperDescription", {}, "Create your login"),
            ),
          ),
          h("StepperSeparator", { step: 0 }),
          h("StepperItem", { step: 1 },
            h("StepperTrigger", {}, "2"),
            h("div", {},
              h("StepperTitle", {}, "Profile"),
              h("StepperDescription", {}, "Tell us about you"),
            ),
          ),
          h("StepperSeparator", { step: 1 }),
          h("StepperItem", { step: 2 },
            h("StepperTrigger", {}, "3"),
            h("div", {},
              h("StepperTitle", {}, "Finish"),
              h("StepperDescription", {}, "Review and confirm"),
            ),
          ),
        ),
      },
    ],
  },

  switch: {
    title: "Switch",
    summary: "A toggle between on and off, like a light switch.",
    examples: [
      {
        tree: h("div", { class: "flex items-center gap-2" },
          h("Switch", { id: "airplane", name: "airplane" }),
          h("Label", { for: "airplane" }, "Airplane mode"),
        ),
      },
      {
        title: "Sizes",
        description: "`size` is `xs`, `sm`, `default`, `lg` or `xl`. With a `name`, the switch submits \"on\" or \"off\" with a form.",
        tree: h("div", { class: "flex items-center gap-4" },
          h("Switch", { size: "xs", "aria-label": "Extra small" }),
          h("Switch", { size: "sm", "aria-label": "Small" }),
          h("Switch", { "aria-label": "Default" }),
          h("Switch", { size: "lg", "aria-label": "Large" }),
          h("Switch", { size: "xl", "aria-label": "Extra large" }),
        ),
      },
    ],
    extra: "The Astro version's switch dispatches a `checkedchange` event with `{ checked }`.",
  },

  table: {
    title: "Table",
    summary: "A data table rendered from column and row data, with optional sorting.",
    examples: [
      {
        description: "Mark a column `sortable` to let users sort by it. Each click cycles ascending, descending and back to the original order. Numeric values (currency and percent signs stripped) sort as numbers.",
        data: {
          columns: `[
  { key: "invoice", label: "Invoice" },
  { key: "status", label: "Status", sortable: true },
  { key: "amount", label: "Amount", sortable: true, class: "text-right" },
]`,
          rows: `[
  { invoice: "INV001", status: "Paid", amount: "$250.00" },
  { invoice: "INV002", status: "Pending", amount: "$150.00" },
  { invoice: "INV003", status: "Unpaid", amount: "$350.00" },
]`,
        },
        tree: h("Table", { columns: v("columns"), rows: v("rows"), rowKey: "invoice", caption: "Recent invoices" }),
      },
      {
        title: "Sizes",
        description: "`size` sets the cell padding and text size: `xs`, `sm`, `default`, `lg` or `xl`.",
        data: {
          columns: `[
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
]`,
          rows: `[
  { name: "Ada", role: "Engineer" },
  { name: "Grace", role: "Admiral" },
]`,
        },
        tree: h("div", { class: "flex w-full flex-col gap-6" },
          h("Table", { columns: v("columns"), rows: v("rows"), size: "xs" }),
          h("Table", { columns: v("columns"), rows: v("rows"), size: "default" }),
          h("Table", { columns: v("columns"), rows: v("rows"), size: "xl" }),
        ),
      },
    ],
    extra: "Customize cells with the `cell` slot (`{ row, column, value }`), heads with `head` (`{ column }`), and add a footer row with `footer` (`{ columns }`). In React and Solid these are the `renderCell`, `renderHead` and `renderFooter` props. See [slots](/docs/framework-conventions/#slots).",
  },

  tabs: {
    title: "Tabs",
    summary: "Switches between panels of content, one visible at a time.",
    examples: [
      {
        description: "Pair each `TabsTrigger` with a `TabsContent` of the same `value`. Left and Right move between tabs and select them, Home and End jump to the ends. Set `syncKey` to keep the selected tab in a URL search parameter, so it survives reloads and can be shared.",
        tree: h("Tabs", { defaultValue: "account" },
          h("TabsList", {},
            h("TabsTrigger", { value: "account" }, "Account"),
            h("TabsTrigger", { value: "password" }, "Password"),
            h("TabsTrigger", { value: "billing", disabled: true }, "Billing"),
          ),
          h("TabsContent", { value: "account" }, "Change your account details here."),
          h("TabsContent", { value: "password" }, "Change your password here."),
          h("TabsContent", { value: "billing" }, "Billing is coming soon."),
        ),
      },
      {
        title: "Line",
        description: "`variant=\"line\"` on `TabsList` underlines the selected tab instead of raising it.",
        tree: h("Tabs", { defaultValue: "overview" },
          h("TabsList", { variant: "line" },
            h("TabsTrigger", { value: "overview" }, "Overview"),
            h("TabsTrigger", { value: "activity" }, "Activity"),
            h("TabsTrigger", { value: "settings" }, "Settings"),
          ),
          h("TabsContent", { value: "overview" }, "A summary of the project."),
          h("TabsContent", { value: "activity" }, "Recent changes and comments."),
          h("TabsContent", { value: "settings" }, "Names, members and permissions."),
        ),
      },
      {
        title: "Vertical",
        description: "With `orientation=\"vertical\"` the list sits beside the panels, and Up and Down move between tabs.",
        tree: h("Tabs", { defaultValue: "general", orientation: "vertical" },
          h("TabsList", {},
            h("TabsTrigger", { value: "general" }, "General"),
            h("TabsTrigger", { value: "security" }, "Security"),
            h("TabsTrigger", { value: "notifications" }, "Notifications"),
          ),
          h("TabsContent", { value: "general" }, "Language, time zone and theme."),
          h("TabsContent", { value: "security" }, "Password and two-step sign-in."),
          h("TabsContent", { value: "notifications" }, "Email and push alerts."),
        ),
      },
    ],
  },

  "tags-input": {
    title: "Tags Input",
    summary: "A text field that turns entries into removable tags.",
    examples: [
      {
        description: "Enter, a comma or leaving the field adds a tag, and a pasted comma-separated list adds several; Backspace in the empty field removes the last one. `max` caps the number of tags. An `id` or `aria-label` goes to the text field.",
        tree: h("TagsInput", { name: "tags", defaultValue: e('["design", "ui"]'), max: 5, "aria-label": "Tags" }),
      },
      {
        title: "Sizes",
        description: "`size` matches Input's heights: `xs`, `sm`, `default`, `lg` or `xl`.",
        tree: h("div", { class: "flex w-full max-w-sm flex-col gap-3" },
          h("TagsInput", { size: "xs", defaultValue: e('["small"]'), "aria-label": "Extra small" }),
          h("TagsInput", { defaultValue: e('["default"]'), "aria-label": "Default" }),
          h("TagsInput", { size: "xl", defaultValue: e('["large"]'), "aria-label": "Extra large" }),
        ),
      },
    ],
    extra: "The Astro version works in the browser too, and dispatches a `valuechange` event with `{ value }`.",
  },

  textarea: {
    title: "Textarea",
    summary: "A styled multi-line text field.",
    examples: [
      {
        tree: h("Textarea", { name: "message", placeholder: "Type your message…", rows: 5 }),
      },
      {
        title: "Auto resize",
        description: "With `autoResize`, it grows with its content from `rows` lines up, in browsers that support CSS `field-sizing` (others keep the fixed height).",
        tree: h("Textarea", { autoResize: true, rows: 2, placeholder: "Keep typing…" }),
      },
      {
        title: "Sizes and states",
        description: "`size` matches Input's padding and text: `xs`, `sm`, `default`, `lg` or `xl`. `invalid` marks a wrong value.",
        tree: h("div", { class: "flex w-full max-w-sm flex-col gap-3" },
          h("Textarea", { size: "sm", rows: 2, placeholder: "Small" }),
          h("Textarea", { size: "lg", rows: 2, placeholder: "Large" }),
          h("Textarea", { invalid: true, rows: 2, placeholder: "Invalid" }),
        ),
      },
    ],
  },

  timeline: {
    title: "Timeline",
    summary: "A vertical list of events in time order.",
    examples: [
      {
        description: "The items are data. Mark the current one `active`, which fills its dot and sets `aria-current=\"step\"`. Give `level` to make the titles headings for screen readers.",
        data: {
          items: `[
  { title: "Order placed", time: "Dec 1", datetime: "2026-12-01" },
  { title: "Shipped", time: "Dec 3", datetime: "2026-12-03", description: "Left the warehouse", active: true },
  { title: "Delivered", description: "Expected Dec 5" },
]`,
        },
        tree: h("Timeline", { items: v("items"), level: 3 }),
      },
      {
        title: "Sizes",
        description: "`size` sets the dot, spacing and text size: `xs`, `sm`, `default`, `lg` or `xl`.",
        data: {
          items: `[
  { title: "Draft", time: "Mon" },
  { title: "Review", time: "Tue", active: true },
  { title: "Publish", time: "Wed" },
]`,
        },
        tree: h("div", { class: "grid w-full grid-cols-3 gap-6" },
          h("Timeline", { items: v("items"), size: "xs" }),
          h("Timeline", { items: v("items"), size: "default" }),
          h("Timeline", { items: v("items"), size: "xl" }),
        ),
      },
    ],
    extra: "`TimelineTitle`, `TimelineTime` and `TimelineDescription` are building blocks for Timeline's `item` slot, which receives `{ item, index }`.",
  },

  toast: {
    title: "Toast",
    summary: "Brief notifications that appear in a corner of the screen and dismiss themselves.",
    intro: "Put one `Toaster` in your layout, then call `toast()` from anywhere. `toast()` signals the Toaster through a window event, so it works from any framework's code, or none. The Astro `Toaster` works in the browser too, with no framework island: call `toast()` from `@butterui/astro/toast` in a page script, or `window.toast()` from inline code.\n\nEach toast is announced to screen readers when it appears (a destructive one interrupts, the rest wait their turn), and its timer pauses while the pointer or keyboard focus is on it. `label` names the Toaster's region and `dismissLabel` the dismiss buttons, for other languages.",
    examples: [
      {
        title: "Add the Toaster",
        previewComponent: "ToastPreview",
        tree: h("Toaster", { position: "bottom-right", max: 5 }),
      },
    ],
    extra: `## Show a toast

Import \`toast\` from your framework's package, at \`@butterui/<framework>/toast\`. It works from any code, since it signals the page's Toaster through a window event:

\`\`\`ts
import { toast } from "@butterui/react/toast";

toast("Event created");
toast({ title: "Saved", description: "Your changes are live.", duration: 6000 });
toast.success("Payment received");
toast.destructive({ title: "Upload failed", description: "The file is too large." });
toast.warning("Your trial ends tomorrow");
toast.info("A new version is available");

// With an action
toast({
  title: "Message archived",
  action: { label: "Undo", onClick: () => restore() },
});

// Loading, then success or error
toast.promise(saveSettings(), {
  loading: "Saving…",
  success: "Settings saved",
  error: (reason) => ({ title: "Couldn't save", description: String(reason) }),
});

// Dismiss early
const id = toast("Uploading…");
toast.dismiss(id);
\`\`\`

\`toast()\` returns the toast's id. A \`duration\` of \`0\` keeps the toast until it's dismissed; the default is 4000 ms.

### Toast options

| Option | Type | Description |
| --- | --- | --- |
| \`title\` | \`string\` | Bold first line. |
| \`description\` | \`string\` | Body text. Passing a string to \`toast()\` sets this. |
| \`type\` | \`"default" \\| "success" \\| "destructive" \\| "warning" \\| "info" \\| "loading"\` | The toast's tone and icon. |
| \`duration\` | \`number\` | Milliseconds before it dismisses itself; \`0\` keeps it. Default \`4000\`. |
| \`action\` | \`{ label: string; onClick: () => void }\` | A button in the toast. |`,
  },

  toggle: {
    title: "Toggle",
    summary: "A button that switches between pressed and unpressed, alone or in a group.",
    examples: [
      {
        icons: ["TextBoldIcon"],
        tree: h("Toggle", { "aria-label": "Bold" }, h("HugeIcon", { icon: v("TextBoldIcon"), size: "sm" })),
      },
      {
        title: "Group",
        description: "A `ToggleGroup` of `type=\"single\"` allows one pressed item; `\"multiple\"` allows any. Its `value` model is an array of pressed values.",
        icons: ["TextBoldIcon", "TextItalicIcon", "TextUnderlineIcon"],
        tree: h("ToggleGroup", { type: "multiple", variant: "outline", defaultValue: e('["bold"]') },
          h("ToggleGroupItem", { value: "bold", "aria-label": "Bold" }, h("HugeIcon", { icon: v("TextBoldIcon"), size: "sm" })),
          h("ToggleGroupItem", { value: "italic", "aria-label": "Italic" }, h("HugeIcon", { icon: v("TextItalicIcon"), size: "sm" })),
          h("ToggleGroupItem", { value: "underline", "aria-label": "Underline" }, h("HugeIcon", { icon: v("TextUnderlineIcon"), size: "sm" })),
        ),
      },
      {
        title: "Sizes",
        description: "`size` matches Button's heights: `xs`, `sm`, `default`, `lg` or `xl`. `default` has no border; `outline` adds one.",
        tree: [
          h("Toggle", { size: "xs", variant: "outline" }, "Extra small"),
          h("Toggle", { variant: "outline" }, "Default"),
          h("Toggle", { size: "xl", variant: "outline" }, "Extra large"),
        ],
      },
    ],
    extra: "The Astro versions work in the browser too: a Toggle dispatches a `pressedchange` event with `{ pressed }`, and a ToggleGroup a `valuechange` event with `{ value }`.",
  },

  tooltip: {
    title: "Tooltip",
    summary: "A short label that appears while the pointer or focus is on an element.",
    examples: [
      {
        description: "Wrap a button or link in TooltipTrigger. When it takes focus, the tooltip shows and describes it with `aria-describedby`. A tooltip is extra help, so an icon-only button still needs its own `aria-label`.",
        icons: ["PlusSignIcon"],
        tree: h("Tooltip", {},
          h("TooltipTrigger", {},
            h("Button", { variant: "outline", iconOnly: true, "aria-label": "Add to library" }, h("HugeIcon", { icon: v("PlusSignIcon"), size: "sm" })),
          ),
          h("TooltipContent", { side: "top" }, "Add to library"),
        ),
      },
      {
        title: "Plain text",
        description: "Set `focusable` when the trigger is text rather than a control, so keyboard users can reach it too. It gets a dotted underline and a focus ring.",
        tree: h("div", { class: "text-sm" },
          "Builds run on ",
          h("Tooltip", {},
            h("TooltipTrigger", { focusable: true }, "CI"),
            h("TooltipContent", {}, "Continuous integration"),
          ),
          " for every pull request.",
        ),
      },
      {
        title: "Placement and delay",
        description: "`side` and `align` place it like Popover, and `sideOffset` sets the gap. Longer text wraps at 20rem. `delay` on Tooltip is how long the pointer rests before it shows (300 ms by default); focus shows it at once, and Escape hides it wherever focus is.",
        tree: h("div", { class: "flex flex-wrap items-center gap-3 py-10" },
          h("Tooltip", { delay: 0 },
            h("TooltipTrigger", {}, h("Button", { variant: "outline", size: "sm" }, "No delay")),
            h("TooltipContent", { side: "bottom", align: "start" }, "Shows as soon as the pointer arrives."),
          ),
          h("Tooltip", { delay: 800 },
            h("TooltipTrigger", {}, h("Button", { variant: "outline", size: "sm" }, "Slow")),
            h("TooltipContent", { side: "right" }, "Waits 800 ms, so it stays out of the way of a passing pointer."),
          ),
        ),
      },
    ],
    extra: "In Astro, the Tooltip root dispatches an `openchange` DOM event with `{ open }` in its `detail`.",
  },

  tree: {
    title: "Tree",
    summary: "A keyboard-navigable tree view of nested items, such as a file browser.",
    examples: [
      {
        description: "Nodes are data; a node with `children` is a branch and one with `href` is a link. Every `id` must be unique. Up and Down move between visible items, Right opens a branch or steps into it, Left closes it or steps out, and Enter or Space toggles a branch or follows a link.",
        data: {
          nodes: `[
  {
    id: "src",
    label: "src",
    children: [
      { id: "components", label: "components", children: [{ id: "button", label: "Button.tsx" }] },
      { id: "main", label: "main.ts" },
    ],
  },
  { id: "readme", label: "README.md", href: "/readme" },
]`,
        },
        tree: h("Tree", { nodes: v("nodes"), label: "Files", defaultExpanded: e('["src"]') }),
      },
    ],
    extra: "Customize a row with the `node` slot, which receives `{ node, open }` (the `renderNode` prop in React and Solid). `TreeBranch` is the level the Tree renders for each set of children; you don't use it directly.",
  },

  // ---------- AI ----------

  "chain-of-thought": {
    title: "Chain of Thought",
    summary: "The steps a model took to reach its answer, behind a button.",
    examples: [
      {
        icons: ["Search01Icon"],
        description: "Put a `ChainOfThoughtStep` in for each step. `status` is `pending`, `running`, `waiting`, `complete` (the default), `error` or `cancelled`, and sets the icon. Pass your own `icon` to show the kind of step instead. A step's content shows below its text.",
        tree: h("ChainOfThought", { defaultOpen: true, class: "max-w-md" },
          h("ChainOfThoughtStep", { icon: v("Search01Icon"), label: "Searched for tide tables", description: "Found 3 pages" },
            h("div", { class: "flex flex-wrap gap-1.5" },
              h("Badge", { variant: "secondary" }, "noaa.gov"),
              h("Badge", { variant: "secondary" }, "tide-forecast.com"),
            ),
          ),
          h("ChainOfThoughtStep", { label: "Compared Saturday and Sunday" }),
          h("ChainOfThoughtStep", { status: "running", label: "Checking the wind" }),
          h("ChainOfThoughtStep", { status: "pending", label: "Pick a launch time" }),
        ),
      },
    ],
    extra: "Set `streaming` while the model is still working, and the label pulses. For one block of the model's own thinking, rather than steps, use [Reasoning](/docs/components/reasoning/). In Astro, opening and closing it sends an `openchange` DOM event with `{ open }` in its `detail`.",
  },

  chat: {
    title: "Chat",
    summary: "A conversation that scrolls, and follows new messages as they arrive.",
    examples: [
      {
        description: "Put `Message`s in it and a `PromptInput` in the `footer` slot. It fills the height of the element around it. While the reader is at the end it stays there as a reply streams in; once they scroll up it leaves them where they are, and shows a button that goes back to the newest message.",
        tree: h("div", { class: "h-96 w-full max-w-lg overflow-hidden rounded-xl border" },
          h("Chat", {},
            h("Message", { from: "user" }, h("MessageContent", {}, "What should I cook tonight? I have leeks and eggs.")),
            h("Message", {}, h("MessageContent", {},
              h("p", {}, "A leek frittata. Slice two leeks and soften them in butter for ten minutes, until they're sweet."),
              h("p", {}, "Beat six eggs with a pinch of salt, pour them over, and cook on a low heat until the edges set. Finish it under the grill for two minutes."),
            )),
            h("Message", { from: "user" }, h("MessageContent", {}, "Can I add cheese?")),
            h("Message", {}, h("MessageContent", {},
              h("p", {}, "Yes. Crumble goat's cheese on top just before it goes under the grill, or stir in a handful of grated Gruyère with the eggs."),
            )),
            slot("footer", h("PromptInput", { placeholder: "Ask a follow-up…" })),
          ),
        ),
      },
      {
        title: "Empty conversation",
        description: "Before the first message, show an `Empty` with some `Suggestions`.",
        tree: h("div", { class: "h-96 w-full max-w-lg overflow-hidden rounded-xl border" },
          h("Chat", {},
            h("Empty", {},
              h("EmptyHeader", {},
                h("EmptyTitle", {}, "What are we cooking?"),
                h("EmptyDescription", {}, "Ask about a recipe, or start with one of these."),
              ),
              h("EmptyContent", {},
                h("Suggestions", { class: "justify-center" },
                  h("Suggestion", {}, "Dinner in 20 minutes"),
                  h("Suggestion", {}, "Use up my leeks"),
                ),
              ),
            ),
            slot("footer", h("PromptInput", {})),
          ),
        ),
      },
    ],
    extra: `## Accessibility

The messages are a \`log\`, so screen readers announce new ones without moving focus. Set \`streaming\` while a reply arrives, so they wait and read it whole rather than word by word.`,
  },

  checkpoint: {
    title: "Checkpoint",
    summary: "Marks a point in a conversation that people can go back to.",
    examples: [
      {
        description: "Put it between messages, with a `CheckpointTrigger` that restores the conversation in its click handler. Without text of its own, the button says \"Restore\".",
        tree: h("Checkpoint", { label: "Before the refactor", class: "max-w-md" }, h("CheckpointTrigger", {})),
      },
      {
        title: "Custom button",
        description: "The button takes Button's `variant` and `size`.",
        tree: h("Checkpoint", { label: "Draft 2", class: "max-w-md" }, h("CheckpointTrigger", { variant: "outline", size: "sm" }, "Go back to this draft")),
      },
    ],
  },

  confirmation: {
    title: "Confirmation",
    summary: "Asks for approval before an agent does something.",
    examples: [
      {
        description: "Its content shows what's to be approved. The buttons set the `decision` model to `approved` or `rejected`, and a line that says so replaces them.",
        tree: h("Confirmation", { title: "Run this command?", description: "It installs a package in your project.", class: "max-w-md" },
          h("code", { class: "block overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs" }, "pnpm add date-fns"),
        ),
      },
      {
        title: "Destructive action",
        description: "`destructive` colours the approve button for something that can't be undone. Name the action on the button.",
        tree: h("Confirmation", { title: "Delete 14 files from the staging bucket?", approveLabel: "Delete files", approvedMessage: "Files deleted", rejectedMessage: "Files kept", destructive: true, class: "max-w-md" }),
      },
      {
        title: "Already decided",
        description: "Pass `decision` to show a request from earlier in the conversation with its outcome.",
        tree: h("Confirmation", { title: "Send the invoice to Acme?", decision: "approved", approvedMessage: "Invoice sent", class: "max-w-md" }),
      },
    ],
    extra: "After a decision, focus moves to the line that replaces the buttons, so keyboard and screen reader users keep their place. In Astro, it dispatches a `decisionchange` DOM event with `{ decision }` in its `detail`.\n\nThe buttons only record the choice. Check the approval on your server before the agent acts on it.",
  },

  context: {
    title: "Context",
    summary: "Shows how full a model's context window is.",
    examples: [
      {
        description: "Pass the tokens `used` and the `max` the model takes. Hover or focus it for the breakdown in `usage`, with costs if you have them.",
        data: {
          usage: `[
  { label: "Input", tokens: 61200, cost: 0.18 },
  { label: "Output", tokens: 8400, cost: 0.13 },
  { label: "Cached", tokens: 14400, cost: 0.004 },
]`,
        },
        tree: h("Context", { used: 84000, max: 200000, usage: v("usage"), cost: 0.314 }),
      },
      {
        title: "Nearly full",
        description: "The ring and the bar turn to the warning colour at 80%, and to the destructive one at 95%.",
        tree: h("div", { class: "flex gap-4" },
          h("Context", { used: 168000, max: 200000 }),
          h("Context", { used: 194000, max: 200000 }),
        ),
      },
    ],
    extra: "The card opens above the button by default, since it usually sits by a prompt at the bottom of the page. Set `side` and `align` to move it.",
  },

  "copy-button": {
    title: "Copy Button",
    summary: "An icon button that copies text to the clipboard.",
    examples: [
      {
        description: "Pass the `text` to copy. The icon turns to a check, and the button's name to \"Copied\", for two seconds. Terminal and StackTrace use it, and it fits in MessageActions.",
        tree: h("div", { class: "flex items-center gap-2 rounded-md border py-1 ps-3 pe-1 font-mono text-sm" },
          h("span", {}, "pnpm add @butterui/react"),
          h("CopyButton", { text: "pnpm add @butterui/react", label: "Copy command" }),
        ),
      },
    ],
    extra: "Browsers only let pages on HTTPS (or `localhost`) write to the clipboard. Where that isn't allowed, the button does nothing.",
  },

  "file-tree": {
    title: "File Tree",
    summary: "Files and folders, such as the ones an agent changed.",
    examples: [
      {
        description: "The files are data: one with `children` is a folder. `change` marks a file as `added`, `modified`, `deleted` or `renamed`. Bind the `selected` model to follow the file that's picked, and `expanded` for the open folders.",
        data: {
          files: `[
  {
    id: "src",
    label: "src",
    children: [
      {
        id: "src/routes",
        label: "routes",
        children: [
          { id: "src/routes/index.ts", label: "index.ts", change: "modified" },
          { id: "src/routes/search.ts", label: "search.ts", change: "added" },
        ],
      },
      { id: "src/legacy.ts", label: "legacy.ts", change: "deleted" },
      { id: "src/server.ts", label: "server.ts" },
    ],
  },
  { id: "package.json", label: "package.json" },
]`,
        },
        tree: h("FileTree", { files: v("files"), defaultExpanded: e('["src", "src/routes"]'), defaultSelected: "src/routes/search.ts", class: "max-w-xs" }),
      },
    ],
    extra: "It's a [Tree](/docs/components/tree/) with `selectable` set, so it has the same keyboard control. In Astro, it dispatches `selectedchange` with `{ selected }` and `expandedchange` with `{ expanded }` in the event's `detail`.",
  },

  "inline-citation": {
    title: "Inline Citation",
    summary: "Text with a badge that names its source, and a card with the details.",
    examples: [
      {
        description: "Wrap the words a source backs. The badge names the first source's site and counts the rest; hover or focus it to see each one. It's made of inline elements, so it fits in a paragraph.",
        data: {
          sources: `[
  {
    title: "Honey bees and pollination",
    url: "https://www.example.org/bees/pollination",
    description: "How a colony shares out its foraging.",
    quote: "A forager visits up to a hundred flowers on one trip.",
  },
  { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
]`,
        },
        tree: h("p", { class: "max-w-md text-sm leading-relaxed" },
          h("InlineCitation", { sources: v("sources") }, "One bee can visit a hundred flowers before it goes home."),
          "A colony makes thousands of those trips a day.",
        ),
      },
    ],
    extra: "Sources often come from a model or a web page, so only `http`, `https`, `mailto` and relative URLs become links. For a list of everything an answer used, see [Sources](/docs/components/sources/).",
  },

  message: {
    title: "Message",
    summary: "One message in a conversation, from the user, the assistant or the system.",
    examples: [
      {
        icons: ["StarIcon", "Share01Icon"],
        description: "`from` is `user`, `assistant` (the default) or `system`. The user's messages sit in a bubble at the end side. Put an Avatar in the `avatar` slot, and buttons in `MessageActions`: each `MessageAction` needs a `label`, which names it for screen readers.",
        tree: h("div", { class: "flex w-full max-w-lg flex-col gap-6" },
          h("Message", { from: "user" }, h("MessageContent", {}, "How long do I boil an egg?")),
          h("Message", {},
            slot("avatar", h("Avatar", { size: "sm" }, h("AvatarFallback", {}, "B"))),
            h("MessageContent", {}, h("p", {}, "Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled. Start timing when the egg goes into boiling water.")),
            h("MessageActions", {},
              h("CopyButton", { text: "Six minutes for a runny yolk, eight for a soft one, and eleven for hard-boiled." }),
              h("MessageAction", { label: "Save" }, h("HugeIcon", { icon: v("StarIcon") })),
              h("MessageAction", { label: "Share" }, h("HugeIcon", { icon: v("Share01Icon") })),
            ),
          ),
        ),
      },
      {
        title: "Before the reply",
        description: "`loading` shows three pulsing dots until there's text to show.",
        tree: h("div", { class: "flex w-full max-w-lg flex-col gap-6" },
          h("Message", { from: "user" }, h("MessageContent", {}, "And a duck egg?")),
          h("Message", {}, h("MessageContent", { loading: true })),
        ),
      },
    ],
    extra: "MessageContent doesn't read Markdown. Render the model's Markdown with the library you use for it, and sanitize any HTML it returns. Give MessageAction `pressed` to make it a toggle, such as for a rating.",
  },

  "model-selector": {
    title: "Model Selector",
    summary: "Picks a model from a searchable list, grouped by provider.",
    examples: [
      {
        description: "Bind the `value` model, or set `defaultValue`. Models with the same `provider` are listed together, in the order you give them.",
        data: {
          models: `[
  { value: "swift-2", label: "Swift 2", provider: "Northwind", description: "Quick answers", meta: "128K" },
  { value: "deep-2", label: "Deep 2", provider: "Northwind", description: "Long, careful work", meta: "1M" },
  { value: "atlas", label: "Atlas", provider: "Contoso", description: "Images and text", meta: "200K" },
  { value: "atlas-mini", label: "Atlas Mini", provider: "Contoso", disabled: true },
]`,
        },
        tree: h("ModelSelector", { models: v("models"), defaultValue: "swift-2" }),
      },
    ],
    extra: "It's a [Combobox](/docs/components/combobox/) in a size that fits a PromptInput's `tools` slot; there, set `side` to `\"top\"` so the list opens upwards. In Astro, it dispatches a `valuechange` DOM event with `{ value }` in its `detail`.",
  },

  plan: {
    title: "Plan",
    summary: "What an agent means to do, for people to read before it starts.",
    examples: [
      {
        description: "Put a `PlanStep` in for each step, and the buttons that accept or change the plan in the `actions` slot.",
        tree: h("Plan", { title: "Move sessions to Redis", description: "Sessions live in memory now, so a restart signs everyone out.", class: "max-w-md" },
          h("PlanStep", {}, "Add a Redis client and its settings"),
          h("PlanStep", {}, "Write sessions to both stores for a day"),
          h("PlanStep", {}, "Read from Redis, then remove the old store"),
          slot("actions",
            h("Button", { variant: "ghost", size: "sm" }, "Edit"),
            h("Button", { size: "sm" }, "Start"),
          ),
        ),
      },
      {
        title: "In progress",
        description: "Set each step's `status` as the agent works through it.",
        tree: h("Plan", { title: "Move sessions to Redis", class: "max-w-md" },
          h("PlanStep", { status: "complete" }, "Add a Redis client and its settings"),
          h("PlanStep", { status: "running" }, "Write sessions to both stores for a day"),
          h("PlanStep", {}, "Read from Redis, then remove the old store"),
        ),
      },
    ],
    extra: "Set `streaming` while the plan is still being written, and its title pulses. In Astro, opening and closing it sends an `openchange` DOM event with `{ open }` in its `detail`.",
  },

  "prompt-input": {
    title: "Prompt Input",
    summary: "The box where people write to a model, with files, tools and a send button.",
    examples: [
      {
        description: "Enter sends and Shift+Enter starts a new line. Sending emits `send` with the text, then empties the box. It grows with the text, up to a point.",
        tree: h("PromptInput", { class: "max-w-lg" }),
      },
      {
        title: "Files and tools",
        description: "`attachments` lets people add files with a button, by pasting, or by dropping them on the box; `accept` and `maxSize` limit them. Put other controls in the `tools` slot.",
        data: {
          models: `[
  { value: "swift-2", label: "Swift 2" },
  { value: "deep-2", label: "Deep 2" },
]`,
        },
        tree: h("PromptInput", { attachments: true, accept: "image/*,.pdf", maxSize: 5000000, placeholder: "Describe what to change…", class: "max-w-lg" },
          slot("tools", h("ModelSelector", { models: v("models"), defaultValue: "swift-2", side: "top" })),
        ),
      },
      {
        title: "During the reply",
        description: "Set `status` to `submitted` while the message waits for its reply, then `streaming` while the reply arrives: the send button becomes a stop button, which emits `stop`. People can write their next message meanwhile. Set it back to `ready` after.",
        tree: h("PromptInput", { status: "streaming", class: "max-w-lg" }),
      },
    ],
    extra: "The attached files are in the `files` model. They're emptied right after `send`, so read them in its handler. In Astro, the form dispatches a `send` DOM event with `{ text, files }` in its `detail`, and `stop`; set its `data-status` attribute from your script as the reply arrives.",
  },

  queue: {
    title: "Queue",
    summary: "What's lined up for an agent, such as messages waiting their turn.",
    examples: [
      {
        icons: ["Delete02Icon"],
        description: "Group `QueueItem`s in `QueueSection`s, which open and close. `status` sets an item's icon, and a finished one is struck through. Put buttons that act on an item in its `actions` slot.",
        tree: h("Queue", { label: "Work for the agent", class: "max-w-md" },
          h("QueueSection", { label: "Up next", count: 2 },
            h("QueueItem", { description: "Sent 2 minutes ago" }, "Also cover the empty state",
              slot("actions", h("Button", { variant: "ghost", size: "xs", iconOnly: true, "aria-label": "Remove" }, h("HugeIcon", { icon: v("Delete02Icon") }))),
            ),
            h("QueueItem", {}, "Then open a pull request",
              slot("actions", h("Button", { variant: "ghost", size: "xs", iconOnly: true, "aria-label": "Remove" }, h("HugeIcon", { icon: v("Delete02Icon") }))),
            ),
          ),
          h("QueueSection", { label: "Done", count: 1 },
            h("QueueItem", { status: "complete" }, "Write the search route"),
          ),
        ),
      },
    ],
    extra: "In Astro, opening and closing a section sends an `openchange` DOM event with `{ open }` in its `detail`.",
  },

  reasoning: {
    title: "Reasoning",
    summary: "A model's thinking, behind a button that says how long it took.",
    examples: [
      {
        description: "Pass the `duration` in seconds once the model is done.",
        tree: h("Reasoning", { duration: 8, class: "max-w-md" },
          h("p", {}, "The user has leeks and eggs. A frittata uses both and needs one pan. Leeks take longer than the eggs, so they go in first."),
        ),
      },
      {
        title: "While it streams",
        description: "With `streaming` set it's open and its label pulses. When you unset it, it closes by itself, unless the reader has opened or closed it.",
        tree: h("Reasoning", { streaming: true, class: "max-w-md" },
          h("p", {}, "The user has leeks and eggs. A frittata uses both and needs"),
        ),
      },
    ],
    extra: "For a list of steps with their own icons and statuses, use [Chain of Thought](/docs/components/chain-of-thought/). `label` and `streamingLabel` replace the button's text, for other languages. In Astro, opening and closing it sends an `openchange` DOM event with `{ open }` in its `detail`.",
  },

  sources: {
    title: "Sources",
    summary: "The pages an answer drew on, behind a button that counts them.",
    examples: [
      {
        description: "The sources are data. Each links to its `url` in a new tab.",
        data: {
          sources: `[
  { title: "Honey bees and pollination", url: "https://www.example.org/bees/pollination" },
  { title: "Field guide to foragers", url: "https://guides.example.com/foragers" },
  { title: "Keeping bees in a city", url: "https://example.net/city-bees" },
]`,
        },
        tree: h("Sources", { sources: v("sources"), defaultOpen: true, class: "max-w-md" }),
      },
    ],
    extra: "Sources often come from a model or a web page, so only `http`, `https`, `mailto` and relative URLs become links. To tie a source to the words it backs, use [Inline Citation](/docs/components/inline-citation/). In Astro, opening and closing it sends an `openchange` DOM event with `{ open }` in its `detail`.",
  },

  "stack-trace": {
    title: "Stack Trace",
    summary: "A JavaScript error, with its call stack laid out to read.",
    examples: [
      {
        description: "Pass an error's `stack`. It reads the format of Chrome and Node, and that of Firefox and Safari. Frames from `node_modules` and the runtime are dimmed; `hideExternal` leaves them out.",
        data: {
          trace: `[
  "TypeError: Cannot read properties of undefined (reading 'items')",
  "    at renderCart (/app/src/cart.ts:42:18)",
  "    at CartPage (/app/src/pages/cart.tsx:17:5)",
  "    at renderWithHooks (/app/node_modules/react-dom/index.js:1204:22)",
  "    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)",
].join("\\n")`,
        },
        tree: h("StackTrace", { trace: v("trace"), defaultOpen: true, class: "max-w-xl" }),
      },
      {
        title: "Links to your editor",
        description: "`fileUrl` makes a link of each frame in your own code. `{file}`, `{line}` and `{column}` are filled in, so `vscode://file/{file}:{line}:{column}` opens VS Code at the right place.",
        data: {
          trace: `[
  "RangeError: Invalid time value",
  "    at formatDate (/app/src/dates.ts:8:12)",
  "    at Invoice (/app/src/invoice.tsx:31:20)",
].join("\\n")`,
        },
        tree: h("StackTrace", { trace: v("trace"), fileUrl: "vscode://file/{file}:{line}:{column}", defaultOpen: true, class: "max-w-xl" }),
      },
    ],
  },

  subagent: {
    title: "Subagent",
    summary: "An agent that another agent handed a job to, with its own work inside.",
    examples: [
      {
        description: "Give it the agent's `name` and `task`, and set `status` as it works. Open it to see what it did: put a Tool, a Task, text or another Subagent inside. `meta` holds a short fact, such as the time taken.",
        data: { input: `JSON.stringify({ query: "focus trap" })` },
        tree: h("div", { class: "flex w-full max-w-lg flex-col gap-3" },
          h("Subagent", { name: "Researcher", task: "Find how other libraries handle focus", status: "complete", meta: "42 s", defaultOpen: true },
            h("Tool", { name: "search_docs", status: "complete", input: v("input"), output: "6 results" }),
            h("p", {}, "Most of them send focus back to the button that opened the dialog."),
          ),
          h("Subagent", { name: "Reviewer", task: "Check the change for regressions", status: "running" },
            h("p", {}, "Reading the diff."),
          ),
        ),
      },
    ],
    extra: "In Astro, opening and closing it sends an `openchange` DOM event with `{ open }` in its `detail`.",
  },

  suggestion: {
    title: "Suggestion",
    summary: "Prompts to try, as a row of buttons.",
    examples: [
      {
        description: "Put `Suggestion`s in `Suggestions`. Each is a button: send its text, or fill it into the PromptInput, in its click handler.",
        tree: h("Suggestions", { class: "max-w-md" },
          h("Suggestion", {}, "Plan a weekend in Lisbon"),
          h("Suggestion", {}, "Explain this error"),
          h("Suggestion", {}, "Write a haiku about rain"),
        ),
      },
      {
        title: "One line",
        description: "`scroll` keeps them on one line that scrolls sideways, for a narrow space.",
        tree: h("div", { class: "w-full max-w-xs" },
          h("Suggestions", { scroll: true },
            h("Suggestion", {}, "Plan a weekend in Lisbon"),
            h("Suggestion", {}, "Explain this error"),
            h("Suggestion", {}, "Write a haiku about rain"),
          ),
        ),
      },
    ],
  },

  task: {
    title: "Task",
    summary: "One job an agent works through, with its progress.",
    examples: [
      {
        description: "Put a `TaskItem` in for each thing the agent did, and name the files it touched with `TaskFile`. `status` is `pending`, `running`, `waiting`, `complete`, `error` or `cancelled`.",
        tree: h("div", { class: "flex w-full max-w-md flex-col gap-4" },
          h("Task", { title: "Find where sessions are stored", status: "complete" },
            h("TaskItem", {}, "Searched for \"session\" in 214 files"),
            h("TaskItem", {}, "Read", h("TaskFile", { name: "src/session.ts" }), "and", h("TaskFile", { name: "src/server.ts" })),
          ),
          h("Task", { title: "Add the Redis store", status: "running" },
            h("TaskItem", {}, "Writing", h("TaskFile", { name: "src/redis.ts" })),
          ),
        ),
      },
    ],
    extra: "Give TaskFile an `href` to link to the file. For a call to one tool, with what went in and came out, use [Tool](/docs/components/tool/). In Astro, opening and closing a Task sends an `openchange` DOM event with `{ open }` in its `detail`.",
  },

  terminal: {
    title: "Terminal",
    summary: "A command's output, in ANSI colour.",
    examples: [
      {
        description: "Pass the `output` as the command wrote it. ANSI text colours, bold, dim, italic and underline show, and other escape codes are dropped. The copy button copies plain text.",
        data: {
          output: `[
  "\\u001b[1mvite\\u001b[22m building for production...",
  "\\u001b[32m✓\\u001b[39m 214 modules transformed.",
  "dist/index.html   \\u001b[2m0.46 kB\\u001b[22m",
  "dist/app.js      \\u001b[36m142.10 kB\\u001b[39m",
  "\\u001b[33mwarning:\\u001b[39m 1 chunk is larger than 100 kB",
  "\\u001b[32mbuilt in 1.84s\\u001b[39m",
].join("\\n")`,
        },
        tree: h("Terminal", { title: "pnpm build", output: v("output"), class: "max-w-lg" }),
      },
      {
        title: "While it runs",
        description: "`streaming` shows a cursor after the output. The Terminal follows new output, until the reader scrolls up.",
        tree: h("Terminal", { title: "pnpm test", output: "Running 48 tests...", streaming: true, class: "max-w-lg" }),
      },
    ],
    extra: "It's dark in both themes, since terminal colours are chosen for a dark background. It shows output only, and doesn't take input.",
  },

  "test-results": {
    title: "Test Results",
    summary: "A test run: how many passed and failed, and each test by suite.",
    examples: [
      {
        description: "The suites are data. A test's `status` is `passed`, `failed`, `skipped` or `running`, its `duration` is in milliseconds, and `error` says why it failed. A suite with a failure starts open.",
        data: {
          suites: `[
  {
    name: "cart.test.ts",
    tests: [
      { name: "adds an item", status: "passed", duration: 12 },
      {
        name: "applies a discount",
        status: "failed",
        duration: 31,
        error: "Expected: 18.00\\nReceived: 20.00",
      },
      { name: "keeps the cart after a reload", status: "skipped" },
    ],
  },
  {
    name: "checkout.test.ts",
    tests: [
      { name: "charges the card once", status: "passed", duration: 840 },
      { name: "sends a receipt", status: "passed", duration: 410 },
    ],
  },
]`,
        },
        tree: h("TestResults", { suites: v("suites"), class: "max-w-lg" }),
      },
    ],
    extra: "`passedLabel`, `failedLabel`, `skippedLabel` and `runningLabel` replace the words in the summary, for other languages.",
  },

  tool: {
    title: "Tool",
    summary: "A call an agent made to a tool, with what went in and what came out.",
    examples: [
      {
        description: "`input` and `output` are text. JSON is laid out to read, so pass `JSON.stringify(value)` for an object. `status` is `pending`, `running`, `waiting`, `complete`, `error` or `cancelled`.",
        data: {
          input: `JSON.stringify({ city: "Lisbon", days: 2 })`,
          output: `JSON.stringify([
  { day: "Sat", high: 24 },
  { day: "Sun", high: 22 },
])`,
        },
        tree: h("Tool", { name: "get_forecast", status: "complete", input: v("input"), output: v("output"), defaultOpen: true, class: "max-w-lg" }),
      },
      {
        title: "Failed call",
        description: "`error` says what went wrong.",
        data: { input: `JSON.stringify({ city: "Lisbn" })` },
        tree: h("Tool", { name: "get_forecast", status: "error", input: v("input"), error: "No city called Lisbn.", defaultOpen: true, class: "max-w-lg" }),
      },
      {
        title: "Waiting for approval",
        description: "Its content shows below the input and output. Put a Confirmation there when the call needs a yes first.",
        data: { input: `JSON.stringify({ to: "team@example.com", subject: "Release notes" })` },
        tree: h("Tool", { name: "send_email", status: "waiting", input: v("input"), defaultOpen: true, class: "max-w-lg" },
          h("Confirmation", { title: "Send this email?", approveLabel: "Send" }),
        ),
      },
    ],
    extra: "`statusLabel`, `inputLabel`, `outputLabel` and `errorLabel` replace the English words. In Astro, opening and closing it sends an `openchange` DOM event with `{ open }` in its `detail`.",
  },
};
