# DATA MINING THEORY — SET 4/4 (30 QUESTIONS: CLUSTERING & OUTLIER DETECTION)
*(Questions 91–120: Density/Grid/Evaluation Clustering & Outlier Detection)*

---

## PART 5: CLUSTER ANALYSIS

**Question 1.** Why can a **border point** in DBSCAN change cluster assignment depending on **data ordering**?
- A. Border points become noise automatically on pass two
- B. Core points also switch clusters randomly on every run
- C. DBSCAN initializes cluster centers randomly like K-Means
- D. Shared border points join first-visited cluster
Answer: D
> Explanation: Core clusters and noise points are deterministic in DBSCAN, while border points shared between two clusters depend on traversal order.

**Question 2.** What limitation of **DBSCAN** does **OPTICS** overcome?
- A. Fixed `Eps` fails on varying densities; OPTICS orders reachability
- B. OPTICS requires specifying cluster count `K` upfront
- C. OPTICS skips distance calculations via random hashing
- D. DBSCAN cannot find non-spherical or elongated clusters
Answer: A
> Explanation: OPTICS does not produce one fixed partition for a single `Eps`; instead it orders points by reachability distance so valleys reveal clusters across densities.

**Question 3.** How does **STING** achieve `O(K)` query speed (where `K` is the number of lowest-level grid cells)?
- A. Scans all raw tuples sequentially on disk per query
- B. Compresses tuples into an FP-tree before growth
- C. Precomputes hierarchical cell stats and prunes top-down
- D. Runs K-Means inside each grid cell per query
Answer: C
> Explanation: Since statistics at parent cells aggregate directly from child cells, queries avoid touching individual points and check only relevant grid cells.

**Question 4.** Why does **CLIQUE** apply an **Apriori-like** strategy for **subspace clustering**?
- A. Evaluates full-space Euclidean distances before grids
- B. Discovers strictly 1D intervals and skips combining axes
- C. Every `(k-1)`-D projection of dense unit is dense
- D. Cell density grows monotonically as dimensions increase
Answer: C
> Explanation: Anti-monotonicity of dense grid units allows CLIQUE to prune sparse subspaces bottom-up and discover clusters embedded in lower-dimensional subspaces.

**Question 5.** What does a **Hopkins Statistic** near `0.5` indicate about a dataset's **clustering tendency**?
- A. Uniformly random spatial points (weak clusterability)
- B. Ground-truth labels are required before clustering
- C. Data exhibits strong, well-separated cluster structure
- D. Optimal number of clusters is guaranteed to be `K = 5`
Answer: A
> Explanation: Hopkins tests spatial randomness by comparing nearest-neighbor distances of real points vs. uniformly generated random points.

**Question 6.** Why is minimizing **SSE alone** insufficient to choose the optimal `K` without the Elbow heuristic?
- A. SSE is undefined whenever `K` exceeds two
- B. SSE always equals `1.0` at `K = 1` regardless of spread
- C. SSE drops monotonically, hitting `0` at `K = n`
- D. SSE increases monotonically as `K` grows toward `n`
Answer: C
> Explanation: Minimizing SSE unconditionally always picks `K = n`, so the Elbow method looks for diminishing returns in SSE reduction.

**Question 7.** Why is **Purity** inadequate as a standalone extrinsic clustering metric if `K` is unconstrained?
- A. Cannot evaluate datasets with more than two classes
- B. Hits `1.0` trivially with singleton clusters
- C. Drops to zero when clusters match ground truth
- D. Ignores the dominant class count inside each cluster
Answer: B
> Explanation: Purity does not penalize splitting a true class into many tiny clusters, whereas NMI and F-measure/Rand balance homogeneity and completeness.

**Question 8.** What are the **4 formal extrinsic clustering evaluation criteria**?
- A. Homogeneity, Completeness, Rag bag, Small clusters
- B. Support, Confidence, Lift, Imbalance Ratio
- C. Precision, Recall, Specificity, F1-score
- D. Minimum, Maximum, Mean, Interquartile Range
Answer: A
> Explanation: Good extrinsic metrics reward pure clusters (homogeneity), keeping same-class items together (completeness), isolating misfits in a rag-bag cluster, and preserving small true classes.

**Question 9.** What do **Silhouette Coefficient `s(o)`** values near `+1`, `0`, and `-1` signify?
- A. `0`: impossible; `+1`: noise; `-1`: pure cluster
- B. `-1`: best split; `0`: core center; `+1`: misassigned
- C. `+1`: zero gap; `0`: ideal; `-1`: identical centroids
- D. `+1`: good; `0`: boundary; `-1`: wrong
Answer: D
> Explanation: `s(o) = (b(o) - a(o)) / max(a(o), b(o))` compares intra-cluster cohesion `a(o)` with nearest-cluster separation `b(o)`.

**Question 10.** Why is **Gaussian Mixture Model (GMM) / EM** considered **soft clustering** compared to K-Means?
- A. K-Means outputs probabilities; GMM uses Voronoi cells
- B. GMM requires zero parameters or cluster counts
- C. Operates exclusively on 1D categorical sequences
- D. Assigns probabilistic memberships and elliptical covariances
Answer: D
> Explanation: EM estimates mixture weights, means, and covariance matrices, giving soft probabilistic memberships and modeling elliptical clusters.

