# 200 MULTIPLE-CHOICE QUESTIONS FOR DATA MINING EXAM PREPARATION
*(Aligned with 6 lecture slide decks: Introduction, Data, Pattern Mining, Classification, Cluster Analysis, Outlier Detection)*

---

## PART 1: INTRODUCTION (15 questions)

**Question 1.** In the Knowledge Discovery in Databases (KDD) process, which step is the core step responsible for extracting patterns?
- A. Data cleaning
- B. Data integration
- C. Data mining
- D. Knowledge presentation
Answer: C

**Question 2.** What is the correct order of the initial steps in the Data Preparation phase of the KDD process?
- A. Data mining → Data cleaning → Data transformation
- B. Data cleaning → Data integration → Data selection / transformation
- C. Pattern evaluation → Data cleaning → Data selection
- D. Knowledge presentation → Data integration → Data mining
Answer: B

**Question 3.** Based on search query data, approximately how much faster did Google Flu Trends estimate influenza spread compared to traditional surveillance systems?
- A. 2 days
- B. 1 week
- C. 2 weeks
- D. 1 month
Answer: C

**Question 4.** Data stored in relational database tables, data cubes, and data matrices belong to which type of data?
- A. Structured data
- B. Semi-structured data
- C. Unstructured data
- D. Streaming data
Answer: A

**Question 5.** Free-form text data, images, audio, and video belong to which type of data?
- A. Structured data
- B. Semi-structured data
- C. Unstructured data
- D. Relational data
Answer: C

**Question 6.** How does streaming data differ from stored data?
- A. It is finite and static
- B. It arrives continuously, is potentially infinite, and requires real-time response
- C. It only contains numerical values
- D. It does not require preprocessing
Answer: B

**Question 7.** In Online Analytical Processing (OLAP), which technology is used to compute and store multidimensional aggregations?
- A. Decision Tree
- B. Data cube technology
- C. Apriori algorithm
- D. DBSCAN
Answer: B

**Question 8.** In the classic association rule `Diaper -> Beer [0.5%, 75%]`, what do `0.5%` and `75%` represent respectively?
- A. Confidence and Support
- B. Support and Confidence
- C. Lift and Support
- D. Accuracy and Recall
Answer: B

**Question 9.** Which of the following tasks is a supervised learning task?
- A. Cluster analysis
- B. Purely unlabeled outlier detection
- C. Classification
- D. Data summarization
Answer: C

**Question 10.** What is the fundamental principle of cluster analysis?
- A. Minimize intra-cluster similarity and maximize inter-cluster similarity
- B. Maximize intra-cluster similarity and minimize inter-cluster similarity
- C. Predict continuous class labels based on labeled data
- D. Find items that frequently appear together in shopping baskets
Answer: B

**Question 11.** A data object that does not comply with the general behavior of the majority of the data is called:
- A. Frequent pattern
- B. Centroid
- C. Outlier
- D. Class label
Answer: C

**Question 12.** Which of the following is NOT among the fundamental Deep Learning architectures typically listed in the lecture slides?
- A. Convolutional Neural Networks (CNN)
- B. Recurrent Neural Networks (RNN)
- C. Transformer
- D. Linear Hashing Table
Answer: D

**Question 13.** Which of the following questions does sequential pattern mining answer?
- A. Which items do customers usually buy at the same time?
- B. After buying a digital camera, what item do customers usually buy next?
- C. How can we classify spam emails?
- D. Which data point is farthest from the cluster centroid?
Answer: B

**Question 14.** Which of the following is NOT a criterion for evaluating whether a mined pattern is interesting?
- A. Typicality vs. novelty
- B. Accuracy
- C. Timeliness
- D. Always having as many patterns as possible
Answer: D

**Question 15.** What is the most important social and ethical issue to consider when applying Data Mining?
- A. Increasing CPU clock speed
- B. Protecting privacy and data security (privacy-preserving data mining)
- C. Reducing the number of columns in a table
- D. Completely removing all text data
Answer: B

---

## PART 2: DATA, MEASUREMENTS, AND PREPROCESSING (40 questions)

**Question 16.** The attribute `hair_color = {black, brown, blond, red}` belongs to which attribute type?
- A. Nominal
- B. Ordinal
- C. Interval-scaled
- D. Ratio-scaled
Answer: A

**Question 17.** The attribute `size = {small, medium, large}` belongs to which attribute type?
- A. Nominal
- B. Binary
- C. Ordinal
- D. Ratio-scaled
Answer: C

**Question 18.** What is the main difference between `Interval-scaled` and `Ratio-scaled` attributes?
- A. Interval-scaled only takes integer values, whereas Ratio-scaled takes real numbers
- B. Ratio-scaled has an inherent zero-point, whereas Interval-scaled does not
- C. Interval-scaled has an ordering, whereas Ratio-scaled has no ordering
- D. Interval-scaled is categorical data, whereas Ratio-scaled is numerical data
Answer: B

**Question 19.** Temperatures measured in Celsius (°C) and Kelvin (K) belong to which attribute types, respectively?
- A. Ratio and Interval
- B. Interval and Ratio
- C. Ordinal and Nominal
- D. Nominal and Ratio
Answer: B

**Question 20.** In a medical test (positive for a rare disease / negative), this binary attribute is:
- A. Symmetric binary
- B. Asymmetric binary
- C. Ordinal
- D. Continuous
Answer: B

**Question 21.** For a positively skewed (right-skewed) distribution, what is the order of Mode, Median, and Mean from left to right?
- A. Mean < Median < Mode
- B. Median < Mean < Mode
- C. Mode < Median < Mean
- D. Mode = Median = Mean
Answer: C

**Question 22.** For a negatively skewed (left-skewed) distribution, what is the relative position between the Mean and Median?
- A. The Mean is to the left of the Median (Mean < Median)
- B. The Mean is to the right of the Median (Mean > Median)
- C. The Mean is exactly equal to the Median
- D. It cannot be determined
Answer: A

**Question 23.** In a Normal distribution, approximately what percentage of the data lies within the interval `[μ - 2σ, μ + 2σ]`?
- A. 68%
- B. 95%
- C. 99.7%
- D. 50%
Answer: B

**Question 24.** In a Boxplot, how is the Interquartile Range (`IQR`) calculated?
- A. Max - Min
- B. Q3 - Q1
- C. Q2 - Q1
- D. Q3 - Q2
Answer: B

**Question 25.** According to the standard Boxplot rule, a data point is considered an outlier if it falls outside the interval:
- A. [Q1 - IQR, Q3 + IQR]
- B. [Q1 - 1.5 × IQR, Q3 + 1.5 × IQR]
- C. [μ - σ, μ + σ]
- D. [Min, Max]
Answer: B

**Question 26.** Which plot compares the quantiles of two different univariate distributions to inspect whether there is a shift between them?
- A. Bar chart
- B. Histogram
- C. Q-Q plot (Quantile-quantile plot)
- D. Boxplot
Answer: C

**Question 27.** What is the key difference between a Histogram and a Bar chart?
- A. A Histogram is used for categorical data, while a Bar chart is used for numerical data
- B. Bars in a Histogram can be freely reordered, whereas those in a Bar chart cannot
- C. A Histogram represents binned quantitative data where the bar area reflects the value
- D. The two charts are completely identical
Answer: C

