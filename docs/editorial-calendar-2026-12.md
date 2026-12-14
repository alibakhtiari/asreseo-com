# AsreSEO editorial calendar for December 2026

Publish three English-language supporting posts and one substantive refresh. Start with the Page Authority cluster, then cover editorial planning and AI search. Each item should give readers a usable example, worksheet, or test they can apply to their own site.

## Search Console baseline

Google Web search for `sc-domain:asreseo.com`, Nov 3–30, returned 1,442 impressions, one click, and 0.07% CTR. Use this as the pre-update baseline. These figures describe AsreSEO’s existing visibility.

| Signal | Editorial decision |
| --- | --- |
| The content authority service page had 656 impressions and zero clicks. “What is page authority” accounted for 95 impressions on that URL. | Keep definitions and score examples on the existing Page Authority guide. Publish a separate, site-wide link audit for readers trying to fix specific pages. |
| “SEO content calendar” had 40 impressions on the calendar service page, at average position 58.5. | Add a Search Console workflow and copyable planning sheet to the existing blog guide. Keep the service page focused on what clients receive. |
| “LLM seeding template” had 45 impressions on `/llms.txt`, at average position 6.8. | Keep the generic template under the GEO guide. Use AsreSEO’s own implementation to cover generation and validation for Astro. |
| The AI services hub had 101 impressions and zero clicks. | Test a citation tracking worksheet that serves a defined task and gives readers a route to the GEO audit. Treat demand for this long-tail topic as unvalidated. |

[Search Console Performance report](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Aasreseo.com)

## Publishing schedule

| Date | Working title and format | Primary search intent | Destination |
| --- | --- | --- | --- |
| Dec 8 | Internal Link Audit Checklist for Service Websites · new how-to | Internal link audit checklist, find orphan pages, find internal links to a URL | `/blog/internal-link-audit-checklist/` |
| Dec 15 | Build an SEO Content Calendar from Search Console · refresh | SEO content calendar, editorial calendar spreadsheet, plan content updates | `/blog/content-calendar-guide/` |
| Dec 22 | How to Track AI Search Citations · new tutorial and worksheet | Track AI search citations, AI visibility tracking spreadsheet | `/blog/track-ai-search-citations/` |
| Dec 29 | How We Generate and Validate llms.txt in Astro · new case study | Astro llms.txt generation, validate llms.txt links | `/blog/astro-llms-txt-validation/` |

### Dec 8 · Internal link audit

- Crawl AsreSEO’s public pages, compare the crawl to sitemap URLs, and document one confirmed observation with source URL, destination URL, anchor, and proposed fix. Check navigation and crawl scope before calling a page orphaned.
- Add a copyable audit table with columns for source URL, destination, current anchor, issue, proposed fix, and verification status. Show how to identify missing links, redirects, and weak anchors.
- Link from the existing Page Authority guide and beginner SEO guide to the audit. Link back to the Page Authority guide for the metric and to the content SEO service for implementation.
- Source the crawling and anchor-text guidance. [Google’s link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)

### Dec 15 · SEO content calendar refresh

- Keep the current guide URL and add a copyable four-week worksheet. Show how to export queries and pages, group by intent, select an existing URL or a new topic, and assign an owner, publish date, and review date.
- Use two dated AsreSEO examples to show why a team would refresh a page or publish a supporting post. Keep impressions, clicks, and business relevance visible in the decision.
- Link from the content strategy guide and content calendar service to the worksheet. Link from the guide back to the service for help building and running the calendar.
- Source the Search Console filtering and period comparison steps. [Search Console advanced filtering and comparison](https://support.google.com/webmasters/answer/17011165?hl=en)

### Dec 22 · AI citation tracking

- Publish a worksheet with prompt, platform, date, language, market, brand mention, cited URL, and whether the source supports the answer. Pick a short fixed set of branded and non-branded prompts, run them on two available platforms, and show a few dated observations with the denominator.
- Show three outcomes in the worksheet: brand named without a link, URL cited, and citation that fails to support the claim. Explain how to repeat the check without treating a small sample as market-wide visibility.
- Link from the GEO guide’s monitoring section and the GEO services page to the worksheet. Link back to the GEO guide for definitions and to GEO services for a scoped audit.
- Check current eligibility guidance before publishing. [Google’s AI features documentation](https://developers.google.com/search/docs/appearance/ai-features)

### Dec 29 · Astro llms.txt case study

- Use AsreSEO’s generator as the example. Show how the endpoint gathers public content, emits canonical links, and fails when a configured static route is missing. Include a real build check and a fetch of the live text file.
- Cover deployment checks for status, content type, trailing slashes, and stale URLs. Keep the copyable generic template in the established GEO guide and link to it from the case study.
- Link from the GEO guide’s template section to the case study. Link back to the guide and to AsreSEO’s live file so readers can compare implementation and output.
- Explain the role of an optional Markdown directory without promising indexing or citations. [llms.txt proposal](https://llmstxt.org/) · [AsreSEO’s live file](https://asreseo.com/llms.txt)

## Publishing and measurement

- Before publishing each item, check the English search results for its primary query and the adjacent guide’s query. Keep a separate URL when results and reader tasks support distinct pages. Add the material to the existing guide if the two tasks substantially overlap. The proposed long-tail targets are editorial hypotheses. Country-specific volumes and formal top-ten overlap were unverified.
- Lead with a direct answer. Follow it with a worked example or result, sources, and a relevant next step. Verify canonical URL, sitemap inclusion, links in both directions, and template access on the live site.
- Log each release date. Check live URLs and Search Console discovery in January. Compare 28-day periods after each item has had time to be discovered. Track clicks, impressions, CTR, and which URL earns impressions for each query family. Track sample AI mentions and supported citations separately.
- Use February 2, 2027 for the first combined review. Look for informational Page Authority queries moving toward the guide, calendar queries reaching the refreshed guide, and impressions relevant to each supporting post. Review attribution and sample size before changing titles or merging pages.
- Review the existing AI SEO guide during the citation-tracking edit. Correct its claim that a rise in impressions paired with declining CTR proves an AI Overview appeared. Use direct observation or the relevant reporting surface to verify AI exposure.
