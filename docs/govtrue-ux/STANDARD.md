# GovTrue User Experience Standard

**Version 1.2.0 · Maintained in GAX · Applies to new and changed experiences**

A clerk who knows one GovTrue product should be able to use another without a tour. After an interruption they should know where they were, whether their action succeeded and what remains.

Use this standard for design, implementation, writing and review, including work by coding assistants. Apply it to the touched task and its handoffs. Existing screens can migrate as they change. A package upgrade alone does not establish compliance.

## 1. Start with the job

Before building, identify the audience, permission level, task, starting state, intended result and most consequential mistake. Inspect the existing experience. Use fictional data or existing test evidence to understand how the task works.

**Preserve what works.** A functioning calendar, map, reader, form or custom workspace can already meet this standard. The four patterns are optional references. Using none, combining them or keeping a product-specific layout requires no exception.

1. **Keep the workflow.** Record what must still work, including role restrictions, specialist tools, shortcuts, order of operations, drafts and return paths. If the experience already meets the need, leave it alone.
2. **Polish in place.** Start with host fonts, heading hierarchy, spacing, button emphasis, status language and plain copy. Keep familiar labels when they already communicate the task. Preserve functional density, reader typography, resident branding and native conventions.
3. **Change structure only for a demonstrated reason.** For an existing workflow, identify an observed problem such as an unreachable action, repeated entry, missed deadline or lost context. Try the smallest fix. Separate broader redesign from visual cleanup and compare the same task before and after. Visual uniformity alone does not justify moving controls, adding steps or replacing a tool.

**Required** means a condition of accepting the affected workflow. **Default** means a starting point where a new design decision is needed. A design variation cannot waive protections for access, privacy, decision integrity, accessibility or required notices.

## 2. Borrow from four workspace patterns

Consult the [workspace map](WORKSPACES.md) for related tasks. Borrow only the parts that help. A journey may cross patterns. Keep the municipality, authorized subject, version and safe return path clear across transitions. The questions and sequences below describe information needs, not mandatory screen regions.

- **Work queue** — Which item or destination should I open?
- **Record detail** — What is true about this item and who acts next?
- **Editor and preview** — What will change, and who will see it?
- **Setup and recovery** — What is preventing progress and how do I resume?

A search field does not make an editor a queue. A recoverable field error stays in the editor. Use a separate recovery view when the task cannot safely continue.

| Pattern | Information to consider | Starting point for new work |
| --- | --- | --- |
| Work queue | Task title, relevant views, search and filters, named results and next step | Open useful work first. Place setup elsewhere unless it blocks the task. |
| Record detail | Named return path, subject and reference, status and responsibility, next decision, evidence and history | Show the due date or blocker beside the subject. Keep uncommon details available on demand. |
| Editor and preview | Object and draft status, editable content, preview of changes and audience, explicit decision, result | Keep the editor in context. Preserve the original and identify the version being changed. |
| Setup and recovery | What is missing, who can fix it, permitted remedy, route back | Ask only for information needed at this step. Let users resume safely. |

### Work queue

**Example composition.** Title and permitted create action → views with meaningful counts → search and filters → results → paging. Use Building Permits as the work-list reference. In the Licensing and Open Records concepts, align the subject and secondary reference on the left, time and responsibility or source in the middle, status and a verb at the right. Sort by the time that matters. Keep overdue work ahead of undated completed items when sorting by response target. Omit irrelevant columns.

**Variants.** A calendar or map keeps its date, location and selection when switching to an equivalent list. Home and public directories can keep native navigation and descriptive links without queue controls or counts.

- Use the words a caller would use, such as a street, service, person, meeting or document. Pair the subject with a short reference. Keep internal identifiers in support details.
- Distinguish ownership from work requiring action. Show the active view in text or shape and expose selection programmatically. Give counts only when supported by the relevant complete result. Unknown and zero have different meanings.
- Show active filters and a way to clear them. Distinguish a clear queue from a search with no matches. Keep large lists usable across pages. Provide a list equivalent for location work.
- Make each opener distinguishable by keyboard and accessible name. Opening a record must not silently approve, publish, start review, collect payment or send a message.

### Record detail

**Example composition.** Named return → subject and reference → status, responsibility, deadline and blocker → next decision → supporting documents and history. Keep the main decision visible without expanding an unrelated section.

**Reader variant.** For packets, code and archived documents, give the content the most space. Put source, version and audience near the title. Support section or page navigation, citations and a return to the exact authorized location. Keep private notes distinct. On version change, explain the difference and revalidate anchors. Never silently attach a note to a different passage. A read-only view needs no invented action.

**Other variants.** A transaction shows eligibility, hold and confirmed outcome before offering another attempt. An assistant retains the host task, names sources and uncertainty and leaves the decision to the user.

