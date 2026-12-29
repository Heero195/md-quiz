# DATA MINING PRACTICE — MULTIPLE-SELECT QUESTIONS (25 QUESTIONS)
*(Select ALL correct options for each question — covers all 6 exam topics)*

---

## PART 1: DATA MINING CONCEPTS & DATA PREPROCESSING (8 questions)

**Question 1.** Which of the following tasks belong to **descriptive** (rather than predictive) data mining?
- A. Association rule mining
- B. Cluster analysis
- C. Decision tree classification
- D. Sequential pattern mining
Answer: A, B, D
> Explanation: Association rules, clustering, and sequential patterns describe existing structures (descriptive), whereas classification predicts target class labels (predictive).

**Question 2.** Which operations are mathematically valid for an **Ordinal** attribute (e.g., `size = {small, medium, large}`)?
- A. Equality checks (`=`, `≠`)
- B. Order comparisons (`<`, `>`)
- C. Computing the median and quantiles
- D. Computing meaningful ratios such as `large / small = 2`
Answer: A, B, C
> Explanation: Ordinal data supports equality, ordering, and rank-based statistics (median, quantiles), but lacks equal intervals or a true zero for ratios.

**Question 3.** Which of the following statements about **Metric Distances** are **TRUE**?
- A. Positivity: `d(i, j) > 0` for `i ≠ j` and `d(i, i) = 0`
- B. Symmetry: `d(i, j) = d(j, i)`
- C. Triangle inequality: `d(i, j) ≤ d(i, k) + d(k, j)`
- D. KL divergence satisfies all three metric axioms
Answer: A, B, C
> Explanation: Positivity, symmetry, and the triangle inequality are the 3 metric axioms; KL divergence violates both symmetry and the triangle inequality.

**Question 4.** Which of the following distance or similarity measures are valid **Minkowski distances** for specific `p`?
- A. Manhattan (`L1`) distance (`p = 1`)
- B. Euclidean (`L2`) distance (`p = 2`)
- C. Supremum (`L∞`) distance (`p -> ∞`)
- D. Cosine similarity (`p = 0`)
Answer: A, B, C
> Explanation: Manhattan, Euclidean, and Supremum are special cases of Minkowski distance (`p = 1, 2, ∞`). Cosine similarity is an angle-based measure, not a Minkowski distance.

**Question 5.** Which statements correctly describe **Principal Component Analysis (PCA)**?
- A. It is an unsupervised linear dimensionality reduction technique
- B. Principal components are mutually orthogonal
- C. The first principal component captures the direction of maximum variance
- D. It can operate directly on unencoded nominal categorical attributes
Answer: A, B, C
> Explanation: PCA is linear, unsupervised, yields orthogonal eigenvectors ordered by variance, and requires numeric attributes.

**Question 6.** Which techniques are **supervised** (make use of class labels)?
- A. ChiMerge discretization
- B. Entropy-based discretization
- C. Equal-width binning
- D. Stratified sampling
Answer: A, B, D
> Explanation: ChiMerge, entropy discretization, and stratified sampling use class labels; equal-width binning is unsupervised.

**Question 7.** Which normalization methods map numeric data into a **strictly bounded** fixed interval `[0, 1]` (assuming `max > min`)?
- A. Min-Max normalization onto `[0, 1]`
- B. Z-score normalization
- C. Decimal scaling normalization (`|v'| < 1`)
- D. Raw covariance scaling
Answer: A, C
> Explanation: Min-Max maps directly into `[0, 1]`, and Decimal Scaling bounds `|v'| < 1` (inside `(-1, 1)`), whereas Z-score is unbounded.

**Question 8.** Which statements accurately characterize **t-SNE**?
- A. It is a nonlinear dimensionality reduction method mainly used for 2D/3D visualization
- B. It uses a heavy-tailed Student-t distribution in the low-dimensional space
- C. It minimizes KL divergence between high-D and low-D neighborhood probabilities
- D. It preserves global Euclidean distances identically like standard PCA
Answer: A, B, C
> Explanation: t-SNE is nonlinear, uses a Student-t kernel to mitigate crowding, and minimizes KL divergence; it emphasizes local neighborhoods rather than global linear distances.

---

## PART 2: PATTERN MINING (5 questions)

**Question 9.** Which interestingness measures are **null-invariant** (unaffected by adding transactions containing neither A nor B)?
- A. Jaccard
- B. Cosine
- C. Kulczynski (`Kulc`)
- D. Lift and Chi-square (`χ²`)
Answer: A, B, C
> Explanation: Jaccard, Cosine, Kulc, AllConf, and MaxConf are null-invariant; Lift and χ² vary with the total number of null transactions.