**Question 11.** How does **Ward's method** select which two clusters to merge next?
- A. Merges pair with smallest single-point distance
- B. Merges two clusters chosen uniformly at random
- C. Merges pair with largest pairwise maximum diameter
- D. Merges pair causing the smallest SSE increase
Answer: D
> Explanation: Ward's linkage minimizes variance/SSE increase, tending to produce balanced, compact, spherical clusters.

**Question 12.** How does **Bisecting K-Means** build `K` clusters?
- A. Runs standard K-Means once with `K = 1` and prunes
- B. Discards half the dataset before initializing centroids
- C. Splits clusters via 2-Means until `K` remain
- D. Merges singletons bottom-up using Single-Linkage
Answer: C
> Explanation: Bisecting K-Means combines divisive hierarchy with K-Means and is generally less sensitive to initialization than standard K-Means.

**Question 13.** In **BIRCH**, how do **Cluster Radius `R`** and **Cluster Diameter `D`** differ?
- A. `R`: avg distance to centroid; `D`: avg pairwise distance
- B. Radius is always exactly twice the Diameter
- C. Neither can be computed from `<n, LS, SS>`
- D. Diameter is average distance from points to origin
Answer: A
> Explanation: Both `R` and `D` can be computed in `O(1)` directly from the CF vector `<n, LS, SS>` without storing individual points.

**Question 14.** Why is a **larger Dunn Index** (`DI = δ / Δ`) preferred in intrinsic clustering evaluation?
- A. Optimal clustering minimizes Dunn Index toward zero
- B. Larger inter-cluster `δ` and smaller diameter `Δ`
- C. Larger `Δ` indicates tighter intra-cluster cohesion
- D. Smaller `δ` indicates wider separation between clusters
Answer: B
> Explanation: Maximizing `δ / Δ` maximizes between-cluster separation relative to within-cluster spread, though it can be sensitive to noisy outliers inflating `Δ`.

**Question 15.** Why does **Spectral Clustering** handle non-convex shapes like spirals and moons effectively?
- A. Laplacian eigenvectors linearly separate connected manifolds
- B. Runs Manhattan K-Means directly on raw coordinates
- C. Drops all graph edges between nearby points first
- D. Assumes clusters follow isotropic Gaussian densities
Answer: A
> Explanation: Graph Laplacian eigenvectors capture graph connectivity rather than Euclidean convexity, enabling separation of arbitrary connected manifolds.

---

## PART 6: OUTLIER DETECTION

**Question 16.** How are **Global**, **Contextual**, and **Collective** outliers distinguished?
- A. Global: overall; Contextual: in context; Collective: joint group
- B. Global requires labels; Collective is always noise
- C. Collective are singletons; Global require timestamps
- D. Contextual ignores environmental attributes like time
Answer: A
> Explanation: Recognizing whether an anomaly is point-wise, context-dependent, or group-structured dictates which detection algorithm applies.

**Question 17.** What is the conceptual difference between **Noise** and an **Outlier**?
- A. Noise always has larger numeric magnitude than outliers
- B. Outliers are random sensor errors to be discarded
- C. Noise and outliers are synonymous across data mining
- D. Noise is random error; an outlier comes from a distinct process
Answer: D
> Explanation: In fraud detection or intrusion detection, outliers are the target signal of interest, whereas noise is unwanted distortion.

**Question 18.** Why is **Mahalanobis distance** superior to independent **univariate Z-scores** for multivariate outlier detection?
- A. Univariate Z-scores capture cross-feature correlations
- B. Applies strictly to 1-dimensional nominal attributes
- C. Uses covariance to catch correlation breaks
- D. Completely ignores individual attribute variances
Answer: C
> Explanation: A point can lie inside `[μ ± 2σ]` on both `X` and `Y` separately while falling far outside the diagonal correlated cloud; Mahalanobis captures this ellipse.

**Question 19.** What limitation of **Distance-based `DB(r, π)`-outliers** does **Density-based LOF** solve?
- A. Global radius `r` fails on mixed densities; LOF compares locally
- B. `DB(r, π)` requires supervised anomaly labels upfront
- C. LOF avoids computing pairwise distances to neighbors
- D. `DB(r, π)` detects only collective graph anomalies
Answer: A
> Explanation: A point slightly outside a very dense cluster may be a local outlier while still having a closer neighbor than points inside a legitimately sparse cluster.

**Question 20.** In **LOF**, why is **reachability distance** defined as `max{dist_k(o), dist(o, o')}` rather than `dist(o, o')`?
- A. Forces all LOF scores to remain strictly below `1.0`
- B. Eliminates the need to choose neighborhood size `k`
- C. Guarantees reachability distance is symmetric for all pairs
- D. Smooths small fluctuations to stabilize density estimates
Answer: D
> Explanation: Lower-bounding distance at `dist_k(o)` stabilizes the local reachability density (`lrd`) across small neighborhoods.

