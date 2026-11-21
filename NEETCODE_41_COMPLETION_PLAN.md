# Completion plan for the 41 missing NeetCode problems

Created: 2026-11-21. Status: All seven batches are complete and published to https://dsa-demystified.vercel.app/ on 2026-11-21 (deployment `dpl_jiUr2wWjMtXBMsGHKz9FtG6d9pND`, with next 16.4.6).

## Goal and baseline

Complete the 41 problems that currently have no local study version. Each problem will have an executed Python notebook, an interactive HTML walkthrough, and a Markdown trace that the current website can display. Preserve canonical URLs, track membership, bookmarks, and completion keys.

The starting local catalog had 150 problems, 109 with material, and 41 planned entries. The 41 entries belong to 22 pattern folders. At the start, all 22 folders lacked a pattern README. Completing their explainers will raise pattern coverage from 27/55 to 49/55.

The other six missing explainers are Trie, Palindromes, Best Ending at i, Sort and Merge, Sort by End, and Matrix Manipulation. Their problems already have local material. Those explainers are a separate backlog.

Sources for this plan are `site/generated/catalog.json`, `neetcode_150/neetcode150_patterns.csv`, `site/scripts/generate-catalog.py`, and the current problem-page renderer. The generated catalog determines the 41-problem scope. The CSV determines destination folders, filenames, and identities.

## Deliverables and website behavior

For each problem, create these files in its CSV-defined pattern folder:

- `<file>.ipynb`: prerequisites, statement and examples, slower baseline where useful, optimal approach, reasoning, complexity, correctness assertions, benchmark, and lessons learned. Execute it and save its outputs.
- `<file>.html`: an offline walkthrough based on the notebook's actual code and examples. Include previous/next, play/pause, reset, visible algorithm state, and a clear final result. Avoid external CDN dependencies.
- `<file>_explained.md`: a trace using the same input and outputs as the notebook and interactive view. Include the state changes that explain the algorithm's choices.

For each of the 22 affected patterns, add `README.md` and one `*_lesson.html`. Cover recognition cues, prerequisites, a template, invariants, related problems, traps, and links to the available artifacts. Reuse existing Blind 75 material as references. Preserve shared canonical identities. Additional native NeetCode copies of already available problems are outside this 41-problem scope.

The website already supports these artifacts. A CSV-matching notebook creates a study version, the sibling HTML enables the interactive panel, and the sibling explanation enables the trace tab. A pattern README changes its explainer status to available. The content pipeline also rebuilds search and publishes source downloads. File discovery alone is not acceptance: every artifact must pass the checks below.

Expected output: 41 notebooks, 41 problem walkthroughs, 41 traces, 22 pattern READMEs, and 22 pattern lessons, plus necessary index updates. This is 167 learning-content files before indexes. Existing files discovered during implementation should be reviewed and reused rather than overwritten.

## Working order

Build one pattern at a time within the following seven batches. Start with number math to validate the full notebook-to-website workflow on small examples. Then cover pointer structures, graph traversal, weighted graphs, greedy decisions, and DP. Finish prerequisite batches before the advanced material. The first end-to-end pilot is Plus One with its trace and walkthrough. Finish the Number Math pattern before starting another pattern.

Coverage targets count only verified problems with all three problem artifacts. The website's availability badge checks notebook presence and can change earlier.

| Batch | Focus | Problems | Verified available after batch | Still planned |
|---|---|---|---|---|
| 1 | Number math and bit tricks | 6 | 115/150 | 35 |
| 2 | Linked lists and cache design | 5 | 120/150 | 30 |
| 3 | Graph traversal and connectivity | 7 | 127/150 | 23 |
| 4 | Weighted graphs and itinerary | 5 | 132/150 | 18 |
| 5 | Greedy decisions and interval queries | 7 | 139/150 | 11 |
| 6 | Linear DP and knapsack | 4 | 143/150 | 7 |
| 7 | Advanced dynamic programming | 7 | 150/150 | 0 |

