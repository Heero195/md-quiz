# DATA MINING THEORY — SET 2/4 (30 QUESTIONS: PREPROCESSING, PATTERNS & CLASSIFICATION)
*(Questions 31–60: Preprocessing, Pattern Mining, Classification Intro)*

---

## PART 2: DATA, MEASUREMENTS, AND PREPROCESSING

**Question 1.** Which missing-value strategy avoids distorting feature correlations and shrinking attribute variance the most?
- A. Replacing every missing entry with the constant zero
- B. Model-based imputation using correlated attributes
- C. Filling every missing entry with the global column mean
- D. Duplicating the most frequent record repeatedly
Answer: B
> Explanation: Filling with a single constant or global mean artificially reduces variance and ignores feature correlations, whereas model-based imputation preserves relationships.

**Question 2.** In **Discrete Wavelet Transforms (DWT)**, why is DWT effective for compressing high-dimensional numeric signals?
- A. Retains a few strong coefficients and zeroes tiny ones
- B. Operates exclusively on unordered categorical text
- C. Expands dimensionality exponentially per frequency band
- D. Computes all-pairs Euclidean distances before filtering
Answer: A
> Explanation: DWT concentrates signal energy into a few large coefficients, enabling lossy compression with minimal reconstruction distortion.

**Question 3.** What does **Decimal Scaling** normalization adjust so every normalized value satisfies `|v'| < 1`?
- A. Covariance eigenvalues prior to linear projection
- B. Base-10 exponent `j` determined by `max(|v|)`
- C. Sample median to center skewed data at zero
- D. Interquartile range from lower and upper quartiles
Answer: B
> Explanation: Decimal scaling divides every value by `10^j`, where `j` is the smallest integer such that `max(|v'|) < 1`.

**Question 4.** Why is **one-hot encoding** usually preferred over arbitrary integer codes (`red=1, green=2, blue=3`) for nominal attributes in distance-based models?
- A. One-hot encoding forces zero variance on correlated features
- B. Integer codes impose false ordering and distances
- C. One-hot encoding turns continuous values into ordered ranks
- D. Nominal attributes already possess Euclidean magnitudes
Answer: B
> Explanation: Assigning 1, 2, 3 to nominal categories implies `blue - red = 2 × (green - red)`, which is invalid; one-hot encoding avoids false ordinality.

**Question 5.** What is a **Concept Hierarchy** used for in data preprocessing and OLAP?
- A. Initializing cluster centroids evenly in feature space
- B. Sorting transaction IDs before building TID-lists
- C. Computing KL divergence across continuous densities
- D. Mapping low-level values into higher-level concepts
Answer: D
> Explanation: Concept hierarchies enable data generalization and multi-level mining (roll-up/drill-down) across abstraction levels.

---

## PART 3: PATTERN MINING

**Question 6.** Why does the **Apriori** algorithm rely on the **Downward Closure** (anti-monotonicity) property?
- A. Every subset of an infrequent itemset must be frequent
- B. Every superset of an infrequent itemset is infrequent
- C. Apriori completes all mining in one database scan
- D. Rule confidence is anti-monotonic as itemsets grow
Answer: B
> Explanation: Because support cannot increase as an itemset grows, an infrequent k-itemset can never produce a frequent (k+1)-itemset.

**Question 7.** Which statement about **Confidence** in association rules is **TRUE**?
- A. Confidence must exceed `1.0` for strong rules
- B. Ignores consequent B's support and is not anti-monotonic
- C. Confidence is null-invariant across empty baskets
- D. Confidence is symmetric (`conf(A->B) = conf(B->A)`)
Answer: B
> Explanation: `conf(A -> B) = P(B|A)` is asymmetric and can look misleadingly high simply because `B` is very common overall.

**Question 8.** Why does **FP-Growth** typically outperform **Apriori** on large or dense databases?
- A. Uses FP-tree (2 scans) without candidates
- B. Avoids recursion by scanning the database `k` times
- C. Discards 1-itemsets only after enumerating 10-itemsets
- D. Runs Breadth-First Search with disk hash buckets
Answer: A
> Explanation: Eliminating costly candidate generation and repeated full database scans makes FP-Growth orders of magnitude faster on many workloads.

**Question 9.** Why are frequent items sorted in **frequency descending order** (`f-list`) when constructing an FP-tree?
- A. Descending order guarantees Lift exceeds one for all rules
- B. High-frequency items near root maximize prefix sharing
- C. Frequency order deletes duplicate items inside baskets
- D. Alphabetical order makes the tree a binary search tree
Answer: B
> Explanation: Putting high-frequency items at the top maximizes overlap among transaction prefixes, shrinking the FP-tree size.

**Question 10.** Why is the set of **Closed Frequent Itemsets** preferred over **Maximal Frequent Itemsets** when exact supports are needed?
- A. Closed patterns keep exact subset supports; maximal ones don't
- B. Maximal itemsets always outnumber closed itemsets
- C. Maximal itemsets cannot be found without BFS candidates
- D. Closed itemsets require `minsup = 0` to stay complete
Answer: A
> Explanation: Every frequent itemset's exact support equals the maximum support among its closed supersets; maximal itemsets only tell you whether a subset is frequent, not its exact support.

