# DATA MINING EXAM PREP — CALCULATIONS & PROBLEM SOLVING (60 QUESTIONS)
*(Step-by-step quantitative problems across all 6 Data Mining modules, with full calculation explanations)*

---

## PART 1: DESCRIPTIVE STATISTICS, DISPERSION & CORRELATION (10 questions)

**Question 1.** Given the sorted dataset `[10, 12, 14, 14, 18, 22, 24, 28]`, what are the **Mean**, **Median**, and **Midrange**, respectively?
- A. 17.75, 16, 19
- B. 17.75, 14, 19
- C. 18.00, 16, 18
- D. 16.00, 18, 19
Answer: A
> Explanation: Mean = (10+12+14+14+18+22+24+28) / 8 = 142 / 8 = 17.75. Since n = 8 is even, Median = (14 + 18) / 2 = 16. Midrange = (Min + Max) / 2 = (10 + 28) / 2 = 19.

**Question 2.** For the sorted dataset `[5, 7, 8, 10, 12, 14, 16, 18, 20, 45]` (n = 10), using the standard lower-half/upper-half median method, what are `Q1`, `Q3`, and the Interquartile Range (`IQR`)?
- A. Q1 = 8, Q3 = 18, IQR = 10
- B. Q1 = 10, Q3 = 18, IQR = 8
- C. Q1 = 7, Q3 = 20, IQR = 13
- D. Q1 = 9, Q3 = 17, IQR = 8
Answer: A
> Explanation: Lower half (5 items): [5, 7, 8, 10, 12] -> Q1 = 8. Upper half (5 items): [14, 16, 18, 20, 45] -> Q3 = 18. IQR = Q3 - Q1 = 18 - 8 = 10.

**Question 3.** Using the quartiles `Q1 = 8` and `Q3 = 18` (`IQR = 10`) from Question 2, what are the Boxplot **lower and upper outlier fences**, and is `45` an outlier?
- A. [-2, 28]; Yes, 45 is an outlier
- B. [0, 48]; No, 45 is not an outlier
- C. [-7, 33]; Yes, 45 is an outlier
- D. [-12, 38]; Yes, 45 is an outlier
Answer: C
> Explanation: Lower fence = Q1 - 1.5 × IQR = 8 - 15 = -7. Upper fence = Q3 + 1.5 × IQR = 18 + 15 = 33. Since 45 > 33, 45 is an outlier.

**Question 4.** Given the population dataset `[2, 4, 4, 4, 5, 5, 7, 9]`, what are the **population variance (`σ²`)** and **population standard deviation (`σ`)**?
- A. σ² = 2.0, σ = 1.41
- B. σ² = 4.0, σ = 2.0
- C. σ² = 4.57, σ = 2.14
- D. σ² = 8.0, σ = 2.83
Answer: B
> Explanation: Mean μ = 40 / 8 = 5. Sum of squared deviations = (2-5)² + 3×(4-5)² + 2×(5-5)² + (7-5)² + (9-5)² = 9 + 3 + 0 + 4 + 16 = 32. Population variance σ² = 32 / 8 = 4.0, so σ = √4 = 2.0 (sample variance would be 32 / 7 ≈ 4.57).

**Question 5.** What is the **Mean Absolute Deviation (`s_A`)** of the dataset `[2, 4, 6, 8]`?
- A. 2.5
- B. 2.0
- C. 4.0
- D. 1.5
Answer: B
> Explanation: Mean = (2+4+6+8)/4 = 5. Absolute deviations = |2-5| + |4-5| + |6-5| + |8-5| = 3 + 1 + 1 + 3 = 8. s_A = 8 / 4 = 2.0.

**Question 6.** Given paired data `X = [1, 2, 3, 4, 5]` and `Y = [2, 4, 5, 4, 5]`, what is the **sample covariance (`s_XY`)** (dividing by `n - 1`)?
- A. 6.0
- B. 2.0
- C. 1.2
- D. 1.5
Answer: D
> Explanation: Mean(X) = 3, Mean(Y) = 4. Sum of (x_i - 3)(y_i - 4) = (-2)(-2) + (-1)(0) + (0)(1) + (1)(0) + (2)(1) = 4 + 0 + 0 + 0 + 2 = 6. Sample covariance = 6 / (5 - 1) = 6 / 4 = 1.5.

**Question 7.** Using the data from Question 6 (`X = [1, 2, 3, 4, 5]`, `Y = [2, 4, 5, 4, 5]`), what is **Pearson's correlation coefficient (`r`)**?
- A. 0.775
- B. 0.866
- C. 0.600
- D. 0.500
Answer: A
> Explanation: Σ(x_i - 3)(y_i - 4) = 6. Σ(x_i - 3)² = 4 + 1 + 0 + 1 + 4 = 10. Σ(y_i - 4)² = 4 + 0 + 1 + 0 + 1 = 6. Thus r = 6 / √(10 × 6) = 6 / √60 ≈ 0.7746 ≈ 0.775.