- Show who acts next and why. Include the responsible role, deadline, units and time zone when relevant and known. Surface conflicts before amounts or actions. An amount due alone does not authorize collection.
- Keep one visually primary next action per decision area when a clear action exists. Put destructive alternatives apart from routine actions. Show what will change, for whom, and whether it can be undone.
- Return to the same relevant view, search, sort, page, scroll and focus. After a change, announce the result. If the record moved, explain where it went and focus a useful remaining target.
- Recheck access on return. Protect sensitive searches and drafts from shareable URLs, analytics and unrelated users or municipalities. A cross-app link carries only permitted context. The destination verifies authority and current state.

### Editor and preview

**Example composition.** Named draft and visibility → edit on the left with a corresponding preview on the right → review changes → explicit commit → receipt. An existing sequential preview can stay sequential. A review button opens review only. When columns cannot fit, allow switching between edit and preview or stack them. Retain draft, focus and position. Invalidate stale previews when inputs change.

**Variants.** Pair Mobile app controls with the first four visible shortcuts and the separate contact link. For Notifications, distinguish channel selection from preview selection. Check full content, abbreviated alert, recipients and time before sending. Keep a website canvas, agenda order or document geometry intact. A short form can use a summary instead of a second pane. For recording and field capture, distinguish active, paused, saved on device, received and failed states where applicable.

- Use persistent labels. Mark required inputs, explain errors at the field and provide a navigable summary for multiple errors. Preserve valid answers and focus the first issue or error summary.
- Distinguish private notes from messages, drafts from published content and test activity from official actions. Show affected destinations, recipients, price, timing and version before commitment. Keep independent review intact.
- Protect unsaved work on navigation. Offer save, discard or stay where supported. State what is saved, where it is visible and what remains. Prevent duplicate submissions while waiting. An ambiguous result requires verification before another consequential attempt.

### Setup and recovery

**Example composition.** Current state → affected task → responsible role → one permitted remedy → verification → resume. Keep a single prerequisite inline if possible. For a longer setup show progress and preserve verified steps. Never describe an unreadable setting as missing. When reconnection changes the tenant or identity, recheck permission before restoring work.

| Situation | Required response |
| --- | --- |
| Loading | Identify what is loading. Avoid false empty states or success. |
| No work / no matches | Say which applies. Offer a relevant next step or clear filters. |
| Missing setup | Identify the missing prerequisite and the person or role who can fix it. Provide an authorized route or contact and a way back. |
| Restricted | Explain the permitted next step without disclosing protected records or unavailable tools. |
| Read failed or evidence expired | Mark the information unavailable or stale. Offer retry or escalation. Preserve safe work. |
| Save outcome unknown | Say the change is unconfirmed. Check authoritative status before retrying. |
| Partial success | Separate confirmed destinations from pending or failed ones. Retry only the unfinished work when safe. |

## 3. Use plain language

**Required.** Use sentence case, familiar nouns, and verbs that name the actual effect. Keep one heading for the page. Remove introductions that repeat it, captions that restate buttons, slogans and implementation details. Keep required disclosures, legal text, deadlines, privacy limits, training warnings and consequences visible. A shorter screen that conceals risk fails review.

**Default.** Use one short sentence for routine guidance. Put uncommon explanations behind a descriptive disclosure. Place help beside the decision it affects. Write the result message while designing the action.

| Avoid | Prefer when true |
| --- | --- |
| Welcome to your application management dashboard | Applications |
| Submit | Send to reviewer |
| Update successfully processed | Draft saved. The public page is unchanged. |
| An assignment may be made to the current user | Start my search |
| Payment status error | Payment unconfirmed. Check payment activity before collecting again. |
| Publication complete when only one channel succeeded | Page published. Email pending. |

**Use consistent meanings.** Draft means editable work for the stated audience. Submitted means handed off. Approved means the required decision was recorded. Published means live at a named destination. Sent means dispatched. Delivered requires delivery evidence. Waiting identifies another actor. Blocked identifies a known prerequisite. Unavailable means a read failed. Unconfirmed means a write may have succeeded. Keep distinct outcomes separate. If one authorized operation both approves and publishes, label it “Approve and publish.”

## 4. Make the interaction familiar

**Required.** Use the existing GAX frame in authenticated products that have it. Keep identity, navigation, design tokens and product authority at their existing sources. Reuse approved primitives before creating variants. Products own their data, permissions, statuses and decisions. UI visibility cannot grant permission. Keep the public experience free of staff navigation.

- Use semantic controls and headings, visible keyboard focus, meaningful accessible names, programmatic state and feedback, a logical tab order and keyboard return from dialogs. Communicate meaning beyond color. Check text and control contrast in real states.
- Support small screens, zoom, long names, errors and larger text. Wrap labels and actions instead of clipping decisions. Ordinary lists can become cards. Keep genuine grids in labelled scroll regions with key identifiers and totals available.
- Keep each audience's tools intact. Preserve maps, calendars, packet readers, document canvases and native controls. On field devices distinguish saved locally, syncing, received and failed. Preserve public accessibility and privacy. Shared language can cross surfaces without copying staff layouts.

