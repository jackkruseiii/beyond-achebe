# Open decisions

Single checklist of items waiting on Jack. Source: `docs/AUDIT-2026-10-14.md`, section 2.
Claude: check this file before raising an issue, tick items off with a one-line edit when resolved, and add a line to `docs/log.md`. Do not re-ask about anything already listed.

Format: `- [ ]` open, `- [x]` resolved (date + what was decided).

## Visible on the live site

- [ ] 1. **Three dead "Read full review" links.** Cameroon (*Behold the Dreamers*), Tanzania (*Afterlives*), South Africa (*The Promise*) point to old `beyondachebe.com/2021/…` blog paths that 404. **Need:** the current blog URLs for those three posts. *(2026-12-16: links hidden (`link:""`) until Jack supplies them; not found on either blog by path or search. Old URLs: https://www.beyondachebe.com/2021/11/behold-dreamers-by-imbolo-mbue-cameroon.html · https://www.beyondachebe.com/2023/03/afterlives-tanzania-kindle.html · https://www.beyondachebe.com/2022/01/thepromise.damongalgut.southafrica.booker.html)*
- [x] 2. 2026-11-09: Mauritius changed to *The Last Brother* (Nathacha Appanah). **Mauritius shows the wrong book.** *The Restraint of Beasts* (Magnus Mills) is a Scottish novel with no Mauritius link. Options: Nathacha Appanah, *The Last Brother*; Ananda Devi, *Eve Out of Her Ruins*.
- [x] 3. **Somalia poem doesn't match its link.** Card shows K'Naan, "Somalia"; linked post features Abdirashid Omar's "Fatwo". Pick one and confirm the clip text. *(Resolved 2026-12-16: clips replaced from source posts, 7270973)*
- [x] 4. **Poem clips to verify against the Poet of the Week posts** (may be paraphrased, not quoted): Soyinka "In the Small Hours", Rabearivelo "9", Konie, Chipasula, Dipoko, El Ouazzani, Mattawa, Tati Loutard, Seboni. Algeria's *Kassaman* is usually rendered "We swear by the lightning…", not "We pledge". *(Resolved 2026-12-16: clips replaced from source posts, 7270973)*
- [ ] 5. **Review text that may not be Jack's.** Nigeria's *Arrow of God* and *Americanah* read like catalogue copy and both link to the Nwaubani post. Ghana's *Transcendent Kingdom* links to the *Homegoing* post. Ethiopia's *Mister Drainpipe* links to the whole 2019 archive. **Need:** the right posts, or mark `pendingReview`. *(2026-12-16: Arrow of God and Americanah replaced with Jack's text and links. Still open: Transcendent Kingdom, Mister Drainpipe.)* *(2026-12-24: both fixed. New: the second sentence of South Sudan's* The Dissent Channel *summary is not in Jack's 2021 post; needs his own words.)*

## Content calls

- [ ] 6. **Rwanda.** Review describes a 2015 longread article; listed book is the 2018 memoir. Keep, or rewrite after reviewing the book.
- [ ] 7. **Sudan review text** says "Lizzy Shackleton"; correct name is Shackelford. It is Jack's text, so left unchanged.
- [x] 8. 2026-11-09: Jack will dictate a Cairo Trilogy review, then mark Egypt read. **Egypt counts as "still to read"** though *The Cairo Trilogy* is read (`reviewed:false`). Mark read with the existing note, or wait for a formal review.
- [x] 9. 2026-11-09: Rule adopted — author from the country first; if nothing by a national author exists in English, the best book set there, noted on the site. Already-read non-national picks stay. **Author origin vs. the premise** ("a novel by an author from every country"). Non-national primary picks: Sudan (*The Dissent Channel*, American; option Tayeb Salih), Somalia (Hanley / Ripken; option Nuruddin Farah), Congo DRC (Naipaul / Stearns; option Fiston Mwanza Mujila, *Tram 83*), Burkina Faso (*American Spy*, American), Libya (Alessandro Spina; option Hisham Matar), Kenya (*The Zanzibar Chest*; option Ngũgĩ wa Thiong'o), Zambia (Alexandra Fuller memoir), Benin future (Bruce Chatwin). Fine if intentional; needs a deliberate call.
- [ ] 10. **Combined entries.** Tanzania, Congo (DRC), Zimbabwe, Somalia, Angola and Cameroon's Mbue pair two books in one flat field ("A / B"). Convert to `books:[]` once each has its own review text. (High-effort data-model task.) *(2026-12-24: Tanzania, Somalia and Cameroon done. Still open: Congo (DRC), Zimbabwe.)*
- [ ] 11. **Regions (editorial).** Cameroon and São Tomé are West Africa here, Central Africa per the UN. Sudan is in the Horn here, North Africa per the UN. Only Angola was moved.
- [x] 12a. 2026-10-19: "Reviews pending" stat removed from the hero entirely; pending countries now show a green "Read" badge.
- [ ] 12b. **Small thing.** Jack's email sits in the page source as the form fallback (spam risk).

## Suggested thread grouping

- Thread A (low effort): items 1 and 7, once URLs are supplied.
- Thread B (mid effort): items 2, 3, 4, 5, 6, 8.
- Thread C (high effort): items 9, 10, 11.
