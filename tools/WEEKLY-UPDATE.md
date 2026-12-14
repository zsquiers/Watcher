# Weekly update check

Instructions for the scheduled weekly session that keeps developing stories current. The owner reviews every change:
this check only ever opens a pull request, and never merges or deploys.

## Steps

1. Clone `zsquiers/Watcher` and work on a new branch named `claude/weekly-update-YYYY-MM-DD`.
2. Read `tools/WATCHLIST.md`. For each open row, search for news since its last check, using reliable sources only:
   official releases (police, sheriff, FBI, DoD/War, ODNI, NASA, Congress), wire services and established outlets
   (AP, Reuters, CBS, NBC, NPR, major and regional newspapers, local TV), and Wikipedia for background. Do not treat
   social media, forums, podcasts or blogs as confirmation. Do not work around paywalls or site blocks.
   A podcast episode, interview or post may be cited only as the record of what someone said (for example a
   new claim by Tom DeLonge or a guest on Jesse Michels' show): attribute the claim to the speaker, label it
   unverified, and never present it as fact.
3. For each real development, edit the affected entries in `index.html` following the conventions already in the file:
   - add each new source to `SRC` (title, publisher, date, URL, type);
   - add citations to `CITE` with phrases that are exact substrings of the entry text;
   - keep the tone neutral and factual; describe private individuals only with what reputable outlets report;
   - refresh time-stamped phrasing such as "as of November 2026" to the current month where the status is unchanged
     and you have confirmed it is unchanged;
   - never change a claim's status (`st`) yourself: describe the development in the PR and let the owner decide.
4. Run `node tools/check.mjs` and `node tools/build-pages.mjs`; both must pass. Fix anything they report. Then run
   `node tools/connections-layout.mjs` to refresh the precomputed Connections layout.
5. Update `tools/WATCHLIST.md`: set "Last full check" to today, move resolved stories to "Resolved", and add any new
   developing story that clearly belongs on the site.
6. If anything changed on the site, open a pull request to `main` titled `Weekly update: <date>` listing each change
   with its sources, and anything you were unsure about. End the body with the Claude Code attribution footer.
   If nothing changed on the site, do not open a pull request; end the session with a one-line summary saying no
   developments were found.
7. Do not merge. Do not push to `main`. Do not touch other open pull requests.

## Podcast sources (part of every weekly run)

The owner wants UAP Watcher to cover the people, places, programs and claims discussed on these shows, as a place
where connections can be followed down the rabbit hole, with every unconfirmed claim attributed and labelled.

| Show | Where to find new episodes |
|---|---|
| American Alchemy (Jesse Michels) | RSS `https://feeds.megaphone.fm/jessemichels` |
| Jason Samosa (YouTube @jason_samosa) | `https://www.youtube.com/feeds/videos.xml?channel_id=UC5IwLQcbjAmGJ58jH-gHpaQ`; his guest spots on other shows |
| UAP Gerb (YouTube @UAPGerb) | His YouTube channel's RSS feed (look up the channel id); his guest spots (American Alchemy, NewsNation) |

**Usage cap (owner's instruction):** process at most **2** new episodes per weekly run, newest first, and do the podcast
step without research subagents. Take only the top few items from each episode, about 5 to 10. Log any other new
episodes in `tools/PODCASTS.md` as "queued" for a later run. Do not work on the backlog unless the owner asks.

For each episode not yet listed in `tools/PODCASTS.md` (up to the cap):

1. **Get a transcript.**
   - Use PodScripts (`podscripts.co/podcasts/american-alchemy-with-jesse-michels/...`) if it has the episode.
   - Otherwise transcribe the public audio file from the RSS enclosure with `faster-whisper` (`small.en`, CPU, int8) in
     the scratchpad. Never commit transcripts or audio; they are research notes only.
   - Do not download from YouTube or get around any block. If a video-only episode has no transcript and no public
     audio, log it as "no transcript".
2. **List what is new.** Record the most notable people, places, programs, documents and claims that touch the UAP
   topic and are not already on the site, with the speaker and timestamp.
3. **Add it.**
   - People get `PEOPLE` cards with documented facts only.
   - Claims go in `CLAIMS` attributed to the speaker, status `unverified`, citing the episode with its timestamp, with
     "what the record says" beside them.
   - Link everything both ways (person links, map pins, timeline, claims) so it shows on Connections.
   - Don't add accusations of crimes against living private individuals; leave those for the owner in the PR.
4. **Log it.** Add the episode to `tools/PODCASTS.md` with the date processed and what was added.

The backlog (older episodes) is worked through in batches only when the owner asks, newest first, using the same steps.
Candidate lists from the first backlog batch (13 episodes, Aug to Oct 2026) were made on 2026-12-14 but not yet added.