**Question 8.** In a `2 × 2` contingency table of 1,500 people:
- Male & Fiction: `250`, Male & Non-fiction: `200` (Male total = `450`)
- Female & Fiction: `50`, Female & Non-fiction: `1000` (Female total = `1050`)
- (Fiction total = `300`, Non-fiction total = `1200`)
What is the **Chi-square (`χ²`)** statistic?
- A. 507.94
- B. 210.50
- C. 125.00
- D. 360.00
Answer: A
> Explanation: Expected counts E_ij = (row_total × col_total) / 1500: E11 = 450×300/1500 = 90, E12 = 360, E21 = 210, E22 = 840. χ² = (250-90)²/90 + (200-360)²/360 + (50-210)²/210 + (1000-840)²/840 = 25600/90 + 25600/360 + 25600/210 + 25600/840 ≈ 284.44 + 71.11 + 121.90 + 30.48 = 507.94.

**Question 9.** What are the **degrees of freedom** for a Chi-square independence test on a contingency table with `4` rows and `5` columns?
- A. 19
- B. 20
- C. 9
- D. 12
Answer: D
> Explanation: Degrees of freedom df = (r - 1) × (c - 1) = (4 - 1) × (5 - 1) = 3 × 4 = 12.

**Question 10.** Exam scores follow a Normal distribution with `μ = 70` and `σ = 5`. Out of 1,000 students, approximately how many students score between `60` and `80`?
- A. 997 students
- B. 680 students
- C. 950 students
- D. 500 students
Answer: C
> Explanation: [60, 80] corresponds to [μ - 2σ, μ + 2σ] = [70 - 10, 70 + 10]. By the empirical rule, ~95% of data falls within ±2σ: 0.95 × 1,000 = 950 students.

---

## PART 2: PROXIMITY MEASURES & DATA PREPROCESSING (12 questions)

**Question 11.** What is the **Manhattan (`L1`) distance** between `A = (2, -1, 4)` and `B = (5, 3, 1)`?
- A. 10
- B. √34
- C. 12
- D. 5
Answer: A
> Explanation: L1(A, B) = |2 - 5| + |-1 - 3| + |4 - 1| = 3 + 4 + 3 = 10.

**Question 12.** What is the **Euclidean (`L2`) distance** between `P = (1, 2, 2)` and `Q = (4, 6, 2)`?
- A. 7
- B. 25
- C. √13
- D. 5
Answer: D
> Explanation: L2(P, Q) = √((1 - 4)² + (2 - 6)² + (2 - 2)²) = √(9 + 16 + 0) = √25 = 5.

**Question 13.** What is the **Supremum (`L∞`) distance** between `P = (-2, 7, 3)` and `Q = (4, 2, 10)`?
- A. 18
- B. 5
- C. 6
- D. 7
Answer: D
> Explanation: L∞(P, Q) = max(|-2 - 4|, |7 - 2|, |3 - 10|) = max(6, 5, 7) = 7.

**Question 14.** What is the **Minkowski distance with `p = 3`** between `X = (1, 2, 3)` and `Y = (4, 6, 3)`?
- A. 5.000
- B. 7.000
- C. 4.498
- D. 3.826
Answer: C
> Explanation: d_3(X, Y) = (|1 - 4|³ + |2 - 6|³ + |3 - 3|³)^(1/3) = (27 + 64 + 0)^(1/3) = 91^(1/3) ≈ 4.498.

**Question 15.** Two patients are compared on 10 rare asymmetric binary symptoms: `q = 2` (both have symptom), `r = 1` (only P1), `s = 2` (only P2), `t = 5` (neither). What are the **asymmetric binary dissimilarity `d(P1, P2)`** and **Jaccard similarity `sim(P1, P2)`**?
- A. d = 0.40, Jaccard = 0.60
- B. d = 0.50, Jaccard = 0.50
- C. d = 0.60, Jaccard = 0.40
- D. d = 0.30, Jaccard = 0.70
Answer: C
> Explanation: Asymmetric binary ignores t = 5: d = (r + s) / (q + r + s) = (1 + 2) / (2 + 1 + 2) = 3 / 5 = 0.60. Jaccard = q / (q + r + s) = 2 / 5 = 0.40.

**Question 16.** Using the same contingency counts (`q = 2, r = 1, s = 2, t = 5`), if the attributes were **symmetric binary** instead, what would the dissimilarity `d(P1, P2)` be?
- A. 0.60
- B. 0.70
- C. 0.20
- D. 0.30
Answer: D
> Explanation: Symmetric binary includes all matches including t = 5: d = (r + s) / (q + r + s + t) = (1 + 2) / (2 + 1 + 2 + 5) = 3 / 10 = 0.30.

**Question 17.** What is the **Cosine similarity** between vectors `A = (3, 4, 0)` and `B = (4, 3, 0)`?
- A. 0.75
- B. 0.80
- C. 0.96
- D. 1.00
Answer: C
> Explanation: A · B = 3×4 + 4×3 + 0 = 24. ‖A‖ = √(9 + 16) = 5, ‖B‖ = √(16 + 9) = 5. Cosine = 24 / (5 × 5) = 24 / 25 = 0.96.

