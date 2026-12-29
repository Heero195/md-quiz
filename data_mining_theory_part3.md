# DATA MINING THEORY — SET 3/4 (30 QUESTIONS: CLASSIFICATION & CLUSTERING)
*(Questions 61–90: Classification, Evaluation, Ensemble, Clustering Intro)*

---

## PART 4: CLASSIFICATION

**Question 1.** Why does **Naïve Bayes** often perform well even when its **conditional independence** assumption is violated?
- A. Only the winning class rank (`argmax`) matters, not exact probs
- B. Naïve Bayes drops correlated features during preprocessing
- C. Internally trains boosted trees to adjust dependencies
- D. Conditional independence holds strictly on real datasets
Answer: A
> Explanation: Even biased probability estimates can preserve the correct winning class boundary (`argmax`), making Naïve Bayes robust especially in text classification.

**Question 2.** Why is **Laplace smoothing (Laplacian correction)** critical in categorical Naïve Bayes?
- A. Removes class prior probabilities from Bayes' theorem
- B. Turns multi-class classification into density clustering
- C. Converts continuous features into equal-frequency bins
- D. Stops zero counts from zeroing out posteriors
Answer: D
> Explanation: Multiplying by zero sets the entire posterior numerator to zero regardless of how strongly other attributes support that class.

**Question 3.** Why do practical Naïve Bayes implementations sum **log-probabilities** (`log P(C) + ∑ log P(x_k | C)`) instead of multiplying raw probabilities?
- A. Converts Naïve Bayes into a margin-maximizing linear SVM
- B. Summing logs removes the conditional independence assumption
- C. Avoids floating-point underflow on small products
- D. Logarithms force conditional probabilities to be integers
Answer: C
> Explanation: With hundreds or thousands of features (e.g., word tokens), products of small numbers underflow to 0.0 in floating-point arithmetic.

**Question 4.** In **k-NN**, why is **feature scaling** (normalization) essential before computing Euclidean distances?
- A. Feature scaling converts k-NN into an eager learner
- B. k-NN crashes on unnormalized floating-point numbers
- C. Large-scale features dominate distances over small ones
- D. Scaling guarantees `k = 1` gives optimal accuracy
Answer: C
> Explanation: Distance metrics treat all coordinates equally in scale, so unscaled large-range features drown out smaller-range informative features.

**Question 5.** What happens to the **Bias–Variance** behavior of **k-NN** as `k` grows large toward `N`?
- A. Overfitting and training accuracy rise toward 100%
- B. Decision boundaries become invariant to class ratios
- C. Variance drops, bias rises, boundaries smooth toward majority
- D. Variance rises, bias drops, making boundaries jagged
Answer: C
> Explanation: Small `k` yields complex, noisy boundaries (high variance, low bias), whereas very large `k` oversmooths (low variance, high bias).

**Question 6.** How does **Distance-weighted k-NN** improve upon standard unweighted majority-vote k-NN?
- A. Collapses every neighborhood to behave like `k = 1`
- B. Distant neighbors get larger weights in local voting
- C. Closer neighbors get higher weight (e.g., `1 / d²`)
- D. Removes the need for any distance metric or scaling
Answer: C
> Explanation: Weighting votes inversely by distance ensures very near neighbors outweigh farther ones inside the `k`-neighborhood.

**Question 7.** Why is **Linear Regression** ill-suited for binary classification compared to **Logistic Regression**?
- A. Outputs are unbounded and skewed by distant points
- B. Logistic regression cannot output calibrated probabilities
- C. Logistic regression solves via closed-form matrix inverse
- D. Linear regression uses sigmoid to bound outputs in `[0, 1]`
Answer: A
> Explanation: Logistic regression passes the linear score through the sigmoid function to bound predictions cleanly in `(0, 1)` and optimizes log-likelihood/cross-entropy.

**Question 8.** Which statement accurately describes the **Bias–Variance tradeoff** as model complexity increases?
- A. Simple models: high variance; complex models: high bias
- B. Higher complexity cuts both bias and variance indefinitely
- C. Simple: high bias; complex: high variance
- D. Validation error decreases monotonically as complexity grows
Answer: C
> Explanation: Total generalization error combines bias², variance, and irreducible noise; the optimal complexity balances underfitting and overfitting.

**Question 9.** Why must the **test set** NEVER be used for hyperparameter tuning or feature selection?
- A. Cross-validation forbids creating a test partition
- B. Test sets do not contain ground-truth class labels
- C. Leaks test info, creating optimistic bias
- D. Causes gradient descent optimization to diverge
Answer: C
> Explanation: Model selection must use a separate validation set or nested cross-validation; the test set must remain untouched until final evaluation.

**Question 10.** When is **Stratified k-fold Cross-Validation** especially valuable?
- A. Imbalanced classes, keeping class ratios in every fold
- B. Setting `k = N` in Leave-One-Out Cross-Validation
- C. Performing unsupervised K-Means without labels
- D. Dataset contains only a single homogeneous class
Answer: A
> Explanation: Random folds on imbalanced data could leave some folds with zero minority-class samples; stratification keeps fold proportions representative.

