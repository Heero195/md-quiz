# BỘ 200 CÂU HỎI TRẮC NGHIỆM ÔN THI DATA MINING
*(Bám sát 6 bộ slide: Introduction, Data, Pattern Mining, Classification, Cluster Analysis, Outlier Detection)*

---

## PHẦN 1: INTRODUCTION (15 câu)

**Câu 1.** Quá trình khám phá tri thức từ dữ liệu (KDD) bao gồm bước nào sau đây là bước lõi để trích xuất các mẫu (patterns)?
- A. Data cleaning
- B. Data integration
- C. Data mining
- D. Knowledge presentation
**Đáp án:** C

**Câu 2.** Thứ tự đúng của các bước đầu tiên trong quy trình chuẩn bị dữ liệu (Data preparation) của KDD là gì?
- A. Data mining → Data cleaning → Data transformation
- B. Data cleaning → Data integration → Data selection / transformation
- C. Pattern evaluation → Data cleaning → Data selection
- D. Knowledge presentation → Data integration → Data mining
**Đáp án:** B

**Câu 3.** Hệ thống Google Flu Trends ước tính mức độ lây lan dịch cúm nhanh hơn hệ thống truyền thống khoảng bao lâu dựa trên dữ liệu tìm kiếm?
- A. 2 ngày
- B. 1 tuần
- C. 2 tuần
- D. 1 tháng
**Đáp án:** C

**Câu 4.** Dữ liệu lưu trong bảng quan hệ (relational databases), data cubes, và data matrices thuộc loại dữ liệu nào?
- A. Structured data (dữ liệu có cấu trúc)
- B. Semi-structured data (dữ liệu bán cấu trúc)
- C. Unstructured data (dữ liệu phi cấu trúc)
- D. Streaming data (dữ liệu luồng)
**Đáp án:** A

**Câu 5.** Văn bản tự do (text data), hình ảnh, âm thanh và video thuộc loại dữ liệu nào?
- A. Structured data
- B. Semi-structured data
- C. Unstructured data
- D. Relational data
**Đáp án:** C

**Câu 6.** Dữ liệu luồng (streaming data) khác với dữ liệu lưu trữ (stored data) ở đặc điểm nào?
- A. Hữu hạn và tĩnh
- B. Liên tục đến, tiềm năng vô hạn và yêu cầu phản hồi thời gian thực
- C. Chỉ chứa dữ liệu số
- D. Không cần tiền xử lý
**Đáp án:** B

**Câu 7.** Trong phân tích dữ liệu đa chiều (OLAP), công nghệ nào được sử dụng để tính toán và lưu trữ các phép tổng hợp đa chiều?
- A. Decision Tree
- B. Data cube technology
- C. Apriori algorithm
- D. DBSCAN
**Đáp án:** B

**Câu 8.** Trong luật kết hợp điển hình `Diaper -> Beer [0.5%, 75%]`, hai con số `0.5%` và `75%` lần lượt là gì?
- A. Confidence và Support
- B. Support và Confidence
- C. Lift và Support
- D. Accuracy và Recall
**Đáp án:** B

**Câu 9.** Nhiệm vụ nào sau đây là học có giám sát (supervised learning)?
- A. Cluster analysis
- B. Outlier detection thuần túy không nhãn
- C. Classification (phân lớp)
- D. Data summarization
**Đáp án:** C

**Câu 10.** Nguyên tắc cơ bản của phân cụm (Cluster analysis) là gì?
- A. Tối thiểu hóa độ tương đồng trong cùng cụm và tối đa hóa giữa các cụm
- B. Tối đa hóa độ tương đồng trong cùng cụm và tối thiểu hóa độ tương đồng giữa các cụm khác nhau
- C. Dự đoán nhãn lớp liên tục dựa trên dữ liệu có nhãn
- D. Tìm các mục thường xuyên xuất hiện cùng nhau trong giỏ hàng
**Đáp án:** B

**Câu 11.** Một đối tượng dữ liệu không tuân theo hành vi chung của phần lớn dữ liệu được gọi là gì?
- A. Frequent pattern
- B. Centroid
- C. Outlier (ngoại lai)
- D. Class label
**Đáp án:** C

**Câu 12.** Kiến trúc mạng nơ-ron nào thường không nằm trong danh sách các kiến trúc Deep Learning cơ bản được liệt kê trong slide?
- A. Convolutional Neural Networks (CNN)
- B. Recurrent Neural Networks (RNN)
- C. Transformer
- D. Linear Hashing Table
**Đáp án:** D

**Câu 13.** Khai phá mẫu tuần tự (Sequential pattern mining) trả lời câu hỏi nào sau đây?
- A. Khách hàng thường mua món gì cùng lúc?
- B. Sau khi mua máy ảnh kỹ thuật số, khách hàng thường mua tiếp món gì?
- C. Làm thế nào để phân loại email rác?
- D. Điểm dữ liệu nào nằm xa tâm cụm nhất?
**Đáp án:** B

**Câu 14.** Đặc điểm nào sau đây **không** phải là tiêu chí để đánh giá một mẫu khai phá có thú vị (interesting) hay không?
- A. Typicality vs. novelty
- B. Accuracy
- C. Timeliness
- D. Luôn có số lượng mẫu càng nhiều càng tốt
**Đáp án:** D

**Câu 15.** Vấn đề xã hội và đạo đức quan trọng nhất cần lưu ý khi ứng dụng Data Mining là gì?
- A. Tăng tốc độ CPU
- B. Bảo vệ quyền riêng tư và bảo mật dữ liệu (privacy-preserving data mining)
- C. Giảm số lượng cột trong bảng
- D. Loại bỏ hoàn toàn dữ liệu văn bản
**Đáp án:** B

---

## PHẦN 2: DATA, MEASUREMENTS, AND PREPROCESSING (40 câu)

**Câu 16.** Thuộc tính `hair_color = {black, brown, blond, red}` thuộc loại thuộc tính nào?
- A. Nominal (định danh)
- B. Ordinal (thứ bậc)
- C. Interval-scaled
- D. Ratio-scaled
**Đáp án:** A

**Câu 17.** Thuộc tính `size = {small, medium, large}` thuộc loại thuộc tính nào?
- A. Nominal
- B. Binary
- C. Ordinal
- D. Ratio-scaled
**Đáp án:** C

**Câu 18.** Sự khác biệt chính giữa thuộc tính `Interval-scaled` và `Ratio-scaled` là gì?
- A. Interval chỉ nhận giá trị nguyên, Ratio nhận số thực
- B. Ratio có điểm 0 thực sự (inherent zero-point), còn Interval thì không
- C. Interval có thứ tự, Ratio không có thứ tự
- D. Interval là dữ liệu phân loại, Ratio là dữ liệu số
**Đáp án:** B

**Câu 19.** Nhiệt độ tính theo độ C ($^\circ C$) và độ K ($^\circ K$) lần lượt là thuộc tính loại nào?
- A. Ratio và Interval
- B. Interval và Ratio
- C. Ordinal và Nominal
- D. Nominal và Ratio
**Đáp án:** B

**Câu 20.** Trong một xét nghiệm y tế (dương tính với bệnh hiếm / âm tính), thuộc tính nhị phân này là:
- A. Symmetric binary (đối xứng)
- B. Asymmetric binary (bất đối xứng)
- C. Ordinal
- D. Continuous
**Đáp án:** B

**Câu 21.** Với phân phối lệch phải (positively skewed / right-skewed), thứ tự từ trái sang phải của Mode, Median và Mean là:
- A. Mean < Median < Mode
- B. Median < Mean < Mode
- C. Mode < Median < Mean
- D. Mode = Median = Mean
**Đáp án:** C

**Câu 22.** Với phân phối lệch trái (negatively skewed / left-skewed), vị trí tương đối giữa Mean và Median là:
- A. Mean nằm bên trái Median (Mean < Median)
- B. Mean nằm bên phải Median (Mean > Median)
- C. Mean bằng đúng Median
- D. Không xác định được
**Đáp án:** A

**Câu 23.** Trong phân phối chuẩn (Normal distribution), khoảng $[\mu - 2\sigma, \mu + 2\sigma]$ chứa khoảng bao nhiêu phần trăm dữ liệu?
- A. 68%
- B. 95%
- C. 99.7%
- D. 50%
**Đáp án:** B

**Câu 24.** Trong Boxplot, khoảng tứ phân vị $IQR$ được tính bằng công thức nào?
- A. $Max - Min$
- B. $Q_3 - Q_1$
- C. $Q_2 - Q_1$
- D. $Q_3 - Q_2$
**Đáp án:** B

**Câu 25.** Theo quy tắc Boxplot thông thường, một điểm dữ liệu được xem là ngoại lai (outlier) nếu nó nằm ngoài khoảng:
- A. $[Q_1 - IQR, Q_3 + IQR]$
- B. $[Q_1 - 1.5 \times IQR, Q_3 + 1.5 \times IQR]$
- C. $[\mu - \sigma, \mu + \sigma]$
- D. $[Min, Max]$
**Đáp án:** B

**Câu 26.** Biểu đồ nào cho phép so sánh các phân vị (quantiles) của hai phân phối đơn biến khác nhau để xem có sự dịch chuyển phân phối hay không?
- A. Bar chart
- B. Histogram
- C. Q-Q plot (Quantile-quantile plot)
- D. Boxplot
**Đáp án:** C

**Câu 27.** Điểm khác biệt giữa Histogram và Bar chart là gì?
- A. Histogram dùng cho dữ liệu phân loại, Bar chart dùng cho dữ liệu số
- B. Các cột trong Histogram có thể đổi chỗ tự do, Bar chart thì không
- C. Histogram biểu diễn dữ liệu định lượng được chia khoảng (binned) và diện tích cột thể hiện giá trị
- D. Hai biểu đồ này hoàn toàn giống nhau
**Đáp án:** C

