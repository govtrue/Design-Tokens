# GovTrue User Experience Standard

**Version 1.0.0 · Maintained in GAX · Applies to new and changed experiences**

A clerk who knows one GovTrue product should be able to use another without a tour. After an interruption they should know where they were, whether their action succeeded and what remains.

Use this standard for design, implementation, writing and review, including work by coding assistants. Apply it to the touched task and its handoffs. Existing screens can migrate as they change. A package upgrade alone does not establish compliance.

## 1. Start with the job

Before building, identify the audience, permission level, task, starting state, intended result and most consequential mistake. Inspect the current route and existing components. Choose a pattern below. Reuse a familiar interaction before introducing another. Document the user need for a variation.

**Required** means a condition of accepting the affected workflow. **Default** means use the specified starting point unless the task benefits from a documented variation. A design variation cannot waive protections for access, privacy, decision integrity, accessibility or required notices.

## 2. Choose the screen pattern

| Pattern | Required order of information | Default |
| --- | --- | --- |
| Find work | Task title, relevant views, search and filters, named results and next step | Open useful work first. Place setup elsewhere unless it blocks the task. |
| Work on a record | Named return path, subject and reference, status and responsibility, next decision, evidence and history | Show the due date or blocker beside the subject. Keep uncommon details available on demand. |
| Prepare and review | Object and draft status, editable content, preview of changes and audience, explicit decision, result | Keep the editor in context. Preserve the original and identify the version being changed. |
| Set up or recover | What is missing, who can fix it, permitted remedy, route back | Ask only for information needed at this step. Let users resume safely. |

### Find work

- Use the words a caller would use, such as a street, service, person, meeting or document. Pair the subject with a short reference. Keep internal identifiers in support details.
- Distinguish ownership from work requiring action. Show the active view in text or shape and expose selection programmatically. Give counts only when supported by the relevant complete result. Unknown and zero have different meanings.
- Show active filters and a way to clear them. Distinguish a clear queue from a search with no matches. Keep large lists usable across pages. Provide a list equivalent for location work.
- Make each opener distinguishable by keyboard and accessible name. Opening a record must not silently approve, publish, start review, collect payment or send a message.

### Work on a record

- Show who acts next and why. Include the responsible role, deadline, units and time zone when relevant and known. Surface conflicts before amounts or actions. An amount due alone does not authorize collection.
- Keep one visually primary next action per decision area when a clear action exists. Put destructive alternatives apart from routine actions. Show what will change, for whom, and whether it can be undone.
- Return to the same relevant view, search, sort, page, scroll and focus. After a change, announce the result. If the record moved, explain where it went and focus a useful remaining target.
- Recheck access on return. Protect sensitive searches and drafts from shareable URLs, analytics and unrelated users or municipalities. A cross-app link carries only permitted context. The destination verifies authority and current state.

### Prepare and review

- Use persistent labels. Mark required inputs, explain errors at the field and provide a navigable summary for multiple errors. Preserve valid answers and focus the first issue or error summary.
- Distinguish private notes from messages, drafts from published content and test activity from official actions. Show affected destinations, recipients, price, timing and version before commitment. Keep independent review intact.
- Protect unsaved work on navigation. Offer save, discard or stay where supported. State what is saved, where it is visible and what remains. Prevent duplicate submissions while waiting. An ambiguous result requires verification before another consequential attempt.

### Set up or recover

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

## 5. Review the changed task

1. State the role, job, pattern and observable outcome. Identify what was simplified and what required context remains. Include before and after evidence for a changed layout, using fictional data.
2. Exercise the normal path, a restricted role and the relevant empty, loading, failure, stale, interrupted or partial states. Inspect both ends of any handoff. Verify side effects independently of labels. Keep or extend the closest meaningful regression test.
3. Check keyboard operation, focus after return, narrow and wide layouts. For layout changes use 320, 390, 768, 1280 and 1440 CSS px and actual 200% zoom. Check changed names, roles, feedback and reading order with assistive technology. Test native interactions on the relevant platform. Report gaps clearly.
4. Ask a reviewer to identify the next actor, audience and effect before a consequential choice. Hold the affected release if the change risks an unintended action, disclosure, lost work or inaccessible decision. A passing automated check verifies only what it tests.
5. Record evidence and exceptions with the change. For a variation give the reason, user impact, alternative protection, responsible owner and revisit point. Repeated exceptions belong in a GAX design review.

For a pull request use **UX task** for the role and outcome, **UX checks** for observed results and remaining gaps, and **UX differences** for simplification and any variation. A change with no visible or interaction effect may instead give **UX scope** and a specific reason. Include the same evidence in a local handoff when there is no pull request. Never include resident data, private queries, secrets or real case screenshots in review artifacts.