**Question 21.** How are `LOF(o) ≈ 1` and `LOF(o) >> 1` interpreted in **Local Outlier Factor**?
- A. Negative LOF values (`LOF < 0`) flag sparse anomalies
- B. `LOF ≈ 1` means strong outlier; `LOF >> 1` means core point
- C. LOF values are bounded inside the closed interval `[0, 1]`
- D. `LOF ≈ 1` means normal density; `LOF >> 1` means outlier
Answer: D
> Explanation: LOF is the average ratio of neighbors' local reachability densities to `o`'s own density; a high ratio signals an isolated point relative to its neighborhood.

**Question 22.** Why is **Isolation Forest (iForest)** fast and effective for anomaly detection?
- A. Requires balanced supervised labels for normal and outlier
- B. Estimates full multivariate Gaussian densities at each leaf
- C. Random splits isolate rare outliers near root with short paths
- D. Precomputes an exact `O(n²)` distance matrix before splits
Answer: C
> Explanation: Normal points in dense regions need many random splits to isolate (long paths), whereas anomalies isolate quickly (short paths) in `O(t ψ log ψ)` time.

**Question 23.** How does **One-Class Classification** (e.g., One-Class SVM) detect anomalies?
- A. Clusters anomalies into `K` equal spherical partitions
- B. Trains a balanced binary classifier on 50% outliers
- C. Learns normal boundary; flags points outside
- D. Ignores normal data and fits only rare anomaly points
Answer: C
> Explanation: When anomaly labels are absent or incomplete, one-class models learn the support of normal behavior.

**Question 24.** How do **Reconstruction-based methods** (like **PCA/SVD** or **Autoencoders**) identify outliers?
- A. Normal compresses well; anomalies give high error
- B. Autoencoders discard the decoder before scoring samples
- C. SVD expands dimensionality before computing error norms
- D. Anomalies achieve zero reconstruction error at test time
Answer: A
> Explanation: Because normal patterns dominate the learned latent representation, anomalies cannot be reconstructed accurately from the compressed bottleneck.

**Question 25.** In **Clustering-based outlier detection**, which three criteria indicate an outlier?
- A. Closest to centroid, largest cluster, or zero distance
- B. Unclustered, far from centroid, or in a small/sparse cluster
- C. Appears exclusively whenever `K = 1` across the dataset
- D. Requires supervised anomaly labels inside every cluster
Answer: B
> Explanation: Depending on whether the clustering algorithm leaves noise unclustered (DBSCAN), assigns every point (K-Means), or forms tiny sparse clusters, all three signals indicate anomalies.

**Question 26.** Why does **ABOD (Angle-Based Outlier Detection)** outperform distance-based methods in **high dimensions**?
- A. Assumes every attribute follows an independent 1D Normal
- B. Skips vector arithmetic and relies solely on 1D histograms
- C. Outliers exhibit the highest variance in pairwise angles
- D. Distances concentrate while angle variance stays tiny for outliers
Answer: D
> Explanation: For an interior point surrounded by neighbors in all directions, angles vary widely (high ABOF); for a distant outlier, all vectors point in roughly the same direction toward the cloud (small angle variance / low ABOF).

**Question 27.** Why do **Subspace Outlier Detection** methods search lower-dimensional projections instead of only the full space?
- A. Noisy dimensions in full space mask subspace anomalies
- B. Subspaces can never contain sparse anomalous grid cells
- C. High dimensionality shrinks noisy attribute variance to zero
- D. Full space exaggerates separation across noisy attributes
Answer: A
> Explanation: Searching lower-dimensional projections uncovers anomalous combinations obscured by irrelevant attributes in full space.

**Question 28.** How does **HilOut** avoid the concentration of absolute Euclidean distances in high-dimensional spaces?
- A. Scores outliers using neighbor distance ranks, not raw values
- B. Discards 90% of samples before building histograms
- C. Uses Min-Max scaling before thresholding Euclidean norms
- D. Replaces distances with categorical Chi-square tests
Answer: A
> Explanation: Rank-based neighbor weights are far more stable than raw Euclidean distances when dimensionality is high.

**Question 29.** In **Outlier Detection Ensembles**, why must raw scores from diverse base detectors be **normalized** before **Mean** or **Max** aggregation?
- A. Incompatible raw scales would bias the combined score
- B. Max aggregation works accurately across unscaled units
- C. Base detectors must all be identical algorithm instances
- D. Normalization forces every detector to output `0.5`
Answer: A
> Explanation: Converting heterogeneous raw scores onto a common scale (e.g., `[0, 1]` or Z-scores) ensures fair combination across diverse detectors.

**Question 30.** What typically characterizes an anomalous **subgraph** or **node** in **Graph Outlier Detection**?
- A. Any vertex whose degree equals the graph median degree
- B. Unusual topology or unexpected subgraph counts
- C. Strictly isolated vertices with zero attributes or weights
- D. Every vertex inside the largest connected component
Answer: B
> Explanation: Graph anomaly detection examines structural topology, ego-network statistics, and unexpected frequent/rare subgraphs beyond isolated tabular attributes.