**Question 10.** Which statements are **TRUE** regarding **Closed Frequent Itemsets** vs. **Maximal Frequent Itemsets**?
- A. Every maximal frequent itemset is also a closed frequent itemset
- B. Closed frequent itemsets allow lossless recovery of all frequent subset supports
- C. Maximal frequent itemsets always outnumber closed frequent itemsets
- D. Maximal frequent itemsets represent lossy compression of frequent patterns
Answer: A, B, D
> Explanation: Every max-pattern has no frequent superset so no superset can share its support (thus it is closed); closed itemsets are lossless while max-patterns are lossy, and `|Maximal| ≤ |Closed|`.

**Question 11.** Which statements accurately describe the **FP-Growth** algorithm?
- A. It avoids Apriori's costly candidate generation step
- B. It requires only 2 full database scans to construct the FP-tree
- C. Items in transactions are ordered by descending frequency (`f-list`)
- D. It scans the full database `k` times where `k` is max pattern length
Answer: A, B, C
> Explanation: FP-Growth scans the DB twice, sorts frequent items by descending frequency to maximize prefix sharing, and mines recursively without candidate generation.

**Question 12.** Which statements are **TRUE** about **Apriori** optimizations?
- A. Partitioning guarantees finding all globally frequent itemsets in 2 database scans
- B. DHP uses a hash table during early scans to prune candidate 2-itemsets
- C. ECLAT mines vertical TID-lists using Depth-First Search
- D. Diffsets increase memory usage compared to TID-lists on dense datasets
Answer: A, B, C
> Explanation: Partitioning takes 2 scans, DHP hashes candidate 2-itemsets, and ECLAT uses vertical TID-lists with DFS; Diffsets reduce (not increase) memory on dense data.

**Question 13.** Which statements hold for **anti-monotonic constraints** in pattern mining?
- A. `minsup` (`support(X) ≥ θ`) is anti-monotonic
- B. If an itemset violates an anti-monotonic constraint, all its supersets violate it too
- C. `max(price) ≤ 50` is anti-monotonic
- D. `sum(price) ≥ 100` (for positive prices) is anti-monotonic
Answer: A, B, C
> Explanation: `minsup` and `max(price) ≤ 50` are anti-monotonic (violation propagates upward to supersets), whereas `sum(price) ≥ 100` is monotonic.

---

## PART 3: CLASSIFICATION & EVALUATION (5 questions)

**Question 14.** Which algorithms are **Eager Learners** (building a model before seeing test instances)?
- A. Decision Tree (ID3 / C4.5 / CART)
- B. Naïve Bayes
- C. Logistic Regression
- D. k-Nearest Neighbors (k-NN)
Answer: A, B, C
> Explanation: Decision Trees, Naïve Bayes, and Logistic Regression build explicit models during training; k-NN is a lazy learner.

**Question 15.** Which statements are **TRUE** about **Decision Tree** splitting criteria?
- A. ID3 uses Information Gain and favors attributes with many distinct values
- B. C4.5 uses Gain Ratio (`Gain / SplitInfo`) to reduce multi-value bias
- C. CART uses Gini Index and builds binary splits
- D. Decision Trees require Z-score normalization before splitting numeric attributes
Answer: A, B, C
> Explanation: ID3 uses Information Gain, C4.5 uses Gain Ratio, and CART uses Gini Index; Decision Trees are scale-invariant and do not require feature scaling.

**Question 16.** Which techniques are used to handle **class-imbalanced** classification?
- A. SMOTE (synthetic minority oversampling)
- B. Undersampling the majority class
- C. Threshold-moving and class-weight adjustment
- D. Using raw Accuracy as the sole evaluation metric
Answer: A, B, C
> Explanation: Data-level resampling (SMOTE, undersampling) and algorithm-level tuning (threshold-moving, class weights) address imbalance; Accuracy is misleading on imbalanced data.

**Question 17.** Which statements correctly compare **Bagging (Random Forest)** and **Boosting (AdaBoost / XGBoost)**?
- A. Bagging trains models in parallel on bootstrap samples to reduce variance
- B. Boosting trains models sequentially, focusing on prior errors to reduce bias
- C. Random Forest combines data bagging with random feature subsampling
- D. AdaBoost decreases the weights of misclassified samples at every round
Answer: A, B, C
> Explanation: Bagging/Random Forest reduces variance in parallel (using data + feature bagging), Boosting reduces bias sequentially, and AdaBoost increases (not decreases) weights on misclassified points.