**Câu 28.** Bậc tự do (degree of freedom) của phép kiểm định Chi-square ($\chi^2$) cho bảng chéo kích thước $r \times c$ là:
- A. $r \times c$
- B. $(r - 1) \times (c - 1)$
- C. $r + c - 1$
- D. $r \times c - 1$
**Đáp án:** B

**Câu 29.** Nếu hiệp phương sai (Covariance) giữa hai biến số $X_1$ và $X_2$ bằng 0 ($\sigma_{12} = 0$), ta có thể kết luận gì?
- A. Chắc chắn $X_1$ và $X_2$ độc lập thống kê
- B. Không nhất thiết độc lập thống kê (chỉ độc lập trong một số giả định như phân phối chuẩn đa biến)
- C. $X_1$ và $X_2$ tương quan âm mạnh
- D. $X_1$ bằng $X_2$
**Đáp án:** B

**Câu 30.** Hệ số tương quan Pearson ($\rho_{12}$) nhận giá trị trong đoạn nào?
- A. $[0, 1]$
- B. $[-1, 1]$
- C. $[0, +\infty)$
- D. $(-\infty, +\infty)$
**Đáp án:** B

**Câu 31.** Khoảng cách Minkowski với $p = 1$ ($L_1$ norm) còn được gọi là gì?
- A. Euclidean distance
- B. Manhattan (city block) distance
- C. Supremum distance
- D. Mahalanobis distance
**Đáp án:** B

**Câu 32.** Khoảng cách Supremum ($L_\infty$ norm) giữa hai vector $i = (1, 2)$ và $j = (3, 5)$ là:
- A. 2
- B. 3
- C. 5
- D. $\sqrt{13}$
**Đáp án:** B *(Vì $\max(|1-3|, |2-5|) = \max(2, 3) = 3$)*

**Câu 33.** Khoảng cách Euclidean ($L_2$ norm) giữa $i = (1, 2)$ và $j = (4, 6)$ là:
- A. 3
- B. 4
- C. 5
- D. 7
**Đáp án:** C *(Vì $\sqrt{(4-1)^2 + (6-2)^2} = \sqrt{9 + 16} = 5$)*

**Câu 34.** Điều kiện nào sau đây **không** phải là tiên đề của một metric distance?
- A. Positivity: $d(i, j) > 0$ nếu $i \neq j$ và $d(i, i) = 0$
- B. Symmetry: $d(i, j) = d(j, i)$
- C. Triangle Inequality: $d(i, j) \le d(i, k) + d(k, j)$
- D. Range $[0, 1]$
**Đáp án:** D

**Câu 35.** Cho bảng tần suất nhị phân bất đối xứng giữa đối tượng $i$ và $j$: $q$ (1-1), $r$ (1-0), $s$ (0-1), $t$ (0-0). Công thức tính khoảng cách bất đối xứng $d(i, j)$ là:
- A. $(r + s) / (q + r + s + t)$
- B. $(r + s) / (q + r + s)$
- C. $q / (q + r + s)$
- D. $q / (q + r + s + t)$
**Đáp án:** B

**Câu 36.** Hệ số tương đồng Jaccard cho biến nhị phân bất đối xứng được tính bằng:
- A. $q / (q + r + s)$
- B. $(r + s) / (q + r + s)$
- C. $(q + t) / (q + r + s + t)$
- D. $t / (q + r + s + t)$
**Đáp án:** A

**Câu 37.** Cosine similarity giữa hai vector $A$ và $B$ được tính bằng công thức nào?
- A. $A \cdot B$
- B. $\frac{A \cdot B}{\|A\| \|B\|}$
- C. $\|A - B\|_2$
- D. $\frac{\|A\| \|B\|}{A \cdot B}$
**Đáp án:** B

**Câu 38.** Phát biểu nào sau đây đúng về Kullback-Leibler (KL) divergence $D_{KL}(P \| Q)$?
- A. Là một metric distance đối xứng
- B. Luôn thỏa mãn $D_{KL}(P \| Q) = D_{KL}(Q \| P)$
- C. Bất đối xứng và không thỏa mãn bất đẳng thức tam giác
- D. Luôn có giá trị âm
**Đáp án:** C

**Câu 39.** Khi tính KL divergence từ tần suất thực tế mà gặp trường hợp $q(e) = 0$ nhưng $p(e) > 0$, cách khắc phục thực tế được nêu trong slide là:
- A. Bỏ qua toàn bộ phân phối
- B. Áp dụng làm mượt (smoothing) bằng một hằng số nhỏ $\epsilon$
- C. Gán $D_{KL} = 0$
- D. Nhân đôi giá trị $p$
**Đáp án:** B

**Câu 40.** Chuẩn hóa Min-Max giá trị $v = 73,000$ từ đoạn $[12,000, 98,000]$ về đoạn $[0.0, 1.0]$ cho kết quả gần nhất là:
- A. 0.50
- B. 0.71
- C. 0.85
- D. 0.62
**Đáp án:** B *(Vì $(73000 - 12000) / (98000 - 12000) = 61000 / 86000 \approx 0.709$)*

**Câu 41.** Chuẩn hóa Z-score giá trị $v = 73,600$ biết $\mu = 54,000$ và $\sigma = 16,000$ là:
- A. 1.225
- B. 1.500
- C. -1.225
- D. 0.816
**Đáp án:** A *(Vì $(73600 - 54000) / 16000 = 19600 / 16000 = 1.225$)*

**Câu 42.** Với chuẩn hóa bằng `mean absolute deviation` ($s_A$), so với chuẩn hóa dùng `standard deviation` ($\sigma$), ưu điểm của $s_A$ là gì?
- A. Tính nhanh hơn
- B. Ít nhạy cảm với ngoại lai hơn (more robust)
- C. Luôn đưa dữ liệu về đoạn $[0, 1]$
- D. Không cần tính giá trị trung bình
**Đáp án:** B

**Câu 43.** Phương pháp chia giỏ (binning) `equal-width` có nhược điểm lớn nào?
- A. Khó cài đặt
- B. Dễ bị chi phối bởi ngoại lai (outliers) và xử lý dữ liệu lệch (skewed) kém
- C. Luôn tạo ra các khoảng không bằng nhau
- D. Chỉ dùng cho dữ liệu phân loại
**Đáp án:** B

**Câu 44.** Cho Bin 1 đã sắp xếp gồm các giá trị `{4, 8, 9, 15}`. Khi làm mượt theo ranh giới (smoothing by bin boundaries), kết quả của Bin 1 là:
- A. `{9, 9, 9, 9}`
- B. `{4, 4, 4, 15}`
- C. `{4, 8, 8, 15}`
- D. `{4, 15, 15, 15}`
**Đáp án:** B *(8 gần 4 hơn, 9 gần 4 hơn nên đều thay bằng 4)*

**Câu 45.** Trong Data Preprocessing, nhiệm vụ nào liên quan đến việc phát hiện và giải quyết xung đột tên thuộc tính (`A.cust-id` $\equiv$ `B.cust-#`)?
- A. Data cleaning
- B. Data integration (Schema integration)
- C. Data transformation
- D. Data discretization
**Đáp án:** B

**Câu 46.** Thuộc tính dư thừa (redundant attributes) như "doanh thu theo năm" và "doanh thu theo quý" có thể được phát hiện bằng:
- A. Correlation analysis và covariance analysis
- B. Binning
- C. Z-score normalization
- D. Sampling
**Đáp án:** A

**Câu 47.** Phương pháp lấy mẫu nào đảm bảo tỷ lệ các lớp trong mẫu gần giống với tập dữ liệu gốc ngay cả khi dữ liệu bị lệch (skewed)?
- A. Simple random sampling with replacement (SRSWR)
- B. Simple random sampling without replacement (SRSWOR)
- C. Stratified sampling (lấy mẫu phân tầng)
- D. Equal-width sampling
**Đáp án:** C

**Câu 48.** Phân tích thành phần chính (PCA) là phương pháp giảm chiều dữ liệu:
- A. Phi tuyến (nonlinear)
- B. Tuyến tính (linear), chỉ hoạt động với dữ liệu số (numeric)
- C. Chỉ hoạt động với dữ liệu phân loại
- D. Thuộc nhóm Feature selection
**Đáp án:** B

**Câu 49.** PCA tìm các thành phần chính (principal components) bằng cách tính:
- A. Các vector riêng (eigenvectors) của ma trận hiệp phương sai (covariance matrix)
- B. Entropy của từng thuộc tính
- C. Trung bình cộng của các cột
- D. Khoảng cách Manhattan
**Đáp án:** A

**Câu 50.** Trong các phương pháp sau, phương pháp nào là **giảm chiều phi tuyến**?
- A. PCA
- B. Linear Regression
- C. Kernel PCA (KPCA) và t-SNE
- D. Decimal scaling
**Đáp án:** C

**Câu 51.** Nếu chọn kernel tuyến tính $\kappa(x_i, x_j) = x_i \cdot x_j$ trong KPCA thì KPCA sẽ trở thành:
- A. t-SNE
- B. PCA chuẩn (standard PCA)
- C. K-Means
- D. Decision Tree
**Đáp án:** B

**Câu 52.** SNE (Stochastic Neighbor Embedding) học biểu diễn chiều thấp bằng cách cực tiểu hóa đại lượng nào giữa hai ma trận xác suất lân cận $P$ và $\hat{P}$?
- A. Euclidean distance
- B. KL divergence
- C. Sum of Squared Errors
- D. Information Gain
**Đáp án:** B

**Câu 53.** "Lời nguyền chiều dữ liệu" (Curse of dimensionality) gây ra hiện tượng gì?
- A. Dữ liệu ngày càng dày đặc
- B. Dữ liệu ngày càng thưa thớt (sparse), khoảng cách và mật độ trở nên kém ý nghĩa
- C. Thời gian chạy thuật toán giảm xuống
- D. Tự động loại bỏ nhiễu
**Đáp án:** B

