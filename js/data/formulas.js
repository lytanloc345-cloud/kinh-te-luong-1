window.KTL = window.KTL || {};

window.KTL.FORMULAS = [
  // CHƯƠNG 1
  {
    id: "f1-1",
    chapter: 1,
    name: "Mô hình kinh tế lượng tổng quát",
    source: "Slide chính (Wooldridge 1.2)",
    expression: "$$y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\dots + \\beta_k x_k + u$$",
    symbols: [
      "$y$: Biến phụ thuộc (biến được giải thích).",
      "$x_1, \\dots, x_k$: Các biến độc lập (biến giải thích).",
      "$\\beta_0$: Hệ số chặn; $\\beta_1, \\dots, \\beta_k$: Các hệ số góc tổng thể chưa biết.",
      "$u$: Sai số ngẫu nhiên (nhiễu) đại diện cho mọi yếu tố không quan sát được tác động đến $y$."
    ],
    condition: "Dạng hàm phải được định rõ (tuyến tính theo tham số); dùng cho dữ liệu quan sát thực tế.",
    meaning: "Chuyển hóa mô hình kinh tế lý thuyết thành phương trình có thể ước lượng và kiểm định bằng dữ liệu thực nghiệm; phần lớn kinh tế lượng xoay quanh cách xử lý sai số $u$.",
    example: "Mô hình đào tạo nghề (VD 1.2): $\\text{wage} = \\beta_0 + \\beta_1 \\text{educ} + \\beta_2 \\text{exper} + \\beta_3 \\text{training} + u$, trong đó $u$ chứa năng lực bẩm sinh, chất lượng giáo dục, nền tảng gia đình...",
    mistakes: "Quên thành phần sai số $u$ khi viết mô hình kinh tế lượng (nhầm sang mô hình toán học thuần túy)."
  },
  {
    id: "f1-2",
    chapter: 1,
    name: "Giả thuyết kỳ vọng của lãi suất dài hạn",
    source: "Slide chính (Wooldridge VD 1.7)",
    expression: "$$(1 + r_{lt})^n = (1 + r^e_{\\text{year } 1})(1 + r^e_{\\text{year } 2})\\cdots(1 + r^e_{\\text{year } n})$$",
    symbols: [
      "$r_{lt}$: Lãi suất dài hạn kỳ hạn $n$ năm.",
      "$r^e_{\\text{year } t}$: Lãi suất ngắn hạn kỳ vọng ở năm thứ $t$."
    ],
    condition: "Áp dụng trong kiểm định dự đoán của lý thuyết tài chính mà không nhất thiết phát biểu dưới dạng nhân quả.",
    meaning: "Lãi suất dài hạn bằng kỳ vọng của lãi kép ngắn hạn. Cho thấy kinh tế lượng không chỉ kiểm định quan hệ nhân quả mà còn kiểm định các dự đoán lý thuyết kinh tế.",
    example: "Lãi suất trái phiếu kỳ hạn 3 tháng nên bằng lãi suất kỳ vọng 3 tháng đầu tiên của trái phiếu kỳ hạn 6 tháng.",
    mistakes: "Cho rằng mọi mô hình kinh tế lượng đều phải có quan hệ nhân quả trực tiếp."
  },

  // CHƯƠNG 2
  {
    id: "f2-1",
    chapter: 2,
    name: "Hàm hồi quy tổng thể (PRF) & Hàm hồi quy mẫu (SRF)",
    source: "Slide chính (Wooldridge 2.1–2.2 & NEU 1.1)",
    expression: "$$\\text{PRF: } E(y \\mid x) = \\beta_0 + \\beta_1 x \\qquad | \\qquad \\text{SRF: } \\hat{y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i$$",
    symbols: [
      "$E(y \\mid x)$: Giá trị trung bình (kỳ vọng có điều kiện) của $y$ ứng với mức $x$ cho trước trong tổng thể.",
      "$\\hat{y}_i$: Giá trị ước lượng (fitted value) hay giá trị dự đoán từ mẫu.",
      "$\\beta_0, \\beta_1$: Tham số tổng thể (cố định nhưng không biết); $\\hat{\\beta}_0, \\hat{\\beta}_1$: Ước lượng mẫu (thay đổi theo từng mẫu)."
    ],
    condition: "PRF suy ra từ $y = \\beta_0 + \\beta_1 x + u$ khi thỏa điều kiện kỳ vọng có điều kiện bằng 0: $E(u \\mid x) = 0$.",
    meaning: "PRF là đường trung bình đúng duy nhất trong tổng thể (không biết); SRF là đường ước lượng từ mẫu dữ liệu dùng để xấp xỉ PRF.",
    example: "Từ mẫu 209 CEO, ước lượng được SRF: $\\widehat{\\text{salary}} = 963.191 + 18.501 \\cdot \\text{roe}$.",
    mistakes: "Viết dấu mũ cho tham số tổng thể hoặc viết thêm $+ u$ vào cuối phương trình SRF (phải viết $y_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i + \\hat{u}_i$, còn $\\hat{y}_i$ không có $\\hat{u}_i$)."
  },
  {
    id: "f2-2",
    chapter: 2,
    name: "Phần dư OLS và mục tiêu cực tiểu hóa SSR",
    source: "Slide chính (Wooldridge 2.21–2.22)",
    expression: "$$\\hat{u}_i = y_i - \\hat{y}_i = y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i \\quad ; \\quad \\min_{\\hat{\\beta}_0, \\hat{\\beta}_1} \\sum_{i=1}^n \\hat{u}_i^2$$",
    symbols: [
      "$\\hat{u}_i$ (NEU ký hiệu $e_i$): Phần dư (residual) tại quan sát thứ $i$.",
      "$y_i$: Giá trị thực tế quan sát được; $\\hat{y}_i$: Giá trị dự đoán trên đường SRF.",
      "$SSR = \\sum \\hat{u}_i^2$: Tổng bình phương phần dư."
    ],
    condition: "Áp dụng cho ước lượng Bình phương nhỏ nhất thông thường (OLS).",
    meaning: "OLS chọn đường thẳng sao cho tổng bình phương khoảng cách thẳng đứng từ các điểm dữ liệu tới đường hồi quy là nhỏ nhất.",
    example: "Nếu $y_{12} = 933$ và $\\hat{y}_{12} = 1459.023$ thì $\\hat{u}_{12} = 933 - 1459.023 = -526.023$ (thực tế thấp hơn dự đoán 526.023 ngàn USD).",
    mistakes: "Nhầm phần dư $\\hat{u}_i = y_i - \\hat{y}_i$ với sai số ngẫu nhiên $u_i = y_i - \\beta_0 - \\beta_1 x_i$, hoặc nhầm OLS cực tiểu hóa $SSE$ hay $R^2$."
  },
  {
    id: "f2-3",
    chapter: 2,
    name: "Công thức ước lượng OLS (Hồi quy đơn)",
    source: "Slide chính (Wooldridge 2.17 & 2.19; NEU 1.2)",
    expression: "$$\\hat{\\beta}_1 = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^n (x_i - \\bar{x})^2} \\quad ; \\quad \\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$$",
    symbols: [
      "$\\bar{x} = \\frac{1}{n}\\sum x_i$, $\\bar{y} = \\frac{1}{n}\\sum y_i$: Trung bình mẫu của $x$ và $y$.",
      "$\\sum(x_i - \\bar{x})^2 = SST_x$: Tổng bình phương độ lệch của $x$ quanh trung bình mẫu."
    ],
    condition: "Bắt buộc $\\sum_{i=1}^n (x_i - \\bar{x})^2 > 0$ (giả thiết SLR.3: biến $x$ phải có sự biến thiên trong mẫu).",
    meaning: "$\\hat{\\beta}_1$ đo lượng thay đổi dự đoán của $y$ khi $x$ tăng 1 đơn vị; $\\hat{\\beta}_0$ là giá trị dự đoán của $y$ khi $x = 0$ (đảm bảo đường SRF đi qua điểm $(\\bar{x}, \\bar{y})$).",
    example: "NEU VD 1.1 ($n=5$): $\\bar{X}=2.4, \\bar{Y}=6.2, \\sum x_i y_i = 8.6, \\sum x_i^2 = 5.2 \\Rightarrow \\hat{\\beta}_2 = 8.6/5.2 \\approx 1.654;\\; \\hat{\\beta}_1 = 6.2 - 1.654(2.4) \\approx 2.231$.",
    mistakes: "Tính $\\hat{\\beta}_0$ trước $\\hat{\\beta}_1$, hoặc lấy nhầm mẫu số là $\\sum(y_i - \\bar{y})^2$ thay vì $\\sum(x_i - \\bar{x})^2$."
  },
  {
    id: "f2-4",
    chapter: 2,
    name: "Các tính chất đại số của OLS trên mẫu bất kỳ",
    source: "Slide chính (Wooldridge 2.30–2.31)",
    expression: "$$\\sum_{i=1}^n \\hat{u}_i = 0 \\; (\\bar{\\hat{u}} = 0) \\quad ; \\quad \\sum_{i=1}^n x_i \\hat{u}_i = 0 \\quad ; \\quad \\bar{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 \\bar{x}$$",
    symbols: [
      "$\\bar{\\hat{u}}$: Trung bình mẫu của phần dư.",
      "$(\\bar{x}, \\bar{y})$: Điểm trung bình mẫu của cặp biến $(x, y)$."
    ],
    condition: "Luôn đúng một cách đại số với MỌI mẫu dữ liệu miễn là mô hình có hệ số chặn $\\hat{\\beta}_0$ và được ước lượng bằng OLS.",
    meaning: "Tổng (và trung bình) phần dư luôn bằng 0; hiệp phương sai mẫu giữa $x$ và $\\hat{u}$ bằng 0; điểm trung bình $(\\bar{x}, \\bar{y})$ luôn nằm trên đường SRF.",
    example: "Trong bảng VD 1.1 NEU: $\\sum e_i = 0.12 + 0.46 - 0.54 - 0.19 + 0.15 = 0$ và $\\overline{\\hat{Y}} = \\bar{Y} = 6.2$.",
    mistakes: "Nhầm rằng $\\sum \\hat{u}_i = 0$ chỉ đúng khi có giả thiết $E(u|x)=0$, hoặc áp dụng cho hồi quy qua gốc tọa độ (khi không có hệ số chặn thì $\\sum \\hat{u}_i$ không nhất thiết bằng 0)."
  },
  {
    id: "f2-5",
    chapter: 2,
    name: "Phân rã tổng bình phương & Hệ số xác định R²",
    source: "Slide chính (Wooldridge 2.33–2.38 & NEU 1.4)",
    expression: "$$SST = SSE + SSR \\quad ; \\quad R^2 = \\frac{SSE}{SST} = 1 - \\frac{SSR}{SST} = (r_{y, \\hat{y}})^2$$",
    symbols: [
      "$SST = \\sum(y_i - \\bar{y})^2$ (NEU: $TSS$): Tổng bình phương toàn phần.",
      "$SSE = \\sum(\\hat{y}_i - \\bar{y})^2$ (NEU: $ESS$): Tổng bình phương được giải thích bởi hồi quy.",
      "$SSR = \\sum \\hat{u}_i^2$ (NEU: $RSS$): Tổng bình phương phần dư (không được giải thích)."
    ],
    condition: "Mô hình PHẢI có hệ số chặn thì mới có $SST = SSE + SSR$ và $0 \\le R^2 \\le 1$.",
    meaning: "$R^2 \\times 100\\%$ cho biết tỷ lệ phần trăm biến thiên của biến phụ thuộc $y$ trong mẫu được giải thích bởi biến độc lập $x$ (hay mô hình). Trong hồi quy đơn, $R^2 = 0 \\Leftrightarrow \\hat{\\beta}_1 = 0$.",
    example: "NEU VD 1.1: $TSS = 14.8, RSS = 0.577 \\Rightarrow ESS = 14.223 \\Rightarrow R^2 = 14.223 / 14.8 = 0.961$ (96.1% biến thiên thu nhập được giải thích bởi kinh nghiệm).",
    mistakes: "1) Nhầm ký hiệu SSR/SSE giữa Wooldridge và NEU. 2) Nghĩ $R^2$ cao nghĩa là có quan hệ nhân quả (cảnh báo VD lượng mưa & năng suất lúa)."
  },
  {
    id: "f2-6",
    chapter: 2,
    name: "Quy tắc đổi đơn vị tính của biến",
    source: "Slide chính (Wooldridge 2.4 / UEH Slide 23–24 & NEU 1.6)",
    expression: "$$y^* = k_0 y,\\; x^* = k_1 x \\;\\Longrightarrow\\; \\hat{\\beta}_0^* = k_0 \\hat{\\beta}_0,\\quad \\hat{\\beta}_1^* = \\frac{k_0}{k_1}\\hat{\\beta}_1,\\quad R^{2*} = R^2$$",
    symbols: [
      "$k_0$: Hệ số nhân giá trị của $y$ (VD: đổi từ tấn sang kg thì $k_0 = 1000$).",
      "$k_1$: Hệ số nhân giá trị của $x$ (VD: đổi từ trăm ngàn sang triệu thì $k_1 = 0.1$)."
    ],
    condition: "Áp dụng cho mô hình tuyến tính khi đổi đơn vị đo theo tỷ lệ nhân (scale).",
    meaning: "Đổi đơn vị đo làm hệ số và sai số chuẩn co giãn theo đúng tỷ lệ $k_0$ và $k_0/k_1$, nhưng KHÔNG làm thay đổi $R^2$, thống kê $t$, $F$ hay $p$-value.",
    example: "Nếu $\\hat{y} = 2 + 0.007x$ với $k_0 = 1000, k_1 = 0.1$ thì $\\hat{y}^* = 2000 + \\frac{1000}{0.1}(0.007)x^* = 2000 + 70x^*$.",
    mistakes: "Nhầm chiều tăng/giảm đơn vị: đơn vị đo GIẢM $m$ lần (tấn → kg) nghĩa là giá trị số TĂNG $m$ lần ($k_0 = 1000$)."
  },
  {
    id: "f2-7",
    chapter: 2,
    name: "4 dạng hàm liên quan đến Logarit (Biên tế & Co giãn)",
    source: "Slide chính (Wooldridge Bảng 2.3 & NEU 2.4)",
    expression: "$$\\begin{aligned} \\text{Lin-Lin: } & y = \\beta_0 + \\beta_1 x \\Rightarrow \\Delta y = \\beta_1 \\Delta x \\\\ \\text{Lin-Log: } & y = \\beta_0 + \\beta_1 \\ln(x) \\Rightarrow \\Delta y \\approx (\\beta_1 / 100)\\%\\Delta x \\\\ \\text{Log-Lin: } & \\ln(y) = \\beta_0 + \\beta_1 x \\Rightarrow \\%\\Delta y \\approx (100\\beta_1)\\Delta x \\\\ \\text{Log-Log: } & \\ln(y) = \\beta_0 + \\beta_1 \\ln(x) \\Rightarrow \\%\\Delta y \\approx \\beta_1 \\%\\Delta x \\end{aligned}$$",
    symbols: [
      "$\\ln(y), \\ln(x)$ (trong Wooldridge/EViews thường viết $\\log(y)$): Logarit tự nhiên cơ số $e$.",
      "$\\Delta$: Thay đổi tuyệt đối (đơn vị); $\\%\\Delta$: Thay đổi tương đối (phần trăm)."
    ],
    condition: "Biến lấy logarit phải nhận giá trị dương ($>0$). Công thức xấp xỉ chính xác nhất khi $\\Delta x$ hoặc $\\%\\Delta x$ nhỏ.",
    meaning: "Log-log cho hệ số co giãn không đổi ($E_{yx} = \\beta_1$); Log-lin (mô hình tăng trưởng) cho bán co giãn (tỷ lệ % thay đổi của $y$ khi $x$ tăng 1 đơn vị); Lin-log cho lượng thay đổi tuyệt đối của $y$ khi $x$ tăng 1%.",
    example: "VD 2.10: $\\widehat{\\log(\\text{wage})} = 0.584 + 0.083\\,\\text{educ} \\Rightarrow$ thêm 1 năm học, lương tăng xấp xỉ $8.3\\%$. VD 2.11: $\\widehat{\\log(\\text{salary})} = 4.822 + 0.257\\log(\\text{sales}) \\Rightarrow$ doanh số tăng 1%, lương CEO tăng $0.257\\%$.",
    mistakes: "Nhầm giữa Lin-log (chia 100: $0.01\\beta_1$ đơn vị) và Log-lin (nhân 100: $100\\beta_1\\%$). Đây là câu cực hay ra thi trắc nghiệm!"
  },
  {
    id: "f2-8",
    chapter: 2,
    name: "Phương sai, ước lượng σ̂² và Sai số chuẩn (Hồi quy đơn)",
    source: "Slide chính (Wooldridge 2.57–2.62)",
    expression: "$$\\text{Var}(\\hat{\\beta}_1) = \\frac{\\sigma^2}{SST_x}, \\quad \\hat{\\sigma}^2 = \\frac{SSR}{n-2}, \\quad se(\\hat{\\beta}_1) = \\frac{\\hat{\\sigma}}{\\sqrt{SST_x}}, \\quad se(\\hat{\\beta}_0) = \\sqrt{\\frac{\\hat{\\sigma}^2 n^{-1}\\sum x_i^2}{SST_x}}$$",
    symbols: [
      "$\\sigma^2 = \\text{Var}(u_i \\mid x_i)$: Phương sai sai số tổng thể (chưa biết).",
      "$\\hat{\\sigma}$: Sai số chuẩn của hồi quy (S.E. of regression).",
      "$se(\\hat{\\beta}_j)$: Sai số chuẩn của hệ số ước lượng $\\hat{\\beta}_j$."
    ],
    condition: "Thỏa mãn 5 giả thiết SLR.1 – SLR.5 (đặc biệt là phương sai thuần nhất SLR.5).",
    meaning: "Đo độ biến thiên mẫu (độ chính xác) của ước lượng OLS. Phương sai càng nhỏ khi nhiễu $\\sigma^2$ càng nhỏ và độ biến thiên $SST_x$ (hoặc cỡ mẫu $n$) càng lớn.",
    example: "NEU VD 1.1: $RSS = 0.577, n = 5, \\sum x_i^2 = 5.2, \\sum X_i^2 = 34 \\Rightarrow \\hat{\\sigma}^2 = 0.577/3 = 0.192;\\; se(\\hat{\\beta}_2) = \\sqrt{0.192/5.2} = 0.192$.",
    mistakes: "Chia $SSR$ cho $n$ thay vì $n-2$ (ước lượng chia cho $n$ sẽ bị chệch)."
  },
  {
    id: "f2-9",
    chapter: 2,
    name: "Hồi quy qua gốc tọa độ (Không có hệ số chặn)",
    source: "Slide chính (Wooldridge 2.63–2.68)",
    expression: "$$\\tilde{y} = \\tilde{\\beta}_1 x \\quad ; \\quad \\tilde{\\beta}_1 = \\frac{\\sum_{i=1}^n x_i y_i}{\\sum_{i=1}^n x_i^2} \\quad ; \\quad R^2_{\\text{uncentered}} = 1 - \\frac{\\sum (y_i - \\tilde{\\beta}_1 x_i)^2}{\\sum y_i^2}$$",
    symbols: [
      "$\\tilde{\\beta}_1$: Hệ số góc khi ép đường hồi quy đi qua gốc tọa độ $(0,0)$."
    ],
    condition: "Chỉ dùng khi lý thuyết kinh tế khẳng định chắc chắn $E(y \\mid x=0) = 0$.",
    meaning: "Nếu bỏ hệ số chặn khi $\\beta_0 \\neq 0$, ước lượng $\\tilde{\\beta}_1$ bị chệch và $R^2$ thông thường có thể bị âm.",
    example: "Tập tin <code>wage2.wf1</code> (UEH slide 50): hồi quy WAGE theo BRTHORD qua gốc tọa độ cho $R^2 = -2.226181$.",
    mistakes: "So sánh trực tiếp $R^2$ của mô hình qua gốc tọa độ với $R^2$ của mô hình có hệ số chặn (sai vì khác công thức mẫu số $\\sum y_i^2$ vs $\\sum(y_i-\\bar{y})^2$)."
  },

  // CHƯƠNG 3
  {
    id: "f3-1",
    chapter: 3,
    name: "Diễn giải hệ số hồi quy bội (Tác động riêng phần)",
    source: "Slide chính (Wooldridge 3.2)",
    expression: "$$\\hat{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_1 + \\hat{\\beta}_2 x_2 + \\dots + \\hat{\\beta}_k x_k \\quad \\Longrightarrow \\quad \\hat{\\beta}_j = \\frac{\\partial \\hat{y}}{\\partial x_j}$$",
    symbols: [
      "$\\hat{\\beta}_j$: Tác động riêng phần của $x_j$ lên $\\hat{y}$ khi giữ tất cả các biến độc lập khác ($x_1, \\dots, x_{j-1}, x_{j+1}, \\dots, x_k$) không đổi."
    ],
    condition: "Mô hình tuyến tính theo $x_j$ (không có $x_j^2$ hoặc biến tương tác chứa $x_j$).",
    meaning: "Cho phép phân tích *ceteris paribus* ngay cả khi các biến độc lập có tương quan với nhau trong mẫu (bản chất của định lý Frisch–Waugh–Lovell 2 bước).",
    example: "VD 3.1: $\\widehat{\\text{colGPA}} = 1.29 + 0.453\\,\\text{hsGPA} + 0.0094\\,\\text{ACT}$. Giữ ACT không đổi, hsGPA tăng 1 điểm thì colGPA dự đoán tăng 0.453 điểm.",
    mistakes: "Diễn giải $\\hat{\\beta}_j$ mà quên cụm từ 'trong điều kiện các yếu tố/biến độc lập khác không đổi'."
  },
  {
    id: "f3-2",
    chapter: 3,
    name: "Hệ số xác định hiệu chỉnh (Adjusted R-squared)",
    source: "Bổ sung từ NEU (Ch.2 – mục 2.3)",
    expression: "$$\\bar{R}^2 = 1 - \\frac{SSR / (n - k - 1)}{SST / (n - 1)} = 1 - (1 - R^2)\\frac{n - 1}{n - k - 1}$$",
    symbols: [
      "$\\bar{R}^2$: Hệ số xác định đã điều chỉnh theo bậc tự do.",
      "$k$: Số biến độc lập (theo Wooldridge; nếu theo NEU $k$ là tổng số tham số thì mẫu số là $n - k$)."
    ],
    condition: "Dùng khi so sánh hai mô hình có CÙNG biến phụ thuộc $y$ nhưng KHÁC số lượng biến độc lập.",
    meaning: "Vì $R^2$ luôn không giảm (thường tăng) khi thêm bất kỳ biến nào, $\\bar{R}^2$ đưa ra 'mức phạt' cho việc thêm biến. $\\bar{R}^2$ chỉ tăng khi biến thêm vào có $|t| > 1$.",
    example: "Nếu $n = 100, k = 2, R^2 = 0.964118 \\Rightarrow \\bar{R}^2 = 1 - (1 - 0.964118)\\frac{99}{97} = 0.963378$.",
    mistakes: "Dùng $\\bar{R}^2$ để so sánh mô hình có biến phụ thuộc $Y$ với mô hình có biến phụ thuộc $\\ln(Y)$ (sai vì khác $SST$)."
  },
  {
    id: "f3-3",
    chapter: 3,
    name: "Công thức Chệch do bỏ sót biến (Omitted Variable Bias)",
    source: "Slide chính (Wooldridge 3.3 / 3.40–3.42 & NEU 5.2)",
    expression: "$$\\text{Mô hình đúng: } y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + u \\;\\;\\text{nhưng bỏ } x_2 \\;\\Longrightarrow\\; E(\\tilde{\\beta}_1) = \\beta_1 + \\beta_2 \\tilde{\\delta}_1$$",
    symbols: [
      "$\\tilde{\\beta}_1$: Ước lượng hệ số góc của $x_1$ từ mô hình thiếu biến $x_2$.",
      "$\\beta_2$: Hệ số thực của biến bị bỏ sót $x_2$ trong mô hình đúng.",
      "$\\tilde{\\delta}_1$: Hệ số góc khi hồi quy $x_2$ theo $x_1$ (cùng dấu với $\\text{Corr}(x_1, x_2)$)."
    ],
    condition: "Trường hợp 2 biến độc lập (tổng quát hơn khó xác định chiều chệch nếu nhiều biến tương quan chéo).",
    meaning: "Lượng chệch là $\\text{Bias}(\\tilde{\\beta}_1) = \\beta_2 \\tilde{\\delta}_1$. Nếu $\\beta_2 \\tilde{\\delta}_1 > 0$: chệch lên (ước lượng cao hơn thực tế); nếu $< 0$: chệch xuống. Bằng 0 khi $\\beta_2 = 0$ hoặc $\\text{Corr}(x_1, x_2) = 0$.",
    example: "Bỏ sót năng lực <code>abil</code> trong phương trình <code>wage</code> theo <code>educ</code>: $\\beta_2 > 0$ và $\\text{Corr}(\\text{educ}, \\text{abil}) > 0 \\Rightarrow \\tilde{\\beta}_1$ bị chệch lên.",
    mistakes: "Cho rằng thêm biến không liên quan ($\\beta_2 = 0$) cũng gây chệch (thực tế không gây chệch, chỉ làm tăng phương sai)."
  },
  {
    id: "f3-4",
    chapter: 3,
    name: "Phương sai OLS & Nhân tử phóng đại phương sai (VIF)",
    source: "Slide chính (Wooldridge 3.4 & NEU 2.2, 5.5)",
    expression: "$$\\text{Var}(\\hat{\\beta}_j) = \\frac{\\sigma^2}{SST_j (1 - R_j^2)} = \\frac{\\sigma^2}{SST_j} \\cdot VIF_j \\qquad \\text{với } VIF_j = \\frac{1}{1 - R_j^2}$$",
    symbols: [
      "$SST_j = \\sum_{i=1}^n (x_{ij} - \\bar{x}_j)^2$: Tổng biến động mẫu của biến $x_j$.",
      "$R_j^2$: Hệ số xác định khi hồi quy phụ $x_j$ theo tất cả các biến độc lập còn lại.",
      "$VIF_j$: Variance Inflation Factor (Nhân tử phóng đại phương sai)."
    ],
    condition: "Đúng dưới các giả thiết MLR.1 – MLR.5 (cụ thể cần phương sai thuần nhất MLR.5).",
    meaning: "Khi $R_j^2 \\to 1$ (đa cộng tuyến cao), $VIF_j$ tăng vọt làm $\\text{Var}(\\hat{\\beta}_j)$ và $se(\\hat{\\beta}_j)$ rất lớn, giảm độ chính xác ước lượng. Quy tắc kinh nghiệm: $VIF_j > 10$ báo hiệu đa cộng tuyến cao.",
    example: "Trong <code>gpa1.wf1</code>, $R^2_{\\text{HSGPA}} = 0.194848 \\Rightarrow VIF_{\\text{HSGPA}} = \\frac{1}{1 - 0.194848} = 1.242 < 10$ (đa cộng tuyến thấp).",
    mistakes: "Nhầm $R_j^2$ (của hồi quy phụ $x_j$ theo các biến độc lập khác) với $R^2$ của mô hình chính $y$ theo các biến $x$."
  },
  {
    id: "f3-5",
    chapter: 3,
    name: "Ước lượng phương sai sai số & Sai số chuẩn (Hồi quy bội)",
    source: "Slide chính (Wooldridge 3.56–3.58)",
    expression: "$$\\hat{\\sigma}^2 = \\frac{SSR}{n - k - 1} \\quad ; \\quad se(\\hat{\\beta}_j) = \\sqrt{\\frac{\\hat{\\sigma}^2}{SST_j (1 - R_j^2)}}$$",
    symbols: [
      "$df = n - k - 1$: Bậc tự do của mô hình hồi quy bội ($n$ quan sát trừ $k+1$ tham số).",
      "$\\hat{\\sigma}$: S.E. of regression (sai số chuẩn của hồi quy)."
    ],
    condition: "Dưới MLR.1 – MLR.5, $E(\\hat{\\sigma}^2) = \\sigma^2$ (ước lượng không chệch).",
    meaning: "Đo sai số trung bình của mô hình và độ chính xác của từng hệ số góc $\\hat{\\beta}_j$ để phục vụ kiểm định $t$ và xây dựng khoảng tin cậy.",
    example: "Nếu $n = 353, k = 5, SSR = 183.1863 \\Rightarrow df = 347 \\Rightarrow \\hat{\\sigma} = \\sqrt{183.1863 / 347} = 0.7266$.",
    mistakes: "Tính sai bậc tự do $df$ (quên trừ hệ số chặn nên lấy $n - k$ thay vì $n - k - 1$ khi $k$ là số biến độc lập)."
  },
  {
    id: "f3-6",
    chapter: 3,
    name: "Tác động biên trong mô hình bậc 2 và mô hình tương tác",
    source: "Slide chính (Wooldridge 3.4 & NEU 2.4)",
    expression: "$$\\begin{aligned} \\text{Bậc 2: } & y = \\beta_0 + \\beta_1 x + \\beta_2 x^2 + u \\Rightarrow \\frac{\\partial y}{\\partial x} = \\beta_1 + 2\\beta_2 x,\\; x^* = -\\frac{\\beta_1}{2\\beta_2} \\\\ \\text{Tương tác: } & y = \\beta_0 + \\beta_1 x + \\beta_2 z + \\beta_3 (x\\cdot z) + u \\Rightarrow \\frac{\\partial y}{\\partial x} = \\beta_1 + \\beta_3 z \\end{aligned}$$",
    symbols: [
      "$x^*$: Điểm cực trị (đỉnh hoặc đáy) của đường parabol.",
      "$\\beta_3$: Hệ số tương tác đo mức thay đổi tác động của $x$ khi $z$ tăng 1 đơn vị."
    ],
    condition: "Vẫn là mô hình hồi quy tuyến tính theo tham số, ước lượng bình thường bằng OLS.",
    meaning: "Tác động biên không còn là hằng số mà phụ thuộc vào giá trị hiện tại của $x$ (mô hình bậc 2) hoặc của biến $z$ (mô hình tương tác).",
    example: "NEU slide 74: $\\hat{Q} = 205 + 5.2\\,\\text{WEB} + 3.8\\,\\text{TV} + 1.3\\,\\text{WEB}\\cdot\\text{TV} \\Rightarrow$ tác động của WEB là $5.2 + 1.3\\,\\text{TV}$.",
    mistakes: "Chỉ đọc mỗi $\\hat{\\beta}_1$ làm tác động của $x$ mà quên cộng thêm $2\\hat{\\beta}_2 x$ hoặc $\\hat{\\beta}_3 z$."
  },

  // CHƯƠNG 4
  {
    id: "f4-1",
    chapter: 4,
    name: "Thống kê kiểm định t (Tổng quát & Ý nghĩa thống kê)",
    source: "Slide chính (Wooldridge 4.5 & 4.13; NEU 3.3)",
    expression: "$$t = \\frac{\\hat{\\beta}_j - a_j}{se(\\hat{\\beta}_j)} \\sim t_{n - k - 1} \\quad \\text{(khi } H_0: \\beta_j = a_j \\text{ đúng)}$$",
    symbols: [
      "$\\hat{\\beta}_j$: Hệ số ước lượng OLS.",
      "$a_j$: Giá trị giả thuyết cần kiểm định (khi kiểm định ý nghĩa thống kê thì $a_j = 0$).",
      "$se(\\hat{\\beta}_j)$: Sai số chuẩn của $\\hat{\\beta}_j$."
    ],
    condition: "Thỏa mãn MLR.1 – MLR.6 (hoặc cỡ mẫu đủ lớn để xấp xỉ phân phối chuẩn).",
    meaning: "Đo khoảng cách từ hệ số ước lượng đến giá trị giả thuyết $a_j$ tính bằng số lần sai số chuẩn. Bác bỏ $H_0$ khi: phía phải $t > t_\\alpha$; phía trái $t < -t_\\alpha$; hai phía $|t| > t_{\\alpha/2}$.",
    example: "Đề thi mẫu Câu 2b: $\\hat{\\beta}_1 = 0.976, se = 0.049$, kiểm định $H_0: \\beta_1 = 1 \\Rightarrow t = \\frac{0.976 - 1}{0.049} = -0.490$. Vì $|t| = 0.490 < t_{0.025}(86) = 1.987 \\Rightarrow$ chưa đủ cơ sở bác bỏ $H_0$.",
    mistakes: "Lấy nhầm cột <code>t-Statistic</code> trên bảng EViews để kiểm định $H_0: \\beta_j = 1$ (cột trên EViews luôn mặc định $a_j = 0$!)."
  },
  {
    id: "f4-2",
    chapter: 4,
    name: "Quy tắc p-value cho kiểm định 1 phía và 2 phía",
    source: "Slide chính (Wooldridge 4.15 & UEH slide 7; NEU 3.3)",
    expression: "$$p\\text{-value}_{2p} = P(|T| > |t_{qs}|) \\quad ; \\quad p\\text{-value}_{1p} = \\frac{p\\text{-value}_{2p}}{2} \\;\\text{(khi } t_{qs} \\text{ cùng dấu } H_1\\text{)}$$",
    symbols: [
      "$p\\text{-value}$: Mức ý nghĩa nhỏ nhất mà tại đó giả thuyết $H_0$ bị bác bỏ.",
      "$\\alpha$: Mức ý nghĩa cho trước (thường 1%, 5%, 10%)."
    ],
    condition: "Quy tắc bác bỏ: Bác bỏ $H_0$ nếu $p\\text{-value} < \\alpha$; chưa có cơ sở bác bỏ $H_0$ nếu $p\\text{-value} \\ge \\alpha$.",
    meaning: "Cột <code>Prob.</code> trong EViews là $p$-value 2 phía cho $H_0: \\beta_j = 0$. $p$-value càng nhỏ thì bằng chứng bác bỏ $H_0$ càng mạnh.",
    example: "VD <code>twoyear.wf1</code>: Wald test cho $p\\text{-value}(2p) = 0.1422$, kiểm định 1 phía trái ($t = -1.468 < 0$) nên $p\\text{-value}(1p) = 0.1422/2 = 0.0711$. Bác bỏ $H_0$ ở mức 10%, không bác bỏ ở mức 5%.",
    mistakes: "Quên chia đôi <code>Prob.</code> của EViews khi làm kiểm định 1 phía, hoặc chia đôi khi $t_{qs}$ ngược dấu với $H_1$ (lúc ngược dấu thì $p\\text{-value}_{1p} = 1 - p_{2p}/2$)."
  },
  {
    id: "f4-3",
    chapter: 4,
    name: "Khoảng tin cậy (Confidence Interval) của βⱼ",
    source: "Slide chính (Wooldridge 4.16 & NEU 3.2)",
    expression: "$$\\text{Đối xứng } (1-\\alpha):\\; \\hat{\\beta}_j - t_{\\alpha/2}(n-k-1)\\cdot se(\\hat{\\beta}_j) \\le \\beta_j \\le \\hat{\\beta}_j + t_{\\alpha/2}(n-k-1)\\cdot se(\\hat{\\beta}_j)$$",
    symbols: [
      "$1 - \\alpha$: Độ tin cậy (thường 90%, 95%, 99%).",
      "$t_{\\alpha/2}(n-k-1)$: Giá trị tới hạn 2 phía (khi $df$ lớn: 1.645; 1.96; 2.576).",
      "Mở rộng NEU: KTC tối đa dùng $+ t_\\alpha \\cdot se$; KTC tối thiểu dùng $- t_\\alpha \\cdot se$."
    ],
    condition: "Thỏa mãn MLR.1 – MLR.6 (hoặc cỡ mẫu lớn).",
    meaning: "Nếu lặp lại lấy mẫu nhiều lần, $(1-\\alpha)100\\%$ các khoảng xây dựng theo công thức này sẽ chứa tham số tổng thể $\\beta_j$. Đồng thời: nếu $a_j$ nằm NGOÀI KTC $(1-\\alpha)$ thì bác bỏ $H_0: \\beta_j = a_j$ ở mức ý nghĩa $\\alpha$ (2 phía).",
    example: "VD 4.8 <code>rdchem.wf1</code> ($df = 29, t_{0.025}(29) = 2.045$): KTC 95% của $\\beta_1$ là $1.084 \\pm 2.045(0.060) = (0.961;\\; 1.207)$. Số 0 không thuộc khoảng $\\Rightarrow$ có ý nghĩa ở mức 5%.",
    mistakes: "Dùng $t_\\alpha$ thay vì $t_{\\alpha/2}$ cho KTC đối xứng, hoặc diễn giải sai là 'xác suất $\\beta_j$ rơi vào khoảng là 95%' (vì $\\beta_j$ là hằng số cố định, khoảng mới là ngẫu nhiên)."
  },
  {
    id: "f4-4",
    chapter: 4,
    name: "Sai số chuẩn của tổ hợp tuyến tính hai hệ số",
    source: "Slide chính (Wooldridge 4.23 & NEU 3.2–3.3)",
    expression: "$$se(\\hat{\\beta}_1 \\pm \\hat{\\beta}_2) = \\sqrt{\\text{Var}(\\hat{\\beta}_1) + \\text{Var}(\\hat{\\beta}_2) \\pm 2\\,\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2)}$$",
    symbols: [
      "$\\text{Var}(\\hat{\\beta}_j) = [se(\\hat{\\beta}_j)]^2$: Phương sai ước lượng của $\\hat{\\beta}_j$.",
      "$\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2)$: Hiệp phương sai giữa hai ước lượng (lấy từ ma trận hiệp phương sai)."
    ],
    condition: "Dùng để kiểm định $H_0: \\beta_1 - \\beta_2 = 0$ hoặc $H_0: \\beta_1 + \\beta_2 = c$, hoặc lập KTC cho $\\beta_1 \\pm \\beta_2$.",
    meaning: "Nếu không có $\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2)$, ta biến đổi mô hình bằng cách đặt $\\theta = \\beta_1 - \\beta_2$ (thay $\\beta_1 = \\theta + \\beta_2$) rồi chạy OLS lại để lấy thẳng $se(\\hat{\\theta})$.",
    example: "NEU VD 3.1: $se(\\hat{\\beta}_K)=0.044404, se(\\hat{\\beta}_L)=0.050943, \\text{Cov}=0.00012 \\Rightarrow se(\\hat{\\beta}_K+\\hat{\\beta}_L)=\\sqrt{0.044404^2+0.050943^2+2(0.00012)} = 0.06933$.",
    mistakes: "Quên bình phương $se$ khi thay vào $\\text{Var}$, hoặc quên hệ số 2 trước $\\text{Cov}$, hoặc nhầm dấu $+$ thành $-$ khi tính hiệu $\\hat{\\beta}_1 - \\hat{\\beta}_2$."
  },
  {
    id: "f4-5",
    chapter: 4,
    name: "Thống kê kiểm định F (Nhiều ràng buộc tuyến tính)",
    source: "Slide chính (Wooldridge 4.37 & 4.41; NEU 3.4)",
    expression: "$$F = \\frac{(SSR_r - SSR_{ur})/q}{SSR_{ur}/(n - k - 1)} \\quad \\overset{\\text{cùng } y}{=}\\quad \\frac{(R^2_{ur} - R^2_r)/q}{(1 - R^2_{ur})/(n - k - 1)} \\sim F_{q,\\; n-k-1}$$",
    symbols: [
      "$UR$: Mô hình chưa gán ràng buộc (nhiều tham số hơn, $k$ biến độc lập).",
      "$R$: Mô hình đã gán ràng buộc (ít tham số hơn).",
      "$q$ (NEU: $m$): Số ràng buộc độc lập trong $H_0$ ($q = df_r - df_{ur}$)."
    ],
    condition: "Công thức SSR dùng được cho MỌI ràng buộc tuyến tính. Công thức $R^2$ CHỈ dùng được khi UR và R có CÙNG biến phụ thuộc $y$.",
    meaning: "Đo mức tăng tương đối của tổng bình phương phần dư khi áp đặt ràng buộc $H_0$. Bác bỏ $H_0$ nếu $F > F_\\alpha(q, n-k-1)$.",
    example: "VD <code>mlb1.wf1</code>: $SSR_r = 198.311, SSR_{ur} = 183.186, q = 3, df_{ur} = 347 \\Rightarrow F = \\frac{(198.311-183.186)/3}{183.186/347} = 9.55 > F_{0.01}(3,347) = 3.78 \\Rightarrow$ bác bỏ $H_0$.",
    mistakes: "1) Dùng công thức $R^2$ khi biến phụ thuộc của mô hình R bị đổi (VD: $y - x_1$). 2) Chia mẫu số cho $df_r$ thay vì $df_{ur}$."
  },
  {
    id: "f4-6",
    chapter: 4,
    name: "Kiểm định F về sự phù hợp toàn bộ mô hình & Quan hệ F = t²",
    source: "Slide chính (Wooldridge 4.44–4.46 & NEU 3.4)",
    expression: "$$H_0: \\beta_1 = \\beta_2 = \\dots = \\beta_k = 0 \\;\\Longrightarrow\\; F = \\frac{R^2 / k}{(1 - R^2)/(n - k - 1)} \\sim F_{k,\\; n-k-1} \\quad ; \\quad (q=1 \\Rightarrow F = t^2)$$",
    symbols: [
      "$k$: Tổng số biến độc lập (số hệ số góc).",
      "$R^2$: Hệ số xác định của mô hình."
    ],
    condition: "Mô hình có hệ số chặn; thỏa mãn MLR.1 – MLR.6.",
    meaning: "Kiểm định xem toàn bộ các biến độc lập có đồng thời không giải thích được cho $y$ hay không ($H_0: R^2 = 0$). Khi chỉ có 1 ràng buộc ($q=1$) kiểm định 2 phía, $F_{qs} = t_{qs}^2$ và $p$-value bằng nhau.",
    example: "VD <code>mlb1.wf1</code> ($n=353, k=5, R^2=0.627803$): $F = \\frac{0.627803/5}{(1-0.627803)/347} = 117.06$ (<code>Prob(F-statistic) = 0.0000</code>).",
    mistakes: "Đưa cả hệ số chặn $\\beta_0 = 0$ vào $H_0$ của kiểm định sự phù hợp toàn bộ (sai! $H_0$ chỉ gồm các hệ số góc)."
  },
  {
    id: "f4-7",
    chapter: 4,
    name: "Dự báo biến phụ thuộc & Đánh giá sai số dự báo (RMSE, MAE, MAPE)",
    source: "Bổ sung từ NEU (Ch.3 – mục 3.6)",
    expression: "$$RMSE = \\sqrt{\\frac{1}{m}\\sum_{i=1}^m (\\hat{Y}_i - Y_i)^2}, \\quad MAE = \\frac{1}{m}\\sum_{i=1}^m |\\hat{Y}_i - Y_i|, \\quad MAPE = \\frac{1}{m}\\sum_{i=1}^m \\left|\\frac{\\hat{Y}_i - Y_i}{Y_i}\\right|\\times 100\\%$$",
    symbols: [
      "$\\hat{Y}_i$: Giá trị dự báo (nếu mô hình dạng $\\ln(Y)$ phải quy ngược về $Y$ trước khi so sánh).",
      "$m$: Số quan sát dùng để đánh giá dự báo (thường $m = n$)."
    ],
    condition: "Dùng để so sánh chất lượng dự báo giữa các mô hình (kể cả khác dạng hàm, miễn đã quy về cùng đơn vị $Y$).",
    meaning: "RMSE, MAE, MAPE càng nhỏ thì mô hình dự báo càng chính xác. MAPE tính theo % nên dễ diễn giải và so sánh.",
    example: "NEU VD 3.3: Mô hình log-log (quy về $Y$) có $RMSE=151.79, MAE=111.37, MAPE=3.30\\%$, nhỏ nhất trong 5 mô hình $\\Rightarrow$ dự báo tốt nhất.",
    mistakes: "So sánh trực tiếp RMSE của mô hình $Y$ với RMSE của $\\ln(Y)$ khi chưa quy $\\widehat{\\ln Y}$ về $\\hat{Y}$."
  }
];
