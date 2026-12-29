# DATA MINING EXAM PREP — THEORY & CONCEPTS (120 QUESTIONS)
*(Pure theoretical & conceptual questions across all 6 modules: Introduction, Data & Preprocessing, Pattern Mining, Classification, Cluster Analysis, Outlier Detection)*

---

## PART 1: INTRODUCTION (10 questions)

**Question 1.** Which statement best distinguishes **Data Mining** from traditional **OLAP**?
- A. OLAP requires supervised class labels; Data Mining is strictly unsupervised
- B. OLAP discovers hidden predictive patterns; Data Mining only builds data cubes
- C. OLAP summarizes via queries; Data Mining finds hidden patterns
- D. OLAP runs only on streaming time-series; Data Mining runs only on relational tables
Answer: C
> Explanation: OLAP supports interactive querying and multidimensional summaries (roll-up, drill-down), whereas Data Mining automatically extracts non-trivial, previously unknown patterns.

**Question 2.** Which sequence accurately represents the **Knowledge Discovery in Databases (KDD)** pipeline?
- A. Selection → Mining → Cleaning → Evaluation → Integration → Presentation
- B. Integration → Transformation → Cleaning → Evaluation → Mining → Presentation
- C. Cleaning → Selection → Mining → Integration → Transformation → Presentation
- D. Cleaning → Integration → Selection → Transformation → Mining → Evaluation → Presentation
Answer: D
> Explanation: The first four steps prepare data (cleaning, integration, selection, transformation), followed by data mining, pattern evaluation, and knowledge presentation.

**Question 3.** Which of the following is the clearest example of **semi-structured data**?
- A. Normalized SQL tables with fixed column schemas
- B. JSON/XML documents with self-describing tags
- C. Fixed-dimension numeric feature matrices
- D. Raw binary audio and uncompressed bitmap images
Answer: B
> Explanation: JSON and XML have structural tags/keys without adhering to a rigid relational table schema.

**Question 4.** Which pair of data mining tasks belongs strictly to **descriptive** rather than **predictive** mining?
- A. Naive Bayes Classification and Support Vector Machines
- B. Association Rule Mining and Cluster Analysis
- C. Linear Regression and Gradient Boosted Trees
- D. Decision Tree Classification and Logistic Regression
Answer: B
> Explanation: Descriptive mining characterizes general properties and relationships in data (e.g., frequent patterns, clusters), whereas predictive mining infers target labels or numeric values.

**Question 5.** In **streaming data** mining, why are single-pass or sliding-window algorithms required instead of multi-pass batch algorithms?
- A. Streaming data must be persisted to disk before aggregation begins
- B. Streaming data contains only binary values unsuited to hash tables
- C. Apriori already finishes candidate generation in O(1) memory on streams
- D. Continuous, unbounded arrival prevents storing or scanning repeatedly
Answer: D
> Explanation: Streams cannot be stored completely or scanned repeatedly, so algorithms must process items incrementally with bounded memory.

**Question 6.** What distinguishes **Sequential Pattern Mining** from standard **Frequent Itemset Mining**?
- A. Tracks chronological order across transactions
- B. Frequent itemset mining requires timestamps on every item
- C. Sequential mining predicts supervised class labels over windows
- D. Sequential mining ignores minimum support thresholds
Answer: A
> Explanation: Frequent itemset mining looks at co-occurrence within single transactions, whereas sequential mining captures ordered sequences over time (e.g., buying a camera then a memory card).

**Question 7.** Which of the following is a **subjective** measure of pattern interestingness?
- A. Lift ratio from marginal item probabilities
- B. Unexpectedness relative to user beliefs
- C. Relative support count across transactions
- D. Conditional confidence of an association rule
Answer: B
> Explanation: Support, confidence, and lift are objective statistical measures; unexpectedness and actionability depend on the user's background knowledge and goals.

**Question 8.** What is the primary difference between **Outlier Detection** and **Cluster Analysis**?
- A. Clustering finds groups; outlier detection finds anomalies
- B. Clustering deletes minority classes; outlier detection merges all records
- C. Outlier detection requires balanced labels; clustering needs no distances
- D. Outlier detection maximizes cohesion; clustering isolates abnormal points
Answer: A
> Explanation: Clustering focuses on finding coherent majority structures, while outlier detection focuses on finding rare exceptions.

**Question 9.** Which major technical challenge arises from **high dimensionality** in modern data mining?
- A. Missing attribute values are interpolated without bias
- B. Data grows sparse and distance contrast fades
- C. Nearest-neighbor search drops to constant O(1) time
- D. Datasets become linearly separable regardless of noise
Answer: B
> Explanation: Under the curse of dimensionality, high-dimensional space becomes sparse and distance metrics lose discriminative power.

**Question 10.** What does **Privacy-Preserving Data Mining** primarily aim to achieve?
- A. Removing numeric attributes so only nominal labels remain
- B. Publishing raw records alongside anonymized cluster centroids
- C. Mining aggregate patterns without exposing individuals
- D. Disabling database encryption to speed up mining queries
Answer: C
> Explanation: Privacy-preserving data mining uses techniques like anonymization, perturbation, or federated learning to mine patterns while protecting personal privacy.

---

## PART 2: DATA, MEASUREMENTS, AND PREPROCESSING (25 questions)

**Question 11.** Which operations are mathematically meaningful for an **Ordinal** attribute (such as `grade = {A, B, C, D, F}`)?
- A. Equality (=, ≠) and ordering (<, >) only
- B. Ratio comparisons assuming an inherent zero-point
- C. Equality checks (=, ≠) only, with no ordering
- D. Addition and subtraction between adjacent ranks
Answer: A
> Explanation: Ordinal attributes preserve order so median and percentiles are meaningful, but intervals between ranks are not necessarily equal.

**Question 12.** Which measure of central tendency is **most robust** against extreme outliers in a numeric attribute?
- A. Midrange from minimum and maximum values
- B. Variance of squared deviations from the center
- C. Arithmetic mean across all observations
- D. Median determined by the middle rank position
Answer: D
> Explanation: The mean and midrange are heavily pulled by extreme values, whereas the median depends only on the middle rank(s).

**Question 13.** For a **symmetric unimodal** numeric distribution, how are Mean, Median, and Mode related?
- A. Mean < Median < Mode
- B. Mode < Median < Mean
- C. Mean, Median, and Mode coincide closely
- D. Mean equals twice Median while Mode sits at Q3
Answer: C
> Explanation: In a symmetric unimodal distribution (such as the Normal distribution), mean, median, and mode coincide at the center.

**Question 14.** Why is the **Mode** the only standard measure of central tendency applicable to **nominal** data?
- A. Nominal attributes can be averaged only after equal-width binning
- B. Nominal values lack ordering and arithmetic meaning
- C. Nominal data has an inherent zero-point breaking median ranks
- D. Nominal data always follows a symmetric Gaussian curve
Answer: B
> Explanation: Mean requires arithmetic values and median requires ordering, leaving mode as the valid central tendency for nominal categories.

**Question 15.** What does a **Q-Q plot** indicate when all plotted points lie closely along the 45-degree diagonal line `y = x`?
- A. Every observation in one sample is an outlier to the other
- B. One sample is strongly right-skewed and the other left-skewed
- C. The two variables have zero covariance and are independent
- D. Samples share matching shape and location
Answer: D
> Explanation: A Q-Q plot maps corresponding quantiles of two distributions; alignment along `y = x` indicates matching distributional shape and location.