**Câu 54.** Tự động xây dựng phân cấp khái niệm (Concept hierarchy) cho thuộc tính phân loại thường dựa trên:
- A. Số lượng giá trị phân biệt (distinct values) của từng thuộc tính
- B. Trung bình cộng của thuộc tính
- C. Phương sai của thuộc tính
- D. Z-score
**Đáp án:** A

**Câu 55.** Trong ví dụ `Chi-merge`, rời rạc hóa bằng phân tích tương quan $\chi^2$ là phương pháp:
- A. Không giám sát, top-down split
- B. Có giám sát, bottom-up merge
- C. Không giám sát, bottom-up merge
- D. Có giám sát, top-down split
**Đáp án:** B

---

## PHẦN 3: PATTERN MINING (35 câu)

**Câu 56.** Trong cơ sở dữ liệu giao dịch gồm 5 giao dịch, có 3 giao dịch chứa `{Beer, Diaper}` và 4 giao dịch chứa `{Diaper}`. Độ hỗ trợ tương đối $s(\{Beer, Diaper\})$ là:
- A. 75%
- B. 60%
- C. 80%
- D. 40%
**Đáp án:** B *(Vì $3/5 = 60\%$)*

**Câu 57.** Với dữ liệu ở câu 56, độ tin cậy (confidence) của luật `Diaper -> Beer` là:
- A. 60%
- B. 75%
- C. 100%
- D. 50%
**Đáp án:** B *(Vì $sup(Diaper, Beer) / sup(Diaper) = 3/4 = 75\%$)*

**Câu 58.** Một mẫu $X$ được gọi là **closed pattern** (mẫu đóng) nếu:
- A. $X$ phổ biến và không tồn tại siêu mẫu $Y \supset X$ nào có cùng độ hỗ trợ (support) với $X$
- B. $X$ phổ biến và không tồn tại siêu mẫu $Y \supset X$ nào phổ biến
- C. $X$ chỉ có 1 phần tử
- D. $X$ có confidence bằng 100%
**Đáp án:** A

**Câu 59.** Sự khác biệt giữa **closed pattern** và **max-pattern** là:
- A. Closed pattern là nén mất mát (lossy), max-pattern là không mất mát (lossless)
- B. Closed pattern là nén không mất mát (lossless), max-pattern là nén mất mát (lossy) vì mất thông tin support chính xác của các tập con
- C. Số lượng max-pattern luôn lớn hơn closed pattern
- D. Closed pattern chỉ dùng cho Apriori
**Đáp án:** B

**Câu 60.** Cho TDB gồm 2 giao dịch: $T_1 = \{a_1, \dots, a_{50}\}$ và $T_2 = \{a_1, \dots, a_{100}\}$ với $minsup = 1$. Có bao nhiêu closed pattern và max-pattern?
- A. 2 closed patterns, 1 max-pattern
- B. 1 closed pattern, 2 max-patterns
- C. 100 closed patterns, 50 max-patterns
- D. $2^{100}-1$ closed patterns, 1 max-pattern
**Đáp án:** A

**Câu 61.** Tính chất **Downward Closure** (nguyên lý Apriori) phát biểu rằng:
- A. Mọi siêu tập của một tập phổ biến đều phải phổ biến
- B. Mọi tập con của một tập phổ biến đều phải phổ biến
- C. Mọi tập con của một tập không phổ biến đều không phổ biến
- D. Chỉ cần quét DB đúng 1 lần
**Đáp án:** B

**Câu 62.** Theo nguyên lý tỉa Apriori (Apriori pruning principle), nếu một tập mục là **không phổ biến**, thì:
- A. Mọi tập con của nó nên bị loại bỏ
- B. Mọi siêu tập (superset) của nó không cần được sinh ra
- C. Ta phải tính lại confidence của nó
- D. Nó vẫn có thể sinh ra luật kết hợp mạnh
**Đáp án:** B

**Câu 63.** Apriori là thuật toán khai phá theo chiến lược:
- A. Depth-First Search (DFS)
- B. Breadth-First Search (BFS), level-wise, sinh ứng viên và kiểm tra
- C. Divide and conquer không sinh ứng viên
- D. Gradient descent
**Đáp án:** B

**Câu 64.** Cho tập phổ biến độ dài 3: $F_3 = \{abc, abd, acd, ace, bcd\}$. Khi self-join tạo `acde`, tại sao `acde` bị tỉa (pruned) trong bước pruning?
- A. Vì `acd` không có trong $F_3$
- B. Vì `ace` không có trong $F_3$
- C. Vì `ade` không có trong $F_3$
- D. Vì `cde` không có trong $F_3$
**Đáp án:** C

**Câu 65.** Kỹ thuật **Partitioning** cải tiến Apriori giúp giảm số lần quét toàn bộ cơ sở dữ liệu xuống còn đúng:
- A. 1 lần
- B. 2 lần
- C. 3 lần
- D. $k$ lần
**Đáp án:** B

**Câu 66.** Kỹ thuật **DHP (Direct Hashing and Pruning)** sử dụng bảng băm nhằm mục đích chính là gì?
- A. Lưu trữ toàn bộ dữ liệu theo chiều dọc
- B. Giảm số lượng ứng viên $k$-itemset (đặc biệt là 2-itemset) ở các bước sau
- C. Thay thế hoàn toàn cấu trúc FP-tree
- D. Tính độ đo Lift nhanh hơn
**Đáp án:** B

**Câu 67.** Thuật toán **ECLAT** khai thác tập mục phổ biến dựa trên:
- A. Dữ liệu dạng ngang và BFS
- B. Dữ liệu dạng dọc (vertical data format - TID-lists), DFS và phép giao tập hợp
- C. Cây FP-tree
- D. Bảng băm
**Đáp án:** B

**Câu 68.** Kỹ thuật **Diffset** trong ECLAT giúp tăng tốc khai phá bằng cách:
- A. Chỉ lưu giữ sự khác biệt (hiệu) của các danh sách TID
- B. Sắp xếp dữ liệu theo tần suất tăng dần
- C. Bỏ qua mọi tập mục độ dài lớn hơn 2
- D. Chia nhỏ bộ nhớ thành các giỏ
**Đáp án:** A

**Câu 69.** Thuật toán **FP-Growth** nổi bật với ưu điểm nào so với Apriori?
- A. Sinh ra nhiều ứng viên hơn
- B. Không sinh ứng viên (without candidate generation) và chỉ quét cơ sở dữ liệu 2 lần để dựng FP-tree
- C. Phải quét DB $k$ lần với $k$ là độ dài tập mục lớn nhất
- D. Không cần bộ nhớ chính
**Đáp án:** B

**Câu 70.** Trong quá trình xây dựng FP-tree, các mục phổ biến trong mỗi giao dịch được sắp xếp theo thứ tự nào (`f-list`)?
- A. Thứ tự chữ cái (alphabetical)
- B. Tần suất giảm dần (frequency descending order)
- C. Tần suất tăng dần (frequency ascending order)
- D. Thứ tự xuất hiện trong giao dịch đầu tiên
**Đáp án:** B

**Câu 71.** Khi khai phá FP-tree theo hướng chia để trị (divide-and-conquer), **conditional database** của một mục $p$ là gì?
- A. Toàn bộ giao dịch trong DB gốc
- B. Tập hợp các đường dẫn tiền tố (prefix paths) đã biến đổi của mục $p$
- C. Danh sách các mục có tần suất bằng 1
- D. Các giao dịch không chứa $p$
**Đáp án:** B

**Câu 72.** Nếu một conditional FP-tree chỉ có một nhánh đơn (single prefix-path), ta có thể làm gì?
- A. Dừng lại vì không có mẫu phổ biến
- B. Sinh tất cả các tổ hợp của nhánh đơn đó trong một bước (one shot)
- C. Phải quét lại cơ sở dữ liệu gốc
- D. Chuyển sang dùng Apriori
**Đáp án:** B

**Câu 73.** Thuật toán **CLOSET+** được thiết kế để khai phá loại mẫu nào?
- A. Max-patterns
- B. Closed itemsets bằng chiến lược pattern-growth
- C. Luật kết hợp bằng BFS
- D. Ngoại lai không gian con
**Đáp án:** B

**Câu 74.** Vì sao khung đánh giá **Support-Confidence** đôi khi có thể tạo ra các luật gây hiểu lầm (misleading)?
- A. Vì Support không tính được với dữ liệu lớn
- B. Vì Confidence bỏ qua tần suất xuất hiện nền (support) của vế phải $B$
- C. Vì Confidence luôn nhỏ hơn Support
- D. Vì không áp dụng được cho giỏ hàng
**Đáp án:** B

**Câu 75.** Độ đo `Lift(A, B)` có giá trị bằng 1 có nghĩa là gì?
- A. $A$ và $B$ tương quan dương hoàn toàn
- B. $A$ và $B$ tương quan âm
- C. $A$ và $B$ độc lập (independent)
- D. $A$ luôn kéo theo $B$
**Đáp án:** C

**Câu 76.** Cho bảng chéo: $P(B) = 0.6$, $P(C) = 0.75$, $P(B, C) = 0.4$. Giá trị $Lift(B, C)$ là:
- A. 0.89 (tương quan âm)
- B. 1.00 (độc lập)
- C. 1.12 (tương quan dương)
- D. 0.67
**Đáp án:** A *(Vì $0.4 / (0.6 \times 0.75) = 0.4 / 0.45 \approx 0.89 < 1$)*

**Câu 77.** **Null transaction** đối với hai mục $B$ và $C$ là giao dịch:
- A. Chứa cả $B$ và $C$
- B. Không chứa cả $B$ lẫn $C$ ($\neg B \neg C$)
- C. Bị lỗi dữ liệu (missing value)
- D. Chỉ chứa duy nhất $B$
**Đáp án:** B