**Question 11.** On an **ROC curve** (TPR vs. FPR), what does a curve hugging the **top-left corner `(0, 1)`** indicate?
- A. Random guessing corresponding to an AUC near 0.50
- B. Worse-than-random predictions needing label inversion
- C. Strong separation (high TPR, low FPR, AUC near 1)
- D. Severe overfitting giving zero recall on test data
Answer: C
> Explanation: The ideal classifier achieves TPR = 1 and FPR = 0 at `(0, 1)`, maximizing Area Under the Curve (AUC).

**Question 12.** Why can **ROC-AUC** look misleadingly optimistic on **severely imbalanced** datasets compared to a **Precision–Recall (PR) curve**?
- A. ROC curves cannot handle binary classification thresholds
- B. Large TN keeps FPR tiny despite False Positives
- C. ROC ignores True Positives when positives are under 5%
- D. PR curves always produce AUC = 1.0 on imbalanced data
Answer: B
> Explanation: Because `TN` dominates the denominator of FPR in rare-event detection (e.g., 99.9% negative), PR curves give a clearer view of positive-class detection quality.

**Question 13.** Mathematically, what does the **`F1`-score** compute from Precision and Recall?
- A. Arithmetic mean `(P + R) / 2` weighting both equally
- B. Harmonic mean `2PR / (P + R)` penalizing extreme gaps
- C. Absolute difference between TPR and FPR across cutoffs
- D. Geometric mean of overall Accuracy and Specificity
Answer: B
> Explanation: The harmonic mean `2PR / (P + R)` stays low unless both Precision and Recall are high.

**Question 14.** How does **Random Forest** reduce the variance of individual Decision Trees?
- A. Trains trees sequentially on residuals with small steps
- B. Prunes every single tree to depth 1 before voting
- C. Data bagging plus random feature subsampling at splits
- D. Removes random sampling so trees see every feature
Answer: C
> Explanation: Feature subsampling decorrelates trees so dominant predictors do not make every tree look identical, maximizing variance reduction from bagging.

**Question 15.** What is the **Out-of-Bag (OOB) error** in Bagging and Random Forest?
- A. Training error on samples inside each tree's bootstrap
- B. Reconstruction error after projecting features via PCA
- C. Error caused by missing values during split selection
- D. Error on samples omitted by each bootstrap (~36.8%)
Answer: D
> Explanation: Since each bootstrap sample leaves out ~1/e ≈ 36.8% of instances, OOB evaluation gives an unbiased internal estimate of test error without a separate validation split.

**Question 16.** How does **Gradient Boosting (e.g., XGBoost)** differ fundamentally from **Bagging (e.g., Random Forest)**?
- A. Bagging trains sequentially; Boosting trains in parallel
- B. Boosting is sequential (bias); Bagging is parallel (variance)
- C. Bagging gives exponential weights to errors each round
- D. Boosting cannot overfit regardless of tree count
Answer: B
> Explanation: Bagging averages independent trees to stabilize high-variance models; Boosting iteratively fits residuals/gradients to reduce bias.

**Question 17.** In **AdaBoost**, what happens to the weight of a training sample **misclassified** in the current round?
- A. Weight increases so later learners focus on it
- B. Ground-truth class label is flipped to match the vote
- C. Sample weight drops immediately to zero to avoid noise
- D. Sample weights remain uniform across every round
Answer: A
> Explanation: AdaBoost reweights hard misclassified examples upward and assigns higher voting power `α_i` to more accurate weak learners.

**Question 18.** Why is **SMOTE** often preferred over simple **random oversampling** for imbalanced data?
- A. Randomly deletes majority records to match counts
- B. Replaces supervised learning with K-Means clustering
- C. Works exclusively on balanced multi-class datasets
- D. Interpolates synthetic minority points, curbing duplicates
Answer: D
> Explanation: Simple duplication repeats identical points, causing decision trees/classifiers to memorize narrow regions, whereas SMOTE interpolates new minority points.

**Question 19.** In **Cost-sensitive classification**, what does **Threshold-moving** do?
- A. Fixes `k = 1` in distance-weighted nearest neighbors
- B. Changes the fold count `k` in cross-validation
- C. Drops features with low Pearson correlation
- D. Shifts probability cutoff from `0.5` to match costs
Answer: D
> Explanation: Moving the classification decision threshold shifts the Precision–Recall / TPR–FPR tradeoff without retraining the underlying probability model.

**Question 20.** How does **feature scaling** affect **SVMs (with RBF kernel)** versus standard **Decision Trees**?
- A. Both fail completely unless Min-Max scaled to `[0, 1]`
- B. SVMs need scaling; Decision Trees are scale-invariant
- C. Neither depends on numeric feature magnitudes
- D. Decision Trees need Z-score; RBF SVMs are scale-invariant
Answer: B
> Explanation: Monotonic rescaling of individual features does not alter rank order or split thresholds in Decision Trees, whereas distance/margin-based methods (SVM, k-NN, PCA) are scale-sensitive.