**Question 16.** What does a **Scatter plot** primarily visualize?
- A. Sorted frequency counts of one categorical variable
- B. Merge heights across levels of a clustering dendrogram
- C. Bivariate relationships, trends, clusters, and outliers
- D. Five-number summary quartiles and whiskers of one feature
Answer: C
> Explanation: Scatter plots display pairs `(x, y)` of numeric attributes to reveal linear/nonlinear trends, groupings, and anomalies.

**Question 17.** When testing independence between two **categorical** attributes via a **Chi-square (χ²) test**, what does a very large χ² value (and tiny p-value) imply?
- A. The two attributes are statistically independent
- B. Attributes are correlated or dependent
- C. One attribute has zero variance and should be removed
- D. Both attributes must be interval-scaled rather than nominal
Answer: B
> Explanation: Large deviations between observed and expected counts under independence produce a high χ² value, rejecting the null hypothesis of independence.

**Question 18.** Why is **Cosine similarity** preferred over **Euclidean distance** when comparing high-dimensional sparse text documents (TF-IDF vectors)?
- A. Cosine similarity strictly satisfies the triangle inequality
- B. Ignores document length and compares term orientation
- C. Euclidean distance cannot process non-negative sparse vectors
- D. Cosine similarity converts nominal keywords into intervals
Answer: B
> Explanation: Two documents with identical topic proportions but different lengths have a large Euclidean distance yet a Cosine similarity close to 1.

**Question 19.** Why is **asymmetric binary similarity (Jaccard)** used instead of **simple matching coefficient** for market basket or rare disease diagnosis data?
- A. Jaccard allows negative scores when items never co-occur
- B. Jaccard includes 0-0 matches equally in numerator and denominator
- C. Uninformative 0-0 matches would otherwise dominate similarity
- D. Simple matching ignores 1-1 matches on sparse attributes
Answer: C
> Explanation: In sparse basket data, two customers both NOT buying thousands of items is uninformative; excluding `t` (0-0 matches) focuses on shared purchases.

**Question 20.** Which metric axioms are **violated** by **Kullback-Leibler (KL) divergence** `D_KL(P || Q)`?
- A. Sensitivity when `q(x)` nears zero while `p(x) > 0`
- B. Applicability to discrete probability distributions
- C. Non-negativity (`D_KL ≥ 0`) and `D_KL(P || P) = 0`
- D. Symmetry (`D_KL(P || Q) = D_KL(Q || P)`) and Triangle Inequality
Answer: D
> Explanation: KL divergence is always ≥ 0 and 0 iff P = Q, but it is asymmetric and violates the triangle inequality, so it is not a true metric.

**Question 21.** In **Data Cleaning**, how does **binning** smooth noisy numeric data?
- A. Replaces sorted values by bin means or boundaries
- B. Drops attributes whose variance exceeds a fixed threshold
- C. Masks extreme values using random hash strings
- D. Applies Apriori pruning to remove infrequent values
Answer: A
> Explanation: Binning smooths local noise by consulting neighboring values within each sorted bin.

**Question 22.** What is the **Entity Identification problem** in **Data Integration**?
- A. Matching schema fields across heterogeneous sources
- B. Removing extreme numeric outliers from a single table
- C. Selecting the number of clusters K before running K-Means
- D. Splitting data into stratified train, validation, and test sets
Answer: A
> Explanation: Data integration must resolve naming conflicts, structural differences, and value representation mismatches for the same real-world entity.

**Question 23.** What is the key difference between **Feature Selection** and **Feature Extraction (e.g., PCA)**?
- A. Extraction preserves original feature meaning better than selection
- B. Selection handles streams only; PCA handles nominal data only
- C. Selection keeps original features; extraction builds new ones
- D. Selection creates nonlinear features; PCA drops raw columns
Answer: C
> Explanation: Filter/wrapper/embedded feature selection chooses original attributes, whereas PCA projects data onto new orthogonal principal components.

**Question 24.** Which statement is **TRUE** about **Principal Component Analysis (PCA)**?
- A. The first principal component captures maximum data variance
- B. Principal components remain strongly correlated with each other
- C. PCA operates directly on unencoded nominal categories
- D. PCA requires class labels to maximize class separation
Answer: A
> Explanation: PCA is unsupervised and produces mutually orthogonal components ordered by decreasing explained variance.

**Question 25.** How does **t-SNE** improve upon standard **SNE** for low-dimensional visualization?
- A. Enforces a strictly linear orthogonal projection like PCA
- B. Uses a Student-t kernel in low-D to curb crowding
- C. Replaces KL divergence with Cosine similarity maximization
- D. Uses class labels to anchor clusters in 2D space
Answer: B
> Explanation: Using a Student-t distribution with 1 degree of freedom in the embedding space prevents moderately distant points from crowding together.

**Question 26.** Which transformation maps values into `[0, 1]` while **preserving exact linear relationships** among original data values?
- A. Equal-frequency binning
- B. ChiMerge discretization
- C. Logarithmic transformation
- D. Min-Max normalization
Answer: D
> Explanation: Min-Max normalization is a linear affine transformation that preserves relative distances and distribution shape.

**Question 27.** Why is **Z-score normalization** often preferred over **Min-Max normalization** when extreme outliers exist?
- A. Min-Max requires data to follow an exact Gaussian curve
- B. Z-score works directly on unordered nominal categories
- C. Outliers squeeze normal values under Min-Max; Z-score uses mean/SD
- D. Z-score strictly bounds every value inside [0, 1]
Answer: C
> Explanation: Min-Max depends directly on min and max, making it vulnerable to extreme outliers squeezing the bulk of the data.

**Question 28.** In **Data Reduction**, what distinguishes **Parametric** from **Nonparametric** numerosity reduction?
- A. Histograms are parametric; linear regression is nonparametric
- B. Nonparametric methods assume a multivariate normal population
- C. Parametric fits parameters; nonparametric stores summaries
- D. Parametric stores raw samples; nonparametric stores coefficients
Answer: C
> Explanation: Parametric reduction estimates model parameters (such as slope/intercept), whereas nonparametric reduction summarizes distributions without fixed distributional forms.

**Question 29.** Which discretization method is **supervised** (uses class label information)?
- A. Equal-width interval binning
- B. Entropy-based discretization and ChiMerge
- C. Simple random sampling without replacement
- D. Equal-frequency quantile binning
Answer: B
> Explanation: Supervised discretization methods (entropy-based splitting, ChiMerge) use class labels to determine split or merge boundaries that preserve class purity.

**Question 30.** What is the primary purpose of **Stratified Sampling**?
- A. Guaranteeing zero variance in every continuous feature
- B. Preserving original class proportions inside the sample
- C. Converting continuous features into discrete integer bins
- D. Sampling only from the majority class to boost accuracy
Answer: B
> Explanation: Stratified sampling divides data into strata (classes) and samples proportionally from each, preserving minority classes in imbalanced datasets.

**Question 31.** Which missing-value strategy avoids distorting feature correlations and shrinking attribute variance the most?
- A. Replacing every missing entry with the constant zero
- B. Model-based imputation using correlated attributes
- C. Filling every missing entry with the global column mean
- D. Duplicating the most frequent record repeatedly
Answer: B
> Explanation: Filling with a single constant or global mean artificially reduces variance and ignores feature correlations, whereas model-based imputation preserves relationships.

