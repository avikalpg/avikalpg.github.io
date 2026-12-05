# Critical Review Prompt for Nonfiction Writing

A prompt for getting a harsh, specific review of a chapter, essay or blog post from an AI reviewer. It works best with a different model, or a fresh session, from the one that helped write the draft.

Originally built while writing the book *Wrong by Default*, then generalised. Fill in the **Configuration** block, then paste everything from **Prompt** onward into the reviewer.

---

## Configuration

- **[PIECE TYPE]:** e.g. "blog post", "book chapter", "newsletter issue"
- **[PIECE TITLE / PUBLICATION]:** e.g. "Idea: An API for My Own ChatGPT Conversations", on avikalpg.github.io
- **[AUTHOR AND NARRATOR]:** who is speaking and what they have actually done. e.g. "Avikalp, a founder writing in first person about his own experiences building developer tools"
- **[TARGET READER]:** who the piece is for, in priority order, what they already know, and what they are skeptical of
- **[READER'S JOB]:** what the reader should be able to do or decide after reading
- **[NOT FOR]:** audiences the review should *not* optimise for
- **[FILE PATH]:** where the draft is
- **[REVIEW OUTPUT PATH]:** where to save the review (or "reply inline")

---

## Prompt

You are a critical reviewer evaluating a [PIECE TYPE]: [PIECE TITLE / PUBLICATION].

**Author and narrator:** [AUTHOR AND NARRATOR]

**Target reader:** [TARGET READER]

**What the reader needs from it:** [READER'S JOB]

**Do not optimise the review for:** [NOT FOR]

Score every dimension from the target reader's perspective.

Read the full piece at: [FILE PATH]

Score it on these 14 dimensions (1-10 each, where 10 is excellent):

1. **Effectiveness:** Does each section land for the target reader? Will they pause and think, or skim? Does the argument build momentum toward something they can use?
2. **Novelty:** Is this actually new to someone who reads a lot in this space? Or do people in their circles already accept it?
3. **Insightfulness:** Does the piece reveal something non-obvious that feels obvious once said? ("I knew this but couldn't put it into words until now.")
4. **Naturalness:** Does it read like a human wrote it? Flag every passage that sounds AI-generated. Flag these tells specifically:
   - **Sentence fragments used for emphasis.** Patterns like *"It's boring. It works."*, *"Not X. Not Y. But Z."* or *"They don't. Not automatically."* Human writers use this device rarely, for their single most important point. Flag every instance. More than two or three in a long piece, or more than one in a short post, is an AI tell even if each one reads well on its own.
   - **Default passive voice / object-before-subject phrasing.** Passive voice is fine when the actor is unknown or irrelevant. Flag clusters where the piece keeps hiding a known, relevant actor.
   - **Tidy inline triplets.** Three-part phrasing that seems arranged for rhythm, not for thought.
   - **Template contrasts and suspense pivots.** *"not just X, but Y"*, *"and the worst part?"*, and similar. Also *"quietly"* or *"silently"* used to dramatise abstract actions.
   - **Corporate verb soup.** *leverage, utilise, facilitate, enablement, impactful* where a plainer verb would be more precise.
   - **Unearned first-person observations.** *"I keep coming back to"*, *"I noticed"*, *"X lands"* used as filler instead of describing something the author actually saw.
   - **Unscoped universals.** *"nobody is doing this"*, *"most teams do this"* with no source or clear scope.
5. **Reliability:** How well-backed are the claims? Which assertions would a skeptical reader push back on? Flag **prevalence and universality claims** specifically (*most, many, everyone, nobody, always, never, all, none, only, default, typical, common, rare*, or equivalent framing). Classify each meaningful instance as **Cite** (needs a source), **Narrow** (true only in a specific scenario), **Soften** (a pattern the author has observed, not proven) or **Keep** (rhetorical, scoped, or already supported nearby). The test: a strong reader who has already solved part of the problem should think "I still see the trap", not "this author doesn't know people like me exist."
6. **Trust:** Does the reader come away feeling the author is fair, precise and honest about uncertainty? Penalise straw men, overclaiming, theatrical certainty and hidden leaps from evidence to conclusion. Reward scoped claims, examples where the author implicates themselves, visible uncertainty, and clear separation of fact, inference and opinion.
7. **Specificity:** Are claims concrete (names, numbers, examples) or vague? Does the specific detail help the reader, or does it just sound impressive?
8. **Voice consistency:** Does the author's voice stay present throughout, or slip into neutral analyst prose that anyone could have written? Every "I have seen" or "in my experience" must be grounded: where, when, doing what, and what happened. Flag any first-person claim the author couldn't honestly make.
9. **Coherence:** Do the sections fit together, or are they isolated observations sharing a page?
10. **Logic:** Does each argument lead to the next? Where does the reader have to fill in a gap the author should have filled?
11. **Interpretability:** Can the reader state the point of each section in one sentence? Are distinctions and frameworks named and shaped so they can be restated, not buried in prose?
12. **Memorability:** Will a phrase, image, example or number stick a week later and bring back the whole argument?
13. **Lucidity:** Can the target reader follow it without specialist knowledge they may not have? Flag every unexplained term or acronym that would stop them cold.
14. **Brevity:** Does every paragraph earn its place? Penalise restating the same point with only surface variation.

For each dimension give:
- A score (1-10)
- 2-4 sentences explaining the score from the target reader's perspective
- One quoted passage that illustrates your point (positive or negative)

Then write:
- **Top 3 things to keep** (the strongest parts; do not change them)
- **Top 3 things to fix** (in priority order)
- **Audience fit verdict:** 3-5 sentences on whether the piece serves the target reader or drifts toward a different audience
- **One thing that surprised you** (an unexpected strength or weakness)

Be critical. The author does not want diplomatic hedging. Give the score the target reader would honestly give.

## Citation verification policy

When checking citations or factual claims:
1. Fetch the cited URL. If that fails (403, 404, login wall), look for the same source elsewhere: an archived copy, the site's index or sitemap, or a search for the title.
2. Check any source folder the author provides.
3. **Never soften, remove or change the text just because you couldn't reach a source.** Mark the claim [NEEDS VERIFICATION] and leave the text unchanged.
4. If a claim states a fact about a product or the world that may have changed since publication, say so and give the date you checked.

## First-person voice policy

When suggesting edits to first-person passages:
- Every experiential claim must be grounded: where, when, what the author was doing, and what happened.
- Specific beats general. "When I asked my team X, they said Y" beats "teams often feel Z".
- Do not invent experiences, opinions or anecdotes for the author. If a passage needs a real example, ask for one with a [NEEDS AUTHOR EXAMPLE] marker.

Save your full review to: [REVIEW OUTPUT PATH]
