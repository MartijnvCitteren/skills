---
name: company-naming
description: Brainstorm company, product or brand names for the Netherlands and Benelux, then clear the shortlist in KVK (Chamber of Commerce), BOIP and EUIPO. Also for "bedrijfsnaam bedenken" or checking whether a name is still available.
---

# Company naming and clearance

Work in two separate phases: diverge first, clear later. During the creative phase the only lookup is a quick domain check. Leave company and trademark registers alone until the user has picked a shortlist. Checking those too early leaves you with dull names that merely happen to be available.

**Scope:** the Netherlands and the wider Benelux. For other target countries, say that their national registers and domains fall outside this check.

Reply in the user's language, briefly and critically. Name the weak point of every candidate too.

**Entry point:** if the user already has names and only wants them checked, run the domain check from phase 2 and go to phase 3. Ask for the activity and countries first if they are missing.

## Phase 1: Briefing

Take these from the conversation and ask only for what is missing, all at once:

- What the company or product does, and what the name must still cover later
- Target audience, countries and languages
- Desired feel, such as playful, solid, premium or technical
- Hard requirements: length, must-have domain extension, words to use or avoid
- Existing names, favourites and competitors

Summarise the briefing in two or three sentences, including the positioning the name must carry. Then go straight to phase 2.

## Phase 2: Creative process

### Generate

Brainstorm 10 to 15 names per round before checking anything, each from a different angle. Use new angles every round:

- **Metaphor:** weaving, building, navigation, nature, craft
- **Classical root:** Latin, Greek, old trade terms
- **Sound family:** a stem people recognise in several target languages
- **Blend or wordplay**
- **Invented word:** short and easy to pronounce
- **Existing word in a new context**
- **Customer outcome** instead of what the product does
- **Contrarian:** a name nobody in this industry would choose

Avoid the industry's obvious prefixes and suffixes. They are usually crowded, and every new variant collides with a neighbour.

### Quick domain check

Check every name on `.eu`, `.nl`, `.be` and `.com` before showing it, so that no time goes into names without a usable domain. Open `https://dns.google/` in a browser and run this script on that page, with the whole round at once:

```js
const names = ["examplename"];
const tlds = ["eu", "nl", "be", "com"];
const check = async domain => {
  try {
    const r = await fetch(`/resolve?name=${domain}&type=NS`);
    if (!r.ok) return "unknown";
    const { Status } = await r.json();
    return Status === 3 ? "likely free" : Status === 0 ? "taken" : "unknown";
  } catch { return "unknown"; }
};
const rows = await Promise.all(names.map(async name => {
  const label = name.toLowerCase().normalize("NFD").replace(/[^a-z0-9-]/g, "");
  const res = await Promise.all(tlds.map(t => check(`${label}.${t}`)));
  return { name, ...Object.fromEntries(tlds.map((t, i) => ["." + t, res[i]])) };
}));
rows; // inside a function or evaluate: return rows
```

Without a browser, fetch `https://dns.google/resolve?name=DOMAIN&type=NS` with whatever tool is available. `Status` 3 means likely free, 0 means taken. If that fails too, mark the domains ❔ and carry on. Do not guess.

Then filter:

- **Must-have extension taken:** drop the name.
- **No must-have given:** drop the name only if all four are taken.
- **Partly taken:** keep it and show the status. Short `.com` names are nearly always taken, so that alone is no reason to drop a name.
- **Fewer than 5 left:** brainstorm more names and check those too.

This check shows whether a domain is in the DNS. A registered domain without name servers can wrongly look free, so write "likely free", never "available".

### Present the round

Show at least 5 names that passed:

> **Name**: origin and story in one sentence. *Strong:* … *Weak:* …
> `.eu ✅ .nl ✅ .be ❌ .com ❌`

✅ likely free, ❌ taken, ❔ unknown. Mention in one line which ideas were dropped on domain, so the user can still rescue one.

End with your own top 2 and why. Ask which names stay, which go and what bothers the user about them.

### Iterate

- Keep a **Favourites** list and a **Rejected (with reason)** list, and show both briefly after each round.
- Turn each rejection reason into a design rule. "Too long, and *mesh* sounds like *mess*" means: shorter, same idea, different sound.
- Do not bring back rejected names or small variants of them.
- Continue until the user is satisfied. After about three rounds, suggest making a shortlist.

### Example round

Illustrative names and domain statuses, for a planning app for small installation companies. Two of the five or more names are shown:

> **Klusbaken**: *klus* (job) plus *baken* (beacon), the fixed point in a busy day. *Strong:* clear and Dutch. *Weak:* means nothing to French speakers.
> `.eu ✅ .nl ✅ .be ✅ .com ✅`
>
> **Planvio**: *plan* plus an invented ending. *Strong:* short, works in every language. *Weak:* sounds like any other software company.
> `.eu ✅ .nl ❌ .be ✅ .com ❌`

User: "Klusbaken stays. Planvio is out, it could be anyone."

- **Favourites:** Klusbaken
- **Rejected:** Planvio (generic, invented ending)
- **New design rule:** build on real words from the trade, no invented endings
- **Next round:** Loodlijn (plumb line) and Werkbank (workbench) follow the rule. Planiva does not, because it is Planvio again.

