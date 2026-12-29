# DATA MINING FINAL MOCK EXAM — 50 QUESTIONS (45 MINUTES)
*(Simulates the computer-based final exam: 50 English MCQs on theory, principles, and quick conceptual checks across all 6 topics. Target pace: ≤ 54 seconds/question.)*

---

## SECTION 1: DATA MINING CONCEPTS & INTRODUCTION (5 questions)

**Question 1.** Which step in the KDD process immediately precedes **Data Mining** and transforms cleaned/integrated data into forms suitable for mining?
- A. Pattern evaluation
- B. Knowledge presentation
- C. Data transformation
- D. Data cleaning
Answer: C
> Explanation: KDD order: Data cleaning -> Data integration -> Data selection -> Data transformation -> Data mining -> Pattern evaluation -> Knowledge presentation.

**Question 2.** Which of the following tasks is classified as **predictive** rather than **descriptive** data mining?
- A. Discovering frequent market-basket associations
- B. Predicting default risk with Decision Trees
- C. Grouping customers via K-Means clustering
- D. Identifying frequent sequential purchase orders
Answer: B
> Explanation: Classification and regression predict target values (predictive mining), whereas clustering and association/sequential pattern mining describe inherent structures (descriptive mining).

**Question 3.** Why is **Data Cube** technology central to OLAP rather than raw transactional tables?
- A. It automatically detects contextual outliers in streaming data
- B. It eliminates the need for data cleaning and schema integration
- C. Precomputes multidimensional aggregates for OLAP
- D. It replaces supervised labels with unsupervised medoids
Answer: C
> Explanation: Data cubes store pre-aggregated measures across dimensions, enabling interactive multidimensional OLAP operations.

**Question 4.** Which data characteristic distinguishes **streaming data** from traditional **stored databases**?
- A. Continuous arrival requires bounded-memory single-pass mining
- B. Streams contain strictly nominal categorical attributes
- C. Streams allow unlimited random-access disk scans per iteration
- D. Streams have fixed static size known before mining begins
Answer: A
> Explanation: Streaming data is continuous, high-speed, and potentially infinite, requiring real-time single-pass or sliding-window processing.

**Question 5.** Which criterion of pattern **interestingness** is **subjective** rather than purely **objective**?
- A. Novelty relative to a user's prior domain knowledge
- B. Relative support across all transactions
- C. Rule confidence `P(B | A)`
- D. Lift ratio relative to independence
Answer: A
> Explanation: Support, confidence, and lift are statistical (objective); novelty and actionability depend on the user's background and goals (subjective).

---

## SECTION 2: DATA MEASUREMENTS & PREPROCESSING (10 questions)

**Question 6.** Which attribute type supports meaningful **ratio comparisons** (such as "twice as heavy") because it possesses a true inherent zero-point?
- A. Ordinal
- B. Nominal
- C. Ratio-scaled
- D. Interval-scaled
Answer: C
> Explanation: Ratio-scaled attributes (e.g., weight, Kelvin temperature, income) have a true zero, making ratios meaningful, whereas interval-scaled attributes (e.g., Celsius) do not.

**Question 7.** In a **positively skewed (right-skewed)** unimodal distribution, how are Mode, Median, and Mean typically ordered?
- A. Median < Mode < Mean
- B. Mode < Median < Mean
- C. Mode = Median = Mean
- D. Mean < Median < Mode
Answer: B
> Explanation: A long right tail pulls the Mean furthest to the right, keeping Mode < Median < Mean.

**Question 8.** Given `Q1 = 20` and `Q3 = 40`, what is the upper **Boxplot outlier threshold** (`Q3 + 1.5 × IQR`)?
- A. 60
- B. 80
- C. 50
- D. 70
Answer: D
> Explanation: IQR = Q3 - Q1 = 40 - 20 = 20. Upper fence = 40 + 1.5 × 20 = 70.

**Question 9.** What is the **degrees of freedom** for a Chi-square (`χ²`) test of independence on a `3 × 4` contingency table?
- A. 6
- B. 11
- C. 12
- D. 7
Answer: A
> Explanation: Degrees of freedom = (r - 1) × (c - 1) = (3 - 1) × (4 - 1) = 2 × 3 = 6.