**Question 32.** In **Discrete Wavelet Transforms (DWT)**, why is DWT effective for compressing high-dimensional numeric signals?
- A. Retains a few strong coefficients and zeroes tiny ones
- B. Operates exclusively on unordered categorical text
- C. Expands dimensionality exponentially per frequency band
- D. Computes all-pairs Euclidean distances before filtering
Answer: A
> Explanation: DWT concentrates signal energy into a few large coefficients, enabling lossy compression with minimal reconstruction distortion.

**Question 33.** What does **Decimal Scaling** normalization adjust so every normalized value satisfies `|v'| < 1`?
- A. Covariance eigenvalues prior to linear projection
- B. Base-10 exponent `j` determined by `max(|v|)`
- C. Sample median to center skewed data at zero
- D. Interquartile range from lower and upper quartiles
Answer: B
> Explanation: Decimal scaling divides every value by `10^j`, where `j` is the smallest integer such that `max(|v'|) < 1`.

**Question 34.** Why is **one-hot encoding** usually preferred over arbitrary integer codes (`red=1, green=2, blue=3`) for nominal attributes in distance-based models?
- A. One-hot encoding forces zero variance on correlated features
- B. Integer codes impose false ordering and distances
- C. One-hot encoding turns continuous values into ordered ranks
- D. Nominal attributes already possess Euclidean magnitudes
Answer: B
> Explanation: Assigning 1, 2, 3 to nominal categories implies `blue - red = 2 × (green - red)`, which is invalid; one-hot encoding avoids false ordinality.

**Question 35.** What is a **Concept Hierarchy** used for in data preprocessing and OLAP?
- A. Initializing cluster centroids evenly in feature space
- B. Sorting transaction IDs before building TID-lists
- C. Computing KL divergence across continuous densities
- D. Mapping low-level values into higher-level concepts
Answer: D
> Explanation: Concept hierarchies enable data generalization and multi-level mining (roll-up/drill-down) across abstraction levels.

---

## PART 3: PATTERN MINING (20 questions)

**Question 36.** Why does the **Apriori** algorithm rely on the **Downward Closure** (anti-monotonicity) property?
- A. Every subset of an infrequent itemset must be frequent
- B. Every superset of an infrequent itemset is infrequent
- C. Apriori completes all mining in one database scan
- D. Rule confidence is anti-monotonic as itemsets grow
Answer: B
> Explanation: Because support cannot increase as an itemset grows, an infrequent k-itemset can never produce a frequent (k+1)-itemset.

**Question 37.** Which statement about **Confidence** in association rules is **TRUE**?
- A. Confidence must exceed `1.0` for strong rules
- B. Ignores consequent B's support and is not anti-monotonic
- C. Confidence is null-invariant across empty baskets
- D. Confidence is symmetric (`conf(A->B) = conf(B->A)`)
Answer: B
> Explanation: `conf(A -> B) = P(B|A)` is asymmetric and can look misleadingly high simply because `B` is very common overall.

**Question 38.** Why does **FP-Growth** typically outperform **Apriori** on large or dense databases?
- A. Uses FP-tree (2 scans) without candidates
- B. Avoids recursion by scanning the database `k` times
- C. Discards 1-itemsets only after enumerating 10-itemsets
- D. Runs Breadth-First Search with disk hash buckets
Answer: A
> Explanation: Eliminating costly candidate generation and repeated full database scans makes FP-Growth orders of magnitude faster on many workloads.

**Question 39.** Why are frequent items sorted in **frequency descending order** (`f-list`) when constructing an FP-tree?
- A. Descending order guarantees Lift exceeds one for all rules
- B. High-frequency items near root maximize prefix sharing
- C. Frequency order deletes duplicate items inside baskets
- D. Alphabetical order makes the tree a binary search tree
Answer: B
> Explanation: Putting high-frequency items at the top maximizes overlap among transaction prefixes, shrinking the FP-tree size.

**Question 40.** Why is the set of **Closed Frequent Itemsets** preferred over **Maximal Frequent Itemsets** when exact supports are needed?
- A. Closed patterns keep exact subset supports; maximal ones don't
- B. Maximal itemsets always outnumber closed itemsets
- C. Maximal itemsets cannot be found without BFS candidates
- D. Closed itemsets require `minsup = 0` to stay complete
Answer: A
> Explanation: Every frequent itemset's exact support equals the maximum support among its closed supersets; maximal itemsets only tell you whether a subset is frequent, not its exact support.

**Question 41.** How does **Apriori** generate candidate `k`-itemsets in the self-join step (`F_{k-1} ⋈ F_{k-1}`)?
- A. Joins 1-itemsets with `F_{k-1}` without subset pruning
- B. Merges raw transaction IDs directly into supersets
- C. Joins any two `(k-1)`-itemsets sharing zero items
- D. Pairs sorted `(k-1)`-itemsets sharing their first `k-2` items
Answer: D
> Explanation: Standard Apriori self-join pairs lexicographically sorted itemsets sharing a `(k-2)` prefix to form unique `k`-itemset candidates, followed by subset pruning.

**Question 42.** How does **ECLAT** represent and mine transaction data differently from Apriori?
- A. Conditional prefix trees storing zero TID values
- B. Horizontal bitmaps mined via BFS and hash trees
- C. Vertical TID-lists intersected via Depth-First Search
- D. Adjacency matrices decomposed via singular values
Answer: C
> Explanation: ECLAT uses vertical TID-lists and depth-first search, computing itemset support directly via TID-list intersection sizes.

**Question 43.** What is the key benefit of **Diffsets** over full **TID-lists** in ECLAT?
- A. Converts Depth-First Search into Breadth-First Search
- B. Stores excluded TID differences, saving memory on dense data
- C. Retains only null transactions missing both items
- D. Eliminates the minimum support threshold in DFS
Answer: B
> Explanation: On dense data where TID-lists are huge, tracking only the few excluded TIDs (diffset) cuts memory and intersection cost.

**Question 44.** Why are **Lift** and **Chi-square (χ²)** unreliable in huge transaction databases with many **null transactions**?
- A. Both ignore baskets containing both A and B together
- B. Lift is bounded inside `[0, 1]` regardless of correlation
- C. Chi-square is null-invariant and constant across DB sizes
- D. Both depend on null-transaction counts and shift with DB size
Answer: D
> Explanation: Adding millions of unrelated null transactions inflates `N` and dramatically changes Lift and χ², even though co-occurrence counts of A and B did not change.

**Question 45.** Which group consists **exclusively** of **null-invariant** interestingness measures?
- A. Accuracy, Recall, Specificity, Precision
- B. Support, Confidence, Lift, Chi-square
- C. Lift, Chi-square, Support, Imbalance Ratio
- D. AllConf, MaxConf, Jaccard, Cosine, Kulczynski
Answer: D
> Explanation: Null-invariant measures depend only on `sup(A)`, `sup(B)`, and `sup(A ∪ B)`, never on null transactions `sup(¬A ¬B)`.

**Question 46.** Why is **Kulczynski (Kulc)** commonly paired with **Imbalance Ratio (IR)** when evaluating patterns?
- A. Combining them eliminates building an FP-tree
- B. IR adjusts Kulc to include null-transaction counts
- C. Kulc always equals one whenever IR equals one
- D. Kulc measures symmetric correlation; IR exposes support skew
Answer: D
> Explanation: Two items can have high Kulc due to one-sided skew (e.g., advisor-advisee); IR exposes this support imbalance.