---

## PART 5: CLUSTER ANALYSIS

**Question 21.** Why does **K-Means** converge in finite steps yet **fail to guarantee** the global minimum SSE?
- A. Freezes initial centroids after assignment step one
- B. Maximizes SSE rather than minimizing it across rounds
- C. Evaluates every possible partition before stopping
- D. Greedy updates can stop at local optima
Answer: D
> Explanation: Running K-Means with multiple random restarts or K-Means++ helps escape poor local optima.

**Question 22.** How does **K-Means++** choose initial centroids?
- A. Picks first randomly, then samples weighted by `D(x)²`
- B. Selects the `K` points closest to the origin `(0, ..., 0)`
- C. Runs DBSCAN first and uses noise points as centroids
- D. Places all `K` initial centroids at the global mean
Answer: A
> Explanation: Spreading initial centroids far apart reduces bad local minima and speeds up convergence while giving provable approximation guarantees.

**Question 23.** Why is **K-Means** vulnerable to **outliers**, whereas **K-Medoids (PAM)** is more robust?
- A. K-Medoids deletes any point farther than radius one
- B. K-Medoids ignores pairwise distances when assigning
- C. K-Means uses Manhattan distance; PAM uses Cosine
- D. Means pull to extremes; medoids use real points
Answer: D
> Explanation: Using an actual data object (medoid) and minimizing L1/absolute dissimilarity instead of squared error prevents a single far point from dragging the center.

**Question 24.** How do **CLARA** and **CLARANS** scale **PAM (K-Medoids)** to large datasets?
- A. Precompute an exact `n × n` distance matrix in RAM
- B. Replace medoid objects with means after iteration one
- C. CLARA samples subsets; CLARANS uses random swaps
- D. Partition space into fixed multi-resolution grid cells
Answer: C
> Explanation: PAM's `O(K(n - K)²)` per iteration is prohibitive for large `n`; CLARA samples, and CLARANS draws randomized samples at each search step.

**Question 25.** Why cannot standard **K-Means** separate two concentric rings (an inner circle surrounded by an outer ring)?
- A. Standard K-Means requires at least 100 numeric features
- B. Centroids induce convex Voronoi cells unable to wrap rings
- C. Operates exclusively on sparse categorical text vectors
- D. Concentric rings have zero within-cluster variance
Answer: B
> Explanation: Centroid-based Euclidean partitioning creates convex Voronoi cells; Kernel K-Means, Spectral Clustering, or DBSCAN can separate concentric rings.

**Question 26.** In **K-Modes**, how are dissimilarities and cluster centers ("modes") computed for **categorical data**?
- A. Allows only symmetric binary attributes in clusters
- B. Computes Euclidean distance on ASCII label encodings
- C. Averages integer IDs assigned to each category
- D. Mismatch counts give distance; modes pick top frequencies
Answer: D
> Explanation: K-Modes extends K-Means to categorical attributes by replacing Euclidean distance with mismatch count and means with attribute-wise modes.

**Question 27.** What is the **chaining effect** in **Single-Link** hierarchical clustering?
- A. Merging becomes completely immune to noisy outliers
- B. Clusters converge into tight spheres of equal radius
- C. Distinct clusters merge prematurely across noise bridges
- D. Dendrogram heights decrease monotonically every step
Answer: C
> Explanation: Single-Link can trace elongated or non-elliptical shapes, but a few bridge/noise points cause unwanted chaining of separate clusters.

**Question 28.** Why can **Centroid** and **Median** linkage produce **inversions** in a hierarchical dendrogram?
- A. Always merge the two clusters with largest diameter
- B. Merged centroid distances can drop below prior merges
- C. Restrict input datasets exclusively to 1D numeric data
- D. Compute squared Manhattan distances instead of Euclidean
Answer: B
> Explanation: Unlike Single, Complete, Average, and Ward linkages, Centroid/Median merge distances are not guaranteed to be non-decreasing.

**Question 29.** What is the primary role of the **CF-Tree** in **BIRCH**?
- A. Evaluates exact Silhouette scores at every node split
- B. Runs Apriori pruning across high-dimensional subspaces
- C. Summarizes data in one scan via `<n, LS, SS>` tuples
- D. Keeps every raw point inside leaf nodes in memory
Answer: C
> Explanation: By storing only additive summary statistics (`n, LS, SS`) inside a height-balanced tree, BIRCH handles massive datasets in limited RAM.

**Question 30.** In **DBSCAN**, how do **Density-Reachable** and **Density-Connected** differ?
- A. Noise points are density-connected to all core points
- B. Density-reachable is symmetric; density-connected is asymmetric
- C. Border points density-reach core points when `Eps` overlaps
- D. Density-reachable can be asymmetric; density-connected is symmetric
Answer: D
> Explanation: A core point can reach a border point, but a border point cannot initiate reachability; two border points in the same cluster are density-connected via a shared core point.