**Question 18.** An ordinal attribute `condition` has `M = 4` ordered states: `{poor=1, fair=2, good=3, excellent=4}`. What is the normalized distance `|z_i - z_j|` between `fair (2)` and `excellent (4)`?
- A. 0.667
- B. 0.750
- C. 0.500
- D. 0.333
Answer: A
> Explanation: Rank normalization maps r to z = (r - 1) / (M - 1). For fair (r=2): z_1 = (2 - 1) / 3 = 1/3. For excellent (r=4): z_2 = (4 - 1) / 3 = 1. Distance = |1 - 1/3| = 2/3 ≈ 0.667.

**Question 19.** Using **Min-Max normalization**, map the value `v = 35` from the original range `[10, 60]` into the new target range `[1, 5]`. What is the normalized value `v'`?
- A. 3.5
- B. 2.5
- C. 3.0
- D. 2.0
Answer: C
> Explanation: v' = ((v - min_A) / (max_A - min_A)) × (new_max - new_min) + new_min = ((35 - 10) / (60 - 10)) × (5 - 1) + 1 = 0.5 × 4 + 1 = 3.0.

**Question 20.** Given mean `μ = 50` and standard deviation `σ = 8`, what is the **Z-score normalized** value of `v = 38`?
- A. 0.75
- B. -1.25
- C. 1.5
- D. -1.5
Answer: D
> Explanation: v' = (v - μ) / σ = (38 - 50) / 8 = -12 / 8 = -1.5.

**Question 21.** An attribute has values ranging from `-986` to `917`. Using **Decimal Scaling** (`v' = v / 10^j`), what are `j` and the normalized value of `-986`?
- A. j = 3, v' = -0.986
- B. j = 4, v' = -0.0986
- C. j = 3, v' = 0.986
- D. j = 2, v' = -9.86
Answer: A
> Explanation: max(|v|) = 986. The smallest integer j such that max(|v|) / 10^j < 1 is j = 3 (since 986 / 1000 = 0.986 < 1). Thus -986 / 1000 = -0.986.

**Question 22.** Given sorted values `[4, 8, 15, 21, 21, 24, 25, 28, 34]`, partitioned into 3 equal-frequency bins: `Bin 1: [4, 8, 15]`, `Bin 2: [21, 21, 24]`, `Bin 3: [25, 28, 34]`. What are the results of **smoothing by bin means** for Bin 1 and **smoothing by bin boundaries** for Bin 3?
- A. Bin 1: [4, 4, 15]; Bin 3: [29, 29, 29]
- B. Bin 1: [9, 9, 9]; Bin 3: [25, 25, 34]
- C. Bin 1: [9, 9, 9]; Bin 3: [25, 34, 34]
- D. Bin 1: [8, 8, 8]; Bin 3: [25, 34, 34]
Answer: B
> Explanation: Bin 1 mean = (4 + 8 + 15) / 3 = 9 -> [9, 9, 9]. In Bin 3 [25, 28, 34], boundaries are 25 and 34; 28 is closer to 25 (|28-25|=3) than to 34 (|34-28|=6), so 28 becomes 25 -> [25, 25, 34].

---

## PART 3: PATTERN MINING & INTERESTINGNESS MEASURES (12 questions)

**Question 23.** Consider 5 transactions:
- T1: `{A, B, C}`
- T2: `{A, C}`
- T3: `{A, B, D}`
- T4: `{B, C, D}`
- T5: `{A, B}`
What are `support(A -> B)` (relative) and `confidence(A -> B)`?
- A. Support = 60%, Confidence = 60%
- B. Support = 80%, Confidence = 75%
- C. Support = 60%, Confidence = 75%
- D. Support = 75%, Confidence = 60%
Answer: C
> Explanation: {A, B} appears in T1, T3, T5 (3/5 = 60%). {A} appears in T1, T2, T3, T5 (4 transactions). Confidence(A -> B) = 3 / 4 = 75%.

**Question 24.** Out of `1,000` transactions, `400` contain `{Milk}`, `500` contain `{Bread}`, and `250` contain `{Milk, Bread}`. What is `Lift(Milk, Bread)`?
- A. 1.25
- B. 0.80
- C. 1.50
- D. 2.00
Answer: A
> Explanation: P(Milk) = 0.4, P(Bread) = 0.5, P(Milk, Bread) = 0.25. Lift = 0.25 / (0.4 × 0.5) = 0.25 / 0.20 = 1.25 (positive correlation).

**Question 25.** In Apriori, if `|F1| = 6` frequent 1-itemsets, how many **candidate 2-itemsets (`C2`)** are generated by self-joining `F1`?
- A. 36
- B. 15
- C. 30
- D. 12
Answer: B
> Explanation: |C2| = C(6, 2) = (6 × 5) / 2 = 15 candidate pairs.