**Question 47.** What does `Lift(A, B) < 1` indicate about itemsets `A` and `B`?
- A. Positive correlation occurring more often than chance
- B. Negative correlation (one suppresses the other)
- C. Rule `A -> B` achieves 100% confidence overall
- D. Statistical independence with zero mutual influence
Answer: B
> Explanation: `Lift(A, B) = P(A ∪ B) / (P(A)P(B))`; values < 1 indicate negative dependence, = 1 independence, and > 1 positive correlation.

**Question 48.** In **Partition-based Apriori**, why is a **second full database scan** mandatory after finding locally frequent itemsets?
- A. Scan two discovers new 1-itemsets absent from partitions
- B. Local patterns may fail global support checks
- C. Scan one misses itemsets frequent in every partition
- D. Partitioning switches from horizontal records to diffsets
Answer: B
> Explanation: Every globally frequent itemset must be frequent in at least one partition (no false negatives), but locally frequent ones might not meet global `minsup`.

**Question 49.** In **Direct Hashing and Pruning (DHP)**, how does hashing prune candidate 2-itemsets early?
- A. Buckets with count below `minsup` prune all mapped 2-itemsets
- B. Hash tables eliminate all pair collisions in buckets
- C. Buckets above `minsup` guarantee all pairs are frequent
- D. Hashing TIDs removes duplicate baskets before scan one
Answer: A
> Explanation: Because a bucket count upper-bounds the support of every 2-itemset mapped to it, buckets below `minsup` prune all contained candidates.

**Question 50.** When generating **association rules** from a frequent `k`-itemset `L`, how does confidence enable rule pruning?
- A. Confidence rises monotonically as consequents grow larger
- B. Rules with empty antecedents yield highest confidence
- C. Support of `L` changes depending on consequent `S`
- D. If `L \ S -> S` fails `minconf`, larger `S'` also fail
Answer: D
> Explanation: Enlarging the consequent `S` shrinks the antecedent `L \ S`, which increases `sup(L \ S)` and decreases `conf = sup(L) / sup(L \ S)` (anti-monotonic in consequent size).

**Question 51.** What characterizes a **Negative Association Rule** (negatively correlated pattern)?
- A. Any positive association rule with confidence below 50%
- B. A rule mined only from records with missing values
- C. One itemset suppresses another (`Lift < 1`)
- D. A rule whose support is recorded as a negative number
Answer: C
> Explanation: Negative patterns capture substitute or mutually exclusive relationships (e.g., buying Brand X reduces likelihood of buying Brand Y).

**Question 52.** In **Constraint-based Pattern Mining**, what defines an **anti-monotonic constraint**?
- A. Violation by an itemset implies violation by all supersets
- B. Satisfaction implies every superset automatically violates it
- C. Checked only after mining all frequent patterns in full
- D. Pushing pruning conditions inside FP-Growth is impossible
Answer: A
> Explanation: Anti-monotonic constraints (like `minsup` or `max(price) ≤ v`) allow pruning supersets during search just like Apriori.

**Question 53.** What defines a **monotonic constraint** in constraint-based mining (assuming positive prices)?
- A. Strictly equivalent to `minsup` downward-closure pruning
- B. Satisfaction implies none of its supersets can ever satisfy it
- C. Validity flips at every odd itemset length `k`
- D. Satisfied by itemset implies satisfied by supersets
Answer: D
> Explanation: Once `sum(price) ≥ 100` is met, adding more positive-priced items keeps it true, so no further constraint checks are needed on supersets.

**Question 54.** In **Multi-level Association Rule Mining**, what problem occurs when applying one uniform `minsup` across all hierarchy levels?
- A. High-level rules look trivial while low-level items miss `minsup`
- B. All hierarchy levels output identical association rules
- C. Support counts become undefined at leaf taxonomy nodes
- D. Leaf items always get higher support than parent categories
Answer: A
> Explanation: Individual products (e.g., 2% skim milk) have far lower support than broad categories (milk), so reduced `minsup` is typically used at lower levels.