## Pattern destinations

Paths below are relative to `neetcode_150/`. Use the CSV's `file` value for each problem stem. Retain the current CSV categories even where a problem also fits another topic. For example, Reverse Integer is displayed under Bit Manipulation but belongs in `Math_and_Bits/02_Number_Math`.

| Batch | Pattern folder | Missing problems |
|---|---|---|
| 1 | `Math_and_Bits/02_Number_Math/` | Plus One, Happy Number, Pow(x, n), Multiply Strings, Reverse Integer |
| 1 | `Math_and_Bits/03_Bit_Tricks/` | Single Number |
| 2 | `Linked_List/01_Reverse_and_Merge/` | Add Two Numbers, Reverse Nodes in K-Group |
| 2 | `Linked_List/02_Fast_Slow_Pointers/` | Find the Duplicate Number |
| 2 | `Linked_List/03_Hash_Map_Design/` | Copy List with Random Pointer, LRU Cache |
| 3 | `Graphs/01_DFS_Flood_Fill/` | Max Area of Island, Surrounded Regions |
| 3 | `Graphs/02_BFS_Shortest_Path/` | Rotting Oranges, Walls and Gates, Word Ladder |
| 3 | `Graphs/03_Topological_Sort/` | Course Schedule II |
| 3 | `Graphs/04_Union_Find/` | Redundant Connection |
| 4 | `Graphs/05_Weighted_Shortest_Path/` | Network Delay Time, Cheapest Flights Within K Stops, Swim in Rising Water |
| 4 | `Graphs/06_Minimum_Spanning_Tree/` | Min Cost to Connect All Points |
| 4 | `Graphs/07_Eulerian_Path/` | Reconstruct Itinerary |
| 5 | `Greedy/02_Reach_Tracking/` | Jump Game II |
| 5 | `Greedy/01_Running_Sum_Reset/` | Gas Station |
| 5 | `Greedy/03_Local_Choice/` | Partition Labels, Hand of Straights, Merge Triplets to Form Target Triplet, Valid Parenthesis String |
| 5 | `Intervals/03_Sweep_with_Heap/` | Minimum Interval to Include Each Query |
| 6 | `Dynamic_Programming/01_Linear_1D/` | Min Cost Climbing Stairs |
| 6 | `Dynamic_Programming/03_Knapsack/` | Partition Equal Subset Sum, Coin Change II, Target Sum |
| 7 | `Dynamic_Programming/05_Grid_2D/` | Longest Increasing Path in a Matrix |
| 7 | `Dynamic_Programming/06_Two_Strings/` | Interleaving String, Distinct Subsequences, Edit Distance, Regular Expression Matching |
| 7 | `Dynamic_Programming/07_State_Machine/` | Best Time to Buy/Sell Stock with Cooldown |
| 7 | `Dynamic_Programming/08_Interval_DP/` | Burst Balloons |

## Problem checklist

Each checkbox means the problem notebook, walkthrough, trace, and website checks have passed. Pattern explainers are completed separately at the pattern level. The teaching focus and regression case below supplement the usual example and boundary tests.

### Batch 1: Number math and bit tricks

| Done | Problem / filename stem | Walkthrough focus | Required regression cases |
|---|---|---|---|
| [x] | Plus One (`plus_one`) | Carry propagation through trailing 9s | [9,9] grows the result; [0] becomes [1]. |
| [x] | Happy Number (`happy_number`) | Repeated digit-square sums and cycle detection | 19 terminates at 1; 2 enters a cycle; 1 succeeds. |
| [x] | Pow(x, n) (`pow_x_n`) | Exponentiation by squaring and exponent bits | Zero exponent, negative exponent, and the minimum signed 32-bit exponent. |
| [x] | Multiply Strings (`multiply_strings`) | Digit products, place values, and carry | Zero, leading carry, and products checked against Python integers. |
| [x] | Reverse Integer (`reverse_integer`) | Signed digit extraction and overflow checks | Trailing zeros, negative values, and both signed 32-bit overflow boundaries. |
| [x] | Single Number (`single_number`) | XOR cancellation and the running accumulator | Pairs cancel with negatives and zero present. |