**Question 26.** Given frequent 3-itemsets `F3 = {abc, abd, acd, ace, bcd, cde}`. Using Apriori self-join and downward-closure pruning, which candidate 4-itemsets are in `C4` **after pruning**?
- A. `abcd`, `acde`, and `bcde`
- B. `abcd` and `acde`
- C. None (empty)
- D. Only `abcd`
Answer: D
> Explanation: Self-join produces `abcd` (from abc, abd) and `acde` (from acd, ace). Checking all 3-subsets: for `abcd`, subsets {abc, abd, acd, bcd} are all in F3 (kept); for `acde`, subset `ade` is NOT in F3 (pruned!). Thus C4 = {abcd}.

**Question 27.** Given `d = 4` distinct items, what is the maximum number of **non-empty itemsets** (`2^d - 1`) and maximum number of **possible association rules** (`3^d - 2^(d+1) + 1`)?
- A. 15 itemsets, 50 rules
- B. 15 itemsets, 64 rules
- C. 16 itemsets, 81 rules
- D. 14 itemsets, 50 rules
Answer: A
> Explanation: Non-empty itemsets = 2^4 - 1 = 15. Association rules with non-empty antecedent and consequent = 3^4 - 2^5 + 1 = 81 - 32 + 1 = 50.

**Question 28.** A database has 3 transactions: `T1 = {a, b}`, `T2 = {a, b, c}`, `T3 = {a, b, c, d}` with `minsup = 2` (count). How many **closed frequent itemsets** and **maximal frequent itemsets** exist?
- A. 3 closed, 1 maximal
- B. 2 closed, 1 maximal
- C. 1 closed, 2 maximal
- D. 7 closed, 1 maximal
Answer: B
> Explanation: Frequent itemsets (sup ≥ 2): {a}:3, {b}:3, {ab}:3, {c}:2, {ac}:2, {bc}:2, {abc}:2. Only `{ab}` (sup=3, no superset has sup=3) and `{abc}` (sup=2, no frequent superset) are closed -> 2 closed. Only `{abc}` has no frequent superset -> 1 maximal.

**Question 29.** Given `sup(A) = 100`, `sup(B) = 200`, `sup(A, B) = 80` in `1,000` transactions, what is the **Jaccard similarity (`coherence`)** of `{A, B}`?
- A. 0.2667
- B. 0.4000
- C. 0.3636
- D. 0.5657
Answer: C
> Explanation: Jaccard(A, B) = sup(A, B) / (sup(A) + sup(B) - sup(A, B)) = 80 / (100 + 200 - 80) = 80 / 220 ≈ 0.3636.

**Question 30.** Using the counts from Question 29 (`sup(A) = 100`, `sup(B) = 200`, `sup(A, B) = 80`), what is the **Cosine (`IS`)** measure of `{A, B}`?
- A. 0.8000
- B. 0.6000
- C. 0.5657
- D. 0.4000
Answer: C
> Explanation: Cosine(A, B) = sup(A, B) / √(sup(A) × sup(B)) = 80 / √(100 × 200) = 80 / √20000 = 80 / 141.4214 ≈ 0.5657.

**Question 31.** Using the counts from Question 29 (`sup(A) = 100`, `sup(B) = 200`, `sup(A, B) = 80`), what is the **Kulczynski (`Kulc`)** measure?
- A. 0.50
- B. 0.60
- C. 0.40
- D. 0.80
Answer: B
> Explanation: P(B|A) = 80/100 = 0.80; P(A|B) = 80/200 = 0.40. Kulc(A, B) = 0.5 × (0.80 + 0.40) = 0.60.

**Question 32.** Using the counts from Question 29 (`sup(A) = 100`, `sup(B) = 200`, `sup(A, B) = 80`), what is the **Imbalance Ratio (`IR`)**?
- A. 0.6000
- B. 0.4545
- C. 0.3333
- D. 0.5000
Answer: B
> Explanation: IR(A, B) = |sup(A) - sup(B)| / (sup(A) + sup(B) - sup(A, B)) = |100 - 200| / (100 + 200 - 80) = 100 / 220 ≈ 0.4545.

**Question 33.** Using the counts from Question 29 (`sup(A) = 100`, `sup(B) = 200`, `sup(A, B) = 80`), what are **`AllConf(A, B)`** and **`MaxConf(A, B)`**?
- A. AllConf = 0.36, MaxConf = 0.60
- B. AllConf = 0.50, MaxConf = 0.60
- C. AllConf = 0.40, MaxConf = 0.80
- D. AllConf = 0.80, MaxConf = 0.40
Answer: C
> Explanation: Conf(A->B) = 80/100 = 0.80, Conf(B->A) = 80/200 = 0.40. AllConf = min(0.80, 0.40) = 0.40; MaxConf = max(0.80, 0.40) = 0.80.