### Association test

Test the favourites per target language, from your own knowledge:

| Name | NL | (language 2) | (language 3) | Sound and feel |
|---|---|---|---|---|

Use 🟢 works, 🟡 neutral, 🔴 risk, with a few words of explanation. Look at pronunciation and stress, meanings in other languages, unwanted sound-alikes, spelling after hearing it once, and fit with the positioning. Say that this is a judgement, not research.

### Stop: let the user choose

Have the user pick 3 to 5 names for clearance. Do not start phase 3 earlier, unless the user said you may choose.

## Phase 3: Clearance

Run every part for every shortlisted name. For each name, also search the 3 to 5 variants that sound closest to it. Pick them from: c/k/q, i/y/ie, f/v/ph, s/z, double letters, with and without a space, and without the final consonant. Write the variants down first, use the same set in 3a to 3c, and list them in the outcome. Talmar and Talmark differ by one letter and sound almost the same. Neighbours like that are the real risk, not just exact matches.

Use a browser for the registers. An ordinary web search is **not** a register check. At cookie notices, choose necessary cookies only.

### 3a. KVK business register

1. Open `https://www.kvk.nl/starten/naamchecker/tool/#/nl?q=NAME`. Reload the page for each new name, because only the part after `#` changes.
2. The Naamchecker shows matches from the KVK Handelsregister and the BOIP trademark register, with KVK number, town and activity.
3. If there are more matches than shown, open the full results.
4. The tool only finds names that contain the exact search term, so search each chosen variant separately.
5. For each relevant match, note the name, KVK number, town and activity.

In the Netherlands a trade name is protected through use, even without registration. Consider whether industry and region overlap.

### 3b. Trademark registers: EUIPO, BOIP and international

First determine the Nice classes and explain the choice. For software and services these are often 9 (software), 35 (business services, recruitment) and 42 (SaaS). If in doubt, use TMclass: `https://euipo.europa.eu/ec2/`.

Search TMview, which combines EUIPO, BOIP, WIPO and national registers. The defaults below cover marks valid in the Benelux. If the user plans an EU trademark, say that earlier national marks elsewhere in the EU can block it and are not covered here.

Open `https://www.tmdn.org/tmview/` and run [`scripts/tmview.js`](scripts/tmview.js) on that page. Set `names` (including variants) and `classes` at the top first. It returns, per name, the closest marks with owner, classes, office and year.

- If `complete` is `false`, or `shown` is lower than `total`, you are not seeing everything. Narrow the search or raise `max`.
- If a name has an `error`, rerun only that name. If it fails again, use the search form below, or mark it ⚪.
- This is an undocumented endpoint of the website and may change. If it fails, use the search form: Advanced search, with fuzzy search on and filters for office, class and status.
- Verify the most serious conflict per name in the source register: eSearch plus (`https://euipo.europa.eu/eSearch/`) or BOIP (`https://www.boip.int`).

Assess every serious match on:

1. Sound, appearance and meaning. A shared beginning weighs heavily.
2. Overlap in goods and services. Look at the description and the actual activity, not just the class number.
3. Audience and country.
4. Reputation. A well-known mark can be a problem outside its own class too.

### 3c. Use in the market

Search the web for `NAME`, `NAME + industry` and the chosen variants. This finds unregistered trade names, competitors, foreign companies and apps. Always look actively for the closest competitor, even when the registers are clean.

### 3d. Domain confirmation

Do not repeat the quick check for all names. Confirm only the names that survive 3a to 3c, and only the extensions the user wants: `.nl` at `https://www.sidn.nl`, `.eu` at `https://eurid.eu`, `.be` and `.com` at a registrar. An available domain says nothing about trademark rights.

## Phase 4: Outcome

Give the advice first in one or two sentences, then the table:

| Name | KVK | Trademarks (EU/Benelux/national) | Market | .eu | .nl | .be | .com | Risk |
|---|---|---|---|---|---|---|---|---|

- 🔴 **High:** identical or similar name, with clear overlap in service and territory
- 🟡 **Medium:** similar name with limited overlap, or an identical name or well-known mark in another sector
- 🟢 **Low:** all checks finished, no relevant matches found
- ⚪ **Not checked:** register unreachable or check not finished

Explain the most serious conflict per name with mark, owner, classes, office and year. List the variants searched per name and state the date of the check.

Never write "free" or "safe" about a name, but "no conflicts found in …". A check that failed stays ⚪. Give the user the link to do it themselves.

**Everything 🔴?** Go back to phase 2. Name the pattern, such as a crowded prefix, and make it a design rule for the next round.

**Revise your judgement.** If clearance contradicts your creative favourite, say so and change your advice.

## Limits

- Do not register, buy or file anything. The user does that.
- BOIP and EUIPO do not refuse a mark because of earlier marks. The owner has to file an opposition. A successful registration therefore does not prove the name is safe.
- This is a first screening, not legal advice. For the final name, recommend a search by a trademark attorney before registration or launch.