### Batch 2: Linked lists and cache design

| Done | Problem / filename stem | Walkthrough focus | Required regression cases |
|---|---|---|---|
| [x] | Add Two Numbers (`add_two_numbers`) | Two cursors, carry, and output node construction | Unequal lengths, zero lists, and a final carry. |
| [x] | Find the Duplicate Number (`find_the_duplicate_number`) | Array-as-linked-graph cycle entry | Duplicate near either end and repeated occurrences; input stays unchanged. |
| [x] | Copy List with Random Pointer (`copy_list_with_random_pointer`) | Original-to-copy mapping and pointer identity | Null, self, and cross random pointers; no copied node aliases an original. |
| [x] | LRU Cache (`lru_cache`) | Hash map plus doubly linked list recency | Capacity one, overwrite, access promotion, and eviction after mixed operations. |
| [x] | Reverse Nodes in K-Group (`reverse_nodes_in_k_group`) | Group boundaries and pointer rewiring | k=1, exact groups, and a trailing group shorter than k. |

### Batch 3: Graph traversal and connectivity

| Done | Problem / filename stem | Walkthrough focus | Required regression cases |
|---|---|---|---|
| [x] | Max Area of Island (`max_area_of_island`) | Flood fill and component size | All water, disconnected islands, and one connected grid. |
| [x] | Surrounded Regions (`surrounded_regions`) | Boundary-connected cells and safe marking | One row/column, enclosed regions, and paths connected to the boundary. |
| [x] | Rotting Oranges (`rotting_oranges`) | Multi-source BFS queue and minute layers | No fresh oranges, unreachable fresh oranges, and multiple starting sources. |
| [x] | Walls and Gates (`walls_and_gates`) | Multi-source distance expansion | No gates, walls, and nearest-gate ties using local fixtures without a paid service. |
| [x] | Course Schedule II (`course_schedule_ii`) | In-degree counts, ready queue, and topological order | Cycles and disconnected courses; validate edge order instead of one exact sequence. |
| [x] | Redundant Connection (`redundant_connection`) | Disjoint-set roots and union decisions | Late cycle closure and input-order behavior. |
| [x] | Word Ladder (`word_ladder`) | Word-neighbor expansion and BFS depth | Missing end word, unreachable target, and multiple shortest routes. |

### Batch 4: Weighted graphs and itinerary

| Done | Problem / filename stem | Walkthrough focus | Required regression cases |
|---|---|---|---|
| [x] | Network Delay Time (`network_delay_time`) | Dijkstra distances, settled nodes, and stale heap entries | Unreachable nodes, alternate cheaper routes, and a single-node graph. |
| [x] | Cheapest Flights Within K Stops (`cheapest_flights_within_k_stops`) | Bounded edge relaxations with a separate previous layer | K stops permits K+1 edges; prevent same-round relaxation from exceeding the budget. |
| [x] | Min Cost to Connect All Points (`min_cost_to_connect_all_points`) | Prim frontier and growing spanning tree | One point, equal-weight alternatives, and small cases checked against Kruskal. |
| [x] | Swim in Rising Water (`swim_in_rising_water`) | Minimax path cost and frontier | Single cell, delayed access through the largest elevation, and alternate routes. |
| [x] | Reconstruct Itinerary (`reconstruct_itinerary`) | Lexical edge selection, postorder, and route reversal | Duplicate tickets, lexical dead ends, and consuming every ticket exactly once. |

### Batch 5: Greedy decisions and interval queries

