window.KTL = window.KTL || {};

window.KTL.MATRIX = {
  meta: {
    title: "Kinh tế lượng 1 (Econometrics 1)",
    primarySource: "Jeffrey M. Wooldridge (5e) – Slide UEH (Phạm Trí Cao)",
    secondarySource: "Bài giảng Kinh tế lượng 1 – NEU (Bùi Dương Hải, 2018)",
    sampleExam: "Đề thi mẫu Kinh tế lượng 1 (Mã đề 1 & 2 – 20 câu TN + 2 câu TL)",
    chapters: 4
  },
  notationTable: [
    { concept: "Mô hình hồi quy đơn", ueh: "$y = \\beta_0 + \\beta_1 x + u$", neu: "$Y = \\beta_1 + \\beta_2 X + u$", note: "Wooldridge đánh chỉ số hệ số chặn là 0; NEU đánh là 1." },
    { concept: "Mô hình hồi quy bội", ueh: "$y = \\beta_0 + \\beta_1 x_1 + \\dots + \\beta_k x_k + u$", neu: "$Y = \\beta_1 + \\beta_2 X_2 + \\dots + \\beta_k X_k + u$", note: "Cẩn thận khi đếm số biến độc lập và số tham số!" },
    { concept: "Số tham số cần ước lượng", ueh: "$k + 1$ (với $k$ biến độc lập)", neu: "$k$ (với $k - 1$ biến độc lập)", note: "Ảnh hưởng trực tiếp đến bậc tự do $df$." },
    { concept: "Bậc tự do (df)", ueh: "$df = n - k - 1$", neu: "$df = n - k$", note: "Luôn nhớ: $df =$ Số quan sát $-$ Tổng số tham số (kể cả hệ số chặn)." },
    { concept: "Phần dư OLS", ueh: "$\\hat{u}_i = y_i - \\hat{y}_i$", neu: "$e_i = Y_i - \\hat{Y}_i$", note: "Phân biệt với sai số ngẫu nhiên tổng thể $u_i$." },
    { concept: "Phân rã tổng bình phương", ueh: "$SST = SSE + SSR$", neu: "$TSS = ESS + RSS$", note: "Cực kỳ dễ nhầm: SSR (Wooldridge) = Residual = RSS (NEU); SSE (Wooldridge) = Explained = ESS (NEU)." },
    { concept: "Số ràng buộc kiểm định F", ueh: "$q$", neu: "$m$", note: "Bậc tự do tử số của phân phối $F$." }
  ],
  chapters: [
    {
      id: 1,
      code: "Chương 1",
      title: "Tổng quan về Kinh tế lượng",
      shortTitle: "Tổng quan KTL",
      sourceTag: "Wooldridge Ch.1 + NEU Mở đầu",
      topics: [
        "1.1 Kinh tế lượng là gì & 4 mục tiêu đặc trưng",
        "1.2 Quy trình phân tích (Mô hình kinh tế → Mô hình KTL & 8 bước NEU)",
        "1.3 Các loại dữ liệu kinh tế (Chéo, Chuỗi thời gian, Chéo gộp, Bảng)",
        "1.4 Quan hệ nhân quả & nguyên lý Ceteris Paribus"
      ],
      keyFormulas: ["Mô hình kinh tế lượng tổng quát", "Giả thuyết kỳ vọng lãi suất"],
      examWeight: "15% (3–4 câu TN nhận biết/thông hiểu + câu hỏi nhận diện dữ liệu & nhân quả)"
    },
    {
      id: 2,
      code: "Chương 2",
      title: "Mô hình hồi quy hai biến",
      shortTitle: "Hồi quy hai biến",
      sourceTag: "Wooldridge Ch.2 + NEU Ch.1",
      topics: [
        "2.1 Định nghĩa mô hình, PRF vs SRF, sai số u vs phần dư û",
        "2.2 Phương pháp ước lượng OLS & công thức tính tay",
        "2.3 Tính chất đại số OLS, phân rã SST = SSE + SSR & hệ số R²",
        "2.4 Đơn vị tính của biến, biên tế, độ co giãn & 4 dạng hàm logarit",
        "2.5 5 giả thiết SLR.1–SLR.5, kỳ vọng, phương sai & sai số chuẩn OLS",
        "2.6 Hồi quy qua gốc tọa độ & đọc bảng Excel/EViews"
      ],
      keyFormulas: ["OLS β̂₁, β̂₀", "R² = SSE/SST", "Đổi đơn vị k₀, k₁", "4 dạng hàm Log", "Var(β̂₁), se(β̂₁)", "Hồi quy qua gốc tọa độ"],
      examWeight: "25% (5–6 câu TN + bài tập tính tay OLS, diễn giải hệ số & dạng hàm log)"
    },
    {
      id: 3,
      code: "Chương 3",
      title: "Mô hình hồi quy bội",
      shortTitle: "Hồi quy bội",
      sourceTag: "Wooldridge Ch.3 + NEU Ch.2",
      topics: [
        "3.1 Sự cần thiết của hồi quy bội & mô hình k biến",
        "3.2 Ước lượng OLS, diễn giải tác động riêng phần (FWL 2 bước), R² & R̄²",
        "3.3 Giả thiết MLR.1–MLR.4, biến nội sinh/ngoại sinh & chệch do bỏ sót biến (OVB)",
        "3.4 Giả thiết MLR.5, phương sai OLS, đa cộng tuyến & hệ số VIF",
        "3.5 Định lý Gauss–Markov (BLUE) & đánh đổi chệch–hiệu quả",
        "3.6 Các dạng hàm mở rộng: đa thức bậc 2, tương tác, Cobb-Douglas (NEU)"
      ],
      keyFormulas: ["Tác động riêng phần ∂y/∂xⱼ", "R̄² hiệu chỉnh", "Chệch OVB: β₂δ̃₁", "Var(β̂ⱼ) & VIFⱼ", "σ̂² = SSR/(n-k-1)", "Cực trị parabol"],
      examWeight: "30% (5–6 câu TN + bài diễn giải hồi quy bội, phân tích OVB & đa cộng tuyến)"
    },
    {
      id: 4,
      code: "Chương 4",
      title: "Suy diễn thống kê trong mô hình hồi quy",
      shortTitle: "Suy diễn thống kê",
      sourceTag: "Wooldridge Ch.4 + NEU Ch.3",
      topics: [
        "4.1 Giả thiết MLR.6 (phân phối chuẩn), CLT & kiểm định Jarque-Bera",
        "4.2 Kiểm định t về từng tham số (1 phía, 2 phía, p-value, ý nghĩa kinh tế vs thống kê)",
        "4.3 Khoảng tin cậy đối xứng, 1 phía & mối liên hệ với kiểm định 2 phía",
        "4.4 Kiểm định tổ hợp tuyến tính các tham số (hiệp phương sai & biến đổi mô hình)",
        "4.5 Kiểm định F nhiều ràng buộc tuyến tính, kiểm định sự phù hợp toàn bộ & quan hệ F = t²",
        "4.6 Trình bày kết quả nhiều mô hình, Dự báo & sai số dự báo RMSE/MAE/MAPE (NEU)"
      ],
      keyFormulas: ["Thống kê t", "p-value (1p & 2p)", "Khoảng tin cậy CI", "se(β̂₁ ± β̂₂)", "Thống kê F (SSR & R²)", "F toàn bộ", "Khoảng dự báo & RMSE/MAE/MAPE"],
      examWeight: "30% (6–7 câu TN + bài tự luận trọng tâm kiểm định t, F, đọc bảng EViews)"
    }
  ]
};