**Question 34.** Suppose `sup(A) = 100`, `sup(B) = 100`, `sup(A, B) = 80`. Compare `Lift(A, B)` when total transactions `N = 1,000` vs. when adding `9,000` null transactions (`N = 10,000`):
- A. Lift drops from 8.0 to 0.8
- B. Lift stays 8.0 in both cases
- C. Kulc jumps from 0.8 to 8.0
- D. Lift jumps from 8.0 (at N = 1,000) to 80.0 (at N = 10,000), proving Lift is NOT null-invariant
Answer: D
> Explanation: Lift = (sup(A,B) × N) / (sup(A) × sup(B)). At N = 1,000: (80×1000)/(100×100) = 8.0. At N = 10,000: (80×10000)/10000 = 80.0. Meanwhile Kulc remains 0.80 regardless of null transactions.

---

## PART 4: CLASSIFICATION & MODEL EVALUATION (12 questions)

**Question 35.** A dataset `D` contains `14` samples: `9` belong to class `Yes` and `5` belong to class `No`. What is the **Entropy `H(D)`**?
- A. 0.5000
- B. 1.0000
- C. 0.9403
- D. 0.8113
Answer: C
> Explanation: H(D) = -(9/14)·log₂(9/14) - (5/14)·log₂(5/14) ≈ -0.6429×(-0.6374) - 0.3571×(-1.4854) ≈ 0.4098 + 0.5305 = 0.9403.

**Question 36.** A dataset `D` of `16` samples (`8+`, `8-`, so `H(D) = 1.0000`) is split by attribute `A` into two branches:
- Branch `v1` (`4` samples: `4+`, `0-`, `H(v1) = 0`)
- Branch `v2` (`12` samples: `4+`, `8-`, `H(v2) = 0.9183`)
What is **`Gain(A)`**?
- A. 0.3113
- B. 0.5000
- C. 0.0817
- D. 0.6887
Answer: A
> Explanation: H_A(D) = (4/16)×0 + (12/16)×0.9183 = 0.75 × 0.9183 = 0.6887. Gain(A) = H(D) - H_A(D) = 1.0000 - 0.6887 = 0.3113.

**Question 37.** Using the same split from Question 36 (`|v1| = 4`, `|v2| = 12` out of `16`, with `Gain(A) = 0.3113`), what are **`SplitInfo(A)`** and **`GainRatio(A)`**?
- A. SplitInfo = 0.8113, GainRatio = 0.3837
- B. SplitInfo = 0.9183, GainRatio = 0.3390
- C. SplitInfo = 1.0000, GainRatio = 0.3113
- D. SplitInfo = 0.6887, GainRatio = 0.4520
Answer: A
> Explanation: SplitInfo(A) = -(4/16)·log₂(4/16) - (12/16)·log₂(12/16) = -0.25×(-2) - 0.75×(-0.4150) = 0.5 + 0.3113 = 0.8113. GainRatio(A) = 0.3113 / 0.8113 ≈ 0.3837.

**Question 38.** Dataset `D` has `10` samples (`6+`, `4-`). A binary split on attribute `A` creates `D1` (`4` samples: `3+`, `1-`) and `D2` (`6` samples: `3+`, `3-`). What are **`Gini(D)`** and the weighted **`Gini_A(D)`**?
- A. Gini(D) = 0.48, Gini_A(D) = 0.375
- B. Gini(D) = 0.48, Gini_A(D) = 0.45
- C. Gini(D) = 0.375, Gini_A(D) = 0.48
- D. Gini(D) = 0.50, Gini_A(D) = 0.40
Answer: B
> Explanation: Gini(D) = 1 - (0.6² + 0.4²) = 1 - 0.52 = 0.48. Gini(D1) = 1 - ((3/4)² + (1/4)²) = 1 - 10/16 = 0.375. Gini(D2) = 1 - (0.5² + 0.5²) = 0.50. Weighted Gini_A(D) = (4/10)×0.375 + (6/10)×0.50 = 0.15 + 0.30 = 0.45.

**Question 39.** In a Naïve Bayes classifier with 2 balanced classes `Yes` (`5` samples) and `No` (`5` samples), a categorical feature `X` has `V = 3` values `{a, b, c}`. In class `Yes`, `X = a` occurs `0` times; in class `No`, `X = a` occurs `2` times. Using **Laplace smoothing (+1)**, what is the normalized posterior probability **`P(Yes | X = a)`**?
- A. 0.375
- B. 0.25
- C. 0.00
- D. 0.125
Answer: B
> Explanation: With Laplace smoothing: P(X=a | Yes) = (0 + 1) / (5 + 3) = 1/8 = 0.125; P(X=a | No) = (2 + 1) / (5 + 3) = 3/8 = 0.375. Since P(Yes) = P(No) = 0.5, P(Yes | X=a) = (0.5 × 0.125) / (0.5 × 0.125 + 0.5 × 0.375) = 0.125 / (0.125 + 0.375) = 0.25.

**Question 40.** For Gaussian Naïve Bayes, a numeric feature `x` in class `C` has mean `μ = 10` and standard deviation `σ = 2`. What is the conditional density `p(x = 10 | C)`?
- A. 0.5000
- B. 0.3989
- C. 0.0997
- D. 0.1995
Answer: D
> Explanation: At x = μ, the exponent e^(-(x-μ)²/(2σ²)) = e^0 = 1. Thus p(10 | C) = 1 / (√(2π) × σ) ≈ 1 / (2.5066 × 2) = 1 / 5.0133 ≈ 0.1995.