**Question 28.** What is the degree of freedom of a Chi-square (χ²) test for a contingency table of size `r × c`?
- A. r × c
- B. (r - 1) × (c - 1)
- C. r + c - 1
- D. r × c - 1
Answer: B

**Question 29.** If the covariance between two numerical variables `X1` and `X2` is zero (`σ12 = 0`), what can we conclude?
- A. X1 and X2 are definitely statistically independent
- B. They are not necessarily statistically independent (independence holds only under certain assumptions such as a multivariate normal distribution)
- C. X1 and X2 are strongly negatively correlated
- D. X1 equals X2
Answer: B

**Question 30.** What is the valid value range of Pearson's correlation coefficient (`ρ12`)?
- A. [0, 1]
- B. [-1, 1]
- C. [0, +∞)
- D. (-∞, +∞)
Answer: B

**Question 31.** The Minkowski distance with `p = 1` (`L1` norm) is also known as:
- A. Euclidean distance
- B. Manhattan (city block) distance
- C. Supremum distance
- D. Mahalanobis distance
Answer: B

**Question 32.** What is the Supremum (`L∞` norm) distance between the two vectors `i = (1, 2)` and `j = (3, 5)`?
- A. 2
- B. 3
- C. 5
- D. √13
Answer: B
> Explanation: Because max(|1 - 3|, |2 - 5|) = max(2, 3) = 3.

**Question 33.** What is the Euclidean (`L2` norm) distance between `i = (1, 2)` and `j = (4, 6)`?
- A. 3
- B. 4
- C. 5
- D. 7
Answer: C
> Explanation: Because √((4 - 1)² + (6 - 2)²) = √(9 + 16) = 5.

**Question 34.** Which of the following is NOT an axiom of a metric distance?
- A. Positivity: d(i, j) > 0 if i ≠ j and d(i, i) = 0
- B. Symmetry: d(i, j) = d(j, i)
- C. Triangle Inequality: d(i, j) ≤ d(i, k) + d(k, j)
- D. Range [0, 1]
Answer: D

**Question 35.** Given a contingency table for asymmetric binary attributes between objects `i` and `j`: `q` (1-1), `r` (1-0), `s` (0-1), and `t` (0-0). What is the formula for the asymmetric binary dissimilarity `d(i, j)`?
- A. (r + s) / (q + r + s + t)
- B. (r + s) / (q + r + s)
- C. q / (q + r + s)
- D. q / (q + r + s + t)
Answer: B

**Question 36.** How is the Jaccard similarity coefficient calculated for asymmetric binary attributes?
- A. q / (q + r + s)
- B. (r + s) / (q + r + s)
- C. (q + t) / (q + r + s + t)
- D. t / (q + r + s + t)
Answer: A

**Question 37.** Which formula computes the Cosine similarity between two vectors `A` and `B`?
- A. A · B
- B. (A · B) / (‖A‖ · ‖B‖)
- C. ‖A - B‖₂
- D. (‖A‖ · ‖B‖) / (A · B)
Answer: B

**Question 38.** Which statement is true about the Kullback-Leibler (KL) divergence `D_KL(P || Q)`?
- A. It is a symmetric metric distance
- B. It always satisfies D_KL(P || Q) = D_KL(Q || P)
- C. It is asymmetric and does not satisfy the triangle inequality
- D. It always takes negative values
Answer: C

**Question 39.** When computing KL divergence from empirical frequencies and encountering `q(e) = 0` while `p(e) > 0`, what practical fix is mentioned in the lecture slides?
- A. Discard the entire distribution
- B. Apply smoothing using a small constant ε
- C. Set D_KL = 0
- D. Double the value of p
Answer: B

**Question 40.** Min-Max normalization of the value `v = 73,000` from the range `[12,000, 98,000]` to the range `[0.0, 1.0]` gives a result closest to:
- A. 0.50
- B. 0.71
- C. 0.85
- D. 0.62
Answer: B
> Explanation: Because (73000 - 12000) / (98000 - 12000) = 61000 / 86000 ≈ 0.709.

**Question 41.** Z-score normalization of `v = 73,600` given `μ = 54,000` and `σ = 16,000` yields:
- A. 1.225
- B. 1.500
- C. -1.225
- D. 0.816
Answer: A
> Explanation: Because (73600 - 54000) / 16000 = 19600 / 16000 = 1.225.

**Question 42.** Compared to normalization using the standard deviation (`σ`), what is the advantage of normalizing using the mean absolute deviation (`s_A`)?
- A. It is faster to compute
- B. It is less sensitive to outliers (more robust)
- C. It always maps data into [0, 1]
- D. It does not require computing the mean
Answer: B

**Question 43.** What is a major drawback of the `equal-width` binning method?
- A. It is difficult to implement
- B. It is easily dominated by outliers and handles skewed data poorly
- C. It always produces intervals of unequal width
- D. It only works for categorical data
Answer: B

**Question 44.** Given sorted Bin 1 containing `{4, 8, 9, 15}`, what is the result of smoothing by bin boundaries?
- A. `{9, 9, 9, 9}`
- B. `{4, 4, 4, 15}`
- C. `{4, 8, 8, 15}`
- D. `{4, 15, 15, 15}`
Answer: B
> Explanation: Because 8 is closer to 4 and 9 is closer to 4, so both are replaced by 4.

**Question 45.** In Data Preprocessing, which task deals with detecting and resolving attribute naming conflicts (e.g., `A.cust-id` ≡ `B.cust-#`)?
- A. Data cleaning
- B. Data integration (Schema integration)
- C. Data transformation
- D. Data discretization
Answer: B

**Question 46.** Redundant attributes such as "annual revenue" and "quarterly revenue" can be detected using:
- A. Correlation analysis and covariance analysis
- B. Binning
- C. Z-score normalization
- D. Sampling
Answer: A

**Question 47.** Which sampling method ensures that the class proportions in the sample closely match those in the original dataset even when the data is skewed?
- A. Simple random sampling with replacement (SRSWR)
- B. Simple random sampling without replacement (SRSWOR)
- C. Stratified sampling
- D. Equal-width sampling
Answer: C

**Question 48.** Principal Component Analysis (PCA) is a dimensionality reduction method that is:
- A. Nonlinear
- B. Linear, working only on numeric data
- C. Applicable only to categorical data
- D. Categorized under Feature selection
Answer: B

**Question 49.** PCA finds principal components by computing:
- A. The eigenvectors of the covariance matrix
- B. The entropy of each attribute
- C. The arithmetic mean of the columns
- D. The Manhattan distance
Answer: A

**Question 50.** Among the following methods, which ones perform **nonlinear dimensionality reduction**?
- A. PCA
- B. Linear Regression
- C. Kernel PCA (KPCA) and t-SNE
- D. Decimal scaling
Answer: C

**Question 51.** If a linear kernel `κ(x_i, x_j) = x_i · x_j` is chosen in KPCA, then KPCA reduces to:
- A. t-SNE
- B. Standard PCA
- C. K-Means
- D. Decision Tree
Answer: B

