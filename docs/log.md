# Change log

One line per change, newest at the bottom. Claude reads only the last 5 lines at the start of a thread; do not recap this file in chat.

Format: `YYYY-MM-DD | scope | what changed | commit`

2026-10-14 | site | Audit: split index.html into assets/, added README, CLAUDE.md, validator + CI, fixed Angola/Sudan/South Sudan/Nigeria facts, mobile nav and a11y fixes | ac3f6f3
2026-10-19 | docs | Added open-decisions checklist, this log, session-start rules in CLAUDE.md; replaced Project setup text with thin version | f40916c (PR #1)
2026-10-19 | site | Merged restructure-and-audit to main (squash, PR #2); verified live: 54 countries render, ?country=Nigeria opens Nigeria | 85f07b9
2026-10-19 | site | Added atlas search (country, book, author, poem, poet, tags; accent-insensitive; ?q= links; / shortcut) | PR atlas-search
2026-10-19 | site | Typography and layout: one typeface (EB Garamond), 7-step type scale (min 13px), map moved to its own full-width band (up to 880px) with click-to-enlarge and larger caption, removed Reviews pending stat | PR layout-typography
2026-10-27 | site | Share button on every country card and in the detail panel: copies ?country=<Name>#atlas deep link, 'Link copied' for 2s, clipboard → execCommand → prompt fallback | PR share-button
2026-11-09 | books | Locked picks for 16 remaining countries (Mauritius, Guinea, Benin, São Tomé, South Sudan swapped; 8 Future reads filled; Angola → Transparent City). Poems: Tati Loutard moved DRC → Congo (Rep.); added Angola (Rocha), Egypt (Mutran), Côte d'Ivoire (Bognini), Rwanda (Jack's 'That Spring in 1994'). Closed open decisions 2, 8, 9 | PR finish-plan-picks
2026-11-09 | docs | Added docs/finish-plan.md (DRIVE finish plan: dates, picks, review workflow, status, poem leads, course skeleton); CLAUDE.md session start now reads it | PR finish-plan-doc
2026-11-09 | books | Seychelles → Beyond the Horizon (Robert Grandcourt); finish-plan status updated with owned titles
2026-11-09 | books | Pick audit: Gambia → Chaff on the Wind (Ebou Dibba); São Tomé → Equator; finish-plan notes and setting rule
2026-11-11 | docs | finish-plan: added Ndjékéry reach book and broadened course week 3 to Africa's slave trades
2026-12-16 | books | Poem clips corrected against source posts (12 replaced, 5 trimmed); Zambia title, Botswana poet spelling, 4 poem links, 2 translators. Closed open decisions 3, 4 | 7270973
2026-12-16 | books | Nigeria: Arrow of God and Americanah now Jack's own review text and links; hid 3 dead review links (Behold the Dreamers, Afterlives, The Promise) until URLs are found. Decision 5 partly closed
2026-12-16 | site | About exceptions, teaching line and bio; book title "Reading the Continent: A History in Stories"; optional label field; static counts and list (scripts/build-static.js). Dissent Channel moved Sudan → South Sudan (37 unchanged); Tati Loutard credited tr. Jack Kruse
2026-12-24 | books | Nigeria: added Every Day Is for the Thief (Teju Cole) as fourth book, review text and two quotes from the 2015 kruzoo post; countries read unchanged at 37
2026-12-24 | books | Nigeria: added The Fishermen (Chigozie Obioma) as fifth book, review text and two quotes from the 2015 kruzoo post; countries read unchanged at 37
2026-12-24 | books+site | Added 15 already-read books (countries read unchanged at 37; What Is the What under South Sudan, review pending); nationality in outside-author labels; six full reviews hosted in reviews/ with redirects from old blog addresses; Gunny Sack and Mister Drainpipe links fixed
2026-12-25 | books | Kenya: added It Happened on the Way to War (Rye Barcott, read 2011) as third book, text from the 2012 starter Africa list; countries read unchanged at 37
2026-12-25 | books | Checked against Dad's Bookshelf: added 11 more read books (Nigeria 3, Tanzania 2, Kenya, Madagascar, Mali, Morocco, Côte d'Ivoire, Congo DRC); Dissent Channel summary cut to Jack's own sentence. Jack's calls: Moving the Palace does not count as Sudan's book; No. 1 Ladies' Detective Agency left off (Emily read it). Countries read unchanged at 37