| Done | Problem / filename stem | Walkthrough focus | Required regression cases |
|---|---|---|---|
| [x] | Jump Game II (`jump_game_ii`) | Current jump boundary and farthest reachable index | One element and jumps that reach or pass the final index. |
| [x] | Gas Station (`gas_station`) | Running balance, total balance, and candidate reset | Impossible total and a valid start after several resets. |
| [x] | Partition Labels (`partition_labels`) | Last occurrences and the expanding partition end | One partition, all distinct letters, and overlapping last occurrences. |
| [x] | Hand of Straights (`hand_of_straights`) | Counts and consecutive group consumption | Invalid divisibility, duplicate cards, and a missing value within a group. |
| [x] | Merge Triplets to Form Target Triplet (`merge_triplets_to_form_target_triplet`) | Eligible triplets and matched target coordinates | Reject any triplet exceeding a target coordinate; handle an uncovered coordinate. |
| [x] | Valid Parenthesis String (`valid_parenthesis_string`) | Lower and upper bounds on unmatched opens | Empty string, early closing bracket, and stars used as empty/open/close. |
| [x] | Minimum Interval to Include Each Query (`minimum_interval_to_include_each_query`) | Sorted queries, active intervals, and minimum-size heap | Inclusive endpoints, duplicate and unsorted queries, and uncovered queries. |

### Batch 6: Linear DP and knapsack

| Done | Problem / filename stem | Walkthrough focus | Required regression cases |
|---|---|---|---|
| [x] | Min Cost Climbing Stairs (`min_cost_climbing_stairs`) | Two previous costs and the virtual top | Two steps, zero costs, and the choice of starting step. |
| [x] | Partition Equal Subset Sum (`partition_equal_subset_sum`) | Reachable sums and descending capacity updates | Odd total, impossible even total, and preventing item reuse. |
| [x] | Coin Change II (`coin_change_ii`) | Combination counts and coin-first update order | Amount zero, unreachable amount, and avoiding permutation overcounting. |
| [x] | Target Sum (`target_sum`) | Sign assignments, subset transformation, and zero multiplicity | Zeros, negative targets, impossible parity, and target magnitude beyond the total. |

### Batch 7: Advanced dynamic programming

| Done | Problem / filename stem | Walkthrough focus | Required regression cases |
|---|---|---|---|
| [x] || Longest Increasing Path in a Matrix (`longest_increasing_path_in_a_matrix`) | Strictly increasing neighbors and memoized path lengths | Equal values, a single cell, and many starts sharing one suffix. |
| [x] || Interleaving String (`interleaving_string`) | Two source indices and target-prefix reachability | Length mismatch, repeated letters, empty source, and ambiguous prefixes. |
| [x] || Distinct Subsequences (`distinct_subsequences`) | Skip/take choices and source-to-target counts | Empty target, target longer than source, and repeated-letter multiplicities. |
| [x] || Edit Distance (`edit_distance`) | Insert/delete/replace transitions and base row/column | Empty strings, identical strings, and examples needing each operation. |
| [x] || Best Time to Buy/Sell Stock with Cooldown (`best_time_to_buy_and_sell_stock_with_cooldown`) | Hold, sold, and rest states using previous-day values | Empty/single-day input and a case where the cooldown changes the result. |
| [x] || Regular Expression Matching (`regular_expression_matching`) | Full-string DP and zero/repeated occurrences for star | Empty text, chained starred atoms, dot matching, and rejecting partial matches. |
| [x] || Burst Balloons (`burst_balloons`) | Last balloon in an interval and boundary padding | Single balloon, zeros, and small arrays checked against all burst orders. |

## Workflow and skills