**Question 52.** SNE (Stochastic Neighbor Embedding) learns a low-dimensional representation by minimizing which quantity between the two neighborhood probability matrices `P` and `P̂`?
- A. Euclidean distance
- B. KL divergence
- C. Sum of Squared Errors
- D. Information Gain
Answer: B

**Question 53.** What phenomenon is caused by the "Curse of dimensionality"?
- A. Data becomes increasingly dense
- B. Data becomes increasingly sparse, and distances and densities become less meaningful
- C. Algorithm execution time decreases
- D. Noise is automatically removed
Answer: B

**Question 54.** Automatic concept hierarchy generation for categorical attributes is typically based on:
- A. The number of distinct values of each attribute
- B. The arithmetic mean of the attribute
- C. The variance of the attribute
- D. The Z-score
Answer: A

**Question 55.** In the `Chi-merge` example, discretization using χ² correlation analysis is a method that is:
- A. Unsupervised, top-down split
- B. Supervised, bottom-up merge
- C. Unsupervised, bottom-up merge
- D. Supervised, top-down split
Answer: B

---

## PART 3: PATTERN MINING (35 questions)

**Question 56.** In a transaction database of 5 transactions, 3 transactions contain `{Beer, Diaper}` and 4 transactions contain `{Diaper}`. What is the relative support `s({Beer, Diaper})`?
- A. 75%
- B. 60%
- C. 80%
- D. 40%
Answer: B
> Explanation: Because 3 / 5 = 0.60 (60%).

**Question 57.** Using the data from Question 56, what is the confidence of the rule `Diaper -> Beer`?
- A. 60%
- B. 75%
- C. 100%
- D. 50%
Answer: B
> Explanation: Because sup(Diaper, Beer) / sup(Diaper) = 3 / 4 = 0.75 (75%).

**Question 58.** A pattern `X` is called a **closed pattern** if:
- A. X is frequent and there exists no super-pattern Y ⊃ X with the same support as X
- B. X is frequent and there exists no frequent super-pattern Y ⊃ X
- C. X has only 1 item
- D. X has 100% confidence
Answer: A

**Question 59.** What is the difference between a **closed pattern** and a **max-pattern**?
- A. Closed pattern is lossy compression, whereas max-pattern is lossless compression
- B. Closed pattern is lossless compression, whereas max-pattern is lossy compression because it loses the exact support information of subsets
- C. The number of max-patterns is always greater than the number of closed patterns
- D. Closed patterns are only used in Apriori
Answer: B

**Question 60.** Given a transaction database (TDB) with 2 transactions: `T1 = {a1, ..., a50}` and `T2 = {a1, ..., a100}` with `minsup = 1`. How many closed patterns and max-patterns are there?
- A. 2 closed patterns, 1 max-pattern
- B. 1 closed pattern, 2 max-patterns
- C. 100 closed patterns, 50 max-patterns
- D. 2¹⁰⁰ - 1 closed patterns, 1 max-pattern
Answer: A

**Question 61.** What does the **Downward Closure** property (Apriori principle) state?
- A. Every superset of a frequent itemset must be frequent
- B. Every subset of a frequent itemset must be frequent
- C. Every subset of an infrequent itemset must be infrequent
- D. Only 1 database scan is needed
Answer: B

**Question 62.** According to the Apriori pruning principle, if an itemset is **infrequent**, then:
- A. All of its subsets should be discarded
- B. None of its supersets need to be generated
- C. Its confidence must be recalculated
- D. It can still generate strong association rules
Answer: B

**Question 63.** Which search strategy does the Apriori algorithm use?
- A. Depth-First Search (DFS)
- B. Breadth-First Search (BFS), level-wise, candidate generation-and-test
- C. Divide-and-conquer without candidate generation
- D. Gradient descent
Answer: B

**Question 64.** Given the frequent 3-itemsets `F3 = {abc, abd, acd, ace, bcd}`. When self-joining generates `acde`, why is `acde` pruned during the pruning step?
- A. Because `acd` is not in F3
- B. Because `ace` is not in F3
- C. Because `ade` is not in F3
- D. Because `cde` is not in F3
Answer: C

**Question 65.** The **Partitioning** technique improves Apriori by reducing the number of full database scans to exactly:
- A. 1 scan
- B. 2 scans
- C. 3 scans
- D. k scans
Answer: B

**Question 66.** What is the main purpose of using a hash table in the **DHP (Direct Hashing and Pruning)** technique?
- A. Store the entire dataset in vertical format
- B. Reduce the number of candidate k-itemsets (especially 2-itemsets) in subsequent steps
- C. Completely replace the FP-tree structure
- D. Compute Lift faster
Answer: B

**Question 67.** The **ECLAT** algorithm mines frequent itemsets using:
- A. Horizontal data format and BFS
- B. Vertical data format (TID-lists), DFS, and set intersections
- C. FP-tree
- D. Hash tables
Answer: B

**Question 68.** How does the **Diffset** technique in ECLAT speed up mining?
- A. It only stores the difference between TID-lists
- B. It sorts data in ascending frequency order
- C. It skips all itemsets of length greater than 2
- D. It splits memory into buckets
Answer: A

**Question 69.** What is the key advantage of **FP-Growth** over Apriori?
- A. It generates more candidates
- B. It operates without candidate generation and scans the database only twice to build the FP-tree
- C. It must scan the database k times, where k is the length of the longest itemset
- D. It requires no main memory
Answer: B

**Question 70.** When constructing an FP-tree, in what order (`f-list`) are frequent items in each transaction sorted?
- A. Alphabetical order
- B. Frequency descending order
- C. Frequency ascending order
- D. Order of appearance in the first transaction
Answer: B

**Question 71.** When mining an FP-tree via divide-and-conquer, what is the **conditional pattern base (conditional database)** of an item `p`?
- A. All transactions in the original database
- B. The set of transformed prefix paths of item p
- C. The list of items with frequency equal to 1
- D. Transactions that do not contain p
Answer: B

**Question 72.** If a conditional FP-tree consists of a single prefix-path, what can be done?
- A. Stop because there are no frequent patterns
- B. Generate all combinations of the single path in one shot
- C. Re-scan the original database
- D. Switch to Apriori
Answer: B

**Question 73.** What type of patterns is the **CLOSET+** algorithm designed to mine?
- A. Max-patterns
- B. Closed itemsets using a pattern-growth strategy
- C. Association rules using BFS
- D. Subspace outliers
Answer: B

**Question 74.** Why can the **Support-Confidence** framework sometimes produce misleading rules?
- A. Because Support cannot be computed on large datasets
- B. Because Confidence ignores the background support of the consequent B
- C. Because Confidence is always smaller than Support
- D. Because it cannot be applied to market basket data
Answer: B

**Question 75.** What does a `Lift(A, B)` value equal to 1 mean?
- A. A and B are completely positively correlated
- B. A and B are negatively correlated
- C. A and B are independent
- D. A always implies B
Answer: C

**Question 76.** Given a contingency table with `P(B) = 0.6`, `P(C) = 0.75`, and `P(B, C) = 0.4`. What is `Lift(B, C)`?
- A. 0.89 (negative correlation)
- B. 1.00 (independent)
- C. 1.12 (positive correlation)
- D. 0.67
Answer: A
> Explanation: Because 0.4 / (0.6 × 0.75) = 0.4 / 0.45 ≈ 0.89 < 1.

