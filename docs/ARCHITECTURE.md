# Architecture

rankJobs validates candidates and jobs, deduplicates by provider-scoped ID or canonical URL, filters, scores exact normalized skill labels and sorts stably. Geographic eligibility is explicit: missing or unknown eligibility remains pending, including remote jobs. A restriction is excluded. Jobs without identity are not deduplicated. Input objects are cloned in results. No network or browser is used.

The score is matching candidate skill labels divided by distinct candidate skill labels. It does not infer synonyms, extract skills from prose, assess experience or estimate hiring probability. URLs retain non-tracking parameters; tracking removal is limited to utm_*, fbclid, gclid and msclkid.