**Question 11.** How does **Apriori** generate candidate `k`-itemsets in the self-join step (`F_{k-1} ⋈ F_{k-1}`)?
- A. Joins 1-itemsets with `F_{k-1}` without subset pruning
- B. Merges raw transaction IDs directly into supersets
- C. Joins any two `(k-1)`-itemsets sharing zero items
- D. Pairs sorted `(k-1)`-itemsets sharing their first `k-2` items
Answer: D
> Explanation: Standard Apriori self-join pairs lexicographically sorted itemsets sharing a `(k-2)` prefix to form unique `k`-itemset candidates, followed by subset pruning.

**Question 12.** How does **ECLAT** represent and mine transaction data differently from Apriori?
- A. Conditional prefix trees storing zero TID values
- B. Horizontal bitmaps mined via BFS and hash trees
- C. Vertical TID-lists intersected via Depth-First Search
- D. Adjacency matrices decomposed via singular values
Answer: C
> Explanation: ECLAT uses vertical TID-lists and depth-first search, computing itemset support directly via TID-list intersection sizes.

**Question 13.** What is the key benefit of **Diffsets** over full **TID-lists** in ECLAT?
- A. Converts Depth-First Search into Breadth-First Search
- B. Stores excluded TID differences, saving memory on dense data
- C. Retains only null transactions missing both items
- D. Eliminates the minimum support threshold in DFS
Answer: B
> Explanation: On dense data where TID-lists are huge, tracking only the few excluded TIDs (diffset) cuts memory and intersection cost.

**Question 14.** Why are **Lift** and **Chi-square (χ²)** unreliable in huge transaction databases with many **null transactions**?
- A. Both ignore baskets containing both A and B together
- B. Lift is bounded inside `[0, 1]` regardless of correlation
- C. Chi-square is null-invariant and constant across DB sizes
- D. Both depend on null-transaction counts and shift with DB size
Answer: D
> Explanation: Adding millions of unrelated null transactions inflates `N` and dramatically changes Lift and χ², even though co-occurrence counts of A and B did not change.

**Question 15.** Which group consists **exclusively** of **null-invariant** interestingness measures?
- A. Accuracy, Recall, Specificity, Precision
- B. Support, Confidence, Lift, Chi-square
- C. Lift, Chi-square, Support, Imbalance Ratio
- D. AllConf, MaxConf, Jaccard, Cosine, Kulczynski
Answer: D
> Explanation: Null-invariant measures depend only on `sup(A)`, `sup(B)`, and `sup(A ∪ B)`, never on null transactions `sup(¬A ¬B)`.

**Question 16.** Why is **Kulczynski (Kulc)** commonly paired with **Imbalance Ratio (IR)** when evaluating patterns?
- A. Combining them eliminates building an FP-tree
- B. IR adjusts Kulc to include null-transaction counts
- C. Kulc always equals one whenever IR equals one
- D. Kulc measures symmetric correlation; IR exposes support skew
Answer: D
> Explanation: Two items can have high Kulc due to one-sided skew (e.g., advisor-advisee); IR exposes this support imbalance.

**Question 17.** What does `Lift(A, B) < 1` indicate about itemsets `A` and `B`?
- A. Positive correlation occurring more often than chance
- B. Negative correlation (one suppresses the other)
- C. Rule `A -> B` achieves 100% confidence overall
- D. Statistical independence with zero mutual influence
Answer: B
> Explanation: `Lift(A, B) = P(A ∪ B) / (P(A)P(B))`; values < 1 indicate negative dependence, = 1 independence, and > 1 positive correlation.

**Question 18.** In **Partition-based Apriori**, why is a **second full database scan** mandatory after finding locally frequent itemsets?
- A. Scan two discovers new 1-itemsets absent from partitions
- B. Local patterns may fail global support checks
- C. Scan one misses itemsets frequent in every partition
- D. Partitioning switches from horizontal records to diffsets
Answer: B
> Explanation: Every globally frequent itemset must be frequent in at least one partition (no false negatives), but locally frequent ones might not meet global `minsup`.

**Question 19.** In **Direct Hashing and Pruning (DHP)**, how does hashing prune candidate 2-itemsets early?
- A. Buckets with count below `minsup` prune all mapped 2-itemsets
- B. Hash tables eliminate all pair collisions in buckets
- C. Buckets above `minsup` guarantee all pairs are frequent
- D. Hashing TIDs removes duplicate baskets before scan one
Answer: A
> Explanation: Because a bucket count upper-bounds the support of every 2-itemset mapped to it, buckets below `minsup` prune all contained candidates.

**Question 20.** When generating **association rules** from a frequent `k`-itemset `L`, how does confidence enable rule pruning?
- A. Confidence rises monotonically as consequents grow larger
- B. Rules with empty antecedents yield highest confidence
- C. Support of `L` changes depending on consequent `S`
- D. If `L \ S -> S` fails `minconf`, larger `S'` also fail
Answer: D
> Explanation: Enlarging the consequent `S` shrinks the antecedent `L \ S`, which increases `sup(L \ S)` and decreases `conf = sup(L) / sup(L \ S)` (anti-monotonic in consequent size).