**Question 77.** A **null transaction** with respect to two items `B` and `C` is a transaction that:
- A. Contains both B and C
- B. Contains neither B nor C (¬B ¬C)
- C. Has a missing value
- D. Contains only B
Answer: B

**Question 78.** Which of the following measures is **NOT null-invariant**?
- A. Kulczynski (Kulc)
- B. Jaccard
- C. Lift and χ²
- D. Cosine
Answer: C

**Question 79.** Which group of measures are all **null-invariant**?
- A. Lift, χ², Support
- B. AllConf, Jaccard, Cosine, Kulc, MaxConf
- C. Confidence, Lift, Support
- D. Entropy, Gain, χ²
Answer: B

**Question 80.** When a large transaction database contains a huge number of null transactions, which pair of measures is recommended to be used together to evaluate pattern interestingness?
- A. Support and Confidence
- B. Lift and χ²
- C. Kulczynski (Kulc) and Imbalance Ratio (IR)
- D. Precision and Recall
Answer: C

**Question 81.** In the **Imbalance Ratio** formula `IR(A, B) = |s(A) - s(B)| / (s(A) + s(B) - s(A ∪ B))`, what does `IR = 0` mean?
- A. Items A and B are completely imbalanced
- B. Items A and B are completely balanced in support (s(A) = s(B))
- C. A and B are independent
- D. No transaction contains both A and B
Answer: B

**Question 82.** In the DBLP co-authorship analysis example (identifying advisor-advisee relationships), an advisor-advisee relationship typically exhibits:
- A. High Kulc, low Jaccard, medium Cosine
- B. Low Kulc, high Jaccard, low Cosine
- C. All 3 equal to 0
- D. IR = 0
Answer: A

**Question 83.** What is the difference between **Parallel projection** and **Partition projection** when an FP-tree does not fit in main memory?
- A. Parallel projection projects the DB for each frequent item simultaneously (uses more space but enables parallel execution)
- B. Partition projection uses more memory than Parallel projection
- C. Parallel projection can only run on a single machine
- D. The two techniques are completely identical
Answer: A

**Question 84.** Which statement is true about the relationship between `coherence(i, j)` and `Jaccard(i, j)`?
- A. They have the exact same formula
- B. They are reciprocals of each other
- C. Their sum equals 1
- D. They are unrelated
Answer: A

**Question 85.** In a dataset of 4 transactions with `minsup = 2`, if `F1 = {A:2, B:3, C:3, E:3}`, how many candidate 2-itemsets `C2` are generated from `F1`?
- A. 4
- B. 6
- C. 8
- D. 12
Answer: B
> Explanation: Because C(4, 2) = 6 pairs.

**Question 86.** What is the major challenge when a dataset contains a very long frequent pattern (e.g., of length 100)?
- A. There are too few subsets
- B. Combinatorial explosion of frequent subsets (2¹⁰⁰ - 1)
- C. An FP-tree cannot be used
- D. Support is always 0
Answer: B

**Question 87.** In `Apriori`, when does the level-`k` frequent itemset loop terminate?
- A. When k = 3
- B. When the frequent itemset F_k is empty or no further candidates are generated
- C. When confidence reaches 100%
- D. After scanning the DB 2 times
Answer: B

**Question 88.** The theorem behind the **Partitioning** technique states that for an itemset to be globally frequent over the entire DB, it must be:
- A. Frequent in all partitions
- B. Frequent in at least one partition
- C. Present in the first transaction
- D. Shorter than length 3
Answer: B

**Question 89.** On what factors does a **subjective interestingness measure** depend?
- A. Only Support and Lift formulas
- B. Specific user needs and background knowledge (unexpectedness, novelty)
- C. The χ² distribution table
- D. Main memory (RAM) size
Answer: B

**Question 90.** In FP-Growth, what is the purpose of the Header Table in an FP-tree?
- A. Store all original transactions
- B. Link all nodes with the same item name in the tree to quickly traverse prefix paths
- C. Remove high-frequency items
- D. Reorder transaction IDs (TIDs)
Answer: B

---

## PART 4: CLASSIFICATION (45 questions)

**Question 91.** How does **Classification** differ from **Numeric prediction**?
- A. Classification is unsupervised, whereas Numeric prediction is supervised
- B. Classification predicts discrete/categorical class labels, whereas Numeric prediction predicts continuous values
- C. Classification is only used for text data
- D. The two concepts are completely identical
Answer: B

**Question 92.** Which dataset is used for **model selection or hyperparameter tuning** (rather than final model training)?
- A. Training set
- B. Validation (development) set
- C. Unlabeled set
- D. Bootstrapped set
Answer: B

**Question 93.** Which strategy is used to construct a **Decision Tree**?
- A. Bottom-up, parallel
- B. Top-down, recursive, divide-and-conquer
- C. Lazy evaluation
- D. Gradient ascent
Answer: B

**Question 94.** Which of the following is **NOT** a stopping condition for node partitioning in a Decision Tree?
- A. All samples at the node belong to the same class
- B. There are no remaining attributes to further partition the samples
- C. There are no remaining samples at the node
- D. The entropy at the node is equal to 1 (maximum for 2 classes)
Answer: D

**Question 95.** When handling a continuous attribute in a Decision Tree by choosing the best split point, if the sorted distinct values are `a1, a2, ..., an`, the candidate split points are typically:
- A. The midpoint between consecutive values `(a_i + a_{i+1}) / 2`
- B. The product of two consecutive values
- C. Only the maximum and minimum values
- D. Only the single median value
Answer: A

**Question 96.** Which of the following is **NOT** an advantage of Decision Trees?
- A. Easy to interpret (white-box model) and does not require data normalization
- B. Handles multiple attribute types and tolerates missing values
- C. Highly stable and insensitive to noise
- D. Makes no distributional assumptions (non-parametric)
Answer: C
> Explanation: Decision trees are unstable and sensitive to noise.

**Question 97.** When does the Entropy `H(X)` of a binary random variable reach its maximum value (equal to 1)?
- A. Pr(X = 1) = 0
- B. Pr(X = 1) = 1
- C. Pr(X = 1) = 0.5
- D. Pr(X = 1) = 0.25
Answer: C

**Question 98.** What is the biggest drawback of the **Information Gain** measure (used in the ID3 algorithm)?
- A. It is biased toward attributes with a very large number of distinct values (e.g., ID)
- B. It cannot be computed for binary data
- C. It only runs on continuous data
- D. It is much slower than neural networks
Answer: A

**Question 99.** How does **Gain Ratio** (used in C4.5) overcome the drawback of Information Gain?
- A. By multiplying Information Gain by Entropy
- B. By dividing Information Gain by `SplitInfo(A)` to normalize it
- C. By adding 1 to the denominator
- D. By ignoring continuous attributes
Answer: B