**Visual defaults.** Use the host’s semantic tokens and 4 px spacing scale. Start with 24 px desktop and 16 px phone insets, 16 px between groups and 8 px within a group. Account for spacing already supplied by the shell. Use a 24/32 px heading on desktop, 20/28 px on phones, 16 px reading text and 14 px control text. Prefer relative type units. Aim for 44 px minimum touch targets and allow growth. Use one primary emphasis per task area. Keep the first useful row or blocking remedy visible at 390 × 844 with representative content.

### Shared staff header

A clerk switching applications should find the same controls in the same order.

- GAX owns the global bar. Keep the navigation controls, municipality, signed-in user, Log out, Help and one True button at the far right. Preserve GAX responsive behavior. Do not add product buttons, badges or shortcuts, override header styles or use the legacy `headerActions` slot.
- Route authorized assistant questions through `trueButton.onActivate`. For example, a clerk selects True to ask how many items are on the Obligations checklist. Keep the same access checks, source and municipality. If a new window is blocked, offer the lookup in context. Preserve the existing inactive state where True is unavailable.
- Put task actions such as creating a license or assigning a request beside the workspace title (`workspaceActions`) or the affected record. Keep settings in product navigation. Routine work must remain possible without asking True.
- Keep native, public, embedded and standalone experiences appropriate to their audience. Do not introduce a staff bar or assistant where none belongs.

When changing a header, check wide and narrow screens, keyboard order, long names and return focus. Verify a single True entry, authorized and unavailable states, and fallback behavior. Move any existing shortcut only after verifying the task remains reachable. Record the result in UX checks.

### Shared visual decisions

Use the existing host’s semantic tokens first. The measurements below are reference values for staff web interfaces. Preserve existing arrangements that work. Use the same design language when polishing a heading or button alone.

| Role | Source and default | When it changes |
| --- | --- | --- |
| Hierarchy | Use the host sans family, a single page heading, 15–16 px semibold subjects and 13–14 px secondary references. | Keep long legal text in the reading face. Honor native text scaling. |
| Frame and grouping | Use the shared shell, workspace and card surfaces. Group one task per surface with quiet dividers. | Public, standalone and native experiences retain their navigation. |
| Actions | Use the primary action color for one clear next decision. Place page actions at the upper right on desktop. Use outlined secondary controls and text for repeated row actions. | Keep a consequential action with the evidence needed to authorize it. A reader may need none. |
| Selection and status | Mark the current view with a visible cue such as an underline and expose selection to assistive technology. Pair explicit text with semantic status foreground and surface tokens. Use neutral for waiting, info for received, warning for attention, danger for overdue or failed and success for confirmed completion. | Deadlines and workflow stages are independent. A request can be both searching and overdue. |
| Density | Start with 60–68 px desktop rows for two lines, 44 px controls and a 24 px gap between editor and preview. Let content grow. | At narrow widths or zoom preserve reading order and equivalent access. Preserve the next step, amounts and dates. Never force a row count. |
| Interaction | Use visible focus, text for pending and invalid states and an announced result. Keep a selected view distinct from keyboard focus. | Honor reduced motion. Changes must be understandable without animation, hover or color. |

## 5. Review the changed task

1. State the role, job, what stays intact and the observable outcome. Mention a pattern only when useful. Identify what was simplified and what required context remains. Include before and after evidence for a changed layout, using fictional data.
2. Exercise the normal path, a restricted role and the relevant empty, loading, failure, stale, interrupted or partial states. Inspect both ends of any handoff. Verify side effects independently of labels. Keep or extend the closest meaningful regression test.
3. Check keyboard operation, focus after return, narrow and wide layouts. For layout changes use 320, 390, 768, 1280 and 1440 CSS px and actual 200% zoom. Check changed names, roles, feedback and reading order with assistive technology. Test native interactions on the relevant platform. Report gaps clearly.
4. Ask a reviewer to identify the next actor, audience and effect before a consequential choice. Hold the affected release if the change risks an unintended action, disclosure, lost work or inaccessible decision. A passing automated check verifies only what it tests.
5. Record evidence and exceptions with the change. Keeping an effective layout is normal. For a proposed change to how a safeguard is met, record the user need, equivalent protection, owner and revisit point. Required protections still apply. Repeated exceptions belong in a GAX design review.

For a pull request use **UX task** for the role, task and outcome, **UX checks** for observed results and remaining gaps, and **UX differences** for simplification and any variation. A change with no visible or interaction effect may instead give **UX scope** and a specific reason. Include the same evidence in a local handoff when there is no pull request. Never include resident data, private queries, secrets or real case screenshots in review artifacts.