**Question 41.** In **distance-weighted `3`-NN** (`w = 1 / d²`), a query point `x_q` has 3 nearest neighbors: `p1` (class `+`, `d = 1`), `p2` (class `-`, `d = 2`), and `p3` (class `-`, `d = 2`). What is the total vote weight for `+` vs. `-`, and the predicted class?
- A. Weight(+) = 1.0, Weight(-) = 1.0 -> Tie
- B. Weight(+) = 1.0, Weight(-) = 0.5 -> Predict `+`
- C. Weight(+) = 1.0, Weight(-) = 2.0 -> Predict `-`
- D. Weight(+) = 0.5, Weight(-) = 1.0 -> Predict `-`
Answer: B
> Explanation: w(p1) = 1 / 1² = 1.0 (+). w(p2) = 1 / 2² = 0.25 (-). w(p3) = 1 / 2² = 0.25 (-). Total for `+` is 1.0 > 0.5 for `-`, so `+` wins (even though unweighted majority voting would pick `-`).

**Question 42.** A Logistic Regression model has `z = -1 + 2·x1 + 1·x2`. For `x1 = 1` and `x2 = 1`, what is the predicted positive probability `P(y = 1 | x) = 1 / (1 + e^(-z))`?
- A. 0.8808
- B. 0.7311
- C. 0.9526
- D. 0.5000
Answer: A
> Explanation: z = -1 + 2(1) + 1(1) = 2. σ(2) = 1 / (1 + e^(-2)) ≈ 1 / (1 + 0.1353) = 1 / 1.1353 ≈ 0.8808.

**Question 43.** Given a Confusion Matrix with `TP = 80`, `FN = 20`, `FP = 10`, and `TN = 90` (total `200`), what are **Accuracy**, **Precision**, **Recall**, and **Specificity**?
- A. Acc = 90.00%, Prec = 88.89%, Rec = 80.00%, Spec = 85.00%
- B. Acc = 85.00%, Prec = 88.89%, Rec = 80.00%, Spec = 90.00%
- C. Acc = 85.00%, Prec = 80.00%, Rec = 88.89%, Spec = 90.00%
- D. Acc = 85.00%, Prec = 88.89%, Rec = 90.00%, Spec = 80.00%
Answer: B
> Explanation: Accuracy = (80+90)/200 = 85.00%. Precision = 80/(80+10) = 80/90 ≈ 88.89%. Recall = 80/(80+20) = 80/100 = 80.00%. Specificity = 90/(90+10) = 90/100 = 90.00%.

**Question 44.** If a classifier achieves **Precision `P = 0.80`** and **Recall `R = 0.50`**, what are its **`F1`-score** and **`F2`-score** (`(1 + β²)·P·R / (β²·P + R)`)?
- A. F1 = 0.6154, F2 = 0.5405
- B. F1 = 0.5405, F2 = 0.6154
- C. F1 = 0.6154, F2 = 0.7143
- D. F1 = 0.6500, F2 = 0.5405
Answer: A
> Explanation: F1 = 2×0.8×0.5 / (0.8 + 0.5) = 0.8 / 1.3 ≈ 0.6154. For β = 2: F2 = (1+4)×0.8×0.5 / (4×0.8 + 0.5) = 2.0 / 3.7 ≈ 0.5405.

**Question 45.** In **AdaBoost**, a weak classifier `M_i` has weighted error rate `ε_i = 0.20`. What is its voting weight `α_i = 0.5 · ln((1 - ε_i) / ε_i)`?
- A. 0.8000
- B. 1.3863
- C. 0.6931
- D. 0.3466
Answer: C
> Explanation: α_i = 0.5 × ln((1 - 0.20) / 0.20) = 0.5 × ln(4) = ln(2) ≈ 0.6931.

**Question 46.** On a dataset of `N = 150` samples, how many models are trained in total under **10-fold cross-validation** vs. **Leave-One-Out Cross-Validation (LOOCV)**?
- A. 15 models vs. 150 models
- B. 150 models vs. 10 models
- C. 10 models vs. 150 models
- D. 10 models vs. 149 models
Answer: C
> Explanation: k-fold CV trains k models (10 models for 10-fold). LOOCV sets k = N, training N = 150 models (each on 149 samples).

---

## PART 5: CLUSTER ANALYSIS (8 questions)

**Question 47.** In 2D **K-Means**, Cluster 1 currently contains the 3 points `(1, 2)`, `(3, 4)`, and `(5, 0)`. What is the updated centroid of Cluster 1?
- A. (4, 2)
- B. (2, 2)
- C. (3, 2)
- D. (3, 3)
Answer: C
> Explanation: Centroid = ((1 + 3 + 5) / 3, (2 + 4 + 0) / 3) = (9 / 3, 6 / 3) = (3, 2).