**Question 100.** What is Bayes' theorem formula for the posterior probability `P(H | X)`?
- A. `P(H | X) = [P(X | H) · P(H)] / P(X)`
- B. `P(H | X) = [P(H | X) · P(X)] / P(H)`
- C. `P(H | X) = P(X | H) · P(X)`
- D. `P(H | X) = P(X | H) / P(H)`
Answer: A

**Question 101.** What is the "naïve assumption" of a Naïve Bayes classifier?
- A. All data samples are identical
- B. Features (attributes) are conditionally independent of one another given the class label
- C. The prior probabilities of all classes are equal
- D. Data always follows a Normal distribution
Answer: B

**Question 102.** For a continuous attribute `x_k`, Naïve Bayes typically estimates the conditional probability `p(x_k | C_i)` using which distribution?
- A. Uniform distribution
- B. Gaussian (Normal) distribution with `μ_{C_i}` and `σ_{C_i}`
- C. Poisson distribution
- D. Exponential distribution
Answer: B

**Question 103.** In a Naïve Bayes classifier, what problem is solved by **Laplacian correction** (adding 1 to each count)?
- A. Imbalanced data
- B. The zero-probability problem, which would otherwise zero out the entire product of probabilities
- C. Noise in continuous attributes
- D. Reducing data dimensionality
Answer: B

**Question 104.** Suppose a dataset has 1,000 samples with 3 income levels: `low (0)`, `medium (990)`, `high (10)`. With Laplacian correction, what is `Prob(income = low)`?
- A. 0 / 1000
- B. 1 / 1000
- C. 1 / 1003
- D. 1 / 1001
Answer: C

**Question 105.** Which statement is true when comparing a **Lazy learner** (e.g., k-NN) and an **Eager learner** (e.g., Decision Tree)?
- A. A Lazy learner takes a lot of training time but predicts very quickly
- B. A Lazy learner takes little training time but requires significant time at prediction time for new samples
- C. An Eager learner does not build a model before receiving test data
- D. Both types have identical training and prediction speeds
Answer: B

**Question 106.** In the **k-NN** algorithm, what happens when choosing a `k` that is too small (e.g., `k = 1`) vs. too large?
- A. Small k: overfitting (high variance, low bias); large k: high bias, low variance
- B. Small k: underfitting; large k: overfitting
- C. Neither small nor large k affects the decision boundary
- D. Larger k makes the model more sensitive to noise
Answer: A

**Question 107.** In **distance-weighted k-NN**, the weight of each nearest neighbor's vote is typically proportional to:
- A. `w = d(x_q, x_i)²`
- B. `w = 1 / d(x_q, x_i)²`
- C. `w = log(d)`
- D. A constant value of 1
Answer: B

**Question 108.** How does **Case-Based Reasoning (CBR)** differ from basic k-NN?
- A. CBR stores complex symbolic descriptions (cases) instead of points in Euclidean space
- B. CBR is only used for image data
- C. CBR is an Eager learning method
- D. CBR does not require a similarity measure
Answer: A

**Question 109.** Into which interval does the **Sigmoid** function `σ(z) = 1 / (1 + e^(-z))` in Logistic Regression map the domain `(-∞, +∞)`?
- A. [-1, 1]
- B. [0, 1]
- C. [0, +∞)
- D. {0, 1}
Answer: B

**Question 110.** Why does Logistic Regression use **Gradient Descent/Ascent** to optimize the Log-likelihood function instead of a closed-form solution like Linear Regression?
- A. Because it is faster than a closed-form solution
- B. Because there is no closed-form solution for the objective function of Logistic Regression
- C. Because Gradient Descent does not need a learning rate parameter
- D. Because Logistic Regression is not differentiable
Answer: B

**Question 111.** In a binary Confusion Matrix, what is the formula for **Accuracy**?
- A. (TP + TN) / (TP + TN + FP + FN)
- B. (FP + FN) / All
- C. TP / (TP + FP)
- D. TP / (TP + FN)
Answer: A

**Question 112.** Which metric answers the question: "Of all the samples the model predicted as Positive, what percentage are actually Positive?"
- A. Recall (Sensitivity)
- B. Precision
- C. Specificity
- D. Error rate
Answer: B
> Explanation: Precision P = TP / (TP + FP).

**Question 113.** Which formula calculates **Specificity** (True Negative Rate)?
- A. TP / P
- B. TN / N
- C. TP / (TP + FP)
- D. FP / N
Answer: B

**Question 114.** Given `TP = 90`, `FN = 210`, `FP = 140`, and `TN = 9560` (10,000 samples in total), what is the **Accuracy**?
- A. 96.50%
- B. 30.00%
- C. 39.13%
- D. 98.56%
Answer: A
> Explanation: Because (90 + 9560) / 10000 = 0.9650, or 96.50%.

**Question 115.** Using the data from Question 114, what is the **Recall** (Sensitivity)?
- A. 39.13%
- B. 30.00%
- C. 96.50%
- D. 33.96%
Answer: B
> Explanation: Because 90 / (90 + 210) = 90 / 300 = 0.30, or 30.00%.

**Question 116.** Using the data from Question 114, what is the **Precision**?
- A. 39.13%
- B. 30.00%
- C. 98.56%
- D. 33.96%
Answer: A
> Explanation: Because 90 / (90 + 140) = 90 / 230 ≈ 0.3913, or 39.13%.

**Question 117.** What is the formula for the **F1-score** (balanced F-measure)?
- A. (P + R) / 2
- B. (2 × P × R) / (P + R)
- C. P × R
- D. P / (P + R)
Answer: B

**Question 118.** Why should **Accuracy NOT** be used to evaluate a model on an imbalanced dataset (e.g., 2% fraud, 98% normal)?
- A. Because Accuracy is difficult to compute
- B. Because a trivial model predicting everything as normal achieves 98% Accuracy while being useless at detecting fraud
- C. Because Accuracy only applies to multiclass problems
- D. Because Accuracy is always negative
Answer: B

**Question 119.** On an **ROC** curve plot, what do the vertical (y) axis and horizontal (x) axis represent respectively?
- A. Precision and Recall
- B. True Positive Rate (TPR) and False Positive Rate (FPR)
- C. Accuracy and Error Rate
- D. Training Error and Test Error
Answer: B

**Question 120.** What is the approximate area under the ROC curve (**AUC**) for a random-guessing classifier?
- A. 0.0
- B. 0.5
- C. 0.75
- D. 1.0
Answer: B

**Question 121.** In **k-fold cross-validation**, the **Leave-one-out** variant occurs when:
- A. k = 2
- B. k = 10
- C. k = N (the total number of samples in the dataset)
- D. k = 1
Answer: C

**Question 122.** When model complexity increases too much, what happens to Training Error and Test Error?
- A. Both increase
- B. Training Error keeps decreasing while Test Error starts increasing again (overfitting)
- C. Training Error increases and Test Error decreases
- D. Both become 0
Answer: B

**Question 123.** What are the two most important requirements for base models in **Ensemble Methods** to combine effectively?
- A. Accurate and Diverse
- B. Identical and Fast
- C. Must all achieve 100% accuracy
- D. Must all be decision trees
Answer: A

