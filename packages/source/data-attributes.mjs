// The data attributes every component renders for styling, by component and part.
//
// This is the one list of them: `test/data-attributes.test.mjs` renders each part and checks that
// it carries what is listed here, and `tools/component-docs/generate.mjs` writes the "Data
// attributes" section of each component page from it. Add an attribute here first, then to the
// component, so the test fails until the component has it.
//
// The scheme (see docs/styling.md#data-attributes):
// - `data-slot` names the part, in kebab case, on its root element: `button`, `card-header`.
// - Props that change how a part looks are mirrored as attributes with the prop's name:
//   `data-variant`, `data-size`, `data-orientation`, `data-side`, `data-align`, …
// - `data-state` holds a part's current state: `open`/`closed`, `on`/`off`, `active`/`inactive`, …
// - Boolean flags (`data-disabled`, `data-loading`, `data-invalid`, …) are present when true and
//   absent when false, so select them with `[data-disabled]` (Tailwind: `data-disabled:`).
//
// Each attribute's `cases` are `[props, expected, parent?]`: render the part with `props` (inside
// `parent`, `[name, props]`, when given) and expect the attribute to be `expected`. `true` means
// present with any value, `null` absent.

/** @typedef {[Record<string, unknown>, string | true | null, [string, Record<string, unknown>]?]} Case */
/** @typedef {{ name: string, prop?: string, values?: string, description: string, cases: Case[] }} Attribute */
/** @typedef {{ slot: string, description?: string, props?: Record<string, unknown> }} Inner */
/** @typedef {{ slot: string, root?: false, note?: string, props?: Record<string, unknown>, attrs?: Attribute[], inner?: Inner[] }} Part */

// ---------- helpers ----------

/** An attribute that mirrors a prop of the same meaning. */
function mirror(name, prop, example, fallback, description) {
  return {
    name,
    prop,
    description: description ?? `The \`${prop}\` prop.`,
    cases: [
      [{}, fallback],
      [{ [prop]: example }, example],
    ],
  };
}

const variant = (example, fallback = "default") => mirror("data-variant", "variant", example, fallback);
const size = (example = "sm", fallback = "default") => mirror("data-size", "size", example, fallback);
const orientation = (fallback = "horizontal", example = fallback === "horizontal" ? "vertical" : "horizontal") =>
  mirror("data-orientation", "orientation", example, fallback);
const side = (fallback, example) => mirror("data-side", "side", example, fallback);
const align = (fallback, example) => mirror("data-align", "align", example, fallback);

/** A boolean flag, present while `prop` is true. */
function flag(name, prop, description) {
  return {
    name,
    prop,
    values: "present or absent",
    description: description ?? `Present when \`${prop}\` is true.`,
    cases: [
      [{}, null],
      [{ [prop]: true }, true],
    ],
  };
}

const disabled = (description = "Present when the part is disabled.") => flag("data-disabled", "disabled", description);

/** `data-state` for a part opened by a model of its own (`open`). */
const openState = (description = "Whether the part is open.") => ({
  name: "data-state",
  values: '"open" | "closed"',
  description,
  cases: [
    [{}, "closed"],
    [{ open: true }, "open"],
  ],
});

/** `data-state` for a part whose open state is internal: closed until it is used. */
const closedState = (description) => ({
  name: "data-state",
  values: '"open" | "closed"',
  description,
  cases: [[{}, "closed"]],
});

/** `data-state` for a part that follows its root's `open` model, rendered inside `root`. */
const followsOpen = (root, description = `Whether the ${root} is open.`) => ({
  name: "data-state",
  values: '"open" | "closed"',
  description,
  cases: [
    [{}, "closed", [root, {}]],
    [{}, "open", [root, { open: true }]],
  ],
});

/** Button-like parts: the `variant` and `size` they share with Button. */
const buttonLike = (variantFallback, { withDisabled = true, sizeExample = "sm" } = {}) => [
  variant(variantFallback === "ghost" ? "outline" : "ghost", variantFallback),
  size(sizeExample),
  ...(withDisabled ? [disabled()] : []),
];

/** A menu item's `data-disabled` and `data-highlighted`-free attributes, shared by every menu. */
const menuItem = () => [disabled()];

/** A checkable menu item's `data-checked`, which reads "true" or "false". */
const menuChecked = (props = {}) => ({
  name: "data-checked",
  values: '"true" | "false"',
  description: "Whether the item is checked.",
  cases: [
    [props, "false"],
    [{ ...props, checked: true }, "true"],
  ],
});

/** A radio menu item, checked when its group's value is its own. */
const menuRadioChecked = (group) => ({
  name: "data-checked",
  values: '"true" | "false"',
  description: "Whether the item is the group's selected value.",
  cases: [
    [{ value: "a" }, "false", [group, { value: "b" }]],
    [{ value: "a" }, "true", [group, { value: "a" }]],
  ],
});

const tableColumns = [{ key: "name", label: "Name" }];
const tableRows = [{ name: "Ada" }];
const treeNodes = [{ id: "a", label: "A", children: [{ id: "b", label: "B" }] }];

/** `data-status` for the AI parts that show a step's or job's progress. */
const status = (props = {}, fallback = "pending") => ({
  ...mirror("data-status", "status", "running", fallback),
  cases: [
    [props, fallback],
    [{ ...props, status: "running" }, "running"],
  ],
});

/** `data-streaming`, present while the part's `streaming` prop is true. */
const streaming = (props = {}) => ({
  ...flag("data-streaming", "streaming", "Present while `streaming` is true."),
  cases: [
    [props, null],
    [{ ...props, streaming: true }, true],
  ],
});

const citationSources = [{ title: "Docs", url: "https://example.com/docs" }];

// ---------- the list ----------