**Question 18.** Which evaluation metrics are **appropriate** for evaluating a binary classifier on a **highly imbalanced** dataset (e.g., 1% positive)?
- A. Precision and Recall
- B. F1-score
- C. Precision–Recall (PR) curve
- D. Raw Accuracy alone
Answer: A, B, C
> Explanation: Precision, Recall, F1-score, and PR curves directly evaluate positive-class detection without being masked by massive True Negatives.

---

## PART 4: CLUSTER ANALYSIS & OUTLIER DETECTION (7 questions)

**Question 19.** Which of the following are well-known **limitations of standard K-Means**?
- A. Number of clusters `K` must be specified in advance
- B. Sensitive to noise and extreme outliers
- C. Struggles with non-convex cluster shapes (e.g., concentric rings)
- D. Time complexity is `O(n³)`, making it unusable on large datasets
Answer: A, B, C
> Explanation: K-Means requires `K`, is outlier-sensitive, and creates convex Voronoi boundaries; however its complexity is nearly linear `O(t·K·n)`, not `O(n³)`.

**Question 20.** Which clustering algorithms can naturally discover **arbitrary non-convex cluster shapes**?
- A. DBSCAN
- B. Single-Link hierarchical clustering
- C. Spectral Clustering
- D. BIRCH (with CF radius/diameter thresholds)
Answer: A, B, C
> Explanation: DBSCAN, Single-Link, and Spectral Clustering can find elongated or non-convex clusters; BIRCH tends to form spherical clusters.

**Question 21.** In **DBSCAN**, which statements are **TRUE**?
- A. A Core point has at least `MinPts` points within its `Eps`-neighborhood
- B. A Border point has fewer than `MinPts` points in `Eps`, but lies within `Eps` of a Core point
- C. `density-reachable` is always symmetric between any two points
- D. `density-connected` is symmetric
Answer: A, B, D
> Explanation: Core and Border definitions are standard; `density-reachable` is asymmetric (core -> border works, reverse fails), while `density-connected` is symmetric.

**Question 22.** Which statements are **TRUE** about **Clustering Evaluation**?
- A. Extrinsic methods (Purity, NMI) require ground-truth labels
- B. Intrinsic methods (Silhouette, Dunn Index) do not require ground truth
- C. A Silhouette Coefficient near `+1` indicates compact, well-separated clusters
- D. Purity penalizes splitting a class into many singleton clusters (`K = n`)
Answer: A, B, C
> Explanation: Extrinsic uses ground truth, intrinsic does not, and Silhouette near `+1` is best; Purity fails to penalize `K = n` (trivially hitting `1.0`).

**Question 23.** Which statements accurately describe **LOF (Local Outlier Factor)**?
- A. `LOF(o) ≈ 1` indicates `o` has similar local density to its neighbors
- B. `LOF(o) >> 1` indicates `o` has much lower local density than its neighbors (outlier)
- C. Reachability distance `max{dist_k(o), dist(o, o')}` smooths local distance fluctuations
- D. LOF fails when a dataset contains clusters of different densities
Answer: A, B, C
> Explanation: LOF is specifically designed to handle varying cluster densities by comparing local reachability densities relative to neighbors.

**Question 24.** Which methods are effective for **high-dimensional outlier detection**?
- A. ABOD (Angle-Based Outlier Detection)
- B. HilOut (distance-rank based)
- C. Grid-based subspace outlier detection
- D. Relying solely on raw full-space Euclidean distance without subspace/angle/rank adjustments
Answer: A, B, C
> Explanation: ABOD (angles), HilOut (ranks), and subspace search mitigate the curse of dimensionality, whereas raw full-space Euclidean distance suffers from distance concentration.

**Question 25.** Which statements are **TRUE** about **Isolation Forest** and **Reconstruction-based (PCA/Autoencoder)** outlier detection?
- A. In Isolation Forest, anomalies are isolated closer to the root with shorter path lengths
- B. In PCA/Autoencoders, anomalies typically produce higher reconstruction errors than normal points
- C. Both approaches can operate without requiring labeled anomaly examples
- D. Autoencoders produce low-dimensional embeddings at the output of the Decoder
Answer: A, B, C
> Explanation: Isolation Forest yields short paths for anomalies, PCA/Autoencoders yield high reconstruction error, and both work unsupervised; embeddings come from the Encoder (not Decoder) output.