**Question 10.** If two numeric variables have **zero covariance** (`Cov(X, Y) = 0`), what can be concluded in general?
- A. Their Pearson correlation coefficient equals `+1`
- B. They are guaranteed to be statistically independent in all distributions
- C. They must have identical means and standard deviations
- D. They have no linear correlation, though nonlinear dependence may exist
Answer: D
> Explanation: Zero covariance implies zero linear correlation, not general statistical independence (except under special assumptions like multivariate normality).

**Question 11.** Why is **Jaccard similarity** preferred over **Simple Matching Coefficient** for sparse market-basket vectors?
- A. Jaccard counts 0-0 absent-item matches twice in the denominator
- B. Jaccard guarantees triangle inequality across arbitrary sets
- C. Jaccard ignores 0-0 matches that dominate sparse data
- D. Simple matching ignores 1-1 co-occurrences in sparse matrices
Answer: C
> Explanation: Excluding `t` (0-0 negative matches) prevents shared absences of rare items from artificially inflating similarity.

**Question 12.** Which similarity or divergence measure is **NOT** a true metric because it violates symmetry and the triangle inequality?
- A. Euclidean (`L2`) distance
- B. Supremum (`L∞`) distance
- C. Manhattan (`L1`) distance
- D. KL divergence
Answer: D
> Explanation: KL divergence `D_KL(P || Q)` is asymmetric (`D_KL(P||Q) ≠ D_KL(Q||P)`) and does not satisfy the triangle inequality.

**Question 13.** Min-Max normalizing `v = 30` from range `[10, 50]` onto `[0.0, 1.0]` yields:
- A. 0.75
- B. 0.50
- C. 0.60
- D. 0.25
Answer: B
> Explanation: (30 - 10) / (50 - 10) = 20 / 40 = 0.50.

**Question 14.** Which dimensionality reduction technique is **nonlinear** and preserves local neighborhoods using a Student-t distribution in low-D?
- A. t-SNE
- B. Decimal Scaling
- C. Principal Component Analysis (PCA)
- D. Linear Discriminant Analysis (LDA)
Answer: A
> Explanation: PCA and LDA are linear projections; t-SNE performs nonlinear embedding using a heavy-tailed Student-t kernel to mitigate crowding.

**Question 15.** Which discretization method is **supervised** (uses class labels) and merges adjacent intervals with the smallest `χ²` statistic?
- A. Simple random sampling
- B. ChiMerge
- C. Equal-frequency binning
- D. Equal-width binning
Answer: B
> Explanation: ChiMerge is a supervised bottom-up discretization algorithm that iteratively merges adjacent intervals having similar class distributions (low χ²).

---

## SECTION 3: PATTERN MINING (9 questions)

**Question 16.** In a transaction database, `3` out of `10` transactions contain `{Bread, Butter}`, and `5` transactions contain `{Bread}`. What are `support({Bread, Butter})` and `confidence(Bread -> Butter)`?
- A. Support = 60%, Confidence = 30%
- B. Support = 30%, Confidence = 60%
- C. Support = 30%, Confidence = 50%
- D. Support = 50%, Confidence = 60%
Answer: B
> Explanation: Support = 3 / 10 = 30%. Confidence(Bread -> Butter) = 3 / 5 = 60%.

**Question 17.** Which statement accurately states the **Downward Closure (Apriori)** property?
- A. Every subset of an infrequent itemset is frequent
- B. Every superset of a frequent itemset is frequent
- C. All subsets of a frequent itemset are frequent
- D. Rule confidence never decreases as items are added
Answer: C
> Explanation: Support is anti-monotonic: if an itemset is frequent, all of its subsets must also be frequent (equivalently, supersets of infrequent itemsets are infrequent).

**Question 18.** Why is **Closed Frequent Itemset** representation considered **lossless**, whereas **Maximal Frequent Itemset** representation is **lossy**?
- A. Closed itemsets preserve exact subset supports
- B. Closed itemsets always have far fewer patterns than maximal itemsets
- C. Maximal itemsets cannot be derived without vertical TID-lists
- D. Maximal itemsets store all association rules with 100% confidence
Answer: A
> Explanation: Max-patterns only tell you which subsets are frequent, losing exact support counts; closed patterns allow exact support recovery for any frequent subset.

