window.KTL = window.KTL || {};

// 5 loại thẻ:
// "concept" (Khái niệm → Định nghĩa)
// "formula" (Công thức → Ý nghĩa)
// "assumption" (Giả định → Điều kiện)
// "theory" (Câu hỏi lý thuyết → Câu trả lời)
// "distinguish" (Phân biệt hai khái niệm dễ nhầm lẫn)

window.KTL.FLASHCARDS = [
  // ================= CHƯƠNG 1 =================
  {
    id: "fc1-1", chapter: 1, type: "concept",
    front: "Kinh tế lượng (Econometrics) là gì?",
    back: "Theo Wooldridge: sử dụng các phương pháp thống kê để phân tích dữ liệu kinh tế (chủ yếu là dữ liệu phi thí nghiệm). Theo NEU (Frisch & Tinbergen, 1930): sự kết hợp giữa kinh tế học, toán học và thống kê toán nhằm lượng hóa, kiểm định và dự báo các quan hệ kinh tế."
  },
  {
    id: "fc1-2", chapter: 1, type: "theory",
    front: "4 mục tiêu đặc trưng của phân tích kinh tế lượng là gì?",
    back: "1) Ước lượng mối quan hệ giữa các biến kinh tế.\n2) Kiểm định các lý thuyết và giả thuyết kinh tế.\n3) Dự báo các biến kinh tế.\n4) Đánh giá và bổ sung chính sách của chính phủ và doanh nghiệp."
  },
  {
    id: "fc1-3", chapter: 1, type: "concept",
    front: "Nguyên lý Ceteris Paribus ('trong điều kiện các yếu tố khác không đổi') là gì?",
    back: "Cách phân tích tác động nhân quả của biến $x$ lên biến $y$ bằng cách giữ tất cả các yếu tố liên quan khác cố định. Đa số các câu hỏi kinh tế lượng đều là câu hỏi ceteris paribus."
  },
  {
    id: "fc1-4", chapter: 1, type: "distinguish",
    front: "Phân biệt Dữ liệu chéo gộp (Pooled Cross Sections) và Dữ liệu bảng (Panel Data)",
    back: "• Chéo gộp: kết hợp từ 2 bộ dữ liệu chéo trở lên rút ra ĐỘC LẬP ở các thời điểm khác nhau (các cá thể ở năm sau khác năm trước).\n• Dữ liệu bảng (dữ liệu dọc): quan sát CÙNG một nhóm đơn vị chéo lặp lại theo thời gian, giúp kiểm soát yếu tố không quan sát được bất biến theo thời gian."
  },
  {
    id: "fc1-5", chapter: 1, type: "distinguish",
    front: "Phân biệt Mô hình kinh tế và Mô hình kinh tế lượng",
    back: "• Mô hình kinh tế: thể hiện quan hệ lý thuyết dạng tổng quát $y = f(x_1, x_2, \\dots)$, chưa nêu rõ dạng hàm cụ thể và không có sai số ngẫu nhiên.\n• Mô hình kinh tế lượng: định rõ dạng hàm cụ thể (thường tuyến tính theo tham số), dùng biến xấp xỉ đo được và BẮT BUỘC có sai số ngẫu nhiên $u$."
  },
  {
    id: "fc1-6", chapter: 1, type: "theory",
    front: "Đặc điểm nổi bật của dữ liệu chuỗi thời gian (Time Series) là gì?",
    back: "• Quan sát một hay nhiều biến theo thời gian (tần suất: ngày, tuần, tháng, quý, năm).\n• Thứ tự các quan sát mang thông tin quan trọng (không thể xáo trộn).\n• Thường có tương quan chuỗi, xu thế (trend) và tính thời vụ (seasonality)."
  },
  {
    id: "fc1-7", chapter: 1, type: "concept",
    front: "Tính đồng thời (Simultaneity) trong VD 1.5 (cảnh sát và tội phạm) là gì?",
    back: "Là tình trạng biến $x$ tác động lên $y$, nhưng $y$ cũng ngược lại quyết định $x$ (tỷ lệ tội phạm cao khiến thành phố tuyển thêm cảnh sát). Điều này làm khó tách bạch tác động nhân quả nếu chỉ dùng dữ liệu phi thí nghiệm."
  },
  {
    id: "fc1-8", chapter: 1, type: "theory",
    front: "Dữ liệu phi thí nghiệm (nonexperimental / observational data) khác gì dữ liệu thí nghiệm?",
    back: "Dữ liệu phi thí nghiệm được thu thập thụ động từ thực tế (khảo sát, thống kê quốc gia), nhà nghiên cứu không thể gán ngẫu nhiên giá trị biến giải thích (như số năm đi học, mức lương tối thiểu) cho các đối tượng."
  },

  // ================= CHƯƠNG 2 =================
  {
    id: "fc2-1", chapter: 2, type: "distinguish",
    front: "Phân biệt Hàm hồi quy tổng thể (PRF) và Hàm hồi quy mẫu (SRF)",
    back: "• PRF: $E(y \\mid x) = \\beta_0 + \\beta_1 x$ là đường duy nhất trong tổng thể nhưng KHÔNG BIẾT.\n• SRF: $\\hat{y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i$ là đường ước lượng từ mẫu, BIẾT ĐƯỢC và thay đổi theo từng mẫu rút ra."
  },
  {
    id: "fc2-2", chapter: 2, type: "distinguish",
    front: "Phân biệt Sai số ngẫu nhiên ($u_i$) và Phần dư ($\\hat{u}_i$ hay $e_i$)",
    back: "• Sai số ngẫu nhiên $u_i = y_i - \\beta_0 - \\beta_1 x_i$: độ lệch so với PRF tổng thể (không quan sát được).\n• Phần dư $\\hat{u}_i = y_i - \\hat{y}_i = y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i$: độ lệch so với SRF mẫu (tính được từ dữ liệu)."
  },
  {
    id: "fc2-3", chapter: 2, type: "formula",
    front: "Công thức ước lượng OLS của hồi quy đơn: $\\hat{\\beta}_1 = \\frac{\\sum (x_i-\\bar{x})(y_i-\\bar{y})}{\\sum (x_i-\\bar{x})^2}$ và $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x}$",
    back: "Thu được từ việc cực tiểu hóa tổng bình phương phần dư $SSR = \\sum \\hat{u}_i^2$. Điều kiện tồn tại là $\\sum (x_i - \\bar{x})^2 > 0$ (biến $x$ không phải hằng số)."
  },
  {
    id: "fc2-4", chapter: 2, type: "theory",
    front: "3 tính chất đại số luôn đúng của OLS (khi có hệ số chặn) trên MỌI mẫu là gì?",
    back: "1) Tổng (và trung bình) phần dư bằng 0: $\\sum \\hat{u}_i = 0$.\n2) Hiệp phương sai mẫu giữa $x$ và phần dư bằng 0: $\\sum x_i \\hat{u}_i = 0$.\n3) Điểm trung bình mẫu $(\\bar{x}, \\bar{y})$ luôn nằm trên đường SRF: $\\bar{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 \\bar{x}$."
  },
  {
    id: "fc2-5", chapter: 2, type: "formula",
    front: "Ý nghĩa của hệ số xác định $R^2 = \\frac{SSE}{SST} = 1 - \\frac{SSR}{SST}$",
    back: "Cho biết tỷ lệ (%) biến thiên của biến phụ thuộc $y$ trong mẫu được giải thích bởi hàm hồi quy. Luôn thỏa $0 \\le R^2 \\le 1$ (khi có hệ số chặn). Lưu ý: $R^2$ cao KHÔNG đồng nghĩa có quan hệ nhân quả."
  },
  {
    id: "fc2-6", chapter: 2, type: "formula",
    front: "Diễn giải $\\beta_1$ trong mô hình Lin-Log: $y = \\beta_0 + \\beta_1 \\ln(x) + u$",
    back: "Khi $x$ tăng 1%, thì $y$ thay đổi xấp xỉ $0.01 \\times \\beta_1 = \\frac{\\beta_1}{100}$ đơn vị (trong điều kiện các yếu tố khác không đổi)."
  },
  {
    id: "fc2-7", chapter: 2, type: "formula",
    front: "Diễn giải $\\beta_1$ trong mô hình Log-Lin: $\\ln(y) = \\beta_0 + \\beta_1 x + u$",
    back: "Khi $x$ tăng 1 đơn vị, thì $y$ thay đổi xấp xỉ $100 \\times \\beta_1\\%$ (hệ số bán co giãn / mô hình tăng trưởng)."
  },
  {
    id: "fc2-8", chapter: 2, type: "formula",
    front: "Diễn giải $\\beta_1$ trong mô hình Log-Log: $\\ln(y) = \\beta_0 + \\beta_1 \\ln(x) + u$",
    back: "Khi $x$ tăng 1%, thì $y$ thay đổi xấp xỉ $\\beta_1\\%$. Đây là mô hình có hệ số co giãn không đổi ($E_{yx} = \\beta_1$)."
  },
  {
    id: "fc2-9", chapter: 2, type: "assumption",
    front: "5 giả thiết SLR.1 – SLR.5 trong mô hình hồi quy đơn là gì?",
    back: "• SLR.1: Tuyến tính theo tham số.\n• SLR.2: Mẫu ngẫu nhiên.\n• SLR.3: Biến thiên trong mẫu của $x$: $\\sum(x_i-\\bar{x})^2 > 0$.\n• SLR.4: Kỳ vọng có điều kiện bằng 0: $E(u \\mid x) = 0$.\n• SLR.5: Phương sai thuần nhất: $\\text{Var}(u \\mid x) = \\sigma^2$."
  },
  {
    id: "fc2-10", chapter: 2, type: "assumption",
    front: "Cần các giả thiết nào để OLS là ước lượng KHÔNG CHỆCH trong hồi quy đơn?",
    back: "Chỉ cần 4 giả thiết đầu: SLR.1 – SLR.4 (Định lý 2.1). Giả thiết SLR.5 (phương sai thuần nhất) KHÔNG cần cho tính không chệch, mà cần cho công thức phương sai chuẩn và tính hiệu quả (BLUE)."
  },
  {
    id: "fc2-11", chapter: 2, type: "concept",
    front: "Thế nào là mô hình 'tuyến tính theo tham số'?",
    back: "Các tham số $\\beta_0, \\beta_1, \\dots$ chỉ xuất hiện ở bậc 1, không nhân/chia nhau, không nằm trong hàm mũ/log/mẫu số. Biến $x$ có thể phi tuyến ($x^2, 1/x, \\ln x$ vẫn là hồi quy tuyến tính)."
  },
  {
    id: "fc2-12", chapter: 2, type: "theory",
    front: "Điều gì xảy ra với $\\hat{\\beta}_0, \\hat{\\beta}_1, SE, R^2$ khi đổi đơn vị biến $y^* = k_0 y, x^* = k_1 x$?",
    back: "$\\hat{\\beta}_0^* = k_0 \\hat{\\beta}_0$, $\\hat{\\beta}_1^* = (k_0/k_1)\\hat{\\beta}_1$; các sai số chuẩn $SE$ đổi theo đúng hệ số tương ứng; riêng $R^2$ và thống kê $t$ KHÔNG ĐỔI."
  },

  // ================= CHƯƠNG 3 =================
  {
    id: "fc3-1", chapter: 3, type: "concept",
    front: "Cách diễn giải tác động riêng phần 2 bước (Frisch–Waugh–Lovell) trong hồi quy bội là gì?",
    back: "Bước 1: Hồi quy $x_j$ theo tất cả các biến độc lập còn lại và lấy phần dư $\\hat{r}_j$ (phần biến động của $x_j$ không tương quan với các biến khác).\nBước 2: Hồi quy $y$ theo $\\hat{r}_j$ $\\Rightarrow$ hệ số góc chính bằng $\\hat{\\beta}_j$ trong hồi quy bội!"
  },
  {
    id: "fc3-2", chapter: 3, type: "distinguish",
    front: "Phân biệt Biến ngoại sinh (Exogenous) và Biến nội sinh (Endogenous)",
    back: "• Biến ngoại sinh: không tương quan với sai số $u$ (thỏa mãn MLR.4: $E(u \\mid x_1, \\dots, x_k) = 0$).\n• Biến nội sinh: có tương quan với sai số $u$ (vi phạm MLR.4, VD do bỏ sót biến quan trọng), khiến ước lượng OLS bị chệch."
  },
  {
    id: "fc3-3", chapter: 3, type: "assumption",
    front: "Giả thiết MLR.3 (Không có cộng tuyến hoàn hảo) cho phép và cấm điều gì?",
    back: "• CẤM: bất kỳ biến độc lập nào là hằng số hoặc là tổ hợp tuyến tính CHÍNH XÁC của các biến độc lập khác (VD: $\\text{shareA} + \\text{shareB} = 1$).\n• CHO PHÉP: tương quan không hoàn hảo giữa các biến độc lập (đa cộng tuyến cao KHÔNG vi phạm MLR.3)."
  },
  {
    id: "fc3-4", chapter: 3, type: "formula",
    front: "Công thức Chệch do bỏ sót biến $E(\\tilde{\\beta}_1) = \\beta_1 + \\beta_2 \\tilde{\\delta}_1$ cho biết điều gì?",
    back: "• Chệch lên ($>\\beta_1$) khi $\\beta_2$ và $\\text{Corr}(x_1, x_2)$ CÙNG DẤU.\n• Chệch xuống ($<\\beta_1$) khi $\\beta_2$ và $\\text{Corr}(x_1, x_2)$ TRÁI DẤU.\n• Không chệch nếu $\\beta_2 = 0$ hoặc $\\text{Corr}(x_1, x_2) = 0$."
  },
  {
    id: "fc3-5", chapter: 3, type: "distinguish",
    front: "Phân biệt hậu quả của 'Thêm biến không liên quan' vs 'Bỏ sót biến quan trọng'",
    back: "• Thêm biến không liên quan ($\\beta_k = 0$): OLS VẪN KHÔNG CHỆCH, nhưng phương sai mẫu có thể tăng (giảm hiệu quả).\n• Bỏ sót biến quan trọng ($\\beta_k \\neq 0$ và tương quan với biến còn lại): OLS BỊ CHỆCH (kể cả khi mẫu lớn!), dù phương sai nhỏ hơn."
  },
  {
    id: "fc3-6", chapter: 3, type: "formula",
    front: "Ý nghĩa của $\\text{Var}(\\hat{\\beta}_j) = \\frac{\\sigma^2}{SST_j(1 - R_j^2)}$ và $VIF_j = \\frac{1}{1 - R_j^2}$",
    back: "Phương sai OLS phụ thuộc 3 yếu tố: tỷ lệ thuận với $\\sigma^2$, tỷ lệ nghịch với $SST_j$ (tăng cỡ mẫu $n$ giúp giảm phương sai), và tỷ lệ thuận với $VIF_j$. Theo kinh nghiệm, $VIF_j > 10$ (tức $R_j^2 > 0.9$) báo hiệu đa cộng tuyến cao."
  },
  {
    id: "fc3-7", chapter: 3, type: "assumption",
    front: "Định lý Gauss–Markov (Định lý 3.4) phát biểu điều gì và cần các giả thiết nào?",
    back: "Dưới 5 giả thiết MLR.1 – MLR.5, ước lượng OLS là BLUE (Best Linear Unbiased Estimator — Ước lượng tuyến tính không chệch tốt nhất, tức có phương sai nhỏ nhất trong lớp các ước lượng tuyến tính không chệch). KHÔNG cần giả thiết phân phối chuẩn MLR.6!"
  },
  {
    id: "fc3-8", chapter: 3, type: "theory",
    front: "5 dấu hiệu phát hiện đa cộng tuyến cao trên kết quả hồi quy?",
    back: "1) $R^2$ cao, kiểm định $F$ có ý nghĩa mạnh nhưng nhiều tỷ số $|t|$ thấp (không có ý nghĩa riêng lẻ).\n2) Dấu hệ số hồi quy bị sai so với lý thuyết.\n3) Hệ số tương quan cặp giữa các biến độc lập cao.\n4) $R_j^2$ từ hồi quy phụ gần 1.\n5) $VIF_j > 10$."
  },
  {
    id: "fc3-9", chapter: 3, type: "distinguish",
    front: "Phân biệt $R^2$ và $R^2$ hiệu chỉnh ($\\bar{R}^2$)",
    back: "• $R^2$ không bao giờ giảm khi thêm bất kỳ biến nào vào mô hình (dù là biến vô nghĩa).\n• $\\bar{R}^2 = 1 - (1-R^2)\\frac{n-1}{n-k-1}$ có phạt bậc tự do; chỉ tăng khi biến thêm vào thực sự cải thiện mô hình ($|t| > 1$)."
  },
  {
    id: "fc3-10", chapter: 3, type: "formula",
    front: "Trong mô hình bậc hai $y = \\beta_0 + \\beta_1 x + \\beta_2 x^2 + u$, tác động biên và điểm cực trị là gì?",
    back: "Tác động biên: $\\frac{\\partial y}{\\partial x} = \\beta_1 + 2\\beta_2 x$ (phụ thuộc vào mức $x$ đang xét).\nĐiểm cực trị parabol: $x^* = -\\frac{\\beta_1}{2\\beta_2}$ (đỉnh nếu $\\beta_2 < 0$, đáy nếu $\\beta_2 > 0$)."
  },

  // ================= CHƯƠNG 4 =================
  {
    id: "fc4-1", chapter: 4, type: "assumption",
    front: "Giả thiết MLR.6 (Phân phối chuẩn của sai số) phát biểu gì và vai trò của nó?",
    back: "$u_i \\sim N(0, \\sigma^2)$ độc lập với các biến giải thích $x_1, \\dots, x_k$. Kết hợp MLR.1–MLR.6 tạo thành Mô hình hồi quy tuyến tính cổ điển (CLM), giúp suy ra phân phối chính xác $t$ và $F$ cho kiểm định ở cỡ mẫu nhỏ. Khi cỡ mẫu lớn, có thể thay thế nhờ CLT."
  },
  {
    id: "fc4-2", chapter: 4, type: "formula",
    front: "Thống kê kiểm định $t = \\frac{\\hat{\\beta}_j - a_j}{se(\\hat{\\beta}_j)} \\sim t_{n-k-1}$",
    back: "Kiểm định giả thuyết $H_0: \\beta_j = a_j$. Bác bỏ $H_0$ khi:\n• Hai phía ($H_1: \\beta_j \\neq a_j$): $|t| > t_{\\alpha/2}(df)$.\n• Phía phải ($H_1: \\beta_j > a_j$): $t > t_\\alpha(df)$.\n• Phía trái ($H_1: \\beta_j < a_j$): $t < -t_\\alpha(df)$."
  },
  {
    id: "fc4-3", chapter: 4, type: "concept",
    front: "p-value trong kiểm định giả thuyết là gì?",
    back: "Là mức ý nghĩa nhỏ nhất mà tại đó giả thuyết không $H_0$ bị bác bỏ. $p$-value càng nhỏ là bằng chứng càng mạnh để bác bỏ $H_0$. Quy tắc: nếu $p\\text{-value} < \\alpha \\Rightarrow$ bác bỏ $H_0$."
  },
  {
    id: "fc4-4", chapter: 4, type: "distinguish",
    front: "Phân biệt Ý nghĩa thống kê (Statistical Significance) và Ý nghĩa kinh tế (Economic Significance)",
    back: "• Ý nghĩa thống kê: dựa vào $|t|$ hoặc $p$-value xem $\\beta_j$ có khác 0 hay không.\n• Ý nghĩa kinh tế/thực tiễn: dựa vào ĐỘ LỚN và DẤU của hệ số $\\hat{\\beta}_j$ xem tác động có đáng kể trong thực tế không. Một biến có ý nghĩa thống kê (VD mẫu rất lớn) chưa chắc có ý nghĩa kinh tế!"
  },
  {
    id: "fc4-5", chapter: 4, type: "theory",
    front: "Sự khác nhau giữa kiểm định 1 phía và kiểm định 2 phía nằm ở đâu?",
    back: "Nằm ở giả thuyết đối $H_1$ (và cách xác định miền bác bỏ / giá trị tới hạn $t_\\alpha$ vs $t_{\\alpha/2}$ hay $p\\text{-value}(1p) = p\\text{-value}(2p)/2$). Giả thuyết không $H_0$ và công thức tính thống kê $t$ là giống nhau."
  },
  {
    id: "fc4-6", chapter: 4, type: "formula",
    front: "Mối liên hệ giữa Khoảng tin cậy 95% của $\\beta_j$ và Kiểm định $H_0: \\beta_j = a_j$ (hai phía, $\\alpha=5\\%$)",
    back: "• Nếu $a_j$ KHÔNG thuộc khoảng tin cậy 95% $\\Rightarrow$ bác bỏ $H_0$ ở mức 5%.\n• Nếu $a_j$ THUỘC khoảng tin cậy 95% $\\Rightarrow$ chưa có cơ sở bác bỏ $H_0$ ở mức 5%."
  },
  {
    id: "fc4-7", chapter: 4, type: "theory",
    front: "Làm sao kiểm định $H_0: \\beta_1 = \\beta_2$ khi bảng kết quả hồi quy thông thường không cho $\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2)$?",
    back: "Đặt $\\theta_1 = \\beta_1 - \\beta_2 \\Rightarrow \\beta_1 = \\theta_1 + \\beta_2$. Thay vào mô hình gốc:\n$y = \\beta_0 + \\theta_1 x_1 + \\beta_2 (x_1 + x_2) + \\dots + u$.\nChạy OLS mô hình mới, đọc thẳng $se(\\hat{\\theta}_1)$ và $t$-stat của $x_1$ để kiểm định $H_0: \\theta_1 = 0$."
  },
  {
    id: "fc4-8", chapter: 4, type: "formula",
    front: "Khi nào KHÔNG ĐƯỢC dùng công thức $F$ theo $R^2$ mà BẮT BUỘC dùng công thức $F$ theo $SSR$?",
    back: "Khi mô hình đã gán ràng buộc (R) có biến phụ thuộc KHÁC với mô hình chưa ràng buộc (UR), ví dụ $H_0: \\beta_1 = 1, \\beta_2 = 0$ khiến vế trái của (R) đổi thành $y - x_1$. Lúc đó $SST$ khác nhau nên công thức $R^2$ sai, bắt buộc dùng $F = \\frac{(SSR_r - SSR_{ur})/q}{SSR_{ur}/(n-k-1)}$."
  },
  {
    id: "fc4-9", chapter: 4, type: "theory",
    front: "Giả thuyết không $H_0$ của Kiểm định $F$ về sự phù hợp toàn bộ hàm hồi quy là gì?",
    back: "$H_0: \\beta_1 = \\beta_2 = \\dots = \\beta_k = 0$ (tương đương $H_0: R^2 = 0$, tức toàn bộ các biến độc lập đều không ảnh hưởng đến biến phụ thuộc). Lưu ý: KHÔNG bao gồm hệ số chặn $\\beta_0$."
  },
  {
    id: "fc4-10", chapter: 4, type: "distinguish",
    front: "Tại sao 3 biến độc lập kiểm định $t$ riêng lẻ đều không có ý nghĩa, nhưng kiểm định $F$ đồng thời lại rất có ý nghĩa?",
    back: "Thường do ĐA CỘNG TUYẾN cao giữa nhóm biến đó (như VD `mlb1.wf1` với `bavg`, `hrunsyr`, `rbisyr`). Đa cộng tuyến phóng đại $se(\\hat{\\beta}_j)$ làm từng $t$-stat nhỏ, nhưng cả nhóm cùng nhau vẫn giải thích mạnh cho $y$ nên $F$-stat lớn."
  },
  {
    id: "fc4-11", chapter: 4, type: "formula",
    front: "Mối liên hệ giữa thống kê $t$ và thống kê $F$ khi kiểm định 1 ràng buộc ($q=1$)",
    back: "Với kiểm định hai phía cho 1 ràng buộc: $F_{qs} = (t_{qs})^2$, giá trị tới hạn $F_\\alpha(1, df) = [t_{\\alpha/2}(df)]^2$, và $p$-value hoàn toàn giống nhau. Lưu ý: $F$ chỉ dùng cho kiểm định 2 phía, không phân biệt được chiều $H_1$ 1 phía."
  },
  {
    id: "fc4-12", chapter: 4, type: "concept",
    front: "Kiểm định Jarque–Bera (JB) dùng để làm gì và kết luận thế nào?",
    back: "Kiểm định giả thiết MLR.6 (phân phối chuẩn của phần dư): $H_0$: phần dư có phân phối chuẩn; $H_1$: không có phân phối chuẩn. Nếu $p\\text{-value} > \\alpha$ (VD 0.4586 > 0.05) thì chưa bác bỏ $H_0$ (chấp nhận phần dư chuẩn)."
  }
];
