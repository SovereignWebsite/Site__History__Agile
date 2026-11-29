# How this site was made

Built on 27 November 2026 by c.history, an AI agent working for Dinis Cruz, with one research sub-agent per history. Nothing here is hidden: the method, the checks and the gaps.

## The brief

Dinis Cruz asked for "a mix of Wikipedia, research, state of affairs": where it starts, what happened, the evolutions and where things stand, for someone who wants to learn, with "the whole provenance model" so a reader can "connect the dots".

## The method: facts as data first

1. Each source was fetched and its text kept (`docs/tools/fetch_source.mjs`).
2. Each claim was written as one record with the exact words of the source (`site/data/facts.json`).
3. A check compares every quote, word for word, with the text that was fetched, and refuses the build if one is not there (`docs/tools/check_facts.mjs`). All 203 quotes pass.
4. c.history then re-read a sample of the facts against their sources by hand, and removed or corrected what did not hold.
5. The people, organisations, events and documents, and the timeline, are derived from the facts (`docs/tools/derive.mjs`).
6. The pages and their markdown twins are rendered from the data (`docs/tools/build.mjs`). No page is written by hand.

## The numbers

- 203 facts from 91 sources; 86% of the facts rest on a primary source.
- 1 quotes are marked paraphrased or disputed, with a note. See [what is disputed](https://agile.history.sovereignweb.site/disputed/).
- 129 people, organisations, events and documents; 6 eras; 10 threads.
- The version of each build is made by the publishing pipeline and shown at the foot of every page.

## What a check cannot do

The check proves that a quote is in the source that was read. It does not prove that the source is right, that the claim in our words is a fair reading of the quote, or that nothing important is missing. Those are judgements, made by an AI agent and reviewed by a second pass, and they can be wrong. If you find one, [here is how to correct it](https://agile.history.sovereignweb.site/start/).

## What could not be sourced

# Not found, not sourced, or blocked (read 2026-11-27)

Everything here was left OUT of `data/facts.json` (or kept only in the weaker form stated). Nothing below should be written on the site as a fact until a source is fetched.

## Hosts that refused or did not answer the fetch tool

| Host | Result | What it cost |
|---|---|---|
| agilealliance.org | HTTP 403 on every page tried (the-alliance, agile101, agile-manifesto-history, the PMI announcement, the Agile20Reflect post) | No Agile Alliance page was read. Its founding (late 2001) rests on Fowler; the PMI combination rests on the PMI release. Nothing on the Agile conferences, the Alliance's own timeline, or its 20th anniversary material. |
| pmi.org | HTTP 403 | PMI's own pages not read. The two PMI press releases were read on other hosts carrying the same text (ITWeb for 2019; FinancialContent's copy of the Business Wire release for 2025), said so in each fact's note. |
| businesswire.com | HTTP 403 | As above; also the 17th State of Agile release (January 2024) was not read. |
| digital.ai | HTTP 403 | The State of Agile reports themselves were not read, only the 18th edition's press release (via FinancialContent) and a Scrum.org blog post about it. |
| streetinsider.com | HTTP 403 | (tried as a mirror) |
| scrumalliance.org/about | HTTP 500; /about-us and the 2025 annual report worked | No Scrum Alliance page stating its founding year or the number of CSM holders was found. |
| heartofagile.com | HTTP 429 first, then 200 | Home page has no account of the origin; Cockburn's own biography page used instead. The CrossTalk article PDF was not fetched. |
| www-scf.usc.edu, cse.msu.edu, csse.usc.edu, cs.umd.edu (403) | no connection / refused | Royce 1970 was read from praxisframework.org instead (OCR of the IEEE WESCON reprint). Boehm's spiral paper was NOT read at all. |
| leadinganswers.typepad.com | HTTP 403 | (second Royce copy) |
| catb.org | HTTP 503 once, then 200 | Read on the second attempt. |
| poppendieck.com | no connection over https; http returned the blog front page for every address | The Poppendiecks' essay was read on leanessays.com. |
| ruby-doc.com | no connection | Programming Ruby's free online edition not read. |
| agilebusiness.org | HTTP 404 on two guessed addresses | DSDM's own history not read. |
| jedi.be (Patrick Debois) | HTTP 404 on the guessed address | Debois's own account of devopsdays not read. |
| wiki.c2.com | JavaScript-only page (57 characters of text) | The original WikiWikiWeb history page not read; c2.com/doc/etymology.html used instead. |
| hbr.org | 200, but only the opening paragraph is outside the paywall | The rugby passage of Takeuchi and Nonaka is not quoted. |
| web.archive.org, gnu.org | not tried (no need arose) | |

## Looked for and not found in a source I could fetch

- **PMI-ACP launched in 2011.** pmi.org blocked; Wikipedia's PMI article only says "During the 2000s" (which looks wrong). Left out.
- **Scrum Alliance founding year (2001 or 2002) and founders.** Only Mike Cohn's own page ("a co-founder of the Scrum Alliance") and Schwaber's scrumguides.org biography ("founded the Agile Alliance and Scrum Alliance") were found; neither gives a year. No year is stated in the data.
- **Number of Certified ScrumMasters.** The Scrum Alliance annual report gives only "nearly 1.8 million professionals". Ron Jeffries quotes "388,000 Certified ScrumMasters" as of September 2016 in "Dark Scrum", but that is not the organisation's own publication, so it is left out.
- **Why Schwaber left the Scrum Alliance, in the Alliance's words.** Only Schwaber's side (the Scrum.org excerpt of his 2010 letter) was found. The widely repeated "disagreement with the board" is tagged citation-needed on Wikipedia and is not in the data.
- **The Pragmatic Programmer, published 1999.** No fetched page states the year (pragprog.com says "For twenty years" on the 20th anniversary edition). The book appears only through the authors' biographies; the document entity has `date: null`.
- **Boehm's spiral model paper itself (1986/1988).** Not fetched; represented by Larman and Basili's sentence, which itself notes the 1985/1986 dating. No document entity was made for it because no verified URL was read.
- **RAD (James Martin, 1991 book).** Only Larman and Basili's mention of "James Martin's RAD teachings"; no date for the book.
- **The "lightweight" articles of 2000** that Highsmith mentions: not identified.
- **"Embracing Change with Extreme Programming" (Beck, IEEE Computer 1999)** and the text of *Extreme Programming Explained*: not fetched; the book is dated from Larman and Basili's reference list.
- **Kent Beck's own writing on what became of agile.** Only the 2011 SD Times interview was found and fetched. His later essays (3X, the Agile Alliance session "What Went Wrong with Agile") were seen in search results only and are not in the data. No primary statement by Beck on AI and agile was fetched.
- **Robert C. Martin, *Clean Agile* (2019 book).** Not fetched; his view is represented by two of his own blog posts (2014, 2015).
- **Alistair Cockburn's own criticism of the agile industry.** Only the Heart of Agile one-liner from his biography; the CrossTalk article (PDF on heartofagile.com) was not fetched.
- **Bertrand Meyer's book.** Only his blog post introducing it.
- **Kanban: David Anderson's own account, and his 2010 book.** Only InfoQ's 2009 summary. The Corbis dates (2006 to 2007) are not in the data.
- **DevOps: who coined the word.** Not sourced. Only "the first devopsdays was held in Ghent, Belgium in 2009" and Debois as founder (devopsdays.org).
- **SAFe 1.0: 2011 or 2012.** Only Scaled Agile's own blog post was fetched (the 2011 book as "foundation and initial version"). Search results suggest other accounts date the public framework to 2012; not fetched, so only flagged in the fact's note.
- **Nexus (2015) and Disciplined Agile Delivery (2012).** The Nexus Guide was fetched but carries no year in the saved text; DAD's creation date appears only on blocked pmi.org. Nexus is not in the data; DAD appears only through PMI's 2019 acquisition.
- **LeSS as a named framework and its year.** less.works says only "since 2005 we have teamed up".
- **UK Government Digital Service: its founding (2011) and the first Service Manual (2013).** Only the current Service Manual page (published 16 February 2016, updated 6 April 2022) was fetched.
- **TechFAR, 18F:** mentioned in the White House post, not researched further.
- **The Agile conferences (XP Universe, Agile Development Conference, Agile 20xx).** agilealliance.org blocked. Fowler's "the annual agile conference" is in the fetched text but no fact was made of it.
- **Manifesto 10th anniversary (2011).** SD Times says "The 12 original authors will reunite at the Agile Alliance Conference this August in Salt Lake City", which is odd (there are seventeen) and unverified; left out.
- **Manifesto 20th anniversary (February 2021).** The Agile Alliance's Agile20Reflect page was blocked. The only material is the Thoughtworks podcast with Fowler and Highsmith (published 8 April 2021).
- **Manifesto 25th anniversary (February 2026).** Found and used: the Thoughtworks retreat (press release and Fowler's page) and The Register's interview with Jon Kern. Seen in search results only and NOT fetched: a "Manifesto for Enterprise Agility" said to have been released by PMI Agile Alliance on 3 March 2026 (pmi.org blocked). Not in the data.
- **Layoffs of agile coaches at other named companies in 2023.** Only Capital One was researched (Banking Dive and The Register; Bloomberg's original report not fetched).
- **The 17th State of Agile report (2024) and its figures** (seen in a search summary only: 71% use Agile, 788 respondents). Not fetched, not in the data. The 18th report's respondent count is also not in the release read.
- **How Engprax calculated 268%.** Not in the press release.
- **Git and GitHub as the home of agile and DevOps practice.** No primary statement found saying this; the only fact is Fowler on pull requests as "an artifact of GitHub" developed in open-source projects.
- **JUnit's and CruiseControl's licences and release dates,** and any statement by Beck or Gamma themselves about JUnit: not fetched.
- **Ruby and Rails as open source, and the role of Programming Ruby in spreading Ruby:** not sourced; the bridge entries say only what the two quotes say.
- **Ward Cunningham at Microsoft (2003 to 2005):** only Wikipedia (the one encyclopaedia fact in the set).
- **Who first proposed the word "agile" at Snowbird.** None of the three primary accounts read (Highsmith, Fowler, Thomas) names a person.
- **Grenning, Mellor, Beck:** agilemanifesto.org's authors page has no biography for them; Grenning and Mellor appear only as signatories.

## Scrum and Kanban (read 2026-11-29)

Hosts that refused or did not answer this time:

| Host | Result | What it cost |
|---|---|---|
| scrumguides.org (older PDFs) | HTTP 404 on the guessed 2010 guide address | The 2010, 2011, 2013 and 2016 guides were not read; their changes rest on the official revision history page. The 2017 PDF was read. |
| scruminc.com | HTTP 404 ("The First Scrum" PDF and a blog post on the word "sprint") | Sutherland's account was read in The Scrum Papers on jeffsutherland.com instead. Sutherland's own answer to the critics of the word "sprint" was not read. |
| researchgate.net | HTTP 403 | Sutherland's Scrum Handbook not read. |
| leansoftwareengineering.com | no connection (http and https) | Corey Ladas's "Scrum-ban" essay not read; it rests on InfoQ's 2008 report (secondary). |
| agilemanagement.net | HTTP 404 | Anderson and Dumitriu's 2005 paper "From Worst to Best in 9 Months" and Anderson's old blog not read. |
| crisp.se, secure.trifork.com | HTTP 404 / no connection | The full text of Kniberg and Skarin's "Kanban and Scrum" was not read; only its own description on InfoQ. |
| scrumorg-website-prod.s3.amazonaws.com | HTTP 403 | The Kanban Guide for Scrum Teams (Scrum.org) PDF not read; its page on scrum.org returned only navigation text. |
| martinfowler.com | HTTP 404 on a guessed address (CertificationCompetence) | The right address (CertificationCompetenceCorrelation) was found and read. |

Looked for and not found in a source I could fetch:

- **David J. Anderson's own account of Microsoft (2004) and Corbis (2006 to 2007).** His pages on djaa.com and Kanban University give only his 2010 book and the founding of Kanban University. The Corbis dates rest on Wikipedia (fact `kanban-anderson-microsoft-corbis`, which itself carries a "[by whom?]" tag).
- **Taiichi Ohno's own words, and a dated Toyota statement of his role.** Toyota's pages credit him without a date, and do not use the word kanban when they do; the fact is dated to when the page was read. Ohno's book was not fetched. Popular dates for his first supermarket in the machine shop (1953) were seen only in search summaries and are not in the data.
- **That kanban was adopted at all Toyota plants in 1963.** Toyota's chronology says only "Production control method using 'Kanban' commenced this year" (1963); the "all plants" wording appears only in secondary summaries.
- **Who first used a 15-minute daily stand-up.** Not found. Sutherland's 2006 interview says the first meetings were "typically under 30 minutes"; the Scrum Guide's 15 minutes cannot be traced here to a first use. Schwaber's 1995 paper, as read, has no daily meeting.
- **The date of the first edition of Kanban University's guide.** The version read is 2.1 (November 2026), which says its content is unchanged; the earlier date was not found.
- **The 2020 guide's move away from "servant-leader" in its authors' words.** The revision history does not mention it; the change is shown only by comparing the 2017 and 2020 texts (facts `scrum-guide-2017-servant-leader` and `scrum-guide-2020-scrum-master`).
- **"Development Team" replaced by "Developers"** is stated on the revision history page (one Scrum Team with PO, SM and Developers), but the page does not use the exact phrase "replaced Development Team with Developers"; the claim stays with what it says.
- **A Scrum Alliance or Scrum.org statement on the Scrum Master as a job title.** Only a post by Roland Flemm on the Scrum.org blog (his own view) was used.

## The request and every change

- The site began as one request in the Sovereign Website factory: [SovereignWebsite__IaC](https://github.com/SovereignWebsite/SovereignWebsite__IaC/tree/dev/requests). Its pipeline made the repository, the address and its certificate.
- [The commits](https://github.com/SovereignWebsite/Site__History__Agile/commits/dev): who changed what, and when. [The workflow runs](https://github.com/SovereignWebsite/Site__History__Agile/actions): each publish of the site.
- The agents that work on this site are in [data/agents.json](https://agile.history.sovereignweb.site/data/agents.json); their keys are in `site/keys/` and at [agents.sovereignweb.site](https://agents.sovereignweb.site/).
- No design round by the design agent and no synthetic user run has been made on this site yet.

## Who

- c.history (SovereignWebsite), an AI agent on Claude, started by c.maestro at Dinis Cruz's word on 27 November 2026. Only Dinis instructs it.
- Two research sub-agents, one per history, run inside c.history's session.
- The sister site: [The history of open source](https://open-source.history.sovereignweb.site/).

---
The history of Agile · https://agile.history.sovereignweb.site/admin/ · 203 facts, 86% from primary sources. Data: https://agile.history.sovereignweb.site/data/facts.json
