# DATA MINING THEORY — SET 1/4 (30 QUESTIONS: INTRO & DATA)
*(Questions 1–30: Introduction, Data Types, Proximity, Preprocessing)*

---

## PART 1: INTRODUCTION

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

## PART 2: DATA, MEASUREMENTS, AND PREPROCESSING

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