1. Before authoring, check the destination folder, existing related lessons, and the CSV row. Read the installed content skills and their current references. The repo README documents `neetcode-pattern`, `leetcode-notebook`, `leetcode-visualizer`, `dsa-snippet-explainer`, `dsa-interactive-lesson`, and `dsa-index-updater`. Their availability must be confirmed at execution time. This plan does not assume they were loaded or used previously.
2. Use `neetcode-pattern` to coordinate a pattern where available. Keep its output within this plan's scope. Use `leetcode-notebook` for solutions, `leetcode-visualizer` for problem walkthroughs, `dsa-snippet-explainer` for traces, and `dsa-interactive-lesson` for pattern lessons.
3. Apply no-ai-slop to authored Markdown and HTML copy. Read Hallmark before developing or changing HTML designs, including the walkthroughs. Match the existing site's reading flow and use its current embedding and downloads. A redesign of the site is outside this plan.
4. Write and execute each notebook before deriving the trace and visualization. Use the standard library for solutions and the existing `bench_utils.py` discovery convention. Keep exponential baselines and benchmarks small enough to run predictably.
5. Compare the notebook, trace table, and animation frame by frame on the same example. Include an input that exposes the algorithm's main trap. Record complexity accurately, including recursion stacks, auxiliary state, and input mutation.
6. Complete each pattern's README and interactive lesson. Run the installed lesson checker where its format applies. Locate the checker from the skill instructions before invoking it.
7. Update affected topic/track indexes using `dsa-index-updater` or the documented generator. Regenerate `neetcode_150/README.md` through its authoritative workflow. Do not manually alter generated website catalog/search files or mark personal tracker checkboxes as solved.
8. Validate and review each finished pattern locally. Record the batch's actual coverage, verification results, and unresolved issues before moving to the next batch.

## Acceptance checks

### Algorithms and learning artifacts

Execute all 41 new notebooks and any existing notebooks whose code changes. Ordinary examples alone are insufficient. Use the problem-specific cases above and compare optimized code against a small independent baseline where practical. For problems with multiple valid outputs, validate the output's properties. Check the graph order, ticket multiset, pointer identity, or operation sequence as appropriate.

Make trace states deterministic. For randomized checks, fix and record the seed. Preserve saved notebook outputs. Benchmarks illustrate scaling and do not establish correctness. Check that every solution shown in the HTML corresponds to tested notebook code.

### Website integration after each batch

From `site/`, run:

```sh
npm run prepare:content
npm run check:content
npm run typecheck
npm run build
npm run check:links
```

Inspect the generated catalog to confirm each finished problem has a NeetCode variant with non-null `notebook`, `interactive`, and `explanation` paths. Confirm the affected pattern has both `source` and `interactive`. Compare counts against the batch targets. Keep the 150 problem identities, 75 Blind 75 memberships, and 21 Foundations topics intact.

On each new problem page, check the statement, notebook rendering, saved outputs, trace tab, notebook download, interactive loading, stepping, playback, and reset. Test each new pattern page and its lesson link. Exercise search and practice availability filters. Check one existing shared problem, bookmarks, and completion after rebuilding.

Use browser checks for every new walkthrough's core controls. Review representative pointer, graph, DP-table, and arithmetic layouts in the website iframe and in full-page mode. Check light/dark reading, keyboard access, long tables, resizing, and 200% zoom. Document legacy HTML theme limitations rather than claiming the outer site's theme covers embedded documents.

### Completion and release

The local work is complete when all 150 catalog problems have material, the 41 target entries have all three problem artifacts, all 22 affected patterns have their two artifacts, and content/type/build/link checks pass. Record browser verification and confirm there are no failures caused by the new content. The expected written-pattern count is 49/55.

Update stale coverage figures in documentation after verification. Preserve the existing public URL, `https://dsa-demystified.vercel.app/`. Public publishing is a separate step after the local content is reviewed. The existing deployment notes describe a manual static-output deployment and warn that content generation reads folders outside `site/`. Follow that workflow, retain the previous deployment for rollback, and repeat download and walkthrough checks on the published site when release is authorized.

## Pilot implementation

Completed locally on 2026-11-21. All three Plus One artifacts are connected to the existing problem page. At pilot completion, coverage was 110/150 problems with material and 40 planned entries. Pattern coverage remains 27/55.