**Question 19.** How does **FP-Growth** avoid Apriori's candidate generation bottleneck?
- A. Builds a prefix tree in two scans without candidates
- B. Computes pairwise hash buckets for all 10-itemsets upfront
- C. Uses vertical TID-list intersections via Depth-First Search
- D. Partitions the database into `k` disk files and scans `k` times
Answer: A
> Explanation: FP-Growth scans the DB twice to build an FP-tree (items sorted by descending frequency) and mines conditional pattern bases recursively without candidates.

**Question 20.** In **Apriori**, given `F3 = {abc, abd, acd, ace, bcd}`, why is candidate `acde` pruned before scanning the database?
- A. Subset `acd` is absent from `F3`
- B. Subset `ace` is absent from `F3`
- C. Subset `bcd` is absent from `F3`
- D. Subset `ade` is absent from `F3`
Answer: D
> Explanation: Every 3-subset of `acde` must be in `F3`. While `acd` and `ace` are in `F3`, `ade` (and `cde`) are missing, so `acde` cannot be frequent.

**Question 21.** How does the **ECLAT** algorithm mine frequent itemsets?
- A. Prefix-tree projections without transaction identifiers
- B. Horizontal format with Breadth-First candidate pruning
- C. Vertical TID-lists intersected via Depth-First Search
- D. Direct hashing of 2-itemsets across disk partitions
Answer: C
> Explanation: ECLAT uses vertical representation (each item mapped to its TID-list) and DFS intersections to count support.

**Question 22.** Which pair of interestingness measures is **NOT null-invariant** and fluctuates heavily when many unrelated null transactions are added?
- A. AllConf and MaxConf
- B. Cosine and Imbalance Ratio
- C. Lift and Chi-square (`χ²`)
- D. Kulczynski (Kulc) and Jaccard
Answer: C
> Explanation: Lift and χ² depend on the total transaction count `N` (including null transactions `¬A¬B`), whereas AllConf, MaxConf, Jaccard, Cosine, and Kulc are null-invariant.

**Question 23.** What does `Lift(A, B) = 1.0` imply about itemsets `A` and `B`?
- A. `A` and `B` are strongly positively correlated
- B. `A` and `B` are statistically independent
- C. `conf(A -> B)` equals `100%`
- D. `A` and `B` are negatively correlated
Answer: B
> Explanation: Lift = P(A, B) / (P(A)·P(B)) = 1 implies P(A, B) = P(A)·P(B), which is the definition of statistical independence.

**Question 24.** In **Partition-based Apriori**, why can globally frequent itemsets be found in **at most 2 database scans**?
- A. Every partition contains identical item support distributions
- B. Partitioning discards all infrequent 1-itemsets without counting
- C. Local itemsets never produce false positives across partitions
- D. Globally frequent itemsets appear in at least one partition
Answer: D
> Explanation: By the pigeonhole principle, if an itemset fails `minsup` in every partition, its global sum cannot reach global `minsup`. Scan 1 collects local candidates; scan 2 verifies global counts.

---

## SECTION 4: CLASSIFICATION (11 questions)

**Question 25.** Which statement distinguishes an **eager learner** from a **lazy learner**?
- A. Lazy learners always predict faster than eager learners on large sets
- B. Eager learners generalize during training; lazy learners defer until query time
- C. Lazy learners build a global decision tree before seeing test data
- D. Naïve Bayes is a lazy learner, whereas k-NN is an eager learner
Answer: B
> Explanation: Eager learners (Decision Trees, Naïve Bayes, Logistic Regression) construct models during training; lazy learners (k-NN, CBR) defer computation until classification time.

