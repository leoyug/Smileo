---
title: "Wispora"
description: "A personal visual inspiration library"
projectType: "Chrome / Edge browser extension"
role: "Product design, UI design, design system and development"
tools: "Figma, Codex, Cursor"
period: "2026–Present"
downloadLabel: "Download Wispora v0.8.0 for Chrome / Edge"
---
## Keep useful references close at hand

Wispora is the personal reference library I built for my design and development work. I can save websites, articles, and authors I want to follow, then find them again through covers, tags, or saved article text. The collection lives in the current browser and does not require an account.

I worked on the product concept, interaction and visual design, brand, and design system, and used Codex and Cursor to help turn the design into a working browser extension.

## How do I put saved references back to work

I often come across something I want to use later: a well-typeset website or an article that explains a technical detail clearly. Saving the link takes seconds. By the time I need it, I may remember the problem it could solve but not its name or where I put it.

I wanted fewer decisions when saving and more clues when looking things up. My target is to recover a useful reference within a minute, even when I only remember what I might use it for. That target still needs to be tested.

## Separate content types from retrieval cues

“This is an article” and “I could use this for a form redesign” are different clues. The first determines how to display the item; the second depends on what I am doing. Websites, articles, and followed sources give the library a stable structure. Tags describe subjects and uses, stars mark current priorities, and saved views keep recurring combinations close at hand.

| Cue | What it tells me |
| --- | --- |
| Content type | What kind of thing I saved |
| Tag | Why I might want it later |
| Star | What I need for the work in front of me |
| Saved view | Which scope and tags I come back to |

## Capture on the page and organize in the workspace

I kept the first prototype to two surfaces: a small capture panel on the page I am browsing and a full workspace for organizing, finding, and reading what I saved. The first should interrupt as little as possible. The second should give me enough information to recognize a reference later.

Starting with a browser extension kept the early scope small. I could test on-page capture and local retrieval before introducing accounts, sync, or a separate backend.

## Make one reference work end to end

I started with local saving, followed by page capture and snapshots, then worked on tags, layouts, and search. Once those pieces could work on their own, I added optional AI organization and local digests. At each step I could check the same thing: did the reference save, could I find it again, and could I open it?

Version 0.8.3 added URL cleanup and deduplication. It removes known tracking parameters while keeping the parts of the address that distinguish one piece of content from another.

## Use color and texture to signal what matters

The saved pages bring their own images and colors, so I used warm grays and white surfaces behind them and gave titles, descriptions, and sources a clear hierarchy. Brand orange is reserved for actions and states such as adding and starring. Tags, filter options, and applied conditions can share a shape while using different fills to show what each one does.

Shared rules for color, type, borders, and states carry through to the workspace, detail view, and capture panel. The brand color is defined in Display-P3 with an sRGB fallback.

## Use motion to show what just happened

I use motion where a state changes. During capture, a spinner becomes a checkmark to confirm completion. When I reorder saved views, neighboring items move aside to show where the dragged item will land. Each transition answers a specific question.

With reduced motion enabled, the state icon, text, and updated order still need to convey the same information.

## Save the link before enriching it

When I capture a page from the toolbar, Wispora saves the link first, then fills in available metadata, artwork, and article text. Adding a URL by hand offers optional permission to fetch public site information. Declining that permission or encountering a fetch error leaves the saved link in place.

AI organization is optional too. My description takes priority, followed by the page’s own description, with AI filling the remaining gap. Automated updates preserve manual changes. I can still add, edit, and find references without AI.

## Give the same library different levels of detail

When I am looking for visual cues, I rely on covers. When I know roughly what I want, scanning more titles is faster for me. The workspace gives me detailed and compact versions of both cards and lists. I can switch between them without dropping the current filters or sort order.

Different content also needs a different emphasis. Website cards give more room to artwork, articles prioritize titles and descriptions, and followed sources make the author easier to recognize.

## Let people explore without losing their place

Search covers titles, descriptions, domains, tags, and saved article text. If I remember a recently saved motion design site, I can narrow by type, date, and tag. If I remember a phrase from an article, I can search its local snapshot.

The search panel keeps temporary conditions apart from the workspace. I can preview a result and return to my place. “View all results” applies the query to the workspace; canceling keeps the original workspace conditions. Edits or stars I deliberately make in a preview are still saved.

1. Adjust filters and preview matching references inside the panel.
2. Return from a reference to the same query and result position.
3. Apply the full query, or close it and return to the original workspace.

## Bring older references back into view

Search helps when I know what I am looking for. Daily and weekly digests give me a reason to revisit saved material that I might otherwise forget. They are built from the local collection, and a weekly issue can bring back a few older references.

An issue preserves what it contained when it was generated. Later changes to the original references do not rewrite the issue. This is a local reading flow without external trend feeds or background notifications.

## Handle failure in both capture and background work

The first browser popup clipped tag suggestions. Growing the popup to fit them made the panel jump. I replaced it with an on-page panel that opens on demand, isolating its styling and keyboard handling from the page. On protected browser pages where it cannot open, the extension opens the workspace instead.

The browser can also stop the extension’s background process. Follow-up work needs to be recorded locally before it runs so it can resume later. When article text is unavailable, the interface needs to distinguish a saved link from a missing snapshot.

One feedback gap remains: if capture fails after the link has already been stored, the panel can show only an error. The next step is to confirm the save separately from the enrichment failure and keep the saved item accessible.

## Test the states that are easiest to lose

Search has been checked in stages, with particular attention to applying and canceling filters, restoring focus and position after preview, and dismissing layers in the right order from the keyboard. Real extension testing also needs to cover restricted pages, denied permission, missing article text, and browser restarts. These situations reveal whether saving is truly independent from enrichment.

Earlier checks cover specific interactions. They are not a substitute for full Chrome and Edge installation, upgrade, and sustained use testing.

## The core local workflow is in place

The project now supports capturing, organizing, browsing, searching, reading snapshots, and restoring backups locally. The core tasks work without AI. The code is at v0.8.3; the download on this page is the earlier v0.8.0 manual installation package.

The project is still preparing for V1 verification. The one-minute retrieval target and time saved by AI are not measured outcomes.

## Keep retrieval useful as the library grows

With a small collection, remembering a title or domain is often enough. As it grows, I need to know what happens when I remember only the intended use: do descriptions capture why I saved something, do near-duplicate tags split useful results, and does an empty search suggest what to try next? Four layouts cannot make up for a poor default.

Local storage also makes backup, recovery, and permission boundaries more important. I want installation, saving, and recovery into a fresh browser profile to be dependable before recommending the extension more widely.

## Let one retrieval task guide the next decision

I now use a simple question to decide what to work on next: can a saved reference make it back into the project I need it for? I want to verify saving, recovery, and search in real browsers, then see which cues actually help during sustained use.

Those observations can guide decisions about more complex search or sync. For now, I would rather make the default path and failure feedback clear.