**Câu 78.** Độ đo nào sau đây **KHÔNG** có tính chất bất biến với giao dịch rỗng (not null-invariant)?
- A. Kulczynski (Kulc)
- B. Jaccard
- C. Lift và $\chi^2$
- D. Cosine
**Đáp án:** C

**Câu 79.** Nhóm các độ đo nào sau đây đều có tính chất **null-invariant**?
- A. Lift, $\chi^2$, Support
- B. AllConf, Jaccard, Cosine, Kulc, MaxConf
- C. Confidence, Lift, Support
- D. Entropy, Gain, $\chi^2$
**Đáp án:** B

**Câu 80.** Khi dữ liệu giao dịch lớn có rất nhiều null transactions, cặp độ đo nào được khuyên dùng kết hợp để đánh giá độ thú vị của mẫu?
- A. Support và Confidence
- B. Lift và $\chi^2$
- C. Kulczynski (Kulc) và Imbalance Ratio (IR)
- D. Precision và Recall
**Đáp án:** C

**Câu 81.** Trong công thức tính **Imbalance Ratio** $IR(A, B) = \frac{|s(A) - s(B)|}{s(A) + s(B) - s(A \cup B)}$, giá trị $IR = 0$ có nghĩa là:
- A. Hai mục $A$ và $B$ hoàn toàn mất cân bằng
- B. Hai mục $A$ và $B$ cân bằng hoàn toàn về độ hỗ trợ ($s(A) = s(B)$)
- C. $A$ và $B$ độc lập
- D. Không có giao dịch nào chứa cả $A$ và $B$
**Đáp án:** B

**Câu 82.** Trong ví dụ phân tích đồng tác giả DBLP (tìm quan hệ giáo sư hướng dẫn - nghiên cứu sinh), mối quan hệ advisor-advisee thường có đặc điểm:
- A. Kulc cao, Jaccard thấp, Cosine trung bình
- B. Kulc thấp, Jaccard cao, Cosine thấp
- C. Cả 3 đều bằng 0
- D. $IR = 0$
**Đáp án:** A

**Câu 83.** Điểm khác biệt giữa **Parallel projection** và **Partition projection** khi FP-tree không vừa bộ nhớ chính là:
- A. Parallel projection chiếu DB cho từng mục phổ biến cùng lúc (tốn không gian hơn nhưng chạy song song được)
- B. Partition projection tốn bộ nhớ hơn Parallel projection
- C. Parallel projection chỉ chạy được trên 1 máy
- D. Hai kỹ thuật hoàn toàn giống nhau
**Đáp án:** A

**Câu 84.** Phát biểu nào sau đây đúng về mối quan hệ giữa `coherence(i, j)` và `Jaccard(i, j)`?
- A. Hoàn toàn giống nhau về công thức
- B. Nghịch đảo của nhau
- C. Tổng bằng 1
- D. Không liên quan
**Đáp án:** A

**Câu 85.** Trong tập dữ liệu 4 giao dịch với `minsup = 2`, nếu `F1 = {A:2, B:3, C:3, E:3}`, số lượng ứng viên 2-itemset $C_2$ sinh ra từ $F_1$ là:
- A. 4
- B. 6
- C. 8
- D. 12
**Đáp án:** B *(Vì $C_4^2 = 6$ cặp)*

**Câu 86.** Nhược điểm lớn của dữ liệu có một mẫu phổ biến rất dài (ví dụ độ dài 100) là:
- A. Có quá ít tập con
- B. Số lượng tập con phổ biến bùng nổ tổ hợp ($2^{100} - 1$)
- C. Không thể dùng FP-tree
- D. Support luôn bằng 0
**Đáp án:** B

**Câu 87.** Trong `Apriori`, khi nào vòng lặp tìm tập phổ biến cấp độ $k$ sẽ kết thúc?
- A. Khi $k = 3$
- B. Khi tập phổ biến $F_k$ rỗng hoặc không còn ứng viên nào được sinh ra
- C. Khi confidence đạt 100%
- D. Khi đã quét DB 2 lần
**Đáp án:** B

**Câu 88.** Định lý của kỹ thuật **Partitioning** khẳng định rằng: một tập mục muốn phổ biến trên toàn bộ DB thì bắt buộc phải:
- A. Phổ biến trên tất cả các phân vùng (partitions)
- B. Phổ biến trên ít nhất một phân vùng (partition)
- C. Có mặt ở giao dịch đầu tiên
- D. Có độ dài nhỏ hơn 3
**Đáp án:** B

**Câu 89.** Độ đo chủ quan (subjective interestingness measure) dựa trên yếu tố nào?
- A. Chỉ dựa vào công thức Support và Lift
- B. Nhu cầu cụ thể của người dùng và tri thức nền của họ (tính bất ngờ, mới mẻ)
- C. Bảng phân phối $\chi^2$
- D. Kích thước bộ nhớ RAM
**Đáp án:** B

**Câu 90.** Trong FP-Growth, mục tiêu của Header Table trong FP-tree là:
- A. Lưu trữ toàn bộ giao dịch gốc
- B. Liên kết tất cả các nút có cùng tên mục (item) trên cây để duyệt nhanh các đường dẫn tiền tố
- C. Loại bỏ các mục có tần suất cao
- D. Sắp xếp lại mã giao dịch TID
**Đáp án:** B

---

## PHẦN 4: CLASSIFICATION (45 câu)

**Câu 91.** Phân lớp (Classification) khác với dự đoán số (Numeric prediction) ở điểm nào?
- A. Classification là không giám sát, Numeric prediction là có giám sát
- B. Classification dự đoán nhãn lớp rời rạc/phân loại, Numeric prediction dự đoán giá trị liên tục
- C. Classification chỉ dùng cho văn bản
- D. Hai khái niệm hoàn toàn giống nhau
**Đáp án:** B

**Câu 92.** Tập dữ liệu nào được dùng để **lựa chọn mô hình hoặc tinh chỉnh tham số** (không phải tập huấn luyện cuối cùng)?
- A. Training set
- B. Validation (development) set
- C. Unlabeled set
- D. Bootstrapped set
**Đáp án:** B

**Câu 93.** Cây quyết định (Decision Tree) được xây dựng theo chiến lược nào?
- A. Bottom-up, song song
- B. Top-down, đệ quy, chia để trị (divide-and-conquer)
- C. Lazy evaluation
- D. Gradient ascent
**Đáp án:** B

**Câu 94.** Điều kiện nào sau đây **KHÔNG** phải là điều kiện dừng phân hoạch nút trong cây quyết định?
- A. Tất cả các mẫu tại nút đều thuộc cùng một lớp
- B. Không còn thuộc tính nào để phân hoạch tiếp
- C. Không còn mẫu nào tại nút
- D. Entropy tại nút bằng 1 (tối đa với 2 lớp)
**Đáp án:** D

**Câu 95.** Khi xử lý thuộc tính liên tục trong cây quyết định bằng cách chọn điểm chia tốt nhất (best split point), nếu các giá trị đã sắp xếp là $a_1, a_2, \dots, a_n$, các điểm chia ứng viên thường là:
- A. Trung bình của hai giá trị liên tiếp $(a_i + a_{i+1}) / 2$
- B. Tích của hai giá trị liên tiếp
- C. Chỉ giá trị lớn nhất và nhỏ nhất
- D. Giá trị trung vị duy nhất
**Đáp án:** A

**Câu 96.** Ưu điểm nào sau đây **KHÔNG** phải của cây quyết định?
- A. Dễ giải thích (white box), không cần chuẩn hóa dữ liệu
- B. Xử lý được nhiều kiểu thuộc tính và chịu được dữ liệu thiếu
- C. Rất ổn định và không nhạy cảm với nhiễu (noise)
- D. Không giả định phân phối dữ liệu (non-parametric)
**Đáp án:** C *(Cây quyết định không ổn định và nhạy cảm với nhiễu)*

**Câu 97.** Entropy $H(X)$ của một biến nhị phân đạt giá trị lớn nhất (bằng 1) khi nào?
- A. $\Pr(X = 1) = 0$
- B. $\Pr(X = 1) = 1$
- C. $\Pr(X = 1) = 0.5$
- D. $\Pr(X = 1) = 0.25$
**Đáp án:** C

**Câu 98.** Nhược điểm lớn nhất của độ đo **Information Gain** (dùng trong thuật toán ID3) là gì?
- A. Thiên lệch (biased) về phía các thuộc tính có số lượng giá trị phân biệt rất lớn (ví dụ: ID)
- B. Không tính được cho dữ liệu nhị phân
- C. Chỉ chạy được trên dữ liệu liên tục
- D. Quá chậm so với neural network
**Đáp án:** A

**Câu 99.** Độ đo **Gain Ratio** (dùng trong C4.5) khắc phục nhược điểm của Information Gain bằng cách:
- A. Nhân Information Gain với Entropy
- B. Chia Information Gain cho `SplitInfo(A)` để chuẩn hóa
- C. Cộng thêm 1 vào mẫu số
- D. Bỏ qua các thuộc tính liên tục
**Đáp án:** B

**Câu 100.** Công thức Bayes cho xác suất hậu nghiệm $P(H|X)$ là:
- A. $P(H|X) = \frac{P(X|H) P(H)}{P(X)}$
- B. $P(H|X) = \frac{P(H|X) P(X)}{P(H)}$
- C. $P(H|X) = P(X|H) P(X)$
- D. $P(H|X) = P(X|H) / P(H)$
**Đáp án:** A

**Câu 101.** Giả định "ngây thơ" (naïve assumption) của bộ phân lớp Naïve Bayes là gì?
- A. Các mẫu dữ liệu hoàn toàn giống nhau
- B. Các đặc trưng (thuộc tính) độc lập có điều kiện với nhau khi biết nhãn lớp
- C. Xác suất tiên nghiệm của mọi lớp đều bằng nhau
- D. Dữ liệu luôn tuân theo phân phối chuẩn
**Đáp án:** B

