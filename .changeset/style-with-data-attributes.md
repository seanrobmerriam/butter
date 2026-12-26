---
"@butterui/react": minor
---

Every component part now carries data attributes for styling. Each part has a `data-slot` on its root (Button, Badge, Alert, Label, Kbd, Separator, Progress, Spinner, Table and the other parts that had none now get one), props that change a part's look are mirrored as `data-variant`, `data-size`, `data-orientation`, `data-side` and `data-align`, and flags such as `data-disabled`, `data-loading` and `data-invalid` are present when true. Each component page lists its attributes, and the styling guide shows how to select them. ButtonGroupSeparator without an `orientation` now follows only its own ButtonGroup's orientation, not any vertical ancestor's.