/** @type {Record<string, Record<string, Part>>} */
export const DATA_ATTRIBUTES = {
  accordion: {
    Accordion: {
      slot: "accordion",
      attrs: [
        mirror("data-type", "type", "multiple", "single"),
        disabled("Present when the whole accordion is disabled."),
      ],
    },
    AccordionItem: {
      slot: "accordion-item",
      props: { value: "a" },
      attrs: [
        {
          name: "data-state",
          values: '"open" | "closed"',
          description: "Whether the item is open.",
          cases: [
            [{ value: "a" }, "closed", ["Accordion", {}]],
            [{ value: "a" }, "open", ["Accordion", { value: ["a"] }]],
          ],
        },
        { ...disabled("Present when the item, or the whole accordion, is disabled."), cases: [[{ value: "a" }, null], [{ value: "a", disabled: true }, true]] },
      ],
    },
    AccordionTrigger: { slot: "accordion-heading", inner: [{ slot: "accordion-trigger", description: "The button inside the heading. It carries `data-state` too." }] },
    AccordionLabel: { slot: "accordion-label" },
    AccordionDescription: { slot: "accordion-description" },
    AccordionContent: { slot: "accordion-content", attrs: [{ name: "data-state", values: '"open" | "closed"', description: "Whether its item is open.", cases: [[{}, "closed"]] }] },
  },

  alert: {
    Alert: { slot: "alert", attrs: [variant("destructive")], inner: [{ slot: "alert-icon", description: "The wrapper of the `icon` slot." }] },
    AlertTitle: { slot: "alert-title" },
    AlertDescription: { slot: "alert-description" },
  },

  "alert-dialog": {
    AlertDialog: { slot: "alert-dialog", attrs: [openState("Whether the dialog is open.")] },
    AlertDialogTrigger: { slot: "alert-dialog-trigger", attrs: [followsOpen("AlertDialog", "Whether the dialog is open."), ...buttonLike("outline")] },
    AlertDialogOverlay: { slot: "alert-dialog-overlay", attrs: [followsOpen("AlertDialog", "Whether the dialog is open.")] },
    AlertDialogContent: { slot: "alert-dialog-content", attrs: [followsOpen("AlertDialog", "Whether the dialog is open.")] },
    AlertDialogHeader: { slot: "alert-dialog-header" },
    AlertDialogFooter: { slot: "alert-dialog-footer" },
    AlertDialogTitle: { slot: "alert-dialog-title" },
    AlertDialogDescription: { slot: "alert-dialog-description" },
    AlertDialogAction: { slot: "alert-dialog-action", attrs: buttonLike("default") },
    AlertDialogCancel: { slot: "alert-dialog-cancel", attrs: buttonLike("outline") },
  },

  "aspect-ratio": {
    AspectRatio: { slot: "aspect-ratio" },
  },

  avatar: {
    Avatar: { slot: "avatar", attrs: [size()] },
    AvatarImage: { slot: "avatar-image", props: { src: "a.png", alt: "Ada" } },
    AvatarFallback: { slot: "avatar-fallback" },
    AvatarGroup: { slot: "avatar-group", attrs: [size()] },
  },

  badge: {
    Badge: { slot: "badge", attrs: [variant("outline"), size(), flag("data-pill", "pill")] },
  },

  banner: {
    Banner: {
      slot: "banner",
      attrs: [variant("outline"), mirror("data-position", "position", "bottom", "static"), align("stretch", "end")],
    },
  },

  breadcrumb: {
    Breadcrumb: {
      slot: "breadcrumb",
      props: { items: [{ label: "Home", href: "/" }, { label: "Docs" }] },
      inner: [
        { slot: "breadcrumb-item", description: "Each item." },
        { slot: "breadcrumb-separator", description: "The separator before each item but the first." },
        { slot: "breadcrumb-link", description: "An item's link." },
        { slot: "breadcrumb-page", description: "The last item, the current page." },
      ],
    },
    BreadcrumbLink: { slot: "breadcrumb-link", props: { href: "/" } },
    BreadcrumbPage: { slot: "breadcrumb-page" },
    BreadcrumbEllipsis: { slot: "breadcrumb-ellipsis" },
  },

  button: {
    Button: {
      slot: "button",
      attrs: [
        variant("outline"),
        size(),
        disabled("Present when the button is disabled. A loading button is disabled too."),
        flag("data-loading", "loading"),
        flag("data-icon-only", "iconOnly"),
        flag("data-pill", "pill"),
      ],
    },
  },

  "button-group": {
    ButtonGroup: { slot: "button-group", attrs: [orientation()] },
    ButtonGroupSeparator: {
      slot: "button-group-separator",
      attrs: [
        {
          name: "data-orientation",
          prop: "orientation",
          description: "The `orientation` prop. Left out, the separator follows its group's orientation, and so has no attribute.",
          cases: [
            [{}, null],
            [{ orientation: "horizontal" }, "horizontal"],
          ],
        },
      ],
    },
    ButtonGroupText: { slot: "button-group-text", attrs: [size()] },
  },

  calendar: {
    Calendar: { slot: "calendar", attrs: [mirror("data-mode", "mode", "range", "single")] },
  },

  card: {
    Card: { slot: "card", attrs: [size()] },
    CardHeader: { slot: "card-header" },
    CardTitle: { slot: "card-title" },
    CardDescription: { slot: "card-description" },
    CardAction: { slot: "card-action" },
    CardContent: { slot: "card-content" },
    CardFooter: { slot: "card-footer" },
  },

  carousel: {
    Carousel: { slot: "carousel", attrs: [orientation()] },
    CarouselContent: { slot: "carousel-content" },
    CarouselItem: { slot: "carousel-item" },
    CarouselPrevious: { slot: "carousel-previous" },
    CarouselNext: { slot: "carousel-next" },
    CarouselDots: { slot: "carousel-dots" },
    CarouselThumbnails: { slot: "carousel-thumbnails" },
    CarouselThumbnail: {
      slot: "carousel-thumbnail",
      props: { index: 0 },
      attrs: [{ name: "data-active", values: '"true" | "false"', description: "Whether its slide is the current one.", cases: [[{ index: 1 }, "false"]] }],
    },
  },

  checkbox: {
    Checkbox: { slot: "checkbox", attrs: [size(), disabled()] },
  },

  collapsible: {
    Collapsible: { slot: "collapsible", attrs: [openState(), disabled()] },
    CollapsibleTrigger: { slot: "collapsible-trigger", attrs: [followsOpen("Collapsible", "Whether the collapsible is open."), ...buttonLike("ghost", { withDisabled: false })] },
    CollapsibleContent: { slot: "collapsible-content", attrs: [followsOpen("Collapsible", "Whether the collapsible is open.")] },
  },

  combobox: {
    Combobox: {
      slot: "combobox",
      props: { groups: [{ options: [{ value: "a", label: "A" }] }] },
      attrs: [
        { ...size(), cases: [[{ groups: [{ options: [] }] }, "default"], [{ groups: [{ options: [] }], size: "sm" }, "sm"]] },
        { ...disabled(), cases: [[{ groups: [{ options: [] }] }, null], [{ groups: [{ options: [] }], disabled: true }, true]] },
      ],
    },
    ComboboxTrigger: {
      slot: "combobox-trigger-wrapper",
      attrs: [size(), disabled()],
      inner: [{ slot: "combobox-trigger", description: "The button. It carries `data-state` (`open` or `closed`) and `data-empty` (`true` or `false`)." }],
    },
    ComboboxItem: {
      slot: "combobox-item",
      props: { value: "a", label: "A" },
      attrs: [
        { name: "data-selected", values: '"true" | "false"', description: "Whether the item is the combobox's value.", cases: [[{ value: "a", label: "A" }, "false"]] },
        { ...disabled(), cases: [[{ value: "a", label: "A" }, null], [{ value: "a", label: "A", disabled: true }, true]] },
      ],
    },
  },

  command: {
    Command: { slot: "command" },
    CommandInput: { slot: "command-input-wrapper", inner: [{ slot: "command-input", description: "The search field." }] },
    CommandList: { slot: "command-list" },
    CommandEmpty: { slot: "command-empty" },
    CommandGroup: { slot: "command-group" },
    CommandItem: {
      slot: "command-item",
      props: { value: "a" },
      attrs: [
        { name: "data-selected", values: '"true" | "false"', description: "Whether the item is the highlighted one.", cases: [[{ value: "a" }, "false"]] },
        { ...disabled(), cases: [[{ value: "a" }, null], [{ value: "a", disabled: true }, true]] },
      ],
    },
    CommandSeparator: { slot: "command-separator" },
    CommandShortcut: { slot: "command-shortcut" },
    CommandDialog: { slot: "command-dialog", attrs: [openState("Whether the dialog is open.")] },
    CommandDialogTrigger: { slot: "command-dialog-trigger", attrs: [followsOpen("CommandDialog", "Whether the dialog is open."), ...buttonLike("outline")] },
    CommandDialogOverlay: { slot: "command-dialog-overlay", attrs: [followsOpen("CommandDialog", "Whether the dialog is open.")] },
    CommandDialogContent: { slot: "command-dialog-content", attrs: [followsOpen("CommandDialog", "Whether the dialog is open.")] },
  },

  "context-menu": {
    ContextMenu: { slot: "context-menu", attrs: [closedState("Whether the menu is open.")] },
    ContextMenuTrigger: { slot: "context-menu-trigger" },
    ContextMenuContent: { slot: "context-menu-content", attrs: [closedState("Whether the menu is open.")] },
    ContextMenuItem: { slot: "context-menu-item", attrs: menuItem() },
    ContextMenuCheckboxItem: { slot: "context-menu-checkbox-item", attrs: [menuChecked(), disabled()] },
    ContextMenuRadioGroup: { slot: "context-menu-radio-group" },
    ContextMenuRadioItem: {
      slot: "context-menu-radio-item",
      props: { value: "a" },
      attrs: [menuRadioChecked("ContextMenuRadioGroup"), { ...disabled(), cases: [[{ value: "a" }, null], [{ value: "a", disabled: true }, true]] }],
    },
    ContextMenuLabel: { slot: "context-menu-label" },
    ContextMenuSeparator: { slot: "context-menu-separator" },
    ContextMenuShortcut: { slot: "context-menu-shortcut" },
    ContextMenuSub: { slot: "context-menu-sub", attrs: [{ name: "data-state", values: '"open" | "closed"', description: "Whether the submenu is open.", cases: [[{}, "closed"]] }] },
    ContextMenuSubTrigger: { slot: "context-menu-sub-trigger", attrs: [{ name: "data-state", values: '"open" | "closed"', description: "Whether its submenu is open.", cases: [[{}, "closed"]] }, disabled()] },
    ContextMenuSubContent: { slot: "context-menu-sub-content", attrs: [{ name: "data-state", values: '"open" | "closed"', description: "Whether the submenu is open.", cases: [[{}, "closed"]] }] },
  },

  dialog: {
    Dialog: { slot: "dialog", attrs: [openState("Whether the dialog is open.")] },
    DialogTrigger: { slot: "dialog-trigger", attrs: [followsOpen("Dialog"), ...buttonLike("outline")] },
    DialogOverlay: { slot: "dialog-overlay", attrs: [followsOpen("Dialog")] },
    DialogContent: { slot: "dialog-content", attrs: [followsOpen("Dialog")], inner: [{ slot: "dialog-close-button", description: "The close button in the corner." }] },
    DialogHeader: { slot: "dialog-header" },
    DialogFooter: { slot: "dialog-footer" },
    DialogTitle: { slot: "dialog-title" },
    DialogDescription: { slot: "dialog-description" },
    DialogClose: { slot: "dialog-close" },
  },

  "dropdown-menu": {
    DropdownMenu: { slot: "dropdown-menu", attrs: [openState("Whether the menu is open.")] },
    DropdownMenuTrigger: {
      slot: "dropdown-menu-trigger",
      attrs: [followsOpen("DropdownMenu", "Whether the menu is open."), ...buttonLike("outline"), flag("data-icon-only", "iconOnly")],
    },
    DropdownMenuContent: { slot: "dropdown-menu-content", attrs: [followsOpen("DropdownMenu", "Whether the menu is open."), side("bottom", "top"), align("end", "start")] },
    DropdownMenuItem: { slot: "dropdown-menu-item", attrs: menuItem() },
    DropdownMenuCheckboxItem: { slot: "dropdown-menu-checkbox-item", attrs: [menuChecked(), disabled()] },
    DropdownMenuRadioGroup: { slot: "dropdown-menu-radio-group" },
    DropdownMenuRadioItem: {
      slot: "dropdown-menu-radio-item",
      props: { value: "a" },
      attrs: [menuRadioChecked("DropdownMenuRadioGroup"), { ...disabled(), cases: [[{ value: "a" }, null], [{ value: "a", disabled: true }, true]] }],
    },
    DropdownMenuLabel: { slot: "dropdown-menu-label" },
    DropdownMenuSeparator: { slot: "dropdown-menu-separator" },
    DropdownMenuShortcut: { slot: "dropdown-menu-shortcut" },
    DropdownMenuSub: { slot: "dropdown-menu-sub", attrs: [{ name: "data-state", values: '"open" | "closed"', description: "Whether the submenu is open.", cases: [[{}, "closed"]] }] },
    DropdownMenuSubTrigger: { slot: "dropdown-menu-sub-trigger", attrs: [{ name: "data-state", values: '"open" | "closed"', description: "Whether its submenu is open.", cases: [[{}, "closed"]] }, disabled()] },
    DropdownMenuSubContent: { slot: "dropdown-menu-sub-content", attrs: [{ name: "data-state", values: '"open" | "closed"', description: "Whether the submenu is open.", cases: [[{}, "closed"]] }] },
  },

  empty: {
    Empty: { slot: "empty", attrs: [size()] },
    EmptyHeader: { slot: "empty-header" },
    EmptyMedia: {
      slot: "empty-media",
      attrs: [
        {
          ...variant("icon"),
          description: "The `variant` prop. With `icon`, the part's `data-slot` is `empty-icon` instead.",
          cases: [[{}, "default"]],
        },
      ],
    },
    EmptyTitle: { slot: "empty-title" },
    EmptyDescription: { slot: "empty-description" },
    EmptyContent: { slot: "empty-content" },
  },

  field: {
    Field: { slot: "field", attrs: [flag("data-invalid", "invalid", "Present when `invalid` is true.")] },
    FieldLabel: { slot: "field-label" },
    FieldDescription: { slot: "field-description" },
    FieldError: { slot: "field-error" },
    FieldGroup: { slot: "field-group" },
  },

  "file-upload": {
    FileUpload: { slot: "file-upload", attrs: [disabled()] },
    FileUploadDropzone: { slot: "file-upload-dropzone", attrs: [{ name: "data-drag-over", values: "present or absent", description: "Present while files are dragged over the dropzone.", cases: [[{}, null]] }] },
    FileUploadTrigger: { slot: "file-upload-trigger", attrs: buttonLike("outline", { withDisabled: false }) },
    FileUploadInput: { slot: "file-upload-input" },
    FileUploadPreview: { slot: "file-upload-preview" },
  },

  "hover-card": {
    HoverCard: { slot: "hover-card", attrs: [closedState("Whether the card is open.")] },
    HoverCardTrigger: { slot: "hover-card-trigger" },
    HoverCardContent: { slot: "hover-card-content", attrs: [closedState("Whether the card is open."), side("bottom", "top"), align("center", "start")] },
  },

  icon: {
    HugeIcon: {
      slot: "icon",
      props: { icon: [["path", { d: "M0 0h24v24H0z", key: "0" }]] },
      attrs: [
        {
          name: "data-size",
          prop: "size",
          values: '"xs" | "sm" | "md" | "lg" | "xl" | "2xl"',
          description: "The `size` prop, when it is a named size. A size in pixels sets no attribute.",
          cases: [
            [{ icon: [["path", { d: "M0 0", key: "0" }]] }, null],
            [{ icon: [["path", { d: "M0 0", key: "0" }]], size: "lg" }, "lg"],
            [{ icon: [["path", { d: "M0 0", key: "0" }]], size: 20 }, null],
          ],
        },
      ],
    },
  },

  "image-compare": {
    ImageCompare: { slot: "image-compare", props: { before: "a.png", after: "b.png" }, inner: [{ slot: "image-compare-handle", description: "The draggable handle." }] },
  },

  input: {
    Input: { slot: "input", attrs: [size()] },
  },

  "input-group": {
    InputGroup: { slot: "input-group", attrs: [mirror("data-layout", "layout", "block", "inline")] },
    InputGroupAddon: { slot: "input-group-addon", attrs: [align("inline-start", "inline-end")] },
    InputGroupButton: { slot: "input-group-button", attrs: [variant("outline", "ghost"), size("sm", "xs"), disabled(), flag("data-icon-only", "iconOnly")] },
    InputGroupText: { slot: "input-group-text" },
    InputGroupInput: { slot: "input-group-control" },
    InputGroupTextarea: { slot: "input-group-control" },
  },

  "input-otp": {
    InputOTP: {
      slot: "input-otp",
      props: { maxLength: 4 },
      attrs: [
        { ...size(), cases: [[{ maxLength: 4 }, "default"], [{ maxLength: 4, size: "sm" }, "sm"]] },
        { ...disabled(), cases: [[{ maxLength: 4 }, null], [{ maxLength: 4, disabled: true }, true]] },
        { ...flag("data-invalid", "invalid"), cases: [[{ maxLength: 4 }, null], [{ maxLength: 4, invalid: true }, true]] },
      ],
    },
    InputOTPGroup: { slot: "input-otp-group" },
    InputOTPSlot: {
      slot: "input-otp-slot",
      root: false,
      note: "The attributes are on the slot's input, inside a wrapper.",
      props: { index: 0 },
      attrs: [
        { name: "data-filled", values: "present or absent", description: "Present when the slot holds a character.", cases: [[{ index: 0 }, null]] },
        { ...flag("data-invalid", "invalid"), cases: [[{ index: 0 }, null], [{ index: 0, invalid: true }, true]] },
      ],
    },
    InputOTPSeparator: { slot: "input-otp-separator" },
  },

  kbd: {
    Kbd: { slot: "kbd", attrs: [size()] },
    KbdGroup: { slot: "kbd-group" },
  },

  label: {
    Label: { slot: "label" },
  },

  marquee: {
    Marquee: { slot: "marquee", attrs: [mirror("data-direction", "direction", "right", "left")] },
  },

  menubar: {
    Menubar: { slot: "menubar" },
    MenubarMenu: { slot: "menubar-menu" },
    MenubarTrigger: { slot: "menubar-trigger", attrs: [{ name: "data-state", values: '"open" | "closed"', description: "Whether its menu is open.", cases: [[{}, "closed"]] }] },
    MenubarContent: {
      slot: "menubar-content",
      attrs: [{ name: "data-state", values: '"open" | "closed"', description: "Whether the menu is open.", cases: [[{}, "closed"]] }, variant("mega"), align("start", "center")],
    },
    MenubarGroup: { slot: "menubar-group" },
    MenubarItem: { slot: "menubar-item", attrs: menuItem() },
    MenubarMegaItem: {
      slot: "menubar-mega-item",
      props: { title: "Docs" },
      attrs: [
        { ...variant("simple"), cases: [[{ title: "Docs" }, "default"], [{ title: "Docs", variant: "simple" }, "simple"]] },
        { ...disabled(), cases: [[{ title: "Docs" }, null], [{ title: "Docs", disabled: true }, true]] },
      ],
    },
    MenubarCheckboxItem: { slot: "menubar-checkbox-item", attrs: [menuChecked(), disabled()] },
    MenubarRadioGroup: { slot: "menubar-radio-group" },
    MenubarRadioItem: {
      slot: "menubar-radio-item",
      props: { value: "a" },
      attrs: [menuRadioChecked("MenubarRadioGroup"), { ...disabled(), cases: [[{ value: "a" }, null], [{ value: "a", disabled: true }, true]] }],
    },
    MenubarLabel: { slot: "menubar-label" },
    MenubarSeparator: { slot: "menubar-separator" },
    MenubarShortcut: { slot: "menubar-shortcut" },
    MenubarSub: { slot: "menubar-sub", attrs: [{ name: "data-state", values: '"open" | "closed"', description: "Whether the submenu is open.", cases: [[{}, "closed"]] }] },
    MenubarSubTrigger: { slot: "menubar-sub-trigger", attrs: [{ name: "data-state", values: '"open" | "closed"', description: "Whether its submenu is open.", cases: [[{}, "closed"]] }, disabled()] },
    MenubarSubContent: { slot: "menubar-sub-content", attrs: [{ name: "data-state", values: '"open" | "closed"', description: "Whether the submenu is open.", cases: [[{}, "closed"]] }] },
  },

  mockup: {
    BrowserMockup: { slot: "browser-mockup" },
    ComputerMockup: { slot: "computer-mockup" },
    CreditCardMockup: { slot: "credit-card-mockup", attrs: [variant("debit", "credit")] },
    IPadMockup: { slot: "ipad-mockup" },
    PhoneMockup: { slot: "phone-mockup" },
  },

  "navigation-menu": {
    NavigationMenu: { slot: "navigation-menu" },
    NavigationMenuList: { slot: "navigation-menu-list" },
    NavigationMenuItem: { slot: "navigation-menu-item" },
    NavigationMenuTrigger: { slot: "navigation-menu-trigger", attrs: [{ name: "data-state", values: '"open" | "closed"', description: "Whether its content is open.", cases: [[{}, "closed"]] }] },
    NavigationMenuContent: {
      slot: "navigation-menu-content",
      attrs: [{ name: "data-state", values: '"open" | "closed"', description: "Whether the content is open.", cases: [[{}, "closed"]] }, align("start", "center")],
    },
    NavigationMenuLink: {
      slot: "navigation-menu-link",
      props: { href: "/" },
      attrs: [
        { ...variant("trigger"), cases: [[{ href: "/" }, "default"], [{ href: "/", variant: "trigger" }, "trigger"]] },
        { ...flag("data-active", "active", "Present when `active` is true: the link is the current page."), cases: [[{ href: "/" }, null], [{ href: "/", active: true }, true]] },
      ],
    },
  },

  "number-input": {
    NumberInput: { slot: "number-input", attrs: [size(), disabled()] },
  },

  pagination: {
    Pagination: {
      slot: "pagination",
      props: { total: 10 },
      attrs: [{ ...size(), cases: [[{ total: 10 }, "default"], [{ total: 10, size: "sm" }, "sm"]] }],
    },
    PaginationLink: { slot: "pagination-link", attrs: [size(), { ...flag("data-icon-only", "iconOnly", "Present when `iconOnly` is true, as it is by default."), cases: [[{}, true], [{ iconOnly: false }, null]] }] },
    PaginationPrevious: { slot: "pagination-previous", attrs: [size(), disabled()] },
    PaginationNext: { slot: "pagination-next", attrs: [size(), disabled()] },
    PaginationEllipsis: { slot: "pagination-ellipsis", attrs: [size()] },
  },

  popover: {
    Popover: { slot: "popover", attrs: [openState("Whether the popover is open.")] },
    PopoverTrigger: { slot: "popover-trigger", attrs: [followsOpen("Popover"), ...buttonLike("outline")] },
    PopoverContent: { slot: "popover-content", attrs: [followsOpen("Popover"), side("bottom", "top"), align("center", "start")] },
  },

  progress: {
    Progress: {
      slot: "progress",
      attrs: [
        variant("success"),
        size(),
        {
          name: "data-state",
          values: '"loading" | "indeterminate" | "complete"',
          description: "`indeterminate` without a `value`, `complete` once `value` reaches `max`, `loading` in between.",
          cases: [
            [{}, "indeterminate"],
            [{ value: 40 }, "loading"],
            [{ value: 100 }, "complete"],
          ],
        },
      ],
      inner: [{ slot: "progress-indicator", description: "The filled bar." }],
    },
  },

  radio: {
    RadioGroup: {
      slot: "radio-group",
      props: { name: "plan" },
      attrs: [
        { ...orientation("vertical"), cases: [[{ name: "plan" }, "vertical"], [{ name: "plan", orientation: "horizontal" }, "horizontal"]] },
        { ...disabled("Present when the whole group is disabled."), cases: [[{ name: "plan" }, null], [{ name: "plan", disabled: true }, true]] },
      ],
    },
    RadioGroupItem: {
      slot: "radio-group-item",
      props: { value: "a" },
      attrs: [
        { ...size(), cases: [[{ value: "a" }, "default"], [{ value: "a", size: "sm" }, "sm"]] },
        { ...disabled(), cases: [[{ value: "a" }, null], [{ value: "a", disabled: true }, true]] },
      ],
    },
  },

  rating: {
    Rating: { slot: "rating", props: { value: 3 }, attrs: [{ ...size(), cases: [[{ value: 3 }, "default"], [{ value: 3, size: "sm" }, "sm"]] }] },
  },

  "scroll-area": {
    ScrollArea: { slot: "scroll-area", attrs: [orientation("vertical", "horizontal")] },
  },

  select: {
    Select: { slot: "select", attrs: [size()] },
  },

  separator: {
    Separator: { slot: "separator", attrs: [orientation()] },
  },

  sheet: {
    Sheet: { slot: "sheet", attrs: [openState("Whether the sheet is open.")] },
    SheetTrigger: { slot: "sheet-trigger", attrs: [followsOpen("Sheet"), ...buttonLike("outline")] },
    SheetOverlay: { slot: "sheet-overlay", attrs: [followsOpen("Sheet")] },
    SheetContent: { slot: "sheet-content", attrs: [followsOpen("Sheet"), side("right", "left")], inner: [{ slot: "sheet-close-button", description: "The close button in the corner." }] },
    SheetHeader: { slot: "sheet-header" },
    SheetFooter: { slot: "sheet-footer" },
    SheetTitle: { slot: "sheet-title" },
    SheetDescription: { slot: "sheet-description" },
    SheetClose: { slot: "sheet-close" },
  },

  sidebar: {
    Sidebar: {
      slot: "sidebar",
      attrs: [
        side("left", "right"),
        {
          name: "data-state",
          values: '"open" | "closed"',
          description: "Whether the sidebar is open (expanded).",
          cases: [
            [{}, "open"],
            [{ open: false }, "closed"],
          ],
        },
      ],
    },
    SidebarTrigger: { slot: "sidebar-trigger" },
    SidebarHeader: { slot: "sidebar-header" },
    SidebarContent: { slot: "sidebar-content" },
    SidebarFooter: { slot: "sidebar-footer" },
    SidebarGroup: { slot: "sidebar-group" },
    SidebarGroupLabel: { slot: "sidebar-group-label" },
    SidebarMenu: { slot: "sidebar-menu" },
    SidebarMenuItem: { slot: "sidebar-menu-item" },
    SidebarMenuButton: {
      slot: "sidebar-menu-button",
      attrs: [
        {
          name: "data-active",
          prop: "isActive",
          values: '"true" | "false"',
          description: "The `isActive` prop: whether the button is the current page.",
          cases: [
            [{}, "false"],
            [{ isActive: true }, "true"],
          ],
        },
      ],
    },
    SidebarSeparator: { slot: "sidebar-separator" },
  },

  skeleton: {
    Skeleton: { slot: "skeleton", attrs: [mirror("data-shape", "shape", "circle", "rect")] },
  },

  slider: {
    Slider: { slot: "slider", attrs: [orientation(), size(), disabled()], inner: [{ slot: "slider-track", description: "The track." }, { slot: "slider-range", description: "The filled part of the track." }, { slot: "slider-thumb", description: "Each thumb." }] },
  },

  spinner: {
    Spinner: {
      slot: "spinner",
      attrs: [
        {
          ...size("sm", "lg"),
          values: '"xs" | "sm" | "md" | "lg" | "xl" | "2xl"',
          description: "The `size` prop, when it is a named size. A size in pixels sets no attribute.",
          cases: [
            [{}, "lg"],
            [{ size: "sm" }, "sm"],
            [{ size: 20 }, null],
          ],
        },
      ],
    },
  },

  stepper: {
    Stepper: { slot: "stepper", attrs: [orientation()] },
    StepperItem: {
      slot: "stepper-item",
      props: { step: 1 },
      attrs: [
        {
          name: "data-state",
          values: '"completed" | "active" | "upcoming"',
          description: "Where the step is relative to the stepper's active step.",
          cases: [
            [{ step: 1 }, "upcoming"],
            [{ step: 0 }, "active", ["Stepper", {}]],
          ],
        },
      ],
    },
    StepperTrigger: { slot: "stepper-trigger" },
    StepperTitle: { slot: "stepper-title" },
    StepperDescription: { slot: "stepper-description" },
    StepperSeparator: { slot: "stepper-separator", attrs: [{ name: "data-state", values: '"completed" | "active" | "upcoming"', description: "The state of its step.", cases: [[{}, "upcoming"]] }] },
  },

  switch: {
    Switch: {
      slot: "switch",
      attrs: [
        {
          name: "data-state",
          values: '"checked" | "unchecked"',
          description: "Whether the switch is on.",
          cases: [
            [{}, "unchecked"],
            [{ checked: true }, "checked"],
          ],
        },
        size(),
        disabled(),
      ],
      inner: [{ slot: "switch-thumb", description: "The thumb. It carries `data-state` too." }],
    },
  },

  table: {
    Table: {
      slot: "table",
      props: { columns: tableColumns, rows: tableRows },
      attrs: [{ ...size(), cases: [[{ columns: tableColumns, rows: tableRows }, "default"], [{ columns: tableColumns, rows: tableRows, size: "sm" }, "sm"]] }],
    },
  },

  tabs: {
    Tabs: { slot: "tabs", attrs: [orientation()] },
    TabsList: { slot: "tabs-list", attrs: [variant("line"), { name: "data-orientation", values: '"horizontal" | "vertical"', description: "Its tabs' orientation.", cases: [[{}, "horizontal"]] }] },
    TabsTrigger: {
      slot: "tabs-trigger",
      props: { value: "a" },
      attrs: [
        {
          name: "data-state",
          values: '"active" | "inactive"',
          description: "Whether the tab is selected.",
          cases: [
            [{ value: "a" }, "inactive", ["Tabs", { value: "b" }]],
            [{ value: "a" }, "active", ["Tabs", { value: "a" }]],
          ],
        },
        { ...disabled(), cases: [[{ value: "a" }, null], [{ value: "a", disabled: true }, true]] },
      ],
    },
    TabsContent: {
      slot: "tabs-content",
      props: { value: "a" },
      attrs: [
        {
          name: "data-state",
          values: '"active" | "inactive"',
          description: "Whether its tab is selected.",
          cases: [
            [{ value: "a" }, "inactive", ["Tabs", { value: "b" }]],
            [{ value: "a" }, "active", ["Tabs", { value: "a" }]],
          ],
        },
      ],
    },
  },

  "tags-input": {
    TagsInput: { slot: "tags-input", attrs: [size(), disabled()] },
  },

  textarea: {
    Textarea: { slot: "textarea", attrs: [size(), flag("data-invalid", "invalid")] },
  },

  timeline: {
    Timeline: {
      slot: "timeline",
      props: { items: [{ title: "Shipped" }] },
      attrs: [{ ...size(), cases: [[{ items: [] }, "default"], [{ items: [], size: "sm" }, "sm"]] }],
      inner: [
        { slot: "timeline-item", description: "Each item. An active item has `data-active`." },
        { slot: "timeline-dot", description: "An item's dot." },
      ],
    },
    TimelineTitle: { slot: "timeline-title" },
    TimelineTime: { slot: "timeline-time" },
    TimelineDescription: { slot: "timeline-description" },
  },

  toast: {
    Toaster: { slot: "toaster", attrs: [mirror("data-position", "position", "top-center", "bottom-right")] },
  },

  toggle: {
    Toggle: {
      slot: "toggle",
      attrs: [
        {
          name: "data-state",
          values: '"on" | "off"',
          description: "Whether the toggle is pressed.",
          cases: [
            [{}, "off"],
            [{ pressed: true }, "on"],
          ],
        },
        variant("outline"),
        size(),
        disabled(),
      ],
    },
    ToggleGroup: {
      slot: "toggle-group",
      root: false,
      note: "The group sits inside a `display: contents` wrapper, which takes the attributes you pass.",
      attrs: [mirror("data-type", "type", "multiple", "single"), orientation(), variant("outline"), size(), disabled("Present when the whole group is disabled.")],
    },
    ToggleGroupItem: {
      slot: "toggle-group-item",
      props: { value: "a" },
      attrs: [
        {
          name: "data-state",
          values: '"on" | "off"',
          description: "Whether the item is pressed.",
          cases: [
            [{ value: "a" }, "off", ["ToggleGroup", { value: "b" }]],
            [{ value: "a" }, "on", ["ToggleGroup", { value: "a" }]],
          ],
        },
        {
          name: "data-variant",
          prop: "variant",
          description: "The `variant` prop, or its group's.",
          cases: [
            [{ value: "a" }, "default"],
            [{ value: "a", variant: "outline" }, "outline"],
            [{ value: "a" }, "outline", ["ToggleGroup", { variant: "outline" }]],
          ],
        },
        {
          name: "data-size",
          prop: "size",
          description: "The `size` prop, or its group's.",
          cases: [
            [{ value: "a" }, "default"],
            [{ value: "a", size: "sm" }, "sm"],
            [{ value: "a" }, "lg", ["ToggleGroup", { size: "lg" }]],
          ],
        },
        {
          ...disabled("Present when the item, or its whole group, is disabled."),
          cases: [
            [{ value: "a" }, null],
            [{ value: "a", disabled: true }, true],
            [{ value: "a" }, true, ["ToggleGroup", { disabled: true }]],
          ],
        },
      ],
    },
  },

  "chain-of-thought": {
    ChainOfThought: { slot: "chain-of-thought", attrs: [streaming()] },
    ChainOfThoughtStep: { slot: "chain-of-thought-step", props: { label: "Search" }, attrs: [status({ label: "Search" }, "complete")] },
  },

  chat: {
    Chat: {
      slot: "chat",
      attrs: [
        streaming(),
        { name: "data-at-end", values: '"true" | "false"', description: "Whether the conversation is scrolled to its newest message.", cases: [[{}, "true"]] },
      ],
      inner: [
        { slot: "chat-header", description: "The header slot's wrapper." },
        { slot: "chat-viewport", description: "The scrolling area." },
        { slot: "chat-messages", description: "The list of messages." },
        { slot: "chat-scroll-button", description: "The button that scrolls to the newest message." },
        { slot: "chat-footer", description: "The footer slot's wrapper." },
      ],
    },
  },

  checkpoint: {
    Checkpoint: { slot: "checkpoint" },
    CheckpointTrigger: { slot: "checkpoint-trigger", attrs: [variant("outline", "ghost"), size("sm", "xs"), disabled()] },
  },

  confirmation: {
    Confirmation: {
      slot: "confirmation",
      props: { title: "Delete the file?" },
      attrs: [
        { name: "data-decision", prop: "decision", description: "The decision so far.", cases: [[{ title: "Delete the file?" }, "pending"], [{ title: "Delete the file?", decision: "approved" }, "approved"]] },
        { ...flag("data-destructive", "destructive"), cases: [[{ title: "Delete the file?" }, null], [{ title: "Delete the file?", destructive: true }, true]] },
        { ...disabled(), cases: [[{ title: "Delete the file?" }, null], [{ title: "Delete the file?", disabled: true }, true]] },
      ],
      inner: [
        { slot: "confirmation-title", description: "The title." },
        { slot: "confirmation-actions", description: "The approve and reject buttons." },
        { slot: "confirmation-result", description: "The message shown once decided." },
      ],
    },
  },

  context: {
    Context: { slot: "context", props: { used: 10, max: 100 } },
  },

  "copy-button": {
    CopyButton: {
      slot: "copy-button",
      props: { text: "npm i" },
      attrs: [
        { ...variant("outline", "ghost"), cases: [[{ text: "npm i" }, "ghost"], [{ text: "npm i", variant: "outline" }, "outline"]] },
        { ...size("sm", "xs"), cases: [[{ text: "npm i" }, "xs"], [{ text: "npm i", size: "sm" }, "sm"]] },
        { name: "data-copied", values: '"true" | "false"', description: "Whether the text was just copied.", cases: [[{ text: "npm i" }, "false"]] },
      ],
    },
  },

  "file-tree": {
    FileTree: { slot: "file-tree", props: { files: [{ name: "a.ts", path: "a.ts" }] } },
  },

  "inline-citation": {
    InlineCitation: {
      slot: "inline-citation",
      props: { sources: citationSources },
      inner: [
        { slot: "inline-citation-text", description: "The cited text." },
        { slot: "inline-citation-badge", description: "The badge that opens the sources." },
        { slot: "inline-citation-source", description: "Each source in the card." },
      ],
    },
  },

  message: {
    Message: { slot: "message", attrs: [mirror("data-from", "from", "user", "assistant")], inner: [{ slot: "message-avatar", description: "The avatar slot's wrapper." }] },
    MessageContent: { slot: "message-content", attrs: [flag("data-loading", "loading")] },
    MessageActions: { slot: "message-actions" },
    MessageAction: {
      slot: "message-action",
      props: { label: "Copy" },
      attrs: [
        {
          name: "data-state",
          prop: "pressed",
          values: '"on" | "off"',
          description: "Whether the action is pressed. Left out without a `pressed` prop.",
          cases: [
            [{ label: "Copy" }, null],
            [{ label: "Copy", pressed: true }, "on"],
            [{ label: "Copy", pressed: false }, "off"],
          ],
        },
        { ...disabled(), cases: [[{ label: "Copy" }, null], [{ label: "Copy", disabled: true }, true]] },
      ],
    },
  },

  "model-selector": {
    ModelSelector: {
      slot: "model-selector",
      props: { models: [{ value: "a", label: "A" }] },
      attrs: [
        { ...size("default", "sm"), cases: [[{ models: [] }, "sm"], [{ models: [], size: "default" }, "default"]] },
        { ...disabled(), cases: [[{ models: [] }, null], [{ models: [], disabled: true }, true]] },
      ],
    },
  },

  plan: {
    Plan: { slot: "plan", props: { title: "Plan" }, attrs: [streaming({ title: "Plan" })] },
    PlanStep: { slot: "plan-step", attrs: [status()] },
  },

  "prompt-input": {
    PromptInput: {
      slot: "prompt-input",
      attrs: [{ ...mirror("data-status", "status", "streaming", "ready") }, disabled()],
      inner: [
        { slot: "prompt-input-field", description: "The text field." },
        { slot: "prompt-input-tools", description: "The row of buttons under the field." },
        { slot: "prompt-input-send", description: "The send button." },
        { slot: "prompt-input-stop", description: "The stop button, shown while streaming." },
      ],
    },
  },

  queue: {
    Queue: { slot: "queue" },
    QueueSection: { slot: "queue-section", props: { label: "Next" } },
    QueueItem: { slot: "queue-item", attrs: [status()] },
  },

  reasoning: {
    Reasoning: { slot: "reasoning", attrs: [streaming()], inner: [{ slot: "reasoning-text", description: "The reasoning text." }] },
  },

  sources: {
    Sources: { slot: "sources", props: { sources: citationSources }, inner: [{ slot: "sources-list", description: "The list." }, { slot: "source", description: "Each source." }] },
  },

  "stack-trace": {
    StackTrace: {
      slot: "stack-trace",
      props: { trace: "Error: failed\n    at run (app.js:1:1)" },
      inner: [{ slot: "stack-trace-frames", description: "The list of frames. A frame from a dependency has `data-external`." }],
    },
  },

  subagent: {
    Subagent: { slot: "subagent", props: { name: "Researcher" }, attrs: [status({ name: "Researcher" })] },
  },

  suggestion: {
    Suggestions: { slot: "suggestions", attrs: [flag("data-scroll", "scroll", "Present when `scroll` is true: the suggestions scroll in one row.")] },
    Suggestion: { slot: "suggestion", attrs: [variant("ghost", "outline"), size("xs", "sm"), disabled()] },
  },

  task: {
    Task: { slot: "task", props: { title: "Build" }, attrs: [status({ title: "Build" })] },
    TaskItem: { slot: "task-item" },
    TaskFile: { slot: "task-file", props: { name: "app.ts" } },
  },

  terminal: {
    Terminal: { slot: "terminal", props: { output: "ok" }, attrs: [streaming({ output: "ok" })], inner: [{ slot: "terminal-viewport", description: "The scrolling output." }] },
  },

  "test-results": {
    TestResults: {
      slot: "test-results",
      props: { suites: [{ name: "unit", tests: [{ name: "adds", status: "passed" }] }] },
      inner: [
        { slot: "test-suite", description: "Each suite, with `data-status` (`passed`, `failed`, `skipped` or `running`)." },
        { slot: "test-case", description: "Each test, with `data-status` too." },
      ],
    },
  },

  tool: {
    Tool: { slot: "tool", props: { name: "search" }, attrs: [status({ name: "search" })] },
  },

  tooltip: {
    Tooltip: { slot: "tooltip", attrs: [closedState("Whether the tooltip is open.")] },
    TooltipTrigger: { slot: "tooltip-trigger" },
    TooltipContent: { slot: "tooltip-content", attrs: [closedState("Whether the tooltip is open."), side("top", "bottom"), align("center", "start")] },
  },

  tree: {
    Tree: {
      slot: "tree",
      props: { nodes: treeNodes },
      inner: [
        { slot: "tree-item", description: "Each node. A branch carries `data-state` (`open` or `closed`)." },
        { slot: "tree-row", description: "A node's row." },
      ],
    },
    TreeBranch: { slot: "tree-root", props: { nodes: treeNodes, level: 1 } },
  },
};

/** Every part, flattened, with its component's directory. */
export function allParts() {
  return Object.entries(DATA_ATTRIBUTES).flatMap(([dir, parts]) => Object.entries(parts).map(([name, part]) => ({ dir, name, ...part })));
}