**Câu 102.** Với thuộc tính liên tục $x_k$, Naïve Bayes thường ước lượng xác suất điều kiện $p(x_k|C_i)$ dựa trên phân phối nào?
- A. Phân phối đều (Uniform)
- B. Phân phối chuẩn (Gaussian) với $\mu_{C_i}$ và $\sigma_{C_i}$
- C. Phân phối Poisson
- D. Phân phối mũ
**Đáp án:** B

**Câu 103.** Trong bộ phân lớp Naïve Bayes, kỹ thuật **Laplacian correction** (cộng 1 vào mỗi tần suất) dùng để giải quyết vấn đề gì?
- A. Dữ liệu mất cân bằng
- B. Vấn đề xác suất bằng 0 (zero-probability problem) làm triệt tiêu toàn bộ tích xác suất
- C. Nhiễu trên thuộc tính liên tục
- D. Giảm số chiều dữ liệu
**Đáp án:** B

**Câu 104.** Nếu dữ liệu có 1,000 mẫu với 3 trạng thái thu nhập: `low (0)`, `medium (990)`, `high (10)`. Theo Laplacian correction, xác suất `Prob(income = low)` sẽ là:
- A. $0 / 1000$
- B. $1 / 1000$
- C. $1 / 1003$
- D. $1 / 1001$
**Đáp án:** C

**Câu 105.** Đặc điểm nào đúng khi so sánh **Lazy learner** (như k-NN) và **Eager learner** (như Decision Tree)?
- A. Lazy learner tốn nhiều thời gian huấn luyện nhưng dự đoán rất nhanh
- B. Lazy learner tốn ít thời gian huấn luyện nhưng tốn nhiều thời gian khi dự đoán mẫu mới
- C. Eager learner không xây dựng mô hình trước khi có dữ liệu test
- D. Hai loại có tốc độ huấn luyện và dự đoán giống hệt nhau
**Đáp án:** B

**Câu 106.** Trong thuật toán **k-NN**, việc chọn giá trị $k$ quá nhỏ (ví dụ $k = 1$) hoặc quá lớn sẽ dẫn đến hiện tượng gì?
- A. $k$ nhỏ: overfitting (high var, low bias); $k$ lớn: high bias, low var
- B. $k$ nhỏ: underfitting; $k$ lớn: overfitting
- C. $k$ nhỏ và lớn đều không ảnh hưởng đến biên quyết định
- D. $k$ càng lớn mô hình càng nhạy với nhiễu
**Đáp án:** A

**Câu 107.** Trong **distance-weighted k-NN**, trọng số đóng góp của mỗi hàng xóm gần nhất thường tỉ lệ với:
- A. $w = d(x_q, x_i)^2$
- B. $w = \frac{1}{d(x_q, x_i)^2}$
- C. $w = \log(d)$
- D. Hằng số bằng 1
**Đáp án:** B

**Câu 108.** **Case-Based Reasoning (CBR)** khác k-NN cơ bản ở điểm nào?
- A. CBR lưu trữ mô tả ký hiệu phức tạp (symbolic descriptions/cases) thay vì các điểm trong không gian Euclidean
- B. CBR chỉ dùng cho dữ liệu ảnh
- C. CBR là phương pháp Eager learning
- D. CBR không cần độ đo tương đồng
**Đáp án:** A

**Câu 109.** Hàm **Sigmoid** $\sigma(z) = \frac{1}{1 + e^{-z}}$ trong Logistic Regression ánh xạ miền giá trị $(-\infty, +\infty)$ vào đoạn nào?
- A. $[-1, 1]$
- B. $[0, 1]$
- C. $[0, +\infty)$
- D. $\{0, 1\}$
**Đáp án:** B

**Câu 110.** Tại sao Logistic Regression sử dụng **Gradient Descent/Ascent** để tối ưu hóa hàm Log-likelihood thay vì nghiệm đóng (closed-form solution) như Linear Regression?
- A. Vì nó nhanh hơn nghiệm đóng
- B. Vì không có nghiệm đóng cho hàm mục tiêu của Logistic Regression
- C. Vì Gradient Descent không cần tham số learning rate
- D. Vì Logistic Regression không có đạo hàm
**Đáp án:** B

**Câu 111.** Trong ma trận nhầm lẫn (Confusion Matrix) nhị phân, công thức tính **Accuracy** là:
- A. $(TP + TN) / (TP + TN + FP + FN)$
- B. $(FP + FN) / All$
- C. $TP / (TP + FP)$
- D. $TP / (TP + FN)$
**Đáp án:** A

**Câu 112.** Độ đo nào trả lời câu hỏi: *"Trong số những mẫu mà mô hình dự đoán là dương tính (Positive), bao nhiêu phần trăm thực sự là dương tính?"*
- A. Recall (Sensitivity)
- B. Precision
- C. Specificity
- D. Error rate
**Đáp án:** B *($P = \frac{TP}{TP + FP}$)*

**Câu 113.** Độ đo **Specificity** (True Negative Rate) được tính bằng công thức nào?
- A. $TP / P$
- B. $TN / N$
- C. $TP / (TP + FP)$
- D. $FP / N$
**Đáp án:** B

**Câu 114.** Cho $TP = 90$, $FN = 210$, $FP = 140$, $TN = 9560$ (tổng 10,000 mẫu). Giá trị **Accuracy** là:
- A. 96.50%
- B. 30.00%
- C. 39.13%
- D. 98.56%
**Đáp án:** A *(Vì $(90 + 9560) / 10000 = 96.50\%$)*

**Câu 115.** Với số liệu ở câu 114, giá trị **Recall** (Sensitivity) là:
- A. 39.13%
- B. 30.00%
- C. 96.50%
- D. 33.96%
**Đáp án:** B *(Vì $90 / (90 + 210) = 90/300 = 30\%$)*

**Câu 116.** Với số liệu ở câu 114, giá trị **Precision** là:
- A. 39.13%
- B. 30.00%
- C. 98.56%
- D. 33.96%
**Đáp án:** A *(Vì $90 / (90 + 140) = 90/230 \approx 39.13\%$)*

**Câu 117.** Công thức tính **$F_1$-score** (balanced F-measure) là:
- A. $(P + R) / 2$
- B. $\frac{2 \times P \times R}{P + R}$
- C. $P \times R$
- D. $\frac{P}{P + R}$
**Đáp án:** B

**Câu 118.** Tại sao **KHÔNG** nên dùng Accuracy để đánh giá mô hình trên tập dữ liệu mất cân bằng (ví dụ: 2% gian lận, 98% bình thường)?
- A. Vì Accuracy khó tính
- B. Vì mô hình đoán toàn bộ là bình thường vẫn đạt Accuracy 98% nhưng vô dụng trong việc phát hiện gian lận
- C. Vì Accuracy chỉ áp dụng cho bài toán đa lớp
- D. Vì Accuracy luôn âm
**Đáp án:** B

**Câu 119.** Trên đồ thị đường cong **ROC**, trục tung và trục hoành lần lượt biểu diễn đại lượng nào?
- A. Precision và Recall
- B. True Positive Rate (TPR) và False Positive Rate (FPR)
- C. Accuracy và Error Rate
- D. Training Error và Test Error
**Đáp án:** B

**Câu 120.** Một mô hình phân lớp ngẫu nhiên (đoán bừa) có diện tích dưới đường cong ROC (**AUC**) xấp xỉ bao nhiêu?
- A. 0.0
- B. 0.5
- C. 0.75
- D. 1.0
**Đáp án:** B

**Câu 121.** Trong phương pháp **k-fold cross-validation**, biến thể **Leave-one-out** xảy ra khi:
- A. $k = 2$
- B. $k = 10$
- C. $k = N$ (tổng số mẫu dữ liệu trong tập)
- D. $k = 1$
**Đáp án:** C

**Câu 122.** Khi độ phức tạp của mô hình (model complexity) tăng quá cao, hiện tượng gì xảy ra với lỗi huấn luyện (Training Error) và lỗi kiểm thử (Test Error)?
- A. Cả hai đều tăng
- B. Training Error tiếp tục giảm nhưng Test Error tăng trở lại (overfitting)
- C. Training Error tăng và Test Error giảm
- D. Cả hai đều bằng 0
**Đáp án:** B

**Câu 123.** Hai điều kiện quan trọng nhất để các mô hình cơ sở (base models) trong **Ensemble Methods** kết hợp hiệu quả là:
- A. Chính xác (Accurate) và Đa dạng (Diverse)
- B. Giống hệt nhau và chạy nhanh
- C. Chỉ cần độ chính xác 100%
- D. Đều phải là cây quyết định
**Đáp án:** A

**Câu 124.** Sự khác biệt cốt lõi giữa **Bagging** và **Boosting** là gì?
- A. Bagging huấn luyện các mô hình tuần tự, Boosting huấn luyện song song
- B. Bagging huấn luyện các mô hình song song trên các bootstrap sample; Boosting huấn luyện tuần tự, tăng trọng số cho các mẫu bị phân lớp sai ở bước trước
- C. Bagging chỉ dùng cho hồi quy, Boosting chỉ dùng cho phân lớp
- D. Bagging dùng trọng số mô hình theo độ chính xác, Boosting luôn dùng trọng số bằng nhau
**Đáp án:** B

**Câu 125.** Trong **AdaBoost**, công thức cập nhật trọng số bình chọn $\alpha_i$ của mô hình cơ sở $M_i$ có tỉ lệ lỗi $\epsilon_i$ là:
- A. $\alpha_i = \frac{1}{2} \ln \frac{1 - \epsilon_i}{\epsilon_i}$
- B. $\alpha_i = 1 - \epsilon_i$
- C. $\alpha_i = \epsilon_i^2$
- D. $\alpha_i = \frac{1}{\epsilon_i}$
**Đáp án:** A