**Question 55.** What is the core idea behind **Sampling-based** frequent itemset mining (e.g., Toivonen's algorithm)?
- A. Replace FP-Growth trees with K-Means cluster centroids
- B. Mine a random sample and skip verifying on full data
- C. Mine a sample with lower `minsup`, verify globally
- D. Sort transactions by time and mine only the last 10%
Answer: C
> Explanation: Mining a sample with a slightly lowered threshold discovers nearly all frequent patterns in 1–2 scans while checking exact global supports afterward.

---

## PART 4: CLASSIFICATION (25 questions)

**Question 56.** What is the fundamental difference between **eager learners** and **lazy learners**?
- A. Lazy learners consistently achieve faster prediction latency
- B. Eager defers work until query; lazy builds a model upfront
- C. Decision Trees are lazy; k-NN and CBR are eager learners
- D. Eager builds a model upfront; lazy defers work until query
Answer: D
> Explanation: Decision Trees, Naïve Bayes, and Logistic Regression are eager; k-NN and CBR are lazy because they do work at query time.

**Question 57.** Why does **Decision Tree** induction use greedy top-down heuristics instead of searching for the globally optimal tree?
- A. Finding the optimal decision tree is NP-complete
- B. Greedy splitting guarantees minimum-depth trees always
- C. Decision trees are strictly limited to binary depth 2
- D. Greedy heuristics operate without training class labels
Answer: A
> Explanation: Exhaustive search over all attribute subsets and split orders is computationally intractable, so top-down greedy splitting (Hunt's algorithm) is used.

**Question 58.** How do **ID3**, **C4.5**, and **CART** differ in their splitting criteria and tree structure?
- A. ID3 uses Gini, C4.5 uses SSE, and CART uses Gain
- B. ID3: Gain; C4.5: Gain Ratio; CART: Gini
- C. All three use Gain Ratio with arbitrary multiway branching
- D. CART handles categorical only; ID3 handles numeric natively
Answer: B
> Explanation: ID3 prefers Information Gain (multiway splits), C4.5 normalizes by SplitInfo (Gain Ratio), and CART uses Gini Index for binary trees.

**Question 59.** What is the primary objective of **Tree Pruning** (pre-pruning and post-pruning) in Decision Trees?
- A. Raising training accuracy to 100% despite label noise
- B. Maximizing depth so every leaf holds one sample
- C. Curbing overfitting from branches fitted to noise
- D. Turning a multiway tree into a Naïve Bayes table
Answer: C
> Explanation: Unpruned trees memorize noise; pre-pruning (early stopping) and post-pruning (cost-complexity / error-based pruning) improve generalization on unseen data.

**Question 60.** Why is **Post-pruning** generally preferred over **Pre-pruning** in Decision Tree construction?
- A. Pre-pruning risks stopping early before useful splits
- B. Pre-pruning needs validation data; post-pruning never does
- C. Post-pruning guarantees zero training error on noise
- D. Post-pruning is always faster during initial training
Answer: A
> Explanation: Pre-pruning thresholds can halt growth prematurely before useful interaction splits appear; post-pruning grows the full tree first and then trims uninformative branches.

**Question 61.** Why does **Naïve Bayes** often perform well even when its **conditional independence** assumption is violated?
- A. Only the winning class rank (`argmax`) matters, not exact probs
- B. Naïve Bayes drops correlated features during preprocessing
- C. Internally trains boosted trees to adjust dependencies
- D. Conditional independence holds strictly on real datasets
Answer: A
> Explanation: Even biased probability estimates can preserve the correct winning class boundary (`argmax`), making Naïve Bayes robust especially in text classification.

**Question 62.** Why is **Laplace smoothing (Laplacian correction)** critical in categorical Naïve Bayes?
- A. Removes class prior probabilities from Bayes' theorem
- B. Turns multi-class classification into density clustering
- C. Converts continuous features into equal-frequency bins
- D. Stops zero counts from zeroing out posteriors
Answer: D
> Explanation: Multiplying by zero sets the entire posterior numerator to zero regardless of how strongly other attributes support that class.

**Question 63.** Why do practical Naïve Bayes implementations sum **log-probabilities** (`log P(C) + ∑ log P(x_k | C)`) instead of multiplying raw probabilities?
- A. Converts Naïve Bayes into a margin-maximizing linear SVM
- B. Summing logs removes the conditional independence assumption
- C. Avoids floating-point underflow on small products
- D. Logarithms force conditional probabilities to be integers
Answer: C
> Explanation: With hundreds or thousands of features (e.g., word tokens), products of small numbers underflow to 0.0 in floating-point arithmetic.

**Question 64.** In **k-NN**, why is **feature scaling** (normalization) essential before computing Euclidean distances?
- A. Feature scaling converts k-NN into an eager learner
- B. k-NN crashes on unnormalized floating-point numbers
- C. Large-scale features dominate distances over small ones
- D. Scaling guarantees `k = 1` gives optimal accuracy
Answer: C
> Explanation: Distance metrics treat all coordinates equally in scale, so unscaled large-range features drown out smaller-range informative features.

**Question 65.** What happens to the **Bias–Variance** behavior of **k-NN** as `k` grows large toward `N`?
- A. Overfitting and training accuracy rise toward 100%
- B. Decision boundaries become invariant to class ratios
- C. Variance drops, bias rises, boundaries smooth toward majority
- D. Variance rises, bias drops, making boundaries jagged
Answer: C
> Explanation: Small `k` yields complex, noisy boundaries (high variance, low bias), whereas very large `k` oversmooths (low variance, high bias).

**Question 66.** How does **Distance-weighted k-NN** improve upon standard unweighted majority-vote k-NN?
- A. Collapses every neighborhood to behave like `k = 1`
- B. Distant neighbors get larger weights in local voting
- C. Closer neighbors get higher weight (e.g., `1 / d²`)
- D. Removes the need for any distance metric or scaling
Answer: C
> Explanation: Weighting votes inversely by distance ensures very near neighbors outweigh farther ones inside the `k`-neighborhood.

**Question 67.** Why is **Linear Regression** ill-suited for binary classification compared to **Logistic Regression**?
- A. Outputs are unbounded and skewed by distant points
- B. Logistic regression cannot output calibrated probabilities
- C. Logistic regression solves via closed-form matrix inverse
- D. Linear regression uses sigmoid to bound outputs in `[0, 1]`
Answer: A
> Explanation: Logistic regression passes the linear score through the sigmoid function to bound predictions cleanly in `(0, 1)` and optimizes log-likelihood/cross-entropy.

**Question 68.** Which statement accurately describes the **Bias–Variance tradeoff** as model complexity increases?
- A. Simple models: high variance; complex models: high bias
- B. Higher complexity cuts both bias and variance indefinitely
- C. Simple: high bias; complex: high variance
- D. Validation error decreases monotonically as complexity grows
Answer: C
> Explanation: Total generalization error combines bias², variance, and irreducible noise; the optimal complexity balances underfitting and overfitting.

**Question 69.** Why must the **test set** NEVER be used for hyperparameter tuning or feature selection?
- A. Cross-validation forbids creating a test partition
- B. Test sets do not contain ground-truth class labels
- C. Leaks test info, creating optimistic bias
- D. Causes gradient descent optimization to diverge
Answer: C
> Explanation: Model selection must use a separate validation set or nested cross-validation; the test set must remain untouched until final evaluation.

**Question 70.** When is **Stratified k-fold Cross-Validation** especially valuable?
- A. Imbalanced classes, keeping class ratios in every fold
- B. Setting `k = N` in Leave-One-Out Cross-Validation
- C. Performing unsupervised K-Means without labels
- D. Dataset contains only a single homogeneous class
Answer: A
> Explanation: Random folds on imbalanced data could leave some folds with zero minority-class samples; stratification keeps fold proportions representative.

**Question 71.** On an **ROC curve** (TPR vs. FPR), what does a curve hugging the **top-left corner `(0, 1)`** indicate?
- A. Random guessing corresponding to an AUC near 0.50
- B. Worse-than-random predictions needing label inversion
- C. Strong separation (high TPR, low FPR, AUC near 1)
- D. Severe overfitting giving zero recall on test data
Answer: C
> Explanation: The ideal classifier achieves TPR = 1 and FPR = 0 at `(0, 1)`, maximizing Area Under the Curve (AUC).

**Question 72.** Why can **ROC-AUC** look misleadingly optimistic on **severely imbalanced** datasets compared to a **Precision–Recall (PR) curve**?
- A. ROC curves cannot handle binary classification thresholds
- B. Large TN keeps FPR tiny despite False Positives
- C. ROC ignores True Positives when positives are under 5%
- D. PR curves always produce AUC = 1.0 on imbalanced data
Answer: B
> Explanation: Because `TN` dominates the denominator of FPR in rare-event detection (e.g., 99.9% negative), PR curves give a clearer view of positive-class detection quality.

**Question 73.** Mathematically, what does the **`F1`-score** compute from Precision and Recall?
- A. Arithmetic mean `(P + R) / 2` weighting both equally
- B. Harmonic mean `2PR / (P + R)` penalizing extreme gaps
- C. Absolute difference between TPR and FPR across cutoffs
- D. Geometric mean of overall Accuracy and Specificity
Answer: B
> Explanation: The harmonic mean `2PR / (P + R)` stays low unless both Precision and Recall are high.

**Question 74.** How does **Random Forest** reduce the variance of individual Decision Trees?
- A. Trains trees sequentially on residuals with small steps
- B. Prunes every single tree to depth 1 before voting
- C. Data bagging plus random feature subsampling at splits
- D. Removes random sampling so trees see every feature
Answer: C
> Explanation: Feature subsampling decorrelates trees so dominant predictors do not make every tree look identical, maximizing variance reduction from bagging.

**Question 75.** What is the **Out-of-Bag (OOB) error** in Bagging and Random Forest?
- A. Training error on samples inside each tree's bootstrap
- B. Reconstruction error after projecting features via PCA
- C. Error caused by missing values during split selection
- D. Error on samples omitted by each bootstrap (~36.8%)
Answer: D
> Explanation: Since each bootstrap sample leaves out ~1/e ≈ 36.8% of instances, OOB evaluation gives an unbiased internal estimate of test error without a separate validation split.

**Question 76.** How does **Gradient Boosting (e.g., XGBoost)** differ fundamentally from **Bagging (e.g., Random Forest)**?
- A. Bagging trains sequentially; Boosting trains in parallel
- B. Boosting is sequential (bias); Bagging is parallel (variance)
- C. Bagging gives exponential weights to errors each round
- D. Boosting cannot overfit regardless of tree count
Answer: B
> Explanation: Bagging averages independent trees to stabilize high-variance models; Boosting iteratively fits residuals/gradients to reduce bias.

**Question 77.** In **AdaBoost**, what happens to the weight of a training sample **misclassified** in the current round?
- A. Weight increases so later learners focus on it
- B. Ground-truth class label is flipped to match the vote
- C. Sample weight drops immediately to zero to avoid noise
- D. Sample weights remain uniform across every round
Answer: A
> Explanation: AdaBoost reweights hard misclassified examples upward and assigns higher voting power `α_i` to more accurate weak learners.

**Question 78.** Why is **SMOTE** often preferred over simple **random oversampling** for imbalanced data?
- A. Randomly deletes majority records to match counts
- B. Replaces supervised learning with K-Means clustering
- C. Works exclusively on balanced multi-class datasets
- D. Interpolates synthetic minority points, curbing duplicates
Answer: D
> Explanation: Simple duplication repeats identical points, causing decision trees/classifiers to memorize narrow regions, whereas SMOTE interpolates new minority points.

**Question 79.** In **Cost-sensitive classification**, what does **Threshold-moving** do?
- A. Fixes `k = 1` in distance-weighted nearest neighbors
- B. Changes the fold count `k` in cross-validation
- C. Drops features with low Pearson correlation
- D. Shifts probability cutoff from `0.5` to match costs
Answer: D
> Explanation: Moving the classification decision threshold shifts the Precision–Recall / TPR–FPR tradeoff without retraining the underlying probability model.

**Question 80.** How does **feature scaling** affect **SVMs (with RBF kernel)** versus standard **Decision Trees**?
- A. Both fail completely unless Min-Max scaled to `[0, 1]`
- B. SVMs need scaling; Decision Trees are scale-invariant
- C. Neither depends on numeric feature magnitudes
- D. Decision Trees need Z-score; RBF SVMs are scale-invariant
Answer: B
> Explanation: Monotonic rescaling of individual features does not alter rank order or split thresholds in Decision Trees, whereas distance/margin-based methods (SVM, k-NN, PCA) are scale-sensitive.

---

## PART 5: CLUSTER ANALYSIS (25 questions)

**Question 81.** Why does **K-Means** converge in finite steps yet **fail to guarantee** the global minimum SSE?
- A. Freezes initial centroids after assignment step one
- B. Maximizes SSE rather than minimizing it across rounds
- C. Evaluates every possible partition before stopping
- D. Greedy updates can stop at local optima
Answer: D
> Explanation: Running K-Means with multiple random restarts or K-Means++ helps escape poor local optima.

**Question 82.** How does **K-Means++** choose initial centroids?
- A. Picks first randomly, then samples weighted by `D(x)²`
- B. Selects the `K` points closest to the origin `(0, ..., 0)`
- C. Runs DBSCAN first and uses noise points as centroids
- D. Places all `K` initial centroids at the global mean
Answer: A
> Explanation: Spreading initial centroids far apart reduces bad local minima and speeds up convergence while giving provable approximation guarantees.

**Question 83.** Why is **K-Means** vulnerable to **outliers**, whereas **K-Medoids (PAM)** is more robust?
- A. K-Medoids deletes any point farther than radius one
- B. K-Medoids ignores pairwise distances when assigning
- C. K-Means uses Manhattan distance; PAM uses Cosine
- D. Means pull to extremes; medoids use real points
Answer: D
> Explanation: Using an actual data object (medoid) and minimizing L1/absolute dissimilarity instead of squared error prevents a single far point from dragging the center.

**Question 84.** How do **CLARA** and **CLARANS** scale **PAM (K-Medoids)** to large datasets?
- A. Precompute an exact `n × n` distance matrix in RAM
- B. Replace medoid objects with means after iteration one
- C. CLARA samples subsets; CLARANS uses random swaps
- D. Partition space into fixed multi-resolution grid cells
Answer: C
> Explanation: PAM's `O(K(n - K)²)` per iteration is prohibitive for large `n`; CLARA samples, and CLARANS draws randomized samples at each search step.

**Question 85.** Why cannot standard **K-Means** separate two concentric rings (an inner circle surrounded by an outer ring)?
- A. Standard K-Means requires at least 100 numeric features
- B. Centroids induce convex Voronoi cells unable to wrap rings
- C. Operates exclusively on sparse categorical text vectors
- D. Concentric rings have zero within-cluster variance
Answer: B
> Explanation: Centroid-based Euclidean partitioning creates convex Voronoi cells; Kernel K-Means, Spectral Clustering, or DBSCAN can separate concentric rings.

**Question 86.** In **K-Modes**, how are dissimilarities and cluster centers ("modes") computed for **categorical data**?
- A. Allows only symmetric binary attributes in clusters
- B. Computes Euclidean distance on ASCII label encodings
- C. Averages integer IDs assigned to each category
- D. Mismatch counts give distance; modes pick top frequencies
Answer: D
> Explanation: K-Modes extends K-Means to categorical attributes by replacing Euclidean distance with mismatch count and means with attribute-wise modes.

**Question 87.** What is the **chaining effect** in **Single-Link** hierarchical clustering?
- A. Merging becomes completely immune to noisy outliers
- B. Clusters converge into tight spheres of equal radius
- C. Distinct clusters merge prematurely across noise bridges
- D. Dendrogram heights decrease monotonically every step
Answer: C
> Explanation: Single-Link can trace elongated or non-elliptical shapes, but a few bridge/noise points cause unwanted chaining of separate clusters.

**Question 88.** Why can **Centroid** and **Median** linkage produce **inversions** in a hierarchical dendrogram?
- A. Always merge the two clusters with largest diameter
- B. Merged centroid distances can drop below prior merges
- C. Restrict input datasets exclusively to 1D numeric data
- D. Compute squared Manhattan distances instead of Euclidean
Answer: B
> Explanation: Unlike Single, Complete, Average, and Ward linkages, Centroid/Median merge distances are not guaranteed to be non-decreasing.

**Question 89.** What is the primary role of the **CF-Tree** in **BIRCH**?
- A. Evaluates exact Silhouette scores at every node split
- B. Runs Apriori pruning across high-dimensional subspaces
- C. Summarizes data in one scan via `<n, LS, SS>` tuples
- D. Keeps every raw point inside leaf nodes in memory
Answer: C
> Explanation: By storing only additive summary statistics (`n, LS, SS`) inside a height-balanced tree, BIRCH handles massive datasets in limited RAM.

**Question 90.** In **DBSCAN**, how do **Density-Reachable** and **Density-Connected** differ?
- A. Noise points are density-connected to all core points
- B. Density-reachable is symmetric; density-connected is asymmetric
- C. Border points density-reach core points when `Eps` overlaps
- D. Density-reachable can be asymmetric; density-connected is symmetric
Answer: D
> Explanation: A core point can reach a border point, but a border point cannot initiate reachability; two border points in the same cluster are density-connected via a shared core point.

**Question 91.** Why can a **border point** in DBSCAN change cluster assignment depending on **data ordering**?
- A. Border points become noise automatically on pass two
- B. Core points also switch clusters randomly on every run
- C. DBSCAN initializes cluster centers randomly like K-Means
- D. Shared border points join first-visited cluster
Answer: D
> Explanation: Core clusters and noise points are deterministic in DBSCAN, while border points shared between two clusters depend on traversal order.

**Question 92.** What limitation of **DBSCAN** does **OPTICS** overcome?
- A. Fixed `Eps` fails on varying densities; OPTICS orders reachability
- B. OPTICS requires specifying cluster count `K` upfront
- C. OPTICS skips distance calculations via random hashing
- D. DBSCAN cannot find non-spherical or elongated clusters
Answer: A
> Explanation: OPTICS does not produce one fixed partition for a single `Eps`; instead it orders points by reachability distance so valleys reveal clusters across densities.

**Question 93.** How does **STING** achieve `O(K)` query speed (where `K` is the number of lowest-level grid cells)?
- A. Scans all raw tuples sequentially on disk per query
- B. Compresses tuples into an FP-tree before growth
- C. Precomputes hierarchical cell stats and prunes top-down
- D. Runs K-Means inside each grid cell per query
Answer: C
> Explanation: Since statistics at parent cells aggregate directly from child cells, queries avoid touching individual points and check only relevant grid cells.

**Question 94.** Why does **CLIQUE** apply an **Apriori-like** strategy for **subspace clustering**?
- A. Evaluates full-space Euclidean distances before grids
- B. Discovers strictly 1D intervals and skips combining axes
- C. Every `(k-1)`-D projection of dense unit is dense
- D. Cell density grows monotonically as dimensions increase
Answer: C
> Explanation: Anti-monotonicity of dense grid units allows CLIQUE to prune sparse subspaces bottom-up and discover clusters embedded in lower-dimensional subspaces.

**Question 95.** What does a **Hopkins Statistic** near `0.5` indicate about a dataset's **clustering tendency**?
- A. Uniformly random spatial points (weak clusterability)
- B. Ground-truth labels are required before clustering
- C. Data exhibits strong, well-separated cluster structure
- D. Optimal number of clusters is guaranteed to be `K = 5`
Answer: A
> Explanation: Hopkins tests spatial randomness by comparing nearest-neighbor distances of real points vs. uniformly generated random points.

**Question 96.** Why is minimizing **SSE alone** insufficient to choose the optimal `K` without the Elbow heuristic?
- A. SSE is undefined whenever `K` exceeds two
- B. SSE always equals `1.0` at `K = 1` regardless of spread
- C. SSE drops monotonically, hitting `0` at `K = n`
- D. SSE increases monotonically as `K` grows toward `n`
Answer: C
> Explanation: Minimizing SSE unconditionally always picks `K = n`, so the Elbow method looks for diminishing returns in SSE reduction.

**Question 97.** Why is **Purity** inadequate as a standalone extrinsic clustering metric if `K` is unconstrained?
- A. Cannot evaluate datasets with more than two classes
- B. Hits `1.0` trivially with singleton clusters
- C. Drops to zero when clusters match ground truth
- D. Ignores the dominant class count inside each cluster
Answer: B
> Explanation: Purity does not penalize splitting a true class into many tiny clusters, whereas NMI and F-measure/Rand balance homogeneity and completeness.

**Question 98.** What are the **4 formal extrinsic clustering evaluation criteria**?
- A. Homogeneity, Completeness, Rag bag, Small clusters
- B. Support, Confidence, Lift, Imbalance Ratio
- C. Precision, Recall, Specificity, F1-score
- D. Minimum, Maximum, Mean, Interquartile Range
Answer: A
> Explanation: Good extrinsic metrics reward pure clusters (homogeneity), keeping same-class items together (completeness), isolating misfits in a rag-bag cluster, and preserving small true classes.

**Question 99.** What do **Silhouette Coefficient `s(o)`** values near `+1`, `0`, and `-1` signify?
- A. `0`: impossible; `+1`: noise; `-1`: pure cluster
- B. `-1`: best split; `0`: core center; `+1`: misassigned
- C. `+1`: zero gap; `0`: ideal; `-1`: identical centroids
- D. `+1`: good; `0`: boundary; `-1`: wrong
Answer: D
> Explanation: `s(o) = (b(o) - a(o)) / max(a(o), b(o))` compares intra-cluster cohesion `a(o)` with nearest-cluster separation `b(o)`.

**Question 100.** Why is **Gaussian Mixture Model (GMM) / EM** considered **soft clustering** compared to K-Means?
- A. K-Means outputs probabilities; GMM uses Voronoi cells
- B. GMM requires zero parameters or cluster counts
- C. Operates exclusively on 1D categorical sequences
- D. Assigns probabilistic memberships and elliptical covariances
Answer: D
> Explanation: EM estimates mixture weights, means, and covariance matrices, giving soft probabilistic memberships and modeling elliptical clusters.

**Question 101.** How does **Ward's method** select which two clusters to merge next?
- A. Merges pair with smallest single-point distance
- B. Merges two clusters chosen uniformly at random
- C. Merges pair with largest pairwise maximum diameter
- D. Merges pair causing the smallest SSE increase
Answer: D
> Explanation: Ward's linkage minimizes variance/SSE increase, tending to produce balanced, compact, spherical clusters.

**Question 102.** How does **Bisecting K-Means** build `K` clusters?
- A. Runs standard K-Means once with `K = 1` and prunes
- B. Discards half the dataset before initializing centroids
- C. Splits clusters via 2-Means until `K` remain
- D. Merges singletons bottom-up using Single-Linkage
Answer: C
> Explanation: Bisecting K-Means combines divisive hierarchy with K-Means and is generally less sensitive to initialization than standard K-Means.

**Question 103.** In **BIRCH**, how do **Cluster Radius `R`** and **Cluster Diameter `D`** differ?
- A. `R`: avg distance to centroid; `D`: avg pairwise distance
- B. Radius is always exactly twice the Diameter
- C. Neither can be computed from `<n, LS, SS>`
- D. Diameter is average distance from points to origin
Answer: A
> Explanation: Both `R` and `D` can be computed in `O(1)` directly from the CF vector `<n, LS, SS>` without storing individual points.

**Question 104.** Why is a **larger Dunn Index** (`DI = δ / Δ`) preferred in intrinsic clustering evaluation?
- A. Optimal clustering minimizes Dunn Index toward zero
- B. Larger inter-cluster `δ` and smaller diameter `Δ`
- C. Larger `Δ` indicates tighter intra-cluster cohesion
- D. Smaller `δ` indicates wider separation between clusters
Answer: B
> Explanation: Maximizing `δ / Δ` maximizes between-cluster separation relative to within-cluster spread, though it can be sensitive to noisy outliers inflating `Δ`.

**Question 105.** Why does **Spectral Clustering** handle non-convex shapes like spirals and moons effectively?
- A. Laplacian eigenvectors linearly separate connected manifolds
- B. Runs Manhattan K-Means directly on raw coordinates
- C. Drops all graph edges between nearby points first
- D. Assumes clusters follow isotropic Gaussian densities
Answer: A
> Explanation: Graph Laplacian eigenvectors capture graph connectivity rather than Euclidean convexity, enabling separation of arbitrary connected manifolds.

---

## PART 6: OUTLIER DETECTION (15 questions)

**Question 106.** How are **Global**, **Contextual**, and **Collective** outliers distinguished?
- A. Global: overall; Contextual: in context; Collective: joint group
- B. Global requires labels; Collective is always noise
- C. Collective are singletons; Global require timestamps
- D. Contextual ignores environmental attributes like time
Answer: A
> Explanation: Recognizing whether an anomaly is point-wise, context-dependent, or group-structured dictates which detection algorithm applies.

**Question 107.** What is the conceptual difference between **Noise** and an **Outlier**?
- A. Noise always has larger numeric magnitude than outliers
- B. Outliers are random sensor errors to be discarded
- C. Noise and outliers are synonymous across data mining
- D. Noise is random error; an outlier comes from a distinct process
Answer: D
> Explanation: In fraud detection or intrusion detection, outliers are the target signal of interest, whereas noise is unwanted distortion.

**Question 108.** Why is **Mahalanobis distance** superior to independent **univariate Z-scores** for multivariate outlier detection?
- A. Univariate Z-scores capture cross-feature correlations
- B. Applies strictly to 1-dimensional nominal attributes
- C. Uses covariance to catch correlation breaks
- D. Completely ignores individual attribute variances
Answer: C
> Explanation: A point can lie inside `[μ ± 2σ]` on both `X` and `Y` separately while falling far outside the diagonal correlated cloud; Mahalanobis captures this ellipse.

**Question 109.** What limitation of **Distance-based `DB(r, π)`-outliers** does **Density-based LOF** solve?
- A. Global radius `r` fails on mixed densities; LOF compares locally
- B. `DB(r, π)` requires supervised anomaly labels upfront
- C. LOF avoids computing pairwise distances to neighbors
- D. `DB(r, π)` detects only collective graph anomalies
Answer: A
> Explanation: A point slightly outside a very dense cluster may be a local outlier while still having a closer neighbor than points inside a legitimately sparse cluster.

**Question 110.** In **LOF**, why is **reachability distance** defined as `max{dist_k(o), dist(o, o')}` rather than `dist(o, o')`?
- A. Forces all LOF scores to remain strictly below `1.0`
- B. Eliminates the need to choose neighborhood size `k`
- C. Guarantees reachability distance is symmetric for all pairs
- D. Smooths small fluctuations to stabilize density estimates
Answer: D
> Explanation: Lower-bounding distance at `dist_k(o)` stabilizes the local reachability density (`lrd`) across small neighborhoods.

**Question 111.** How are `LOF(o) ≈ 1` and `LOF(o) >> 1` interpreted in **Local Outlier Factor**?
- A. Negative LOF values (`LOF < 0`) flag sparse anomalies
- B. `LOF ≈ 1` means strong outlier; `LOF >> 1` means core point
- C. LOF values are bounded inside the closed interval `[0, 1]`
- D. `LOF ≈ 1` means normal density; `LOF >> 1` means outlier
Answer: D
> Explanation: LOF is the average ratio of neighbors' local reachability densities to `o`'s own density; a high ratio signals an isolated point relative to its neighborhood.

**Question 112.** Why is **Isolation Forest (iForest)** fast and effective for anomaly detection?
- A. Requires balanced supervised labels for normal and outlier
- B. Estimates full multivariate Gaussian densities at each leaf
- C. Random splits isolate rare outliers near root with short paths
- D. Precomputes an exact `O(n²)` distance matrix before splits
Answer: C
> Explanation: Normal points in dense regions need many random splits to isolate (long paths), whereas anomalies isolate quickly (short paths) in `O(t ψ log ψ)` time.

**Question 113.** How does **One-Class Classification** (e.g., One-Class SVM) detect anomalies?
- A. Clusters anomalies into `K` equal spherical partitions
- B. Trains a balanced binary classifier on 50% outliers
- C. Learns normal boundary; flags points outside
- D. Ignores normal data and fits only rare anomaly points
Answer: C
> Explanation: When anomaly labels are absent or incomplete, one-class models learn the support of normal behavior.

**Question 114.** How do **Reconstruction-based methods** (like **PCA/SVD** or **Autoencoders**) identify outliers?
- A. Normal compresses well; anomalies give high error
- B. Autoencoders discard the decoder before scoring samples
- C. SVD expands dimensionality before computing error norms
- D. Anomalies achieve zero reconstruction error at test time
Answer: A
> Explanation: Because normal patterns dominate the learned latent representation, anomalies cannot be reconstructed accurately from the compressed bottleneck.

**Question 115.** In **Clustering-based outlier detection**, which three criteria indicate an outlier?
- A. Closest to centroid, largest cluster, or zero distance
- B. Unclustered, far from centroid, or in a small/sparse cluster
- C. Appears exclusively whenever `K = 1` across the dataset
- D. Requires supervised anomaly labels inside every cluster
Answer: B
> Explanation: Depending on whether the clustering algorithm leaves noise unclustered (DBSCAN), assigns every point (K-Means), or forms tiny sparse clusters, all three signals indicate anomalies.

**Question 116.** Why does **ABOD (Angle-Based Outlier Detection)** outperform distance-based methods in **high dimensions**?
- A. Assumes every attribute follows an independent 1D Normal
- B. Skips vector arithmetic and relies solely on 1D histograms
- C. Outliers exhibit the highest variance in pairwise angles
- D. Distances concentrate while angle variance stays tiny for outliers
Answer: D
> Explanation: For an interior point surrounded by neighbors in all directions, angles vary widely (high ABOF); for a distant outlier, all vectors point in roughly the same direction toward the cloud (small angle variance / low ABOF).

**Question 117.** Why do **Subspace Outlier Detection** methods search lower-dimensional projections instead of only the full space?
- A. Noisy dimensions in full space mask subspace anomalies
- B. Subspaces can never contain sparse anomalous grid cells
- C. High dimensionality shrinks noisy attribute variance to zero
- D. Full space exaggerates separation across noisy attributes
Answer: A
> Explanation: Searching lower-dimensional projections uncovers anomalous combinations obscured by irrelevant attributes in full space.

**Question 118.** How does **HilOut** avoid the concentration of absolute Euclidean distances in high-dimensional spaces?
- A. Scores outliers using neighbor distance ranks, not raw values
- B. Discards 90% of samples before building histograms
- C. Uses Min-Max scaling before thresholding Euclidean norms
- D. Replaces distances with categorical Chi-square tests
Answer: A
> Explanation: Rank-based neighbor weights are far more stable than raw Euclidean distances when dimensionality is high.

**Question 119.** In **Outlier Detection Ensembles**, why must raw scores from diverse base detectors be **normalized** before **Mean** or **Max** aggregation?
- A. Incompatible raw scales would bias the combined score
- B. Max aggregation works accurately across unscaled units
- C. Base detectors must all be identical algorithm instances
- D. Normalization forces every detector to output `0.5`
Answer: A
> Explanation: Converting heterogeneous raw scores onto a common scale (e.g., `[0, 1]` or Z-scores) ensures fair combination across diverse detectors.

**Question 120.** What typically characterizes an anomalous **subgraph** or **node** in **Graph Outlier Detection**?
- A. Any vertex whose degree equals the graph median degree
- B. Unusual topology or unexpected subgraph counts
- C. Strictly isolated vertices with zero attributes or weights
- D. Every vertex inside the largest connected component
Answer: B
> Explanation: Graph anomaly detection examines structural topology, ego-network statistics, and unexpected frequent/rare subgraphs beyond isolated tabular attributes.