**Question 21.** What characterizes a **Negative Association Rule** (negatively correlated pattern)?
- A. Any positive association rule with confidence below 50%
- B. A rule mined only from records with missing values
- C. One itemset suppresses another (`Lift < 1`)
- D. A rule whose support is recorded as a negative number
Answer: C
> Explanation: Negative patterns capture substitute or mutually exclusive relationships (e.g., buying Brand X reduces likelihood of buying Brand Y).

**Question 22.** In **Constraint-based Pattern Mining**, what defines an **anti-monotonic constraint**?
- A. Violation by an itemset implies violation by all supersets
- B. Satisfaction implies every superset automatically violates it
- C. Checked only after mining all frequent patterns in full
- D. Pushing pruning conditions inside FP-Growth is impossible
Answer: A
> Explanation: Anti-monotonic constraints (like `minsup` or `max(price) ≤ v`) allow pruning supersets during search just like Apriori.

**Question 23.** What defines a **monotonic constraint** in constraint-based mining (assuming positive prices)?
- A. Strictly equivalent to `minsup` downward-closure pruning
- B. Satisfaction implies none of its supersets can ever satisfy it
- C. Validity flips at every odd itemset length `k`
- D. Satisfied by itemset implies satisfied by supersets
Answer: D
> Explanation: Once `sum(price) ≥ 100` is met, adding more positive-priced items keeps it true, so no further constraint checks are needed on supersets.

**Question 24.** In **Multi-level Association Rule Mining**, what problem occurs when applying one uniform `minsup` across all hierarchy levels?
- A. High-level rules look trivial while low-level items miss `minsup`
- B. All hierarchy levels output identical association rules
- C. Support counts become undefined at leaf taxonomy nodes
- D. Leaf items always get higher support than parent categories
Answer: A
> Explanation: Individual products (e.g., 2% skim milk) have far lower support than broad categories (milk), so reduced `minsup` is typically used at lower levels.

**Question 25.** What is the core idea behind **Sampling-based** frequent itemset mining (e.g., Toivonen's algorithm)?
- A. Replace FP-Growth trees with K-Means cluster centroids
- B. Mine a random sample and skip verifying on full data
- C. Mine a sample with lower `minsup`, verify globally
- D. Sort transactions by time and mine only the last 10%
Answer: C
> Explanation: Mining a sample with a slightly lowered threshold discovers nearly all frequent patterns in 1–2 scans while checking exact global supports afterward.

---

## PART 4: CLASSIFICATION

**Question 26.** What is the fundamental difference between **eager learners** and **lazy learners**?
- A. Lazy learners consistently achieve faster prediction latency
- B. Eager defers work until query; lazy builds a model upfront
- C. Decision Trees are lazy; k-NN and CBR are eager learners
- D. Eager builds a model upfront; lazy defers work until query
Answer: D
> Explanation: Decision Trees, Naïve Bayes, and Logistic Regression are eager; k-NN and CBR are lazy because they do work at query time.

**Question 27.** Why does **Decision Tree** induction use greedy top-down heuristics instead of searching for the globally optimal tree?
- A. Finding the optimal decision tree is NP-complete
- B. Greedy splitting guarantees minimum-depth trees always
- C. Decision trees are strictly limited to binary depth 2
- D. Greedy heuristics operate without training class labels
Answer: A
> Explanation: Exhaustive search over all attribute subsets and split orders is computationally intractable, so top-down greedy splitting (Hunt's algorithm) is used.

**Question 28.** How do **ID3**, **C4.5**, and **CART** differ in their splitting criteria and tree structure?
- A. ID3 uses Gini, C4.5 uses SSE, and CART uses Gain
- B. ID3: Gain; C4.5: Gain Ratio; CART: Gini
- C. All three use Gain Ratio with arbitrary multiway branching
- D. CART handles categorical only; ID3 handles numeric natively
Answer: B
> Explanation: ID3 prefers Information Gain (multiway splits), C4.5 normalizes by SplitInfo (Gain Ratio), and CART uses Gini Index for binary trees.

**Question 29.** What is the primary objective of **Tree Pruning** (pre-pruning and post-pruning) in Decision Trees?
- A. Raising training accuracy to 100% despite label noise
- B. Maximizing depth so every leaf holds one sample
- C. Curbing overfitting from branches fitted to noise
- D. Turning a multiway tree into a Naïve Bayes table
Answer: C
> Explanation: Unpruned trees memorize noise; pre-pruning (early stopping) and post-pruning (cost-complexity / error-based pruning) improve generalization on unseen data.

**Question 30.** Why is **Post-pruning** generally preferred over **Pre-pruning** in Decision Tree construction?
- A. Pre-pruning risks stopping early before useful splits
- B. Pre-pruning needs validation data; post-pruning never does
- C. Post-pruning guarantees zero training error on noise
- D. Post-pruning is always faster during initial training
Answer: A
> Explanation: Pre-pruning thresholds can halt growth prematurely before useful interaction splits appear; post-pruning grows the full tree first and then trims uninformative branches.