**Question 26.** What flaw of **Information Gain (ID3)** does **Gain Ratio (C4.5)** correct?
- A. Dependence on Gaussian normal feature assumptions
- B. Inability to handle multi-class target labels
- C. Bias toward binary attributes with only two values
- D. Bias toward attributes with many distinct values
Answer: D
> Explanation: Attributes with many distinct outcomes yield pure tiny branches and artificially high Information Gain; dividing by `SplitInfo` penalizes high-branching splits.

**Question 27.** Which splitting criterion does the **CART** algorithm use to build **binary** decision trees?
- A. Gini Index
- B. Sum of Squared Errors (`SSE`) only
- C. Chi-square statistic
- D. Gain Ratio
Answer: A
> Explanation: CART constructs binary trees using the Gini Index `1 - ∑ p_i²` for classification.

**Question 28.** Why is **Laplace smoothing (+1)** applied in categorical **Naïve Bayes**?
- A. Prevents an unseen feature value (`count = 0`) from zeroing out the posterior
- B. Reduces the number of classes to binary classification
- C. Converts continuous numeric attributes into Gaussian curves
- D. Eliminates the conditional independence assumption among features
Answer: A
> Explanation: In a product of conditional probabilities, a single zero factor forces the entire posterior estimate to zero regardless of other evidence.

**Question 29.** In **k-NN**, what happens when `k` is chosen **too small** (e.g., `k = 1`) versus **too large**?
- A. Small `k` oversmooths the boundary; large `k` memorizes noise
- B. Small `k`: high bias (underfit); large `k`: high variance (overfit)
- C. Small `k`: high variance; large `k`: high bias
- D. Changing `k` has no impact on the Bias–Variance tradeoff
Answer: C
> Explanation: `1`-NN fits local noise (low bias, high variance), whereas very large `k` oversmooths local structure (high bias, low variance).

**Question 30.** Why does **Logistic Regression** optimize log-likelihood with **Gradient Descent/Ascent** instead of a closed-form formula?
- A. Logistic regression outputs unbounded values outside `[0, 1]`
- B. Closed-form solutions only apply to categorical target labels
- C. Gradient descent guarantees a linear boundary with zero error
- D. The logistic log-likelihood objective has no closed-form algebraic solution
Answer: D
> Explanation: Unlike ordinary least squares Linear Regression, setting the gradient of the nonlinear sigmoid log-likelihood to zero yields no closed-form solution.

**Question 31.** Why is **Accuracy** a misleading metric on a dataset with **98% negative** and **2% positive (fraud)** samples?
- A. Predicting all samples as negative yields 98% accuracy yet catches 0% fraud
- B. Accuracy ignores True Negatives in the numerator
- C. Precision and Recall are always equal to Accuracy on skewed data
- D. Accuracy cannot be calculated when classes are binary
Answer: A
> Explanation: A trivial majority-class predictor looks 98% accurate while failing completely on the rare positive class of interest.

**Question 32.** Which metric answers: *"Out of all actual positive instances in the dataset, what fraction did the model correctly detect?"*
- A. Accuracy (`(TP + TN) / N`)
- B. Specificity (`TN / (TN + FP)`)
- C. Precision (`TP / (TP + FP)`)
- D. Recall / Sensitivity (`TP / (TP + FN)`)
Answer: D
> Explanation: Recall (True Positive Rate / Sensitivity) measures coverage of actual positives: `TP / (TP + FN)`.

**Question 33.** On an **ROC curve**, what are the vertical (y) and horizontal (x) axes, and what AUC indicates **random guessing**?
- A. Precision vs. Recall; AUC = 1.0
- B. Accuracy vs. Error rate; AUC = 0.0
- C. TPR vs. FPR; AUC = 0.5
- D. Specificity vs. Recall; AUC = 0.25
Answer: C
> Explanation: ROC plots True Positive Rate (`TPR`) against False Positive Rate (`FPR`); the diagonal line of random guessing has `AUC = 0.5`.

**Question 34.** What is the core difference between **Bagging (e.g., Random Forest)** and **Boosting (e.g., AdaBoost / XGBoost)**?
- A. Random Forest uses no feature subsampling during tree splitting
- B. Bagging trains parallel models on bootstrap samples; Boosting trains sequentially focusing on prior errors
- C. Bagging trains sequentially to cut bias; Boosting trains in parallel to cut variance
- D. Boosting assigns equal voting weights to every weak learner regardless of error
Answer: B
> Explanation: Bagging builds independent trees in parallel (plus feature bagging in Random Forest) to reduce variance; Boosting trains sequentially to correct mistakes and reduce bias.