**Question 48.** Suppose K-Means produces two clusters:
- `C1 = {(1, 1), (1, 3)}` with centroid `(1, 2)`
- `C2 = {(4, 1), (4, 5)}` with centroid `(4, 3)`
What is the total **Sum of Squared Errors (`SSE`)**?
- A. 10
- B. 12
- C. 4
- D. 6
Answer: A
> Explanation: For C1: [(1-1)²+(1-2)²] + [(1-1)²+(3-2)²] = 1 + 1 = 2. For C2: [(4-4)²+(1-3)²] + [(4-4)²+(5-3)²] = 4 + 4 = 8. Total SSE = 2 + 8 = 10.

**Question 49.** In **K-Medoids (PAM)** using **Manhattan distance**, suppose the dataset is `{(1, 1), (2, 2), (8, 8), (9, 9)}` and the current medoids are `M1 = (2, 2)` and `M2 = (8, 8)`. What is the total clustering cost?
- A. 2
- B. 4
- C. 8
- D. 6
Answer: B
> Explanation: (1,1) is assigned to M1 with cost |1-2|+|1-2| = 2; M1 has cost 0. (9,9) is assigned to M2 with cost |9-8|+|9-8| = 2; M2 has cost 0. Total cost = 2 + 0 + 0 + 2 = 4.

**Question 50.** Given two clusters `C1 = {A, B}` and `C2 = {C, D}` with pairwise distances `d(A, C) = 2`, `d(A, D) = 6`, `d(B, C) = 4`, and `d(B, D) = 8`. What are the **Single-link**, **Complete-link**, and **Average-link** distances between `C1` and `C2`?
- A. Single = 2, Complete = 8, Average = 6
- B. Single = 2, Complete = 6, Average = 4
- C. Single = 4, Complete = 8, Average = 5
- D. Single = 2, Complete = 8, Average = 5
Answer: D
> Explanation: Single-link = min(2, 6, 4, 8) = 2. Complete-link = max(2, 6, 4, 8) = 8. Average-link = (2 + 6 + 4 + 8) / 4 = 20 / 4 = 5.

**Question 51.** In **BIRCH**, two subclusters have Clustering Features `CF1 = <3, (6, 9), 50>` and `CF2 = <2, (4, 6), 30>`. What are the **merged CF**, **merged centroid `x0`**, and **radius `R`** (`√(SS/n - ‖x0‖²)`)?
- A. CF = <6, (10, 15), 80>, x0 = (2, 3), R = √3 ≈ 1.732
- B. CF = <5, (10, 15), 80>, x0 = (2, 3), R = √3 ≈ 1.732
- C. CF = <5, (10, 15), 80>, x0 = (2, 3), R = √16 = 4.000
- D. CF = <5, (5, 7.5), 40>, x0 = (1, 1.5), R = √5 ≈ 2.236
Answer: B
> Explanation: By CF additivity: CF = <3+2, (6+4, 9+6), 50+30> = <5, (10, 15), 80>. Centroid x0 = LS / n = (10/5, 15/5) = (2, 3). R = √(SS/n - ‖x0‖²) = √(80/5 - (2² + 3²)) = √(16 - 13) = √3 ≈ 1.732.

**Question 52.** Consider 1D points `A = 1`, `B = 2`, `C = 3`, `D = 5`, `E = 9` with **DBSCAN** parameters `Eps = 1.5` and `MinPts = 3` (counting the point itself in its `Eps`-neighborhood). Which labels are assigned?
- A. Core: B; Border: A, C; Noise: D, E
- B. Core: A, B, C; Border: D; Noise: E
- C. Core: B, C; Border: A, D; Noise: E
- D. Core: A, C; Border: B; Noise: D, E
Answer: A
> Explanation: Neighborhoods within Eps = 1.5: N(A)={A,B} (size 2), N(B)={A,B,C} (size 3 ≥ 3 -> Core!), N(C)={B,C} (size 2), N(D)={D} (size 1), N(E)={E} (size 1). A and C are within Eps of Core point B -> Border points. D and E are not reachable from any core point -> Noise.

**Question 53.** A clustering produces 3 clusters over `20` objects compared against ground-truth classes `{X, Y, Z}`:
- Cluster 1: `5 X, 1 Y`
- Cluster 2: `1 X, 4 Y, 1 Z`
- Cluster 3: `2 X, 0 Y, 6 Z`
What is the **Purity** of this clustering?
- A. 0.55
- B. 0.80
- C. 0.65
- D. 0.75
Answer: D
> Explanation: Majority class count per cluster: max(5,1)=5 in C1; max(1,4,1)=4 in C2; max(2,0,6)=6 in C3. Purity = (5 + 4 + 6) / 20 = 15 / 20 = 0.75.