**Câu 126.** **XGBoost** là một cài đặt tối ưu, mở rộng tốt của phương pháp nào?
- A. Random Forest
- B. Gradient Boosting
- C. Bagging
- D. Naïve Bayes
**Đáp án:** B

**Câu 127.** **Random Forest** tạo ra sự đa dạng giữa các cây quyết định bằng cách kết hợp hai kỹ thuật nào?
- A. Data bagging và Feature bagging
- B. Oversampling và Undersampling
- C. Boosting và PCA
- D. Entropy và Laplace smoothing
**Đáp án:** A

**Câu 128.** Với dữ liệu mất cân bằng (class-imbalanced), kỹ thuật nào thuộc nhóm xử lý ở **mức thuật toán (algorithm level)** thay vì cân bằng lại tập dữ liệu?
- A. Oversampling minority class
- B. Undersampling majority class
- C. Threshold-moving và Class weight adjusting
- D. Synthesizing new minority samples
**Đáp án:** C

**Câu 129.** Trong **Bagging**, việc lấy mẫu tạo tập $D_i$ cho mỗi mô hình được thực hiện bằng cách:
- A. Lấy mẫu không hoàn lại (without replacement)
- B. Lấy mẫu có hoàn lại (bootstrap sampling / with replacement)
- C. Chia đều dữ liệu không chồng lấn như k-fold
- D. Chỉ lấy các điểm ngoại lai
**Đáp án:** B

**Câu 130.** Trong cây quyết định, tại một nút lá (leaf node), phương pháp dự đoán nhãn lớp thông thường là gì?
- A. Lấy trung bình các đặc trưng
- B. Bầu chọn theo đa số (majority voting)
- C. Tính khoảng cách Euclidean
- D. Dùng hàm Sigmoid
**Đáp án:** B

**Câu 131.** Nhược điểm của **Random Forest** và **XGBoost** so với một cây quyết định đơn lẻ là gì?
- A. Độ chính xác kém hơn
- B. Giảm khả năng giải thích (lack of interpretability)
- C. Không thể xử lý dữ liệu bảng
- D. Bắt buộc phải chuẩn hóa dữ liệu (feature scaling)
**Đáp án:** B

**Câu 132.** Phương pháp **Binary classification** áp dụng **Holdout method** chuẩn thường chia dữ liệu theo tỷ lệ nào?
- A. 50% train, 50% test
- B. 2/3 train, 1/3 test
- C. 10% train, 90% test
- D. 100% train
**Đáp án:** B

**Câu 133.** Trong **Stratified cross-validation**, các fold được tạo sao cho:
- A. Kích thước mỗi fold khác nhau hoàn toàn
- B. Phân bố lớp (class distribution) trong mỗi fold xấp xỉ giống với dữ liệu ban đầu
- C. Các fold có chứa dữ liệu trùng lặp nhau
- D. Chỉ có dữ liệu lớp dương tính
**Đáp án:** B

**Câu 134.** Biểu diễn đường ranh giới quyết định (decision surface) tạo bởi thuật toán **1-NN** gọi là:
- A. ROC Curve
- B. Voronoi diagram
- C. Dendrogram
- D. Histogram
**Đáp án:** B

**Câu 135.** Điểm yếu chính của **Naïve Bayes** trong thực tế là gì?
- A. Rất chậm khi có nhiều dữ liệu
- B. Không thể cập nhật gia tăng (incremental)
- C. Giả định độc lập có điều kiện có thể làm giảm độ chính xác khi các thuộc tính phụ thuộc lẫn nhau mạnh
- D. Không xử lý được dữ liệu phân loại
**Đáp án:** C

---

## PHẦN 5: CLUSTER ANALYSIS (40 câu)

**Câu 136.** Hàm mục tiêu điển hình của thuật toán phân cụm **K-Means** là tối thiểu hóa đại lượng nào?
- A. Information Gain
- B. Sum of Squared Errors (SSE)
- C. Log-likelihood
- D. Entropy
**Đáp án:** B

**Câu 137.** Độ phức tạp thời gian của thuật toán K-Means là bao nhiêu (với $n$: số điểm, $K$: số cụm, $t$: số vòng lặp)?
- A. $O(n^2)$
- B. $O(t K n)$
- C. $O(n \log n)$
- D. $O(K n^2)$
**Đáp án:** B

**Câu 138.** Nhược điểm nào sau đây **KHÔNG** phải của thuật toán K-Means chuẩn?
- A. Phải chỉ định trước số cụm $K$
- B. Nhạy cảm với nhiễu và ngoại lai (outliers)
- C. Không phù hợp với các cụm có hình dạng phi lồi (non-convex)
- D. Không thể mở rộng cho dữ liệu lớn vì độ phức tạp $O(n^3)$
**Đáp án:** D *(K-Means hiệu quả, gần tuyến tính $O(tKn)$)*

**Câu 139.** Thuật toán **K-Means++** cải tiến K-Means chuẩn ở khâu nào?
- A. Cách tính khoảng cách
- B. Khởi tạo tâm cụm ban đầu xa nhau hơn theo xác suất có trọng số để tránh cục bộ kém
- C. Loại bỏ hoàn toàn nhu cầu chọn $K$
- D. Chỉ dùng cho dữ liệu chuỗi
**Đáp án:** B

**Câu 140.** Thuật toán **K-Medoids (PAM)** khắc phục nhược điểm nhạy cảm ngoại lai của K-Means bằng cách:
- A. Dùng một đối tượng thực nằm ở vị trí trung tâm nhất của cụm (medoid) làm đại diện thay vì giá trị trung bình (mean)
- B. Dùng hàm kernel phi tuyến
- C. Xóa ngẫu nhiên một nửa dữ liệu
- D. Dùng khoảng cách Cosine
**Đáp án:** A

**Câu 141.** Độ phức tạp của thuật toán **PAM** là $O(K(n-K)^2)$, không phù hợp với dữ liệu lớn. Hai thuật toán cải tiến hiệu năng của PAM là:
- A. ID3 và C4.5
- B. CLARA và CLARANS
- C. AGNES và DIANA
- D. STING và CLIQUE
**Đáp án:** B

**Câu 142.** Để phân cụm trực tiếp dữ liệu **phân loại (categorical data)**, biến thể nào của K-Means được sử dụng?
- A. K-Means++
- B. K-Medians
- C. K-Modes
- D. Kernel K-Means
**Đáp án:** C

**Câu 143.** Khi dữ liệu có hỗn hợp cả thuộc tính số và thuộc tính phân loại, người ta thường dùng phương pháp:
- A. K-Prototype
- B. K-Means chuẩn
- C. DBSCAN
- D. PCA
**Đáp án:** A

**Câu 144.** **Kernel K-Means** cho phép phát hiện các cụm không tuyến tính (non-convex) bằng cách:
- A. Chiếu dữ liệu sang không gian đặc trưng chiều cao thông qua hàm kernel rồi thực hiện K-Means
- B. Tăng số cụm $K$ lên rất lớn
- C. Sử dụng khoảng cách Manhattan
- D. Giảm chiều dữ liệu bằng Boxplot
**Đáp án:** A

**Câu 145.** Kết quả của phân cụm phân cấp (Hierarchical clustering) thường được trực quan hóa bằng biểu đồ cây nào?
- A. Scatter plot
- B. Dendrogram
- C. ROC curve
- D. Boxplot
**Đáp án:** B

**Câu 146.** **AGNES** và **DIANA** lần lượt là các thuật toán phân cụm phân cấp theo hướng nào?
- A. Top-down (Divisive) và Bottom-up (Agglomerative)
- B. Bottom-up (Agglomerative) và Top-down (Divisive)
- C. Cả hai đều là Bottom-up
- D. Cả hai đều là Density-based
**Đáp án:** B

**Câu 147.** Trong phân cụm phân cấp gộp (Agglomerative), phương pháp **Single link** (nearest neighbor) tính khoảng cách giữa 2 cụm bằng:
- A. Khoảng cách giữa 2 điểm gần nhất thuộc 2 cụm
- B. Khoảng cách giữa 2 điểm xa nhất thuộc 2 cụm
- C. Khoảng cách trung bình giữa mọi cặp điểm
- D. Khoảng cách giữa 2 tâm cụm
**Đáp án:** A

**Câu 148.** Phương pháp nào có khả năng tìm được các cụm không có hình elip (non-elliptical) nhưng dễ bị nhạy cảm với nhiễu?
- A. Complete link
- B. Single link
- C. Centroid link
- D. Ward's criterion
**Đáp án:** B

**Câu 149.** **Complete link** có xu hướng tạo ra các cụm có đặc điểm gì?
- A. Kéo dài thành chuỗi
- B. Gọn gàng, chặt chẽ (compact shaped clusters)
- C. Không bao giờ dừng lại
- D. Hoàn toàn miễn nhiễm với outlier
**Đáp án:** B

**Câu 150.** Nhược điểm lớn chung của AGNES và DIANA cơ bản là gì?
- A. Không thể hoàn tác (undo) các quyết định gộp/tách đã thực hiện và độ phức tạp ít nhất $O(n^2)$
- B. Bắt buộc phải chọn $K$ từ đầu
- C. Không tạo được dendrogram
- D. Không dùng được khoảng cách Euclidean
**Đáp án:** A

**Câu 151.** Trong thuật toán **BIRCH**, một cụm được tóm tắt bởi vector **Clustering Feature (CF)** gồm 3 thành phần nào?
- A. `<min, max, mean>`
- B. `<n, LS, SS>` (số điểm, tổng tuyến tính, tổng bình phương)
- C. `<Q1, Q2, Q3>`
- D. `<Eps, MinPts, Core>`
**Đáp án:** B