**Question 35.** In **k-fold cross-validation**, when does **Leave-One-Out Cross-Validation (LOOCV)** occur?
- A. When `k = N` (total number of samples)
- B. When `k = 2`
- C. When folds are sampled with replacement
- D. When `k = 10`
Answer: A
> Explanation: LOOCV sets `k = N`, training on `N - 1` instances and testing on the single held-out instance in each of the `N` iterations.

---

## SECTION 5: CLUSTER ANALYSIS (9 questions)

**Question 36.** What objective does standard **K-Means** iteratively minimize, and what is its time complexity?
- A. Entropy; `O(n²)`
- B. Sum of Squared Errors (SSE); `O(t · K · n)`
- C. Information Gain; `O(n log n)`
- D. Log-likelihood; `O(n³)`
Answer: B
> Explanation: K-Means minimizes within-cluster SSE in `O(t · K · n)` time (`t` iterations, `K` clusters, `n` objects).

**Question 37.** How do **K-Means++** and **K-Medoids (PAM)** improve upon standard K-Means?
- A. Both eliminate the need to specify `K` in advance
- B. K-Means++ spreads initial centroids (`D(x)²` weighting); K-Medoids uses real objects to resist outliers
- C. K-Means++ turns non-convex rings into spheres; K-Medoids runs in `O(n)`
- D. Both use Euclidean arithmetic means as cluster centers
Answer: B
> Explanation: K-Means++ improves centroid initialization, while K-Medoids replaces the outlier-sensitive mean with an actual central object (medoid).

**Question 38.** Which K-Means extension is designed for clustering **mixed numerical and categorical** attributes?
- A. K-Modes
- B. AGNES
- C. Kernel K-Means
- D. K-Prototype
Answer: D
> Explanation: K-Modes handles purely categorical data, whereas K-Prototype combines K-Means (numeric) and K-Modes (categorical) for mixed data.

**Question 39.** How do **AGNES** and **DIANA** differ in hierarchical clustering?
- A. AGNES: bottom-up; DIANA: top-down
- B. AGNES is top-down (divisive); DIANA is bottom-up (agglomerative)
- C. AGNES is density-based; DIANA is grid-based
- D. Both merge clusters until a single singleton remains
Answer: A
> Explanation: AGNES starts with individual points and merges bottom-up; DIANA starts with one cluster and splits top-down.

**Question 40.** Which hierarchical linkage method can trace **non-elliptical elongated shapes** but suffers from the **chaining effect** with noise?
- A. Complete link
- B. Ward's criterion
- C. Single link
- D. Centroid link
Answer: C
> Explanation: Single-link measures the minimum distance between two clusters, enabling arbitrary chain shapes but making it vulnerable to noisy bridges.

**Question 41.** In **BIRCH**, what three additive values make up a **Clustering Feature (`CF`)** vector?
- A. `<Q1, Q2, Q3>`
- B. `<Eps, MinPts, Core>`
- C. `<min, max, median>`
- D. `<n, LS, SS>` (count, linear sum, square sum)
Answer: D
> Explanation: `CF = <n, LS, SS>` is additive when merging clusters (`CF1 + CF2`) and lets BIRCH compute centroid, radius, and diameter in `O(1)`.

**Question 42.** In **DBSCAN**, what distinguishes a **Core point** from a **Border point**?
- A. Core points are always noise unless `K` is specified
- B. Core point has `≥ MinPts` neighbors in `Eps`; Border point has `< MinPts` in `Eps` but lies within `Eps` of a Core point
- C. Border point has `≥ MinPts` in `Eps`; Core point has `< MinPts` in `Eps`
- D. Border points initiate density-reachability to distant clusters
Answer: B
> Explanation: Core points satisfy the minimum density (`≥ MinPts` within `Eps`), whereas border points lack density themselves but are directly reachable from a core point.