**Question 54.** For a data point `o`, its average distance to other points in its own cluster is `a(o) = 2.0`, and its minimum average distance to points in any other cluster is `b(o) = 5.0`. What is its **Silhouette Coefficient `s(o)`**?
- A. 0.75
- B. -0.60
- C. 0.40
- D. 0.60
Answer: D
> Explanation: s(o) = (b(o) - a(o)) / max(a(o), b(o)) = (5.0 - 2.0) / max(2.0, 5.0) = 3.0 / 5.0 = 0.60.

---

## PART 6: OUTLIER DETECTION (6 questions)

**Question 55.** A univariate sample follows roughly a Normal distribution with `μ = 100` and `σ = 12`. Using the standard `|Z| > 3` threshold, which observed value is flagged as an outlier?
- A. 68
- B. 132
- C. 124
- D. 140
Answer: D
> Explanation: Z(140) = |140 - 100| / 12 = 40 / 12 ≈ 3.33 > 3 (outlier). Meanwhile Z(132) = 32/12 = 2.67, Z(68) = 32/12 = 2.67, and Z(124) = 24/12 = 2.00 are all ≤ 3.

**Question 56.** A set of server response times (in ms) has `Q1 = 40`, `Median = 50`, and `Q3 = 64`. Which response time is a **Boxplot outlier**?
- A. 88 ms
- B. 12 ms
- C. 95 ms
- D. 105 ms
Answer: D
> Explanation: IQR = 64 - 40 = 24. Lower fence = 40 - 1.5×24 = 4; Upper fence = 64 + 1.5×24 = 100. Only 105 ms falls outside [4, 100].

**Question 57.** Out of `20` objects in a dataset (excluding `o`, or counting `19` others), `3` objects lie within radius `r = 5` of object `o`. If the distance-based outlier threshold is `π = 0.20` (20% of the dataset), is `o` a **`DB(5, 0.20)`-outlier**?
- A. Yes, because 3 > 0.20
- B. Yes, because 3 / 20 = 0.15 ≤ 0.20
- C. No, because 3 / 20 = 0.15 ≤ 0.20 means it is normal
- D. Cannot be determined without class labels
Answer: B
> Explanation: An object o is a DB(r, π)-outlier if at most fraction π of objects lie within distance r of o. Since 3/20 = 15% ≤ 20%, o is flagged as a DB(5, 0.20)-outlier.

**Question 58.** In **LOF** with `k = 2`, the distances from point `o` to the other points in ascending order are `1, 3, 5, 7`. For neighbors `p1` (with `dist(p1, o) = 1`) and `p2` (with `dist(p2, o) = 5`), what are `dist_2(o)`, `reach-dist_2(p1 -> o)`, and `reach-dist_2(p2 -> o)`?
- A. dist_2(o) = 1; reach-dist(p1 -> o) = 1; reach-dist(p2 -> o) = 5
- B. dist_2(o) = 3; reach-dist(p1 -> o) = 3; reach-dist(p2 -> o) = 5
- C. dist_2(o) = 3; reach-dist(p1 -> o) = 1; reach-dist(p2 -> o) = 5
- D. dist_2(o) = 5; reach-dist(p1 -> o) = 5; reach-dist(p2 -> o) = 5
Answer: B
> Explanation: The 2nd-nearest distance of o is dist_2(o) = 3. By definition, reach-dist_k(p -> o) = max{dist_k(o), dist(p, o)}: for p1, max{3, 1} = 3; for p2, max{3, 5} = 5.

**Question 59.** Continuing with **LOF** (`k = 2`), point `o` has 2-nearest neighbors `p1` and `p2` with `reach-dist(o -> p1) = 2` and `reach-dist(o -> p2) = 4` (Note: `lrd(o) = |N_k(o)| / Σ reach-dist(o -> p)`). If `lrd(p1) = 0.5` and `lrd(p2) = 0.5`, what are **`lrd(o)`** and **`LOF(o)`**?
- A. lrd(o) = 3.0, LOF(o) = 0.67
- B. lrd(o) = 1/6, LOF(o) = 3.0
- C. lrd(o) = 1/3 ≈ 0.333, LOF(o) = 1.5
- D. lrd(o) = 0.5, LOF(o) = 1.0
Answer: C
> Explanation: lrd(o) = 2 / (2 + 4) = 2 / 6 = 1/3. LOF(o) = [(lrd(p1) + lrd(p2)) / 2] / lrd(o) = [(0.5 + 0.5) / 2] / (1/3) = 0.5 / (1/3) = 1.5.

**Question 60.** In **Grid-Based Subspace Outlier Detection**, a dataset has `n = 100` points. A subspace cell `C` has expected fraction `f_C = 0.20` (expecting `20` points), but actually contains `n(C) = 8` points. What is the sparsity coefficient `S(C) = (n(C) - n·f_C) / √(n · f_C · (1 - f_C))`?
- A. +3.0
- B. -0.75
- C. -12.0
- D. -3.0
Answer: D
> Explanation: Expected count = 100 × 0.20 = 20. Standard deviation = √(100 × 0.20 × 0.80) = √16 = 4. S(C) = (8 - 20) / 4 = -12 / 4 = -3.0 (strongly negative, indicating a sparse anomalous cell).