**Câu 152.** Tính chất nào giúp vector CF của BIRCH cực kỳ hiệu quả khi gộp 2 cụm $C_1$ và $C_2$?
- A. Tính cộng được (additivity): $CF_1 + CF_2 = \langle n_1+n_2, LS_1+LS_2, SS_1+SS_2 \rangle$
- B. Tính nhân được
- C. Không thay đổi khi thêm điểm mới
- D. Chỉ phụ thuộc vào tâm cụm
**Đáp án:** A

**Câu 153.** Hạn chế của **BIRCH** là gì?
- A. Không mở rộng được cho dữ liệu lớn
- B. Các cụm tạo thành có xu hướng hình cầu (spherical) do dùng bán kính/đường kính
- C. Không hỗ trợ cập nhật gia tăng
- D. Không xây dựng được cây cân bằng
**Đáp án:** B

**Câu 154.** Thuật toán **DBSCAN** dựa trên hai tham số đầu vào nào?
- A. $K$ và $t$
- B. `Eps` ($\epsilon$) và `MinPts`
- C. $B$ và $L$
- D. Learning rate và Epoch
**Đáp án:** B

**Câu 155.** Trong DBSCAN, một điểm $q$ được gọi là **Core point** (điểm lõi) nếu:
- A. Nó nằm trong lân cận `Eps` của một điểm biên
- B. Số lượng điểm trong lân cận `Eps` của nó $\ge$ `MinPts`
- C. Nó không thuộc cụm nào
- D. Nó nằm xa nhất so với tâm cụm
**Đáp án:** B

**Câu 156.** Trong DBSCAN, điểm nằm trong cụm nhưng lân cận `Eps` của nó không đủ dày (ít hơn `MinPts`) được gọi là:
- A. Core point
- B. Border point (điểm biên)
- C. Noise / Outlier
- D. Medoid
**Đáp án:** B

**Câu 157.** Nếu sử dụng chỉ mục không gian (spatial index), độ phức tạp tính toán của DBSCAN là:
- A. $O(n)$
- B. $O(n \log n)$
- C. $O(n^2)$
- D. $O(n^3)$
**Đáp án:** B

**Câu 158.** Ưu điểm lớn nhất của **DBSCAN** so với K-Means là gì?
- A. Không cần tham số nào
- B. Khám phá được các cụm có hình dạng bất kỳ (arbitrary shape) và xử lý tốt nhiễu/ngoại lai
- C. Luôn chạy nhanh hơn K-Means
- D. Chỉ tìm cụm hình cầu
**Đáp án:** B

**Câu 159.** Thuật toán **OPTICS** ra đời nhằm khắc phục nhược điểm nào của DBSCAN?
- A. Tốc độ chậm
- B. Độ nhạy cảm với việc thiết lập tham số (`Eps`, `MinPts`) khi dữ liệu có mật độ khác nhau
- C. Không tìm được nhiễu
- D. Chỉ dùng cho dữ liệu 1 chiều
**Đáp án:** B

**Câu 160.** Trên biểu đồ `Reachability plot` của OPTICS, các cụm (clusters) tương ứng với hình ảnh nào?
- A. Các đỉnh nhọn cao nhất
- B. Các thung lũng (valleys) – thung lũng càng sâu, cụm càng dày đặc
- C. Các đường nằm ngang tại giá trị undefined
- D. Trục hoành
**Đáp án:** B

**Câu 161.** Độ phức tạp xử lý truy vấn của phương pháp lưới **STING** là $O(K)$, trong đó $K$ là:
- A. Tổng số điểm dữ liệu trong DB
- B. Số ô lưới (grid cells) ở mức thấp nhất ($K \ll N$)
- C. Số thuộc tính
- D. Số vòng lặp
**Đáp án:** B

**Câu 162.** Thuật toán **CLIQUE** là sự kết hợp giữa:
- A. Phân cụm dựa trên lưới (grid-based), mật độ (density-based) và không gian con (subspace) dùng nguyên lý Apriori
- B. K-Means và Naïve Bayes
- C. Decision Tree và Random Forest
- D. PCA và Regression
**Đáp án:** A

**Câu 163.** **Hopkins Statistic** và **Spatial Histogram** được dùng để giải quyết bài toán đánh giá nào?
- A. Chọn số cụm $K$
- B. Đánh giá xu hướng phân cụm (Clustering tendency / clusterability)
- C. Đánh giá độ tinh khiết của cụm
- D. Tính khoảng cách giữa 2 cụm
**Đáp án:** B

**Câu 164.** Phương pháp thực nghiệm nhanh (rule of thumb) để ước lượng số cụm $k$ cho tập $n$ điểm dữ liệu là:
- A. $k \approx \sqrt{n/2}$
- B. $k \approx n/2$
- C. $k \approx \log(n)$
- D. $k \approx n^2$
**Đáp án:** A

**Câu 165.** Trong phương pháp **Elbow method**, ta chọn số cụm $K$ tại vị trí nào trên đồ thị tổng phương sai nội cụm (SSE)?
- A. Điểm cao nhất
- B. Điểm thấp nhất (khi $K = n$)
- C. Điểm uốn / khuỷu tay (turning point), nơi việc tăng thêm $K$ chỉ làm giảm SSE không đáng kể
- D. Tại $K = 1$
**Đáp án:** C

**Câu 166.** Sự khác biệt cơ bản giữa phương pháp đánh giá **Extrinsic** (ngoại lai/có giám sát) và **Intrinsic** (nội tại/không giám sát) là:
- A. Extrinsic sử dụng ground truth (nhãn chuẩn của chuyên gia), còn Intrinsic không có ground truth
- B. Intrinsic sử dụng ground truth, Extrinsic thì không
- C. Extrinsic chỉ dùng cho K-Means
- D. Intrinsic chỉ dùng cho DBSCAN
**Đáp án:** A

**Câu 167.** Độ đo nào sau đây thuộc nhóm **Extrinsic** (dùng ground truth)?
- A. Silhouette Coefficient
- B. Dunn Index
- C. Purity và Normalized Mutual Information (NMI)
- D. Radius và Diameter
**Đáp án:** C

**Câu 168.** Miền giá trị của **Normalized Mutual Information (NMI)** là:
- A. $[-1, 1]$
- B. $[0, 1]$ (càng gần 1 càng tốt)
- C. $[0, +\infty)$
- D. $[-1, 0]$
**Đáp án:** B

**Câu 169.** Trong **Dunn Index** ($DI = \frac{\delta}{\Delta}$), $\delta$ và $\Delta$ lần lượt là:
- A. Khoảng cách nhỏ nhất giữa 2 cụm khác nhau và khoảng cách lớn nhất trong cùng 1 cụm
- B. Khoảng cách lớn nhất giữa 2 cụm và nhỏ nhất trong cùng 1 cụm
- C. Trung bình khoảng cách nội cụm và ngoại cụm
- D. Entropy và Purity
**Đáp án:** A

**Câu 170.** Giá trị **Silhouette Coefficient** $s(o)$ nằm trong khoảng nào và giá trị nào là tốt nhất?
- A. $[0, 1]$, gần 0 là tốt nhất
- B. $[-1, 1]$, gần 1 là tốt nhất (cụm gọn và tách biệt rõ)
- C. $[-1, 1]$, gần -1 là tốt nhất
- D. $[0, +\infty)$, càng lớn càng tốt
**Đáp án:** B

**Câu 171.** Nếu **Silhouette Coefficient** $s(o)$ bị âm ($b(o) < a(o)$), điều đó có nghĩa là:
- A. Điểm $o$ nằm đúng tâm cụm
- B. Điểm $o$ gần các điểm thuộc cụm khác hơn là các điểm trong cùng cụm của nó (phân cụm kém)
- C. Phân cụm hoàn hảo
- D. Điểm $o$ là điểm biên lý tưởng
**Đáp án:** B

**Câu 172.** Quan hệ `density-reachable` trong DBSCAN có tính chất gì?
- A. Luôn đối xứng
- B. Không nhất thiết đối xứng (ví dụ từ core point đến border point thì được, chiều ngược lại thì không)
- C. Chỉ áp dụng cho outlier
- D. Giống hệt `density-connected`
**Đáp án:** B

**Câu 173.** Tiêu chí **Ward's criterion** trong phân cụm phân cấp gộp 2 cụm nhằm mục tiêu:
- A. Tối thiểu hóa sự gia tăng của SSE (tổng bình phương sai số)
- B. Tối đa hóa khoảng cách giữa 2 điểm xa nhất
- C. Giảm số điểm dữ liệu về 0
- D. Chọn điểm đầu tiên ngẫu nhiên
**Đáp án:** A

**Câu 174.** Trong 4 tiêu chí đánh giá ngoại lai (Extrinsic criteria), tiêu chí nào nói rằng *"đặt một đối tượng lạ vào cụm tạp (rag bag/other) sẽ bị phạt ít hơn đặt vào một cụm tinh khiết"*?
- A. Cluster homogeneity
- B. Cluster completeness
- C. Rag bag better than alien
- D. Small cluster preservation
**Đáp án:** C

**Câu 175.** Với 11 đối tượng, nếu tổng số lượng phần tử đúng lớn nhất khớp giữa các cụm với ground truth là 11, giá trị **Purity** bằng:
- A. 0.5
- B. 1.0
- C. 0.0
- D. 0.8
**Đáp án:** B

---

## PHẦN 6: OUTLIER DETECTION (25 câu)

**Câu 176.** Nhiệt độ hôm nay là $86^\circ F$ (~$30^\circ C$): nó là bình thường vào mùa hè nhưng là ngoại lai vào mùa đông ở Toronto. Đây là loại outlier nào?
- A. Global outlier
- B. Contextual (conditional) outlier
- C. Collective outlier
- D. Noise
**Đáp án:** B

