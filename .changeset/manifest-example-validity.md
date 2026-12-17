---
'@slipstream-ui/core': patch
'@slipstream-ui/ai': patch
---

Fix manifest examples that failed `validate_usage` against their own specs: Button's icon-only example now carries an `aria-label`, matching its accessibility guidance, and AttachmentList's props are declared as a secondary export so `<Attachment attachment={...} />` no longer reports a missing required `attachments` prop. A new test validates every manifest example that renders its root component through `validate_usage`.