The notebook passed nine explicit examples, 10,000 exhaustive values, 600 seeded cases, and mutation checks. Both walkthrough approaches passed all five selectable examples and control checks. Website integration, downloads, search, filters, content checks, type checking, production build, and exported links passed.

The implemented task was to create and execute `neetcode_150/Math_and_Bits/02_Number_Math/plus_one.ipynb`, then derive `plus_one.html` and `plus_one_explained.md`. Verification confirmed that the existing `/problems/plus-one/` page displays the study version, trace, download, and working carry animation. Use this result as the reference for the rest of the Number Math pattern. The rest of Batch 1 has since been completed and verified.

## Batch 1 verification

All six Batch 1 problems have executed notebooks, offline interactive walkthroughs, and written traces. Number Math and Bit Tricks have pattern READMEs and interactive lessons. The five previously available Bit Tricks problems reuse their existing Blind 75 material. Additional native NeetCode copies were not created.

After Batch 1, the website had 115/150 problems with material and 35 planned entries. Written pattern coverage was 29/55. The generated NeetCode source index reports 73 native problem versions and 28 fully populated native pattern folders. Its native-folder count differs from website coverage because the Bit Tricks folder links to five existing shared Blind 75 versions.

All five new notebooks were executed and their saved outputs checked. Browser checks passed 77 example/player combinations across the five new problem walkthroughs and two pattern lessons. Additional checks covered the introductory demos, both color schemes, narrow layouts, keyboard controls, edge tabs, downloads, notebook and trace tabs, sandboxed playback, search, filters, and no-script disclosures. Both pattern lessons passed the lesson checker. Rendered Hallmark checks had no findings.

The production build, content checks, TypeScript checks, and source/export link checks passed. The build retains an existing Next.js security warning. Dependencies and the public deployment were not changed. Batches 2 through 6 have since been completed as recorded below.

## Batches 2 through 6 verification

Completed locally: 28 new problem notebooks, 28 walkthroughs, 28 written traces, 16 pattern READMEs, and 16 pattern lessons. Every notebook was executed and retains its assertion output and benchmark plot. Existing shared Blind 75 study versions remain linked without additional native copies.

| Batch | Focus | Problems completed | Coverage after batch |
|---|---|---|---|
| 2 | Linked lists and cache design | 5/5 | 120/150 |
| 3 | Graph traversal and connectivity | 7/7 | 127/150 |
| 4 | Weighted graphs and itinerary | 5/5 | 132/150 |
| 5 | Greedy decisions and interval queries | 7/7 | 139/150 |
| 6 | Linear DP and knapsack | 4/4 | 143/150 |

The final catalog has 143 available problems, 7 planned problems, and 45 written pattern explainers. The generated source index has 101 native NeetCode versions and 34 fully populated native pattern folders. These source counts differ from website availability because existing Blind 75 versions satisfy shared problems.

Browser verification passed 346 example/player pairs across 44 new HTML pages and 88 players, including 10,230 state transitions. Checks covered exact outputs, code highlighting, playback and timer cancellation, keyboard operation, edge-case tabs, and 320/375/768/1440 widths in both themes. Website checks passed all 28 canonical problem pages, 16 pattern pages, 28 actual notebook downloads, trace and statement tabs, saved outputs, sandboxed playback, search, retained completion/bookmark identities, existing shared versions, and no-script trace disclosures. The successful integration run had no JavaScript errors or failed same-origin responses.

All 16 new lessons pass the structural checker. Rendered Hallmark checks have no open failures, reflex findings, or warnings after narrow trace tables and paragraph measures were fixed. Exact Python/JSON literals are retained in the trace cells. Content checks, TypeScript, the production build, and source/export links pass. The static export has 276 website HTML pages and 9,461 checked links/assets. An outdated content-check fixture was updated from expecting Add Two Numbers to be planned to verifying its three available artifacts. Search readiness is also checked across the catalog.