**Câu 177.** Trong một ngày bình thường có 1 sinh viên nghỉ ốm là bình thường, nhưng nếu 10% sinh viên cùng nghỉ ốm trong 1 ngày thì đó là dấu hiệu của:
- A. Global outlier
- B. Contextual outlier
- C. Collective outlier (ngoại lai tập thể)
- D. Cluster center
**Đáp án:** C

**Câu 178.** Trong phát hiện ngoại lai theo ngữ cảnh (Contextual outlier detection), các thuộc tính `date` và `location` thuộc nhóm:
- A. Behavioral attributes
- B. Contextual attributes
- C. Class attributes
- D. Binary attributes
**Đáp án:** B

**Câu 179.** Khác biệt chính giữa **Outlier detection** và **Novelty detection** là:
- A. Trong novelty detection, khi các chủ đề mới được xác nhận, chúng sẽ được đưa vào mô hình hành vi bình thường để các mẫu sau không bị xem là outlier nữa
- B. Novelty detection chỉ dùng cho dữ liệu ảnh
- C. Outlier detection luôn cần nhãn (supervised)
- D. Không có sự khác biệt nào
**Đáp án:** A

**Câu 180.** Phương pháp thống kê **tham số (parametric)** giả định rằng:
- A. Dữ liệu bình thường được sinh bởi một phân phối xác suất có hữu hạn tham số $\Theta$ (như Gaussian)
- B. Không có giả định nào về phân phối dữ liệu
- C. Chỉ dùng Histogram
- D. Chỉ dùng mật độ cục bộ
**Đáp án:** A

**Câu 181.** Phép kiểm định **Grubb's test** dùng để phát hiện ngoại lai đơn biến dựa trên:
- A. Z-score so sánh với phân phối $t$
- B. Khoảng cách Euclidean giữa các cụm
- C. Entropy
- D. Hệ số Jaccard
**Đáp án:** A

**Câu 182.** Để phát hiện ngoại lai đa biến bằng phương pháp thống kê biến đổi về đơn biến, khoảng cách nào tính đến ma trận hiệp phương sai $S$?
- A. Manhattan distance
- B. Mahalanobis distance
- C. Hamming distance
- D. Cosine distance
**Đáp án:** B

**Câu 183.** **Histogram** và **Kernel Density Estimation (KDE)** thuộc nhóm phương pháp thống kê nào?
- A. Tham số (parametric)
- B. Phi tham số (nonparametric)
- C. Dựa trên tái tạo (reconstruction-based)
- D. Dựa trên phân lớp
**Đáp án:** B

**Câu 184.** Một đối tượng $o$ là **DB($r, \pi$)-outlier** nếu:
- A. Phần trăm các điểm nằm trong bán kính $r$ quanh $o$ nhỏ hơn hoặc bằng ngưỡng $\pi$
- B. Có đúng $k$ hàng xóm gần nhất
- C. Điểm $o$ nằm gần tâm cụm nhất
- D. Có giá trị $LOF = 1$
**Đáp án:** A

**Câu 185.** Trong thuật toán **LOF (Local Outlier Factor)**, một điểm nằm sâu bên trong một cụm có mật độ đồng nhất sẽ có giá trị $LOF(o)$ xấp xỉ:
- A. 0
- B. 1
- C. 10
- D. -1
**Đáp án:** B

**Câu 186.** Trong LOF, **reachability distance** từ $o'$ đến $o$ được định nghĩa là:
- A. $\min\{dist_k(o), dist(o, o')\}$
- B. $\max\{dist_k(o), dist(o, o')\}$
- C. $dist(o, o')^2$
- D. $|dist_k(o) - dist(o, o')|$
**Đáp án:** B

**Câu 187.** Phát hiện ngoại lai dựa trên **tái tạo (Reconstruction-based)** như SVD (Matrix Factorization) gắn cờ một mẫu là outlier khi:
- A. Sai số tái tạo (reconstruction error) của mẫu đó rất thấp
- B. Sai số tái tạo (reconstruction error) của mẫu đó cao
- C. Mẫu đó có ít thuộc tính
- D. Mẫu đó nằm trong cụm lớn nhất
**Đáp án:** B

**Câu 188.** Đối với dữ liệu **phân loại (categorical)** trong phương pháp nén dựa trên mẫu (pattern-based compression), đại lượng nào dùng làm chỉ số ngoại lai (outlierness)?
- A. Độ dài mã hóa (encoding length) – càng dài càng dễ là outlier
- B. Số lượng chữ cái
- C. Khoảng cách Euclidean
- D. Z-score
**Đáp án:** A

**Câu 189.** Phát hiện ngoại lai dựa trên **phân cụm (clustering-based)** coi một điểm là outlier trong 3 trường hợp: không thuộc cụm nào, cách xa cụm gần nhất, hoặc:
- A. Thuộc về cụm lớn nhất
- B. Thuộc về một cụm nhỏ hoặc thưa thớt (small or sparse cluster)
- C. Nằm đúng tại tâm cụm
- D. Có khoảng cách bằng 0 với một điểm khác
**Đáp án:** B

**Câu 190.** Khi áp dụng bài toán phân lớp cho phát hiện ngoại lai, mô hình nào thường được dùng do dữ liệu bình thường áp đảo hoàn toàn dữ liệu ngoại lai?
- A. One-class model (học mô tả chỉ riêng lớp bình thường)
- B. k-NN với $k=100$
- C. Linear Regression
- D. Naïve Bayes cân bằng
**Đáp án:** A

**Câu 191.** Khó khăn lớn nhất của phát hiện ngoại lai trong **dữ liệu chiều cao (high-dimensional data)** là:
- A. Thiếu số lượng mẫu
- B. Sự thưa thớt dữ liệu (data sparsity) và khoảng cách bị nhiễu chi phối
- C. Quá dễ để trực quan hóa
- D. Không có công cụ tính toán nào
**Đáp án:** B

**Câu 192.** Phương pháp **Grid-Based Subspace Outlier Detection** tính hệ số thưa thớt (sparsity coefficient) $S(C)$ của một ô $C$ trong không gian con. Nếu $S(C) < 0$, điều đó có nghĩa là:
- A. Ô $C$ chứa ít đối tượng hơn kỳ vọng (vùng thưa thớt, khả năng cao chứa outlier)
- B. Ô $C$ chứa nhiều đối tượng hơn kỳ vọng
- C. Ô $C$ hoàn toàn bình thường
- D. Không thể xác định
**Đáp án:** A

**Câu 193.** Trong **Outlier Detection Ensemble**, hai cách tổng hợp điểm ngoại lai phổ biến từ $K$ mô hình cơ sở (base detectors) là:
- A. Mean aggregation và Max aggregation (sau khi đã chuẩn hóa điểm)
- B. Sum và Product
- C. Entropy và Lift
- D. Majority voting không cần chuẩn hóa
**Đáp án:** A

**Câu 194.** Phương pháp **ABOD (Angle-Based Outlier Detection)** hiệu quả cho dữ liệu chiều cao vì nó dựa trên:
- A. Khoảng cách Euclidean tuyệt đối
- B. Phương sai của các góc (variance of angles) giữa các cặp vector từ điểm đó đến các điểm khác (điểm càng xa cụm, phương sai góc càng nhỏ)
- C. Chiều dài của vector
- D. Phân phối chuẩn 1 chiều
**Đáp án:** B

**Câu 195.** Trong ABOD, một điểm được nghi ngờ là **outlier** khi giá trị $ABOF(o)$ của nó như thế nào?
- A. Càng lớn càng dễ là outlier
- B. Càng nhỏ càng dễ là outlier
- C. Bằng đúng 1
- D. Bằng 0.5
**Đáp án:** B

**Câu 196.** Khi dùng **Autoencoder** làm bước tiền xử lý phát hiện ngoại lai dữ liệu chiều cao, thành phần nào tạo ra vector nhúng (embedding) chiều thấp?
- A. Đầu ra của bộ mã hóa (Encoder)
- B. Đầu vào của Decoder
- C. Hàm loss
- D. Trọng số lớp cuối cùng
**Đáp án:** A

**Câu 197.** Trong khai phá ngoại lai tập thể (collective outlier) trên **dữ liệu đồ thị (graph data)**, các đồ thị con (subgraphs) nào thường bị coi là outlier?
- A. Đồ thị con nhỏ nhưng tần suất rất thấp, hoặc đồ thị con lớn nhưng tần suất cao bất ngờ
- B. Đồ thị con có đúng 2 đỉnh
- C. Đồ thị con liên thông
- D. Toàn bộ đồ thị gốc
**Đáp án:** A

**Câu 198.** Phương pháp **HilOut** phát hiện ngoại lai trong không gian chiều cao sử dụng:
- A. Thứ hạng (ranks) của khoảng cách thay vì khoảng cách tuyệt đối
- B. Khoảng cách Chebyshev
- C. Hàm Sigmoid
- D. Hệ số Kulc
**Đáp án:** A

**Câu 199.** Phát hiện ngoại lai khác với **Phân cụm (Clustering)** về mặt mục đích như thế nào?
- A. Clustering tìm các mẫu số đông (majority patterns), còn Outlier detection tìm các trường hợp ngoại lệ khác biệt hoàn toàn với số đông
- B. Clustering chỉ dùng dữ liệu văn bản
- C. Outlier detection luôn chạy nhanh hơn Clustering
- D. Cả hai có mục đích giống hệt nhau
**Đáp án:** A

**Câu 200.** Phát biểu nào sau đây đúng về **Noise** so với **Outlier**?
- A. Noise là sai số/phương sai ngẫu nhiên không thú vị, trong khi Outlier được nghi ngờ sinh ra bởi một cơ chế khác và rất đáng quan tâm trong phân tích
- B. Noise luôn có giá trị lớn hơn Outlier
- C. Outlier chỉ xuất hiện trong dữ liệu thiếu
- D. Hai khái niệm này hoàn toàn đồng nhất
**Đáp án:** A