**Question 124.** What is the core difference between **Bagging** and **Boosting**?
- A. Bagging trains models sequentially, whereas Boosting trains models in parallel
- B. Bagging trains models in parallel on bootstrap samples; Boosting trains models sequentially, increasing weights on samples misclassified in previous steps
- C. Bagging is only for regression, whereas Boosting is only for classification
- D. Bagging weights models by accuracy, whereas Boosting always uses equal weights
Answer: B

**Question 125.** In **AdaBoost**, what is the voting weight update formula `α_i` for base classifier `M_i` with error rate `ε_i`?
- A. `α_i = (1 / 2) · ln((1 - ε_i) / ε_i)`
- B. `α_i = 1 - ε_i`
- C. `α_i = ε_i²`
- D. `α_i = 1 / ε_i`
Answer: A

**Question 126.** **XGBoost** is an optimized and scalable implementation of which method?
- A. Random Forest
- B. Gradient Boosting
- C. Bagging
- D. Naïve Bayes
Answer: B

**Question 127.** **Random Forest** introduces diversity among decision trees by combining which two techniques?
- A. Data bagging and Feature bagging
- B. Oversampling and Undersampling
- C. Boosting and PCA
- D. Entropy and Laplace smoothing
Answer: A

**Question 128.** For class-imbalanced data, which technique belongs to **algorithm-level** handling rather than data-level resampling?
- A. Oversampling the minority class
- B. Undersampling the majority class
- C. Threshold-moving and Class weight adjusting
- D. Synthesizing new minority samples
Answer: C

**Question 129.** In **Bagging**, how is each training subset `D_i` sampled for each base model?
- A. Sampling without replacement
- B. Bootstrap sampling (sampling with replacement)
- C. Partitioning data into non-overlapping equal folds like k-fold
- D. Selecting only outlier points
Answer: B

**Question 130.** In a Decision Tree, what is the standard way to predict the class label at a leaf node?
- A. Averaging the feature values
- B. Majority voting
- C. Computing Euclidean distance
- D. Applying the Sigmoid function
Answer: B

**Question 131.** What is a disadvantage of **Random Forest** and **XGBoost** compared to a single Decision Tree?
- A. Lower predictive accuracy
- B. Lack of interpretability
- C. Inability to handle tabular data
- D. Mandatory feature scaling
Answer: B

**Question 132.** When applying the standard **Holdout method** (two-way split) in classification, how is the dataset typically partitioned?
- A. 50% train, 50% test
- B. 2/3 train, 1/3 test
- C. 10% train, 90% test
- D. 100% train
Answer: B

**Question 133.** In **Stratified cross-validation**, folds are constructed such that:
- A. Each fold has a completely different size
- B. The class distribution in each fold is approximately the same as in the original dataset
- C. Folds contain duplicate samples
- D. Only positive-class samples are included
Answer: B

**Question 134.** What is the decision surface generated by the **1-NN** algorithm called?
- A. ROC Curve
- B. Voronoi diagram
- C. Dendrogram
- D. Histogram
Answer: B

**Question 135.** What is the main practical weakness of **Naïve Bayes**?
- A. Very slow on large datasets
- B. Cannot be updated incrementally
- C. The conditional independence assumption can degrade accuracy when attributes are strongly dependent
- D. Cannot handle categorical data
Answer: C

---

## PART 5: CLUSTER ANALYSIS (40 questions)

**Question 136.** What is the typical objective function minimized by the **K-Means** clustering algorithm?
- A. Information Gain
- B. Sum of Squared Errors (SSE)
- C. Log-likelihood
- D. Entropy
Answer: B

**Question 137.** What is the time complexity of the K-Means algorithm (where `n` is the number of points, `K` is the number of clusters, and `t` is the number of iterations)?
- A. O(n²)
- B. O(t · K · n)
- C. O(n log n)
- D. O(K · n²)
Answer: B

**Question 138.** Which of the following is **NOT** a weakness of standard K-Means?
- A. The number of clusters K must be specified in advance
- B. Sensitive to noise and outliers
- C. Unsuitable for clusters with non-convex shapes
- D. Cannot scale to large datasets due to O(n³) complexity
Answer: D
> Explanation: K-Means is efficient with nearly linear O(t · K · n) complexity.

**Question 139.** In which step does **K-Means++** improve upon standard K-Means?
- A. Distance calculation
- B. Initializing cluster centroids farther apart via weighted probability to avoid poor local optima
- C. Completely eliminating the need to choose K
- D. Working only on sequential data
Answer: B

**Question 140.** How does **K-Medoids (PAM)** overcome K-Means' sensitivity to outliers?
- A. By using an actual most-centrally-located object in the cluster (medoid) as the representative instead of the mean
- B. By using a nonlinear kernel function
- C. By randomly deleting half of the data
- D. By using Cosine distance
Answer: A

**Question 141.** The time complexity of **PAM** is `O(K(n - K)²)`, which is unsuitable for large datasets. Which two algorithms were proposed to improve PAM's scalability?
- A. ID3 and C4.5
- B. CLARA and CLARANS
- C. AGNES and DIANA
- D. STING and CLIQUE
Answer: B

**Question 142.** Which K-Means variant is used to directly cluster **categorical data**?
- A. K-Means++
- B. K-Medians
- C. K-Modes
- D. Kernel K-Means
Answer: C

**Question 143.** When a dataset contains a mixture of both numerical and categorical attributes, which method is commonly used?
- A. K-Prototype
- B. Standard K-Means
- C. DBSCAN
- D. PCA
Answer: A

**Question 144.** How does **Kernel K-Means** detect nonlinear (non-convex) clusters?
- A. By mapping data into a higher-dimensional feature space via a kernel function and then running K-Means
- B. By setting K to a very large number
- C. By using Manhattan distance
- D. By reducing dimensionality using a Boxplot
Answer: A

**Question 145.** How are the results of Hierarchical clustering typically visualized?
- A. Scatter plot
- B. Dendrogram
- C. ROC curve
- D. Boxplot
Answer: B

**Question 146.** **AGNES** and **DIANA** are hierarchical clustering algorithms following which approaches respectively?
- A. Top-down (Divisive) and Bottom-up (Agglomerative)
- B. Bottom-up (Agglomerative) and Top-down (Divisive)
- C. Both are Bottom-up
- D. Both are Density-based
Answer: B

**Question 147.** In agglomerative hierarchical clustering, how does **Single link** (nearest neighbor) measure the distance between two clusters?
- A. The distance between the two closest points in the two clusters
- B. The distance between the two farthest points in the two clusters
- C. The average distance between all pairs of points
- D. The distance between the two cluster centroids
Answer: A

**Question 148.** Which linkage method can discover non-elliptical clusters but is sensitive to noise?
- A. Complete link
- B. Single link
- C. Centroid link
- D. Ward's criterion
Answer: B

**Question 149.** **Complete link** tends to produce clusters with what characteristic?
- A. Elongated chain-like shapes
- B. Tight, compact-shaped clusters
- C. Never terminates
- D. Completely immune to outliers
Answer: B

**Question 150.** What is the major shared drawback of basic AGNES and DIANA?
- A. Merge/split decisions cannot be undone, and the time complexity is at least O(n²)
- B. K must be chosen from the start
- C. They cannot produce a dendrogram
- D. They cannot use Euclidean distance
Answer: A