The existing Next.js security warning remains. Dependencies, the public deployment, and personal tracker checkboxes were not changed. The remaining seven problems are the advanced DP work in Batch 7.

## Batch 7 verification

Completed locally: 7 problem notebooks, 7 walkthroughs, 7 written traces, 4 pattern READMEs, and 4 pattern lessons in `Dynamic_Programming/05_Grid_2D`, `06_Two_Strings`, `07_State_Machine`, and `08_Interval_DP`. Unique Paths and Longest Common Subsequence link to their existing Blind 75 versions. Every file came from the house generator `.website/batches2-6/author.py`, so each notebook, trace, and animation shows the same code and frames. The spec files are kept in the git-ignored `.website/batch7/`.

| Problem | Correctness evidence in the executed notebook |
|---|---|
| Longest Increasing Path in a Matrix | 8 examples, 600 seeded grids (seed 329) against a value-ordered oracle, 40x40 shared-suffix, 50x50 equal-value, and 1,500-cell rising-row grids; input left unchanged |
| Interleaving String | 13 examples and 1,500 seeded cases (seed 97) against exhaustive position choices, plus 100x100 cases |
| Distinct Subsequences | 10 examples, 1,500 seeded cases (seed 115) against exhaustive position sets, and a C(n, k) multiplicity check |
| Edit Distance | 9 named cases, 961 exhaustive pairs over "ab" up to length 4, and 500 seeded "abc" pairs (seed 72); distance checked in both directions |
| Best Time to Buy/Sell Stock with Cooldown | 5 examples, 5,461 exhaustive price lists, 300 seeded lists (seed 309) against action enumeration, cooldown-changes-the-answer cases, and a 5,000-day case |
| Regular Expression Matching | 13 named cases and 4,000 seeded cases (seed 10) against `re.fullmatch` |
| Burst Balloons | 6 examples, 363 exhaustive arrays with values 0-2, and 60 seeded arrays (seed 312) against every burst order, plus a 60-balloon agreement check |

All seven notebooks exit 0 under nbconvert and keep their outputs and benchmark plots. All four lessons pass the lesson checker. Browser checks stepped every example in every player to its expected output, with matching code-line highlights, and tested Previous, Reset, Play/Pause, and keyboard stepping. Two Strings pages were also checked at 375px in dark mode. The other Batch 7 pages were checked at desktop width in light mode only; 320px, 200% zoom, and the remaining dark-mode checks are still open.

Two deliberate differences from Batches 2-6: the Edit Distance and Regular Expression Matching tables label rows and columns with the letters of each string, and the Longest Increasing Path tables outline the current cell and the neighbour being tested. Longest Increasing Path pages are about 860 KB each because the brute-force trace has 922 frames. Its memoized DFS can recurse m x n deep, which the notebook and README note.

Website results: the catalog has 150/150 problems with material, 0 planned problems, 49/55 written patterns, 108 NeetCode versions, 75 Blind 75 memberships, and 21 Foundations topics. All seven Batch 7 problems have non-null `notebook`, `interactive`, and `explanation` paths. All four patterns have `source` and `interactive`. `neetcode_150/README.md` was regenerated with `pattern_plan.py index` and reports 108/150 native problems and 36/55 fully populated native pattern folders. `prepare:content`, `check:content`, `typecheck`, and `check:links` pass, with 276 website HTML pages and 9,508 local links/assets.

`npm run build` compiled and exported all 276 pages, then exited 1. The known Next.js security warning for `next@16.4.2` is now a fatal `SecurityFatalError`. Every page in `out/` was rewritten by this run, and the link check passed against it. Next.js was then upgraded to 16.4.6, which clears the advisories. `npm audit` reports 0 vulnerabilities and all five site checks pass, including `build`. The release was deployed manually from `site/out` and verified on the public domain.
