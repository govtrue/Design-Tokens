<!-- govtrue-ux:start -->
## GovTrue User Experience Standard 1.2.0

For changes to user-facing behavior, layout, copy, shared controls or setup, read
[the local standard](../docs/govtrue-ux/STANDARD.md) before planning or editing.
Apply it to Design foundations. Preserve the repository's existing instructions.

- Name the role and task. Consult the [workspace map](../docs/govtrue-ux/WORKSPACES.md). The four patterns are optional. Keep working layouts and controls.
- Keep the GAX header shared. Use True for assistant lookups and workspace or record controls for product actions. Do not add headerActions.
- Polish typography, headings, spacing, controls and status language in place. Change a workflow only for a demonstrated need. Verify its original task still works.
- Review semantic tokens across surfaces, text sizes and states. Keep CSS and non-web values aligned. Keep component behavior with the consuming applications.
- Check relevant permissions, errors, narrow layouts, keyboard and return behavior. Include observed results and gaps in the handoff.
- Run `node docs/govtrue-ux/check.mjs` at the repository root. Include UX task, UX checks and UX differences in the PR description. Give UX scope and a reason for a non-UI change flagged by the check.

The standard is maintained in GAX. Update managed sections through its sync tool.
<!-- govtrue-ux:end -->