**Question 151.** In the **BIRCH** algorithm, a cluster is summarized by a **Clustering Feature (CF)** vector consisting of which 3 components?
- A. `<min, max, mean>`
- B. `<n, LS, SS>` (number of points, linear sum, square sum)
- C. `<Q1, Q2, Q3>`
- D. `<Eps, MinPts, Core>`
Answer: B

**Question 152.** Which property makes BIRCH's CF vector extremely efficient when merging two clusters `C1` and `C2`?
- A. Additivity: `CF1 + CF2 = <n1 + n2, LS1 + LS2, SS1 + SS2>`
- B. Multiplicativity
- C. Invariance when adding new points
- D. Dependence solely on the cluster centroid
Answer: A

**Question 153.** What is a limitation of **BIRCH**?
- A. It cannot scale to large datasets
- B. The resulting clusters tend to be spherical due to the use of radius/diameter thresholds
- C. It does not support incremental updates
- D. It cannot build a balanced tree
Answer: B

**Question 154.** The **DBSCAN** algorithm relies on which two input parameters?
- A. K and t
- B. `Eps` (ε) and `MinPts`
- C. B and L
- D. Learning rate and Epoch
Answer: B

**Question 155.** In DBSCAN, a point `q` is called a **Core point** if:
- A. It lies within the `Eps`-neighborhood of a border point
- B. The number of points in its `Eps`-neighborhood is ≥ `MinPts`
- C. It belongs to no cluster
- D. It is farthest from the cluster centroid
Answer: B

**Question 156.** In DBSCAN, a point that belongs to a cluster but whose `Eps`-neighborhood is not dense enough (fewer than `MinPts` points) is called a:
- A. Core point
- B. Border point
- C. Noise / Outlier
- D. Medoid
Answer: B

**Question 157.** When using a spatial index, what is the computational complexity of DBSCAN?
- A. O(n)
- B. O(n log n)
- C. O(n²)
- D. O(n³)
Answer: B

**Question 158.** What is the biggest advantage of **DBSCAN** compared to K-Means?
- A. It requires no parameters at all
- B. It discovers clusters of arbitrary shapes and handles noise/outliers well
- C. It always runs faster than K-Means
- D. It only finds spherical clusters
Answer: B

**Question 159.** **OPTICS** was developed to address which drawback of DBSCAN?
- A. Slow execution speed
- B. Sensitivity to parameter settings (`Eps`, `MinPts`) when data has varying densities
- C. Inability to detect noise
- D. Restricted to 1-dimensional data
Answer: B

**Question 160.** On an OPTICS `Reachability plot`, how are clusters represented?
- A. The highest sharp peaks
- B. Valleys — the deeper the valley, the denser the cluster
- C. Horizontal lines at undefined values
- D. Along the x-axis
Answer: B

**Question 161.** The query processing complexity of the grid-based method **STING** is `O(K)`, where `K` represents:
- A. The total number of data points in the DB
- B. The number of grid cells at the lowest level (K ≪ N)
- C. The number of attributes
- D. The number of iterations
Answer: B

**Question 162.** The **CLIQUE** algorithm combines:
- A. Grid-based, density-based, and subspace clustering using the Apriori principle
- B. K-Means and Naïve Bayes
- C. Decision Tree and Random Forest
- D. PCA and Regression
Answer: A

**Question 163.** **Hopkins Statistic** and **Spatial Histogram** are used to address which evaluation problem?
- A. Selecting the number of clusters K
- B. Assessing clustering tendency (clusterability)
- C. Evaluating cluster purity
- D. Computing distances between two clusters
Answer: B

**Question 164.** What is the quick rule-of-thumb formula for estimating the number of clusters `k` for a dataset of `n` points?
- A. k ≈ √(n / 2)
- B. k ≈ n / 2
- C. k ≈ log(n)
- D. k ≈ n²
Answer: A

**Question 165.** In the **Elbow method**, at which point on the within-cluster sum of squared errors (SSE) curve is the number of clusters `K` selected?
- A. The highest point
- B. The lowest point (when K = n)
- C. The turning point ("elbow"), beyond which increasing K yields negligible SSE reduction
- D. At K = 1
Answer: C

**Question 166.** What is the fundamental difference between **Extrinsic** (supervised) and **Intrinsic** (unsupervised) clustering evaluation methods?
- A. Extrinsic uses ground truth (expert labels), whereas Intrinsic does not have ground truth
- B. Intrinsic uses ground truth, whereas Extrinsic does not
- C. Extrinsic is only for K-Means
- D. Intrinsic is only for DBSCAN
Answer: A

**Question 167.** Which of the following metrics belongs to the **Extrinsic** category (requiring ground truth)?
- A. Silhouette Coefficient
- B. Dunn Index
- C. Purity and Normalized Mutual Information (NMI)
- D. Radius and Diameter
Answer: C

**Question 168.** What is the range of **Normalized Mutual Information (NMI)**?
- A. [-1, 1]
- B. [0, 1] (closer to 1 is better)
- C. [0, +∞)
- D. [-1, 0]
Answer: B

**Question 169.** In the **Dunn Index** (`DI = δ / Δ`), what do `δ` and `Δ` represent respectively?
- A. The minimum inter-cluster distance and the maximum intra-cluster distance
- B. The maximum inter-cluster distance and the minimum intra-cluster distance
- C. The average intra-cluster and inter-cluster distances
- D. Entropy and Purity
Answer: A

**Question 170.** What is the range of the **Silhouette Coefficient** `s(o)` and which value indicates the best clustering?
- A. [0, 1], closer to 0 is best
- B. [-1, 1], closer to 1 is best (compact and well-separated clusters)
- C. [-1, 1], closer to -1 is best
- D. [0, +∞), larger is better
Answer: B

**Question 171.** If the **Silhouette Coefficient** `s(o)` is negative (`b(o) < a(o)`), what does this mean?
- A. Point o is right at the cluster center
- B. Point o is closer to points in another cluster than to points in its own cluster (poor clustering)
- C. Perfect clustering
- D. Point o is an ideal border point
Answer: B

**Question 172.** What property does the `density-reachable` relation in DBSCAN have?
- A. It is always symmetric
- B. It is not necessarily symmetric (e.g., reachable from a core point to a border point, but not vice versa)
- C. It only applies to outliers
- D. It is identical to `density-connected`
Answer: B

**Question 173.** What is the objective of **Ward's criterion** when merging two clusters in agglomerative hierarchical clustering?
- A. Minimize the increase in SSE (Sum of Squared Errors)
- B. Maximize the distance between the two farthest points
- C. Reduce the number of data points to 0
- D. Pick the first point randomly
Answer: A

**Question 174.** Among the 4 extrinsic clustering evaluation criteria, which criterion states that "putting a heterogeneous/alien object into a miscellaneous ('rag bag') cluster is penalized less than putting it into a pure cluster"?
- A. Cluster homogeneity
- B. Cluster completeness
- C. Rag bag better than alien
- D. Small cluster preservation
Answer: C

**Question 175.** With 11 objects, if the sum of the maximum matching counts between clusters and ground-truth classes is 11, what is the **Purity** value?
- A. 0.5
- B. 1.0
- C. 0.0
- D. 0.8
Answer: B