**Question 43.** How does **OPTICS** address DBSCAN's difficulty with **varying-density clusters**?
- A. Converts density clustering into K-Means with Euclidean Voronoi cells
- B. Produces a reachability plot where valleys represent clusters across densities
- C. Requires labeled ground-truth density thresholds per cluster
- D. Fixes a single global `Eps` and deletes sparse clusters automatically
Answer: B
> Explanation: OPTICS outputs a cluster ordering and reachability distances; deep valleys correspond to dense clusters and shallow valleys to sparser ones.

**Question 44.** What is the key difference between **Extrinsic** (e.g., NMI, Purity) and **Intrinsic** (e.g., Silhouette, Dunn Index) clustering evaluation?
- A. Silhouette near `-1` indicates ideal compact, well-separated clusters
- B. Intrinsic uses ground-truth labels; Extrinsic operates without any labels
- C. Purity is intrinsic because it requires no ground truth
- D. Extrinsic uses ground-truth labels; Intrinsic evaluates cohesion and separation without labels
Answer: D
> Explanation: Extrinsic metrics compare clusters against external ground truth; intrinsic metrics measure internal compactness and separation (Silhouette near `+1` is best).

---

## SECTION 6: OUTLIER DETECTION (6 questions)

**Question 45.** A temperature of `30°C` is normal in July in Toronto, yet anomalous in January. What type of outlier is this?
- A. Contextual (conditional) outlier
- B. Random noise
- C. Global outlier
- D. Collective outlier
Answer: A
> Explanation: Contextual outliers deviate significantly only within a specific context (defined by contextual attributes like date/season and location).

**Question 46.** If `10%` of students call in sick on the same single day (though 1 sick student is normal), this phenomenon represents a:
- A. Cluster centroid
- B. Contextual outlier
- C. Global outlier
- D. Collective outlier
Answer: D
> Explanation: Individual points (one sick student) look normal alone, but their collective co-occurrence deviates sharply from the dataset as a whole.

**Question 47.** Which statistical distance accounts for attribute **covariances** to detect multivariate outliers that look normal along each axis alone?
- A. Decimal scaling
- B. Manhattan distance
- C. Mahalanobis distance
- D. Hamming distance
Answer: C
> Explanation: Mahalanobis distance incorporates the covariance matrix `S`, detecting points that violate joint attribute correlations.

**Question 48.** In **LOF (Local Outlier Factor)**, what values indicate a normal interior point vs. a local outlier?
- A. `LOF ≈ 1` (similar density to neighbors) vs. `LOF >> 1` (much lower density than neighbors)
- B. `LOF ≈ 0` (normal) vs. `LOF < 0` (outlier)
- C. `LOF = 1` is always flagged as an outlier
- D. `LOF >> 1` (normal) vs. `LOF ≈ 1` (outlier)
Answer: A
> Explanation: LOF compares neighbors' local reachability densities against the point's own density; values much larger than 1 signal lower local density (anomalies).

**Question 49.** Why is **ABOD (Angle-Based Outlier Detection)** effective in **high-dimensional data** where distances lose contrast?
- A. High dimensions make all pairwise angles strictly equal to `90°`
- B. Outliers sit outside the data cloud, producing very small variance in pairwise angles (`ABOF`)
- C. ABOD discards all directional information and uses 1D Z-scores
- D. Outliers exhibit the largest variance in pairwise angles among all points
Answer: B
> Explanation: Interior points have vectors pointing in all directions (wide angle variance), while distant outliers have nearly parallel vectors toward the cloud (small angle variance).

**Question 50.** How do **Reconstruction-based** methods (e.g., **PCA/SVD** or **Autoencoders**) flag outliers?
- A. Points that incur **zero reconstruction error** inside the bottleneck layer
- B. Points whose low-dimensional embedding has norm equal to zero
- C. Points that incur **high reconstruction error** after compression and reconstruction
- D. Points lying closest to the mean of the first principal component
Answer: C
> Explanation: Models trained on normal majority patterns reconstruct normal samples accurately, whereas outliers deviate from the learned subspace and yield large reconstruction errors.