---

## PART 6: OUTLIER DETECTION (25 questions)

**Question 176.** Today's temperature is 86°F (~30°C): this is normal in summer, but an outlier in winter in Toronto. What type of outlier is this?
- A. Global outlier
- B. Contextual (conditional) outlier
- C. Collective outlier
- D. Noise
Answer: B

**Question 177.** On a normal day, 1 student being out sick is normal; however, if 10% of students are out sick on the same day, this is an example of a:
- A. Global outlier
- B. Contextual outlier
- C. Collective outlier
- D. Cluster center
Answer: C

**Question 178.** In contextual outlier detection, attributes such as `date` and `location` belong to which group?
- A. Behavioral attributes
- B. Contextual attributes
- C. Class attributes
- D. Binary attributes
Answer: B

**Question 179.** What is the main difference between **Outlier detection** and **Novelty detection**?
- A. In novelty detection, once newly discovered patterns/topics are confirmed, they are incorporated into the normal model so subsequent similar samples are no longer treated as outliers
- B. Novelty detection only works on image data
- C. Outlier detection always requires labels (supervised)
- D. There is no difference between them
Answer: A

**Question 180.** **Parametric** statistical outlier detection methods assume that:
- A. Normal data is generated by a probability distribution with a finite set of parameters Θ (such as Gaussian)
- B. No assumptions are made about the data distribution
- C. Only Histograms are used
- D. Only local density is used
Answer: A

**Question 181.** **Grubb's test** detects univariate outliers based on:
- A. A Z-score compared against the t-distribution
- B. Euclidean distance between clusters
- C. Entropy
- D. Jaccard coefficient
Answer: A

**Question 182.** To detect multivariate outliers by transforming them into a univariate statistical test, which distance metric accounts for the covariance matrix `S`?
- A. Manhattan distance
- B. Mahalanobis distance
- C. Hamming distance
- D. Cosine distance
Answer: B

**Question 183.** **Histogram** and **Kernel Density Estimation (KDE)** belong to which category of statistical methods?
- A. Parametric
- B. Nonparametric
- C. Reconstruction-based
- D. Classification-based
Answer: B

**Question 184.** An object `o` is a **DB(r, π)-outlier** if:
- A. The fraction of points within radius r around o is less than or equal to threshold π
- B. It has exactly k nearest neighbors
- C. Point o is closest to the cluster center
- D. It has LOF = 1
Answer: A

**Question 185.** In the **LOF (Local Outlier Factor)** algorithm, a point lying deep inside a cluster of uniform density has an `LOF(o)` value approximately equal to:
- A. 0
- B. 1
- C. 10
- D. -1
Answer: B

**Question 186.** In LOF, how is the **reachability distance** from `o'` to `o` defined?
- A. `min{dist_k(o), dist(o, o')}`
- B. `max{dist_k(o), dist(o, o')}`
- C. `dist(o, o')²`
- D. `|dist_k(o) - dist(o, o')|`
Answer: B

**Question 187.** **Reconstruction-based** outlier detection methods such as SVD (Matrix Factorization) flag a sample as an outlier when:
- A. Its reconstruction error is very low
- B. Its reconstruction error is high
- C. It has very few attributes
- D. It belongs to the largest cluster
Answer: B

**Question 188.** For **categorical data** in pattern-based compression methods, which quantity serves as the outlierness measure?
- A. Encoding length — the longer the encoding length, the more likely it is an outlier
- B. Number of letters
- C. Euclidean distance
- D. Z-score
Answer: A

**Question 189.** **Clustering-based** outlier detection considers a point to be an outlier in three cases: it belongs to no cluster, it is far from the nearest cluster, or:
- A. It belongs to the largest cluster
- B. It belongs to a small or sparse cluster
- C. It lies exactly at the cluster centroid
- D. It has distance 0 to another point
Answer: B

**Question 190.** When formulating outlier detection as a classification problem, which type of model is typically used since normal data overwhelmingly dominates outlier data?
- A. One-class model (learning a description of only the normal class)
- B. k-NN with k = 100
- C. Linear Regression
- D. Balanced Naïve Bayes
Answer: A

**Question 191.** What is the greatest challenge of outlier detection in **high-dimensional data**?
- A. Insufficient number of samples
- B. Data sparsity and distances being dominated by noise
- C. Too easy to visualize
- D. Lack of computational tools
Answer: B

**Question 192.** **Grid-Based Subspace Outlier Detection** computes the sparsity coefficient `S(C)` of a cell `C` in a subspace. If `S(C) < 0`, what does this mean?
- A. Cell C contains fewer objects than expected (a sparse region, likely containing outliers)
- B. Cell C contains more objects than expected
- C. Cell C is completely normal
- D. It cannot be determined
Answer: A

**Question 193.** In **Outlier Detection Ensembles**, what are the two common ways to aggregate outlier scores from `K` base detectors?
- A. Mean aggregation and Max aggregation (after score normalization)
- B. Sum and Product
- C. Entropy and Lift
- D. Majority voting without normalization
Answer: A

**Question 194.** Why is **ABOD (Angle-Based Outlier Detection)** effective for high-dimensional data?
- A. It relies on absolute Euclidean distances
- B. It relies on the variance of angles between pairs of vectors from the point to other points (the farther a point is from a cluster, the smaller the angle variance)
- C. It relies on vector lengths
- D. It assumes a 1-dimensional Normal distribution
Answer: B

**Question 195.** In ABOD, a point is suspected to be an **outlier** when its `ABOF(o)` value is:
- A. Larger (higher values indicate outliers)
- B. Smaller (lower values indicate outliers)
- C. Equal to 1
- D. Equal to 0.5
Answer: B

**Question 196.** When using an **Autoencoder** as a preprocessing step for high-dimensional outlier detection, which component produces the low-dimensional embedding?
- A. The output of the Encoder
- B. The input of the Decoder
- C. The loss function
- D. The final layer weights
Answer: A

**Question 197.** In collective outlier detection on **graph data**, which subgraphs are typically considered outliers?
- A. Small subgraphs with very low frequency, or large subgraphs with unexpectedly high frequency
- B. Subgraphs with exactly 2 vertices
- C. Connected subgraphs
- D. The entire original graph
Answer: A

**Question 198.** What does the **HilOut** method use to detect outliers in high-dimensional space?
- A. Distance ranks instead of absolute distances
- B. Chebyshev distance
- C. Sigmoid function
- D. Kulc coefficient
Answer: A

**Question 199.** How does outlier detection differ from **Clustering** in terms of objective?
- A. Clustering finds majority patterns, whereas Outlier detection finds exceptional cases that differ significantly from the majority
- B. Clustering only uses text data
- C. Outlier detection always runs faster than Clustering
- D. Both have the exact same objective
Answer: A

**Question 200.** Which statement accurately describes **Noise** versus **Outlier**?
- A. Noise is uninteresting random error or variance, whereas an Outlier is suspected to be generated by a different mechanism and is of significant analytical interest
- B. Noise always has larger values than an Outlier
- C. Outliers only appear in missing data
- D. The two concepts are completely synonymous
Answer: A
