window.KTL = window.KTL || {};
window.KTL.CHAPTERS = window.KTL.CHAPTERS || {};

window.KTL.CHAPTERS[3] = {
  id: 3,
  title: "Chương 3: Mô hình hồi quy bội",
  subtitle: "Ước lượng OLS nhiều biến, tác động riêng phần, hệ số R² hiệu chỉnh, chệch do bỏ sót biến (OVB), đa cộng tuyến (VIF) và Định lý Gauss–Markov (BLUE).",
  sourceTag: "Wooldridge Ch.3 (UEH) + NEU Ch.2",
  objectives: [
    "Hiểu rõ sự cần thiết của hồi quy bội trong phân tích <em>ceteris paribus</em> thực chất và mở rộng dạng hàm (bậc 2, tương tác, Cobb-Douglas).",
    "Diễn giải chính xác hệ số tác động riêng phần $\\hat{\\beta}_j$, nắm cơ chế Frisch–Waugh–Lovell 2 bước, phân biệt $R^2$ và $\\bar{R}^2$ hiệu chỉnh.",
    "Phân tích được chệch do bỏ sót biến quan trọng (OVB), phân biệt biến ngoại sinh với nội sinh, và đánh đổi chệch – hiệu quả.",
    "Nắm vững công thức $\\text{Var}(\\hat{\\beta}_j)$, hiện tượng đa cộng tuyến (hoàn hảo vs không hoàn hảo), cách phát hiện bằng $VIF$ và nội dung Định lý Gauss–Markov (BLUE)."
  ],
  overviewMap: [
    {
      title: "3.1–3.2 Hồi quy bội & FWL",
      items: ["$y = \\beta_0 + \\beta_1 x_1 + \\dots + \\beta_k x_k + u$", "Tác động riêng phần $\\partial y / \\partial x_j$", "Diễn giải 2 bước (FWL)", "$R^2$ không giảm & $\\bar{R}^2$ hiệu chỉnh"]
    },
    {
      title: "3.3 MLR.1–4 & Bỏ sót biến",
      items: ["MLR.1–MLR.4 → Không chệch", "Ngoại sinh vs Nội sinh", "Thêm biến thừa → tăng Var", "Bỏ sót biến → chệch $\\beta_2\\tilde{\\delta}_1$"]
    },
    {
      title: "3.4 Phương sai & Đa cộng tuyến",
      items: ["MLR.5: $\\text{Var}(u|\\mathbf{x}) = \\sigma^2$", "$\\text{Var}(\\hat{\\beta}_j) = \\frac{\\sigma^2}{SST_j(1-R_j^2)}$", "$VIF_j = 1/(1-R_j^2)$ (>10 cao)", "Cách phát hiện & khắc phục ĐCT"]
    },
    {
      title: "3.5–3.6 Gauss–Markov & Dạng hàm",
      items: ["MLR.1–MLR.5 → OLS là BLUE", "$\\hat{\\sigma}^2 = SSR / (n-k-1)$", "Hàm bậc 2 ($x^* = -\\beta_1/(2\\beta_2)$)", "Mô hình tương tác & Cobb-Douglas"]
    }
  ],
  sections: [
    {
      title: "3.1 Sự cần thiết của hồi quy bội & Mô hình k biến độc lập",
      tag: "Slide chính",
      body: `
        <p><strong>Mô hình hồi quy bội tổng quát</strong> ($k$ biến độc lập, $k + 1$ tham số theo Wooldridge; NEU ký hiệu $k$ tham số gồm $k - 1$ biến độc lập):</p>
        <div class="formula-box">$$y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\dots + \\beta_k x_k + u$$</div>
        <p><strong>3 lý do cốt lõi phải dùng hồi quy bội:</strong></p>
        <ol>
          <li>Đưa thêm nhiều biến giải thích giúp giảm bớt các yếu tố ẩn trong $u$, khiến giả thiết $E(u \\mid x_1, \\dots, x_k) = 0$ dễ thỏa mãn hơn.</li>
          <li>Thực hiện phân tích <em>ceteris paribus</em> thực sự: giữ cố định các biến kiểm soát khác ngay cả khi chúng tương quan nhau trong thực tế (VD: kiểm soát kinh nghiệm <code>exper</code> khi đo tác động của <code>educ</code> lên <code>wage</code>).</li>
          <li>Cho phép dạng hàm linh hoạt hơn (VD: hàm bậc hai $\\text{cons} = \\beta_0 + \\beta_1 \\text{inc} + \\beta_2 \\text{inc}^2 + u$, kết hợp log và đa thức $\\log(\\text{salary}) = \\beta_0 + \\beta_1 \\log(\\text{sales}) + \\beta_2 \\text{ceoten} + \\beta_3 \\text{ceoten}^2 + u$).</li>
        </ol>
      `
    },
    {
      title: "3.2 Ước lượng OLS, Tác động riêng phần (2 bước) và R² hiệu chỉnh",
      tag: "Slide chính + NEU",
      body: `
        <p>OLS chọn $(\\hat{\\beta}_0, \\hat{\\beta}_1, \\dots, \\hat{\\beta}_k)$ cực tiểu hóa $SSR = \\sum_{i=1}^n (y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_{i1} - \\dots - \\hat{\\beta}_k x_{ik})^2$.</p>
        <p><strong>Diễn giải tác động riêng phần:</strong> $\\hat{\\beta}_j = \\frac{\\partial \\hat{y}}{\\partial x_j}$ cho biết mức thay đổi dự đoán của $y$ khi $x_j$ tăng 1 đơn vị, <strong>trong điều kiện tất cả các biến độc lập khác không đổi</strong>.</p>
        <div class="callout">
          <div class="callout-title">Cơ chế tách tác động riêng phần 2 bước (Định lý Frisch–Waugh–Lovell)</div>
          Hệ số $\\hat{\\beta}_j$ trong hồi quy bội bằng đúng hệ số góc của quy trình 2 bước:<br/>
          <strong>Bước 1:</strong> Hồi quy $x_j$ theo tất cả các biến độc lập còn lại và lấy phần dư $\\hat{r}_j$ (phần biến động của $x_j$ không tương quan với các biến khác).<br/>
          <strong>Bước 2:</strong> Hồi quy đơn $y$ theo $\\hat{r}_j$ $\\Rightarrow$ hệ số góc chính xác bằng $\\hat{\\beta}_j$! (Minh họa EViews <code>gpa1.wf1</code> trang 3–4 UEH: $\\hat{\\beta}_{\\text{HSGPA}} = 0.433794$ ở cả hai cách).
        </div>
        <p><strong>Tính chất đại số & $R^2$:</strong> Vẫn thỏa $\\sum \\hat{u}_i = 0$, $\\sum x_{ij}\\hat{u}_i = 0$, điểm trung bình nằm trên siêu phẳng SRF, $SST = SSE + SSR$ và $R^2 = SSE/SST = (r_{y, \\hat{y}})^2$.</p>
        <p><strong>Mở rộng từ NEU – Hệ số xác định hiệu chỉnh ($\\bar{R}^2$):</strong> Vì $R^2$ <strong>không bao giờ giảm</strong> (luôn tăng) khi thêm bất kỳ biến độc lập nào, ta dùng $\\bar{R}^2$ để so sánh các mô hình cùng biến phụ thuộc nhưng khác số biến độc lập:</p>
        <div class="formula-box">$$\\bar{R}^2 = 1 - (1 - R^2)\\frac{n - 1}{n - k - 1} \\quad (\\text{NEU: } \\frac{n - 1}{n - k})$$</div>
      `
    },
    {
      title: "3.3 Giả thiết MLR.1–MLR.4, Biến nội sinh & Chệch do bỏ sót biến (OVB)",
      tag: "Slide chính",
      body: `
        <ul>
          <li><strong>MLR.1 (Tuyến tính theo tham số):</strong> $y = \\beta_0 + \\beta_1 x_1 + \\dots + \\beta_k x_k + u$.</li>
          <li><strong>MLR.2 (Mẫu ngẫu nhiên):</strong> Mẫu ngẫu nhiên kích thước $n$ rút từ tổng thể.</li>
          <li><strong>MLR.3 (Không có cộng tuyến hoàn hảo):</strong> Không có biến độc lập nào là hằng số và không có quan hệ tuyến tính <em>chính xác</em> giữa các biến độc lập. <em>Lưu ý: Đa cộng tuyến không hoàn hảo KHÔNG vi phạm MLR.3!</em></li>
          <li><strong>MLR.4 (Trung bình có điều kiện bằng 0):</strong> $E(u_i \\mid x_{i1}, \\dots, x_{ik}) = 0$. Biến độc lập không tương quan với $u$ là <strong>biến ngoại sinh</strong>; có tương quan với $u$ là <strong>biến nội sinh</strong> (vi phạm MLR.4).</li>
        </ul>
        <p><strong>Định lý 3.1 (Tính không chệch của OLS):</strong> Dưới <strong>MLR.1 – MLR.4</strong> $\\Rightarrow E(\\hat{\\beta}_j) = \\beta_j$ với mọi $j = 0, 1, \\dots, k$.</p>
        <p><strong>Chệch do bỏ sót biến (Omitted Variable Bias):</strong> Giả sử mô hình đúng là $y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + u$ nhưng ta bỏ sót $x_2$ (chỉ hồi quy $y$ theo $x_1$ thu được $\\tilde{\\beta}_1$). Nếu $x_2 = \\delta_0 + \\delta_1 x_1 + v$ thì:</p>
        <div class="formula-box">$$E(\\tilde{\\beta}_1) = \\beta_1 + \\beta_2 \\tilde{\\delta}_1 \\quad \\Longrightarrow \\quad \\text{Bias}(\\tilde{\\beta}_1) = \\beta_2 \\tilde{\\delta}_1$$</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Dấu của $\\beta_2$ (tác động biến bỏ sót)</th><th>$\\text{Corr}(x_1, x_2) > 0$ ($\\tilde{\\delta}_1 > 0$)</th><th>$\\text{Corr}(x_1, x_2) < 0$ ($\\tilde{\\delta}_1 < 0$)</th></tr></thead>
            <tbody>
              <tr><td>$\\beta_2 > 0$</td><td><strong>Chệch lên</strong> ($E(\\tilde{\\beta}_1) > \\beta_1$)</td><td><strong>Chệch xuống</strong> ($E(\\tilde{\\beta}_1) < \\beta_1$)</td></tr>
              <tr><td>$\\beta_2 < 0$</td><td><strong>Chệch xuống</strong> ($E(\\tilde{\\beta}_1) < \\beta_1$)</td><td><strong>Chệch lên</strong> ($E(\\tilde{\\beta}_1) > \\beta_1$)</td></tr>
            </tbody>
          </table>
        </div>
        <p><em>Ghi nhớ:</em> Thêm biến <strong>không liên quan</strong> ($\\beta_k = 0$) không gây chệch nhưng làm <strong>tăng phương sai mẫu</strong>. Bỏ sót biến <strong>có liên quan</strong> gây chệch và độ chệch <em>không biến mất kể cả khi cỡ mẫu rất lớn</em>!</p>
      `
    },
    {
      title: "3.4 Phương sai OLS, Đa cộng tuyến & Hệ số phóng đại phương sai (VIF)",
      tag: "Slide chính + NEU",
      body: `
        <p><strong>Giả thiết MLR.5 (Phương sai thuần nhất):</strong> $\\text{Var}(u_i \\mid x_{i1}, \\dots, x_{ik}) = \\sigma^2$ không đổi.</p>
        <p><strong>Định lý 3.2 (Phương sai mẫu của hệ số góc OLS):</strong> Dưới MLR.1 – MLR.5:</p>
        <div class="formula-box">$$\\text{Var}(\\hat{\\beta}_j) = \\frac{\\sigma^2}{SST_j (1 - R_j^2)} = \\frac{\\sigma^2}{SST_j} \\cdot VIF_j \\quad \\text{với } VIF_j = \\frac{1}{1 - R_j^2}$$</div>
        <p>Phương sai ước lượng phụ thuộc 3 thành phần: (1) $\\sigma^2$ càng lớn $\\Rightarrow \\text{Var}$ càng lớn; (2) $SST_j$ càng lớn (cỡ mẫu $n$ càng lớn) $\\Rightarrow \\text{Var}$ càng nhỏ; (3) $R_j^2$ càng gần 1 (<strong>đa cộng tuyến cao</strong>) $\\Rightarrow VIF_j$ và $\\text{Var}$ càng bị phóng đại.</p>
        <div class="grid-2">
          <div>
            <strong>5 cách phát hiện đa cộng tuyến (Slide 41 UEH & NEU 5.5):</strong>
            <ul>
              <li>Dấu hệ số hồi quy bị sai so với lý thuyết.</li>
              <li>$R^2$ cao (và $F$ có ý nghĩa) nhưng nhiều tỷ số $|t|$ thấp.</li>
              <li>Hệ số tương quan cặp $|r(x_i, x_j)|$ cao (lưu ý: chỉ đủ kết luận cho mô hình 2 biến độc lập).</li>
              <li>Hồi quy phụ cho $R_j^2$ gần 1.</li>
              <li>$VIF_j > 10$ (kinh nghiệm: $VIF < 10$ là ĐCT thấp).</li>
            </ul>
          </div>
          <div>
            <strong>6 cách khắc phục đa cộng tuyến:</strong>
            <ul>
              <li>Sử dụng thông tin tiên nghiệm (ràng buộc lý thuyết).</li>
              <li>Thu thập thêm số liệu / tăng cỡ mẫu $n$.</li>
              <li>Kết hợp dữ liệu chéo và chuỗi thời gian.</li>
              <li>Gom nhóm biến hoặc bỏ bớt biến (<em>cẩn thận chệch OVB!</em>).</li>
              <li>Dùng sai phân cấp 1 (cho chuỗi thời gian).</li>
              <li>Thay đổi dạng hàm của biến (VD chuyển sang log-log).</li>
            </ul>
          </div>
        </div>
        <p><strong>Định lý 3.3 (Ước lượng không chệch $\\sigma^2$):</strong> $\\hat{\\sigma}^2 = \\frac{SSR}{n - k - 1}$ với bậc tự do $df = n - k - 1$.</p>
      `
    },
    {
      title: "3.5 Định lý Gauss–Markov (BLUE) & Các dạng hàm mở rộng",
      tag: "Slide chính + NEU",
      body: `
        <div class="callout">
          <div class="callout-title">Định lý 3.4 – Định lý Gauss–Markov</div>
          Dưới 5 giả thiết <strong>MLR.1 – MLR.5</strong>, ước lượng OLS là <strong>BLUE</strong> (<em>Best Linear Unbiased Estimator</em> — Ước lượng tuyến tính không chệch tốt nhất): trong lớp tất cả các ước lượng tuyến tính không chệch $\\tilde{\\beta}_j = \\sum w_{ij} y_i$, ước lượng OLS có <strong>phương sai nhỏ nhất</strong>: $\\text{Var}(\\hat{\\beta}_j) \\le \\text{Var}(\\tilde{\\beta}_j)$.<br/>
          <em>Lưu ý:</em> Nếu vi phạm MLR.5 (phương sai thay đổi), OLS vẫn không chệch nhưng không còn là BLUE. Định lý Gauss–Markov KHÔNG đòi hỏi phân phối chuẩn MLR.6!
        </div>
        <p><strong>Các dạng hàm mở rộng (NEU 2.4):</strong></p>
        <ul>
          <li><strong>Hàm bậc 2:</strong> $Y = \\beta_0 + \\beta_1 X + \\beta_2 X^2 + u \\Rightarrow \\frac{dY}{dX} = \\beta_1 + 2\\beta_2 X$, cực trị tại $X_0 = -\\frac{\\beta_1}{2\\beta_2}$ (đỉnh nếu $\\beta_2 < 0$, đáy nếu $\\beta_2 > 0$).</li>
          <li><strong>Hàm có biến tương tác:</strong> $Y = \\beta_0 + \\beta_1 X + \\beta_2 Z + \\beta_3 (X\\cdot Z) + u \\Rightarrow \\frac{\\partial Y}{\\partial X} = \\beta_1 + \\beta_3 Z$.</li>
          <li><strong>Hàm sản xuất Cobb–Douglas:</strong> $Q = A K^{\\beta_1} L^{\\beta_2} e^u \\Rightarrow \\ln Q = \\beta_0 + \\beta_1 \\ln K + \\beta_2 \\ln L + u$. Tổng $\\beta_1 + \\beta_2$ phản ánh hiệu quả theo quy mô ($=1$: không đổi; $>1$: tăng; $<1$: giảm).</li>
        </ul>
      `
    }
  ],
  examples: [
    {
      title: "Ví dụ 3.1 (Đề thi mẫu – Tự luận Câu 1): Diễn giải mô hình hồi quy bội điểm GPA",
      problem: "Với $n = 4137$ sinh viên, phương trình OLS là $\\widehat{\\text{colgpa}} = 1.392 - 0.0135\\,\\text{hsperc} + 0.00148\\,\\text{sat}$ (<code>colgpa</code>: thang 4; <code>hsperc</code>: bách phân vị tốt nghiệp THPT từ trên xuống; <code>sat</code>: điểm SAT). Dự đoán GPA khi <code>hsperc = 20, sat = 1050</code> và tính mức chênh lệch GPA khi SAT hơn 140 điểm.",
      steps: [
        "<strong>Bước 1 (Giải thích dấu âm của <code>hsperc</code>):</strong> Vì <code>hsperc</code> càng nhỏ nghĩa là xếp hạng THPT càng cao (VD: 5 là top 5%), nên <code>hsperc</code> tăng tức là xếp hạng THPT giảm $\\Rightarrow$ điểm GPA đại học giảm $\\Rightarrow$ hệ số mang dấu âm.",
        "<strong>Bước 2 (Dự đoán tại <code>hsperc = 20, sat = 1050</code>):</strong> $\\widehat{\\text{colgpa}} = 1.392 - 0.0135(20) + 0.00148(1050) = 1.392 - 0.27 + 1.554 = 2.676$.",
        "<strong>Bước 3 (Chênh lệch khi $\\Delta\\text{sat} = 140$, giữ <code>hsperc</code> cố định):</strong> $\\Delta\\widehat{\\text{colgpa}} = 0.00148 \\times 140 = 0.2072$ điểm.",
        "<strong>Bước 4 (Tìm $\\Delta\\text{sat}$ để $\\Delta\\widehat{\\text{colgpa}} = 0.5$):</strong> $\\Delta\\text{sat} = 0.5 / 0.00148 \\approx 337.84$ điểm (tương đương ~2.41 độ lệch chuẩn SAT — mức chênh lệch rất lớn, cho thấy tác động riêng của SAT không quá mạnh khi đã kiểm soát thứ hạng THPT)."
      ]
    },
    {
      title: "Ví dụ 3.2: Tính VIF và đánh giá đa cộng tuyến trên tập tin gpa1.wf1",
      problem: "Từ kết quả hồi quy phụ trên <code>gpa1.wf1</code> ($n = 141$): hồi quy <code>HSGPA</code> theo <code>ACT, SKIPPED, AGE</code> thu được $R^2_{\\text{HSGPA}} = 0.194848$. Hãy tính $VIF_{\\text{HSGPA}}$ và kết luận về mức độ đa cộng tuyến.",
      steps: [
        "<strong>Bước 1 (Dữ kiện):</strong> $R^2_{\\text{HSGPA}} = 0.194848$.",
        "<strong>Bước 2 (Công thức):</strong> $VIF_j = \\frac{1}{1 - R_j^2}$.",
        "<strong>Bước 3 (Thay số & Tính):</strong> $VIF_{\\text{HSGPA}} = \\frac{1}{1 - 0.194848} = \\frac{1}{0.805152} \\approx 1.2420$.",
        "<strong>Bước 4 (Kết luận):</strong> Vì $VIF = 1.242 < 10$ (rất gần 1), biến <code>HSGPA</code> có mức độ đa cộng tuyến rất thấp với các biến độc lập còn lại (khớp chính xác bảng Centered VIF slide 40 UEH)."
      ]
    }
  ],
  commonMistakes: [
    "Cho rằng đa cộng tuyến không hoàn hảo (cao) làm vi phạm giả thiết MLR.3 hoặc làm ước lượng OLS bị chệch (thực tế: KHÔNG vi phạm MLR.3, OLS vẫn là BLUE, chỉ có phương sai và $SE$ lớn!).",
    "Cho rằng Định lý Gauss–Markov cần giả thiết phân phối chuẩn MLR.6 (thực tế chỉ cần MLR.1–MLR.5).",
    "So sánh hai mô hình khác số biến độc lập bằng $R^2$ thay vì $\\bar{R}^2$, hoặc dùng $\\bar{R}^2$ để so sánh mô hình $Y$ với mô hình $\\ln(Y)$.",
    "Quên hệ số 2 khi lấy đạo hàm mô hình bậc hai ($\\frac{dY}{dX} = \\beta_1 + 2\\beta_2 X$, không phải $\\beta_1 + \\beta_2 X$)."
  ],
  confusions: [
    "<strong>Đa cộng tuyến hoàn hảo vs Không hoàn hảo:</strong> Hoàn hảo vi phạm MLR.3 $\\Rightarrow$ không tính được OLS; Không hoàn hảo (dù $VIF = 50$) KHÔNG vi phạm MLR.3 $\\Rightarrow$ vẫn tính được và vẫn không chệch.",
    "<strong>$R^2$ của mô hình chính vs $R_j^2$ trong công thức VIF:</strong> $R_j^2$ là hệ số xác định của <em>hồi quy phụ</em> lấy $x_j$ làm biến phụ thuộc hồi quy theo các biến độc lập còn lại.",
    "<strong>Bỏ sót biến quan trọng vs Thêm biến không liên quan:</strong> Bỏ sót gây <em>chệch</em> (nghiêm trọng, không hết khi $n$ lớn); Thêm biến thừa giữ <em>không chệch</em> nhưng tăng phương sai."
  ],
  summary: [
    "Hồi quy bội giúp phân tích tác động riêng phần <em>ceteris paribus</em> ($\\hat{\\beta}_j = \\partial \\hat{y}/\\partial x_j$) và linh hoạt dạng hàm.",
    "MLR.1–MLR.4 $\\Rightarrow$ OLS không chệch; bỏ sót biến quan trọng tương quan với biến trong mô hình gây chệch $\\beta_2\\tilde{\\delta}_1$.",
    "MLR.1–MLR.5 $\\Rightarrow$ OLS là BLUE (Định lý Gauss–Markov), với $\\text{Var}(\\hat{\\beta}_j) = \\frac{\\sigma^2}{SST_j(1 - R_j^2)}$ và $\\hat{\\sigma}^2 = \\frac{SSR}{n-k-1}$.",
    "Đa cộng tuyến cao ($VIF > 10$) phóng đại phương sai/SE nhưng không gây chệch; $R^2$ luôn tăng khi thêm biến nên cần dùng $\\bar{R}^2$."
  ],

  // 20 CÂU TRẮC NGHIỆM (5 Nhận biết, 5 Thông hiểu, 5 Vận dụng, 5 Vận dụng cao) – gồm 3 câu Đề thi mẫu
  mcqs: [
    // --- NHẬN BIẾT (5 câu) ---
    {
      id: "c3-m1", chapter: 3, level: "Nhận biết", isSampleExam: true, source: "Đề thi mẫu – Câu 2",
      question: "Dưới các giả thuyết của định lý Gauss–Markov (MLR.1 – MLR.5), các ước lượng OLS:",
      options: [
        "Có phân phối chuẩn, thậm chí trong trường hợp mẫu nhỏ.",
        "Là ước lượng tuyến tính không chệch tốt nhất (BLUE) của các hệ số hồi quy.",
        "Các phương án còn lại đều đúng.",
        "Có phân phối chuẩn nếu $n > 15$."
      ],
      answer: 1,
      explanation: "Định lý Gauss–Markov (Định lý 3.4 Wooldridge) khẳng định dưới MLR.1–MLR.5, ước lượng OLS là <strong>BLUE</strong> (ước lượng tuyến tính không chệch có phương sai nhỏ nhất). Phân phối chuẩn ở mẫu nhỏ cần thêm giả thiết MLR.6."
    },
    {
      id: "c3-m2", chapter: 3, level: "Nhận biết", isSampleExam: true, source: "Đề thi mẫu – Câu 16",
      question: "Phương sai của các ước lượng OLS càng nhỏ khi:",
      options: [
        "Kích cỡ mẫu càng nhỏ.",
        "Kích cỡ mẫu càng lớn.",
        "Các phương án còn lại đều sai.",
        "Các biến độc lập tương quan mạnh với nhau."
      ],
      answer: 1,
      explanation: "Từ $\\text{Var}(\\hat{\\beta}_j) = \\frac{\\sigma^2}{SST_j(1 - R_j^2)}$, khi kích cỡ mẫu $n$ càng lớn thì tổng biến động $SST_j$ tự động tăng lên, làm phương sai ước lượng càng nhỏ (ước lượng càng chính xác)."
    },
    {
      id: "c3-m3", chapter: 3, level: "Nhận biết",
      question: "Trong mô hình hồi quy bội có hệ số chặn với $n$ quan sát và $k$ biến độc lập (ký hiệu Wooldridge), bậc tự do của ước lượng $\\hat{\\sigma}^2 = SSR / df$ là:",
      options: ["$n - k$", "$n - k - 1$", "$n - 2$", "$n - 1$"],
      answer: 1,
      explanation: "Mô hình có $k$ biến độc lập và 1 hệ số chặn, tổng cộng $k + 1$ tham số cần ước lượng, nên bậc tự do là $df = n - (k + 1) = n - k - 1$."
    },
    {
      id: "c3-m4", chapter: 3, level: "Nhận biết",
      question: "Theo quy tắc kinh nghiệm trong slide Wooldridge (UEH trang 10), dấu hiệu báo hiệu đa cộng tuyến cao giữa các biến độc lập là:",
      options: ["$VIF_j < 1$", "$VIF_j > 10$", "$R_j^2 = 0$", "$R^2 < 0.1$"],
      answer: 1,
      explanation: "Slide 40 UEH nêu rõ quy tắc kinh nghiệm: $VIF_j = \\frac{1}{1 - R_j^2} > 10$ (tương ứng $R_j^2 > 0.9$) báo hiệu đa cộng tuyến cao; $VIF_j < 10$ là đa cộng tuyến thấp."
    },
    {
      id: "c3-m5", chapter: 3, level: "Nhận biết",
      question: "Biến độc lập có tương quan với sai số ngẫu nhiên $u$ (vi phạm giả thiết MLR.4) được gọi là:",
      options: ["Biến ngoại sinh.", "Biến nội sinh.", "Biến phụ thuộc.", "Biến chỉ báo."],
      answer: 1,
      explanation: "Slide Wooldridge trang 8 (Chương 3): Các biến giải thích có tương quan với sai số $u$ gọi là <strong>biến nội sinh</strong> (endogenous); không tương quan với $u$ gọi là biến ngoại sinh (exogenous)."
    },

    // --- THÔNG HIỂU (5 câu) ---
    {
      id: "c3-m6", chapter: 3, level: "Thông hiểu", isSampleExam: true, source: "Đề thi mẫu – Câu 8",
      question: "Trong mô hình $Y_i = \\beta_1 + \\beta_2 X_i + u_i$, khi gặp vấn đề bỏ sót biến quan trọng làm giả thiết $E(u_i \\mid X_i) = 0$ bị vi phạm, điều nào sau đây mô tả trực tiếp bản chất của sự vi phạm này (và hệ quả tất yếu)?",
      options: [
        "Tương quan giữa nhiễu và biến độc lập khác 0, dẫn đến hệ số ước lượng OLS bị chệch.",
        "Tổng các phần dư OLS khác 0.",
        "Trung bình mẫu của biến $Y$ và $X$ không còn nằm trên đường hồi quy mẫu SRF.",
        "Không thể tính được giá trị $\\hat{\\beta}_2$ từ công thức OLS."
      ],
      answer: 0,
      explanation: "Khi bỏ sót biến quan trọng có tương quan với $X$, biến đó bị đẩy vào sai số $u_i$, làm $\\text{Corr}(u_i, X_i) \\neq 0$ (vi phạm $E(u_i \\mid X_i) = 0$), hệ quả là ước lượng OLS bị chệch. Các tính chất đại số (B, C) vẫn luôn đúng."
    },
    {
      id: "c3-m7", chapter: 3, level: "Thông hiểu",
      question: "Điều gì xảy ra khi ta đưa thêm một biến độc lập KHÔNG liên quan ($\\beta_k = 0$ trong tổng thể) vào mô hình hồi quy bội?",
      options: [
        "Các ước lượng OLS trở nên bị chệch nghiêm trọng.",
        "Các ước lượng OLS vẫn không chệch, nhưng phương sai mẫu của các ước lượng có thể tăng lên.",
        "Hệ số xác định $R^2$ sẽ giảm xuống.",
        "Vi phạm giả thiết MLR.3 (cộng tuyến hoàn hảo)."
      ],
      answer: 1,
      explanation: "Slide 8 & 11 UEH (Chương 3): Thêm biến không liên quan ($\\beta_k = 0$) không làm OLS bị chệch ($E(\\hat{\\beta}_j) = \\beta_j$), nhưng nếu biến đó tương quan với các biến khác thì làm tăng phương sai mẫu (giảm độ chính xác)."
    },
    {
      id: "c3-m8", chapter: 3, level: "Thông hiểu",
      question: "Phát biểu nào sau đây là ĐÚNG về hiện tượng đa cộng tuyến không hoàn hảo nhưng ở mức cao?",
      options: [
        "Vi phạm giả thiết MLR.3 nên phần mềm không chạy được hồi quy OLS.",
        "Làm ước lượng OLS bị chệch ngay cả khi mẫu rất lớn.",
        "Không vi phạm các giả thiết Gauss–Markov, OLS vẫn không chệch và BLUE, nhưng sai số chuẩn $SE$ bị phóng đại.",
        "Làm $R^2$ của mô hình chính luôn bằng 0."
      ],
      answer: 2,
      explanation: "Slide 10 UEH & Slide 167 NEU: Đa cộng tuyến không hoàn hảo (dù cao) KHÔNG vi phạm MLR.3; OLS vẫn không chệch và BLUE, nhưng phương sai và $SE$ lớn làm khó bác bỏ $H_0$ trong kiểm định $t$."
    },
    {
      id: "c3-m9", chapter: 3, level: "Thông hiểu",
      question: "Vì sao không nên chỉ dựa vào $R^2$ để chọn giữa hai mô hình có cùng biến phụ thuộc nhưng khác số lượng biến độc lập?",
      options: [
        "Vì $R^2$ luôn giảm khi thêm biến độc lập mới.",
        "Vì $R^2$ không bao giờ giảm (thường tăng) mỗi khi thêm bất kỳ biến độc lập nào, kể cả biến không liên quan.",
        "Vì $R^2$ có thể lớn hơn 1 trong hồi quy bội.",
        "Vì $R^2$ phụ thuộc vào đơn vị đo của biến độc lập."
      ],
      answer: 1,
      explanation: "Khi thêm biến độc lập, $SSR$ chỉ có thể giữ nguyên hoặc giảm, còn $SST$ cố định, nên $R^2 = 1 - SSR/SST$ không bao giờ giảm. Do đó cần dùng $R^2$ hiệu chỉnh ($\\bar{R}^2$)."
    },
    {
      id: "c3-m10", chapter: 3, level: "Thông hiểu",
      question: "Trong hai mô hình có biến độc lập $x_1$ và $x_2$, trường hợp nào sau đây việc bỏ sót $x_2$ KHÔNG gây ra sự chệch cho ước lượng hệ số của $x_1$?",
      options: [
        "Khi $x_2$ là biến quan trọng và tương quan dương với $x_1$.",
        "Khi $x_2$ không ảnh hưởng đến $y$ ($\\beta_2 = 0$) HOẶC $x_2$ không tương quan với $x_1$ ($\\text{Corr}(x_1, x_2) = 0$).",
        "Khi kích thước mẫu $n > 1000$.",
        "Khi phương sai sai số $\\sigma^2$ nhỏ."
      ],
      answer: 1,
      explanation: "Từ công thức $\\text{Bias}(\\tilde{\\beta}_1) = \\beta_2 \\tilde{\\delta}_1$, độ chệch bằng 0 khi và chỉ khi $\\beta_2 = 0$ hoặc $\\tilde{\\delta}_1 = 0$ (tức không tương quan mẫu giữa $x_1$ và $x_2$)."
    },

    // --- VẬN DỤNG (5 câu) ---
    {
      id: "c3-m11", chapter: 3, level: "Vận dụng",
      question: "Trong mô hình hồi quy bội có $R_j^2 = 0.80$ khi hồi quy $x_j$ theo các biến độc lập còn lại. Nhân tử phóng đại phương sai $VIF_j$ bằng:",
      options: ["$0.20$", "$1.25$", "$5.00$", "$10.00$"],
      answer: 2,
      explanation: "$VIF_j = \\frac{1}{1 - R_j^2} = \\frac{1}{1 - 0.80} = \\frac{1}{0.20} = 5.00$."
    },
    {
      id: "c3-m12", chapter: 3, level: "Vận dụng",
      question: "Cho mô hình hồi quy bội ước lượng trên $n = 100$ quan sát với $k = 3$ biến độc lập (có hệ số chặn) và $R^2 = 0.88$. Giá trị $R^2$ hiệu chỉnh ($\\bar{R}^2$) bằng:",
      options: ["$0.8763$", "$0.8800$", "$0.8400$", "$0.8920$"],
      answer: 0,
      explanation: "$\\bar{R}^2 = 1 - (1 - R^2)\\frac{n - 1}{n - k - 1} = 1 - (1 - 0.88)\\frac{99}{96} = 1 - 0.12 \\times 1.03125 = 1 - 0.12375 = 0.87625 \\approx 0.8763$."
    },
    {
      id: "c3-m13", chapter: 3, level: "Vận dụng",
      question: "Cho mô hình bậc hai về tiền lương theo kinh nghiệm: $\\widehat{\\text{wage}} = 3.5 + 0.60\\,\\text{exper} - 0.015\\,\\text{exper}^2$. Tiền lương dự đoán đạt mức cực đại tại số năm kinh nghiệm bằng:",
      options: ["$10$ năm.", "$20$ năm.", "$40$ năm.", "$15$ năm."],
      answer: 1,
      explanation: "Đạo hàm $\\frac{d\\widehat{\\text{wage}}}{d\\text{exper}} = 0.60 - 0.030\\,\\text{exper} = 0 \\Rightarrow \\text{exper}^* = \\frac{0.60}{2 \\times 0.015} = 20$ năm (vì $\\hat{\\beta}_2 = -0.015 < 0$ nên đây là điểm cực đại)."
    },
    {
      id: "c3-m14", chapter: 3, level: "Vận dụng",
      question: "Cho mô hình đúng: $\\text{wage} = \\beta_0 + \\beta_1 \\text{educ} + \\beta_2 \\text{abil} + u$ với $\\beta_2 > 0$. Biết rằng học vấn (<code>educ</code>) và năng lực (<code>abil</code>) tương quan dương. Nếu bỏ sót biến <code>abil</code>, ước lượng $\\tilde{\\beta}_1$ sẽ bị:",
      options: [
        "Chệch lên (ước lượng cao hơn giá trị thực $\\beta_1$).",
        "Chệch xuống (ước lượng thấp hơn giá trị thực $\\beta_1$).",
        "Không chệch.",
        "Bằng 0."
      ],
      answer: 0,
      explanation: "Vì $\\beta_2 > 0$ và $\\text{Corr}(\\text{educ}, \\text{abil}) > 0 \\Rightarrow \\tilde{\\delta}_1 > 0 \\Rightarrow \\text{Bias}(\\tilde{\\beta}_1) = \\beta_2 \\tilde{\\delta}_1 > 0$ (chệch lên – VD trang 8 UEH)."
    },
    {
      id: "c3-m15", chapter: 3, level: "Vận dụng",
      question: "Trong mô hình có biến tương tác (NEU slide 74): $\\hat{Q} = 205 + 5.2\\,\\text{WEB} + 3.8\\,\\text{TV} + 1.3\\,\\text{WEB}\\cdot\\text{TV}$. Khi doanh nghiệp đang chi $\\text{TV} = 10$, nếu tăng chi phí quảng cáo $\\text{WEB}$ thêm 1 đơn vị thì lượng bán $Q$ dự đoán tăng thêm:",
      options: ["$5.2$ đơn vị.", "$6.5$ đơn vị.", "$18.2$ đơn vị.", "$13.0$ đơn vị."],
      answer: 2,
      explanation: "Tác động riêng của WEB phụ thuộc vào mức TV: $\\frac{\\partial \\hat{Q}}{\\partial \\text{WEB}} = 5.2 + 1.3\\,\\text{TV}$. Tại $\\text{TV} = 10$: $5.2 + 1.3(10) = 5.2 + 13 = 18.2$ đơn vị."
    },

    // --- VẬN DỤNG CAO (5 câu) ---
    {
      id: "c3-m16", chapter: 3, level: "Vận dụng cao",
      question: "Trong mô hình bầu cử hai đảng: $\\text{voteA} = \\beta_0 + \\beta_1 \\text{shareA} + \\beta_2 \\text{shareB} + u$, với $\\text{shareA} + \\text{shareB} = 100\\%$ (tổng tỷ lệ chi tiêu hai ứng viên). Mô hình này gặp vấn đề gì?",
      options: [
        "Phương sai sai số thay đổi.",
        "Đa cộng tuyến hoàn hảo (vi phạm giả thiết MLR.3), không thể ước lượng đồng thời cả hai biến cùng hệ số chặn.",
        "Đa cộng tuyến không hoàn hảo mức thấp.",
        "Chệch do bỏ sót biến quan trọng."
      ],
      answer: 1,
      explanation: "Slide 7 UEH (Chương 3): Vì $\\text{shareA} + \\text{shareB} = 1$ (hay 100%), hai biến có quan hệ tuyến tính chính xác với hằng số (hệ số chặn), vi phạm MLR.3 nên bắt buộc phải bỏ 1 trong 2 biến."
    },
    {
      id: "c3-m17", chapter: 3, level: "Vận dụng cao",
      question: "Một mô hình hồi quy bội 4 biến có $n = 54$ quan sát, $SSR = 200$, $SST_1 = 25$ và $R_1^2 = 0.75$ (hồi quy phụ $x_1$ theo $x_2, x_3$). Sai số chuẩn ước lượng $se(\\hat{\\beta}_1)$ bằng:",
      options: ["$0.40$", "$0.80$", "$0.64$", "$0.20$"],
      answer: 1,
      explanation: "Mô hình 4 biến gồm $Y$ và $k = 3$ biến độc lập $\\Rightarrow df = 54 - 3 - 1 = 50$. Ta có $\\hat{\\sigma}^2 = 200 / 50 = 4$. Do đó $\\widehat{\\text{Var}}(\\hat{\\beta}_1) = \\frac{4}{25(1 - 0.75)} = \\frac{4}{25 \\times 0.25} = \\frac{4}{6.25} = 0.64 \\Rightarrow se(\\hat{\\beta}_1) = \\sqrt{0.64} = 0.80$."
    },
    {
      id: "c3-m18", chapter: 3, level: "Vận dụng cao",
      question: "Theo cơ chế 2 bước (Frisch–Waugh–Lovell) ở mục 3.2: bước 1 hồi quy <code>HSGPA</code> theo <code>ACT, SKIPPED, AGE</code> lấy phần dư <code>VM</code>; bước 2 hồi quy <code>COLGPA</code> theo <code>VM</code> thu được hệ số góc $0.433794$. Nếu chạy hồi quy bội <code>COLGPA</code> theo <code>HSGPA, ACT, SKIPPED, AGE</code>, hệ số của <code>HSGPA</code> sẽ là:",
      options: [
        "Lớn hơn $0.433794$.",
        "Nhỏ hơn $0.433794$.",
        "Bằng chính xác $0.433794$.",
        "Không thể xác định vì thiếu hệ số tương quan."
      ],
      answer: 2,
      explanation: "Minh họa EViews trên <code>gpa1.wf1</code> (Slide 12–14 UEH): Hệ số góc ở bước 2 chính xác bằng hệ số ước lượng OLS của biến đó trong mô hình hồi quy bội ($0.433794$)."
    },
    {
      id: "c3-m19", chapter: 3, level: "Vận dụng cao",
      question: "Giả sử mô hình đúng là $y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + u$ với $\\beta_2 < 0$ và $\\text{Corr}(x_1, x_2) < 0$. Nếu bỏ sót $x_2$, ước lượng $\\tilde{\\beta}_1$ và phương sai $\\text{Var}(\\tilde{\\beta}_1)$ (so với $\\text{Var}(\\hat{\\beta}_1)$ trong mô hình đủ biến) sẽ như thế nào?",
      options: [
        "$\\tilde{\\beta}_1$ chệch lên và $\\text{Var}(\\tilde{\\beta}_1) < \\text{Var}(\\hat{\\beta}_1)$.",
        "$\\tilde{\\beta}_1$ chệch xuống và $\\text{Var}(\\tilde{\\beta}_1) > \\text{Var}(\\hat{\\beta}_1)$.",
        "$\\tilde{\\beta}_1$ chệch lên và $\\text{Var}(\\tilde{\\beta}_1) > \\text{Var}(\\hat{\\beta}_1)$.",
        "$\\tilde{\\beta}_1$ không chệch và phương sai bằng nhau."
      ],
      answer: 0,
      explanation: "Vì $\\beta_2 < 0$ và $\\tilde{\\delta}_1 < 0 \\Rightarrow \\beta_2\\tilde{\\delta}_1 > 0$ (<strong>chệch lên</strong>). Đồng thời theo slide 11 UEH (3.54 vs 3.55), $\\text{Var}(\\tilde{\\beta}_1) = \\sigma^2 / SST_1 < \\sigma^2 / [SST_1(1 - R_1^2)] = \\text{Var}(\\hat{\\beta}_1)$ (đánh đổi chệch – hiệu quả)."
    },
    {
      id: "c3-m20", chapter: 3, level: "Vận dụng cao",
      question: "Hồi quy hàm sản xuất Cobb–Douglas $\\widehat{\\ln(Q)} = 0.23 + 0.62\\ln(K) + 0.57\\ln(L)$ (NEU slide 69). Nếu đồng thời tăng vốn $K$ thêm 1% và lao động $L$ thêm 1%, sản lượng $Q$ dự đoán tăng xấp xỉ bao nhiêu phần trăm và quá trình sản xuất có hiệu quả theo quy mô như thế nào?",
      options: [
        "Tăng $0.62\\%$; hiệu quả giảm theo quy mô.",
        "Tăng $1.19\\%$; hiệu quả tăng theo quy mô.",
        "Tăng $1.42\\%$; hiệu quả tăng theo quy mô.",
        "Tăng $1.19\\%$; hiệu quả không đổi theo quy mô."
      ],
      answer: 1,
      explanation: "Trong hàm Cobb–Douglas, khi cả $K$ và $L$ cùng tăng 1%, tổng mức tăng sản lượng là $\\hat{\\beta}_1 + \\hat{\\beta}_2 = 0.62 + 0.57 = 1.19\\%$. Vì $1.19 > 1$, quá trình sản xuất (theo ước lượng điểm) có <strong>hiệu quả tăng theo quy mô</strong>."
    }
  ],

  // 20 BÀI TỰ LUẬN (bao gồm Câu 1 Đề thi mẫu colgpa)
  essays: [
    {
      id: "c3-e1", chapter: 3, type: "5. Phân tích & diễn giải hệ số", totalPoints: 2, isSampleExam: true,
      title: "[Đề thi mẫu – Tự luận Câu 1] Diễn giải và tính toán trên mô hình điểm GPA đại học",
      prompt: "Sử dụng dữ liệu với 4137 sinh viên đại học, phương trình sau đây được ước lượng bởi OLS:<br/>$$\\widehat{\\text{colgpa}} = 1.392 - 0.0135\\,\\text{hsperc} + 0.00148\\,\\text{sat}$$<br/><em>(Lưu ý: bản in đề thi mẫu bị thiếu dấu chấm thập phân thành 1392; theo thang điểm 4 của Wooldridge hệ số chặn đúng là 1.392)</em>.<br/>Trong đó: <code>colgpa</code> đo theo thang điểm 4; <code>hsperc</code> là vị trí bách phân vị tốt nghiệp THPT (VD <code>hsperc = 5</code> là top 5% đứng đầu lớp); <code>sat</code> là điểm SAT.<br/>a) Vì sao hệ số hồi quy của biến <code>hsperc</code> mang dấu âm? (0.5đ)<br/>b) Hãy dự đoán điểm GPA đại học khi biết <code>hsperc = 20</code> và <code>sat = 1050</code>. (0.5đ)<br/>c) Giả sử 2 sinh viên A và B tốt nghiệp THPT cùng vị trí trong lớp, nhưng điểm SAT của A cao hơn B 140 điểm (khoảng 1 độ lệch chuẩn). Dự đoán mức chênh lệch điểm GPA đại học giữa 2 sinh viên này. (0.5đ)<br/>d) Giữ <code>hsperc</code> cố định, mức chênh lệch điểm SAT là bao nhiêu để mức chênh lệch <code>colgpa</code> là 0.5 điểm? Nhận xét kết quả nhận được. (0.5đ)",
      solutionSteps: [
        "<strong>Ý (a) – Giải thích dấu âm của <code>hsperc</code>:</strong> Theo định nghĩa, <code>hsperc</code> càng <em>nhỏ</em> nghĩa là xếp hạng tốt nghiệp THPT càng <em>cao</em> (top đầu lớp). Khi <code>hsperc</code> tăng (thứ hạng học lực cấp 3 kém đi), sinh viên có xu hướng đạt điểm GPA đại học thấp hơn. Do đó hệ số góc mang dấu âm ($-0.0135$).",
        "<strong>Ý (b) – Dự đoán GPA (<code>hsperc = 20, sat = 1050</code>):</strong><br/>$\\widehat{\\text{colgpa}} = 1.392 - 0.0135(20) + 0.00148(1050) = 1.392 - 0.270 + 1.554 = 2.676$ (trên thang điểm 4).",
        "<strong>Ý (c) – Chênh lệch GPA khi $\\Delta\\text{sat} = 140, \\Delta\\text{hsperc} = 0$:</strong><br/>$\\Delta\\widehat{\\text{colgpa}} = 0.00148 \\times 140 = 0.2072$ điểm. Sinh viên A được dự đoán có GPA đại học cao hơn sinh viên B khoảng 0.207 điểm.",
        "<strong>Ý (d) – Mức chênh lệch SAT để $\\Delta\\widehat{\\text{colgpa}} = 0.5$:</strong><br/>Ta có $0.00148 \\times \\Delta\\text{sat} = 0.5 \\Rightarrow \\Delta\\text{sat} = \\frac{0.5}{0.00148} \\approx 337.84$ điểm.",
        "<strong>Nhận xét ý (d):</strong> Mức chênh lệch 337.84 điểm SAT tương đương khoảng $337.84 / 140 \\approx 2.41$ độ lệch chuẩn — là một khoảng cách điểm SAT rất lớn trong thực tế. Điều này cho thấy khi đã kiểm soát thứ hạng THPT (<code>hsperc</code>), tác động riêng của điểm SAT lên GPA đại học là có nhưng không quá mạnh."
      ],
      rubric: [
        { criterion: "Ý (a): Giải thích đúng định nghĩa bách phân vị từ trên xuống nên dấu âm", points: 0.5 },
        { criterion: "Ý (b): Thay số và tính đúng 2.676", points: 0.5 },
        { criterion: "Ý (c): Tính đúng 0.00148 × 140 = 0.2072 điểm", points: 0.5 },
        { criterion: "Ý (d): Tính đúng Δsat ≈ 337.84 điểm và có nhận xét ý nghĩa thực tiễn", points: 0.5 }
      ],
      commonErrors: ["Quên đổi 1392 thành 1.392 dẫn tới điểm GPA > 1393 (vô lý với thang điểm 4).", "Không có câu nhận xét ở ý (d) nên mất 0.25đ."]
    },
    {
      id: "c3-e2", chapter: 3, type: "1. Giải thích lý thuyết", totalPoints: 2,
      title: "Giải thích cơ chế tách tác động riêng phần 2 bước (Frisch–Waugh–Lovell)",
      prompt: "Trình bày quy trình 2 bước để tính hệ số hồi quy $\\hat{\\beta}_1$ trong mô hình $y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + u$ và giải thích trực quan tại sao quy trình này thể hiện đúng ý nghĩa 'giữ $x_2$ không đổi' (<em>ceteris paribus</em>).",
      solutionSteps: [
        "<strong>Bước 1 (Hồi quy phụ):</strong> Hồi quy $x_1$ theo $x_2$ (có hệ số chặn) và lưu lại phần dư $\\hat{r}_1 = x_1 - \\hat{x}_1$.",
        "<strong>Bước 2 (Ý nghĩa của $\\hat{r}_1$):</strong> Theo tính chất OLS, $\\hat{r}_1$ không tương quan với $x_2$. Nó chính là phần biến động thuần túy của $x_1$ sau khi đã loại bỏ hoàn toàn ảnh hưởng tuyến tính của $x_2$.",
        "<strong>Bước 3 (Hồi quy chính bước 2):</strong> Hồi quy đơn $y$ theo $\\hat{r}_1$, hệ số góc thu được là $\\hat{\\beta}_1 = \\frac{\\sum \\hat{r}_{i1} y_i}{\\sum \\hat{r}_{i1}^2}$.",
        "<strong>Bước 4 (Kết luận):</strong> Vì $\\hat{r}_1$ đã được 'làm sạch' khỏi $x_2$, nên $\\hat{\\beta}_1$ đo lường chính xác tác động riêng phần của $x_1$ lên $y$ trong điều kiện $x_2$ không đổi."
      ],
      rubric: [
        { criterion: "Nêu đúng 2 bước hồi quy", points: 1.0 },
        { criterion: "Giải thích đúng bản chất phần dư r̂₁ không tương quan với x₂", points: 1.0 }
      ],
      commonErrors: ["Hồi quy nhầm $y$ theo $x_2$ ở bước 1 thay vì $x_1$ theo $x_2$."]
    },
    {
      id: "c3-e3", chapter: 3, type: "1. Giải thích lý thuyết", totalPoints: 2,
      title: "Phân biệt đa cộng tuyến hoàn hảo và không hoàn hảo; hậu quả lên OLS",
      prompt: "Phân biệt đa cộng tuyến hoàn hảo và đa cộng tuyến không hoàn hảo (bằng cả ngôn ngữ đại số và ví dụ). Giải thích tại sao đa cộng tuyến không hoàn hảo ở mức cao KHÔNG vi phạm giả thiết MLR.3 nhưng vẫn gây khó khăn trong phân tích kinh tế lượng.",
      solutionSteps: [
        "<strong>Bước 1 (Đa cộng tuyến hoàn hảo):</strong> Tồn tại các số thực $\\lambda_1, \\dots, \\lambda_k$ không đồng thời bằng 0 và hằng số $c$ sao cho $\\lambda_1 x_1 + \\dots + \\lambda_k x_k = c$ (VD: $x_2 = 5x_1$ hay $\\text{shareA} + \\text{shareB} = 1$). Vi phạm MLR.3 $\\Rightarrow$ không thể tính OLS.",
        "<strong>Bước 2 (Đa cộng tuyến không hoàn hảo):</strong> Quan hệ tuyến tính không chính xác có thêm sai số ngẫu nhiên $v$: $\\lambda_1 x_1 + \\dots + \\lambda_k x_k + v = c$ (VD: $x_2^* = 5x_1 + v$ với $r = 0.9959$).",
        "<strong>Bước 3 (Tại sao không vi phạm MLR.3):</strong> MLR.3 chỉ cấm phụ thuộc tuyến tính <em>chính xác</em>. Do đó OLS vẫn tính được, vẫn không chệch và vẫn là BLUE.",
        "<strong>Bước 4 (Khó khăn thực tế):</strong> Khi $R_j^2 \\to 1$, $VIF_j$ rất lớn làm $\\text{Var}(\\hat{\\beta}_j)$ và $se(\\hat{\\beta}_j)$ bị phóng đại $\\Rightarrow$ khoảng tin cậy rộng, tỷ số $|t|$ nhỏ dễ kết luận nhầm biến không có ý nghĩa, dấu hệ số kém ổn định."
      ],
      rubric: [
        { criterion: "Định nghĩa đại số và ví dụ đúng cho cả 2 loại ĐCT", points: 1.0 },
        { criterion: "Giải thích đúng vì sao ĐCT không hoàn hảo không vi phạm MLR.3", points: 0.5 },
        { criterion: "Nêu đúng các hệ quả lên SE, KTC và kiểm định t", points: 0.5 }
      ],
      commonErrors: ["Nói rằng đa cộng tuyến cao làm ước lượng OLS bị chệch."]
    },
    {
      id: "c3-e4", chapter: 3, type: "2. Chứng minh & trình bày công thức", totalPoints: 2,
      title: "Chứng minh công thức chệch do bỏ sót biến quan trọng (OVB)",
      prompt: "Giả sử mô hình tổng thể đúng là $y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + u$ (thỏa MLR.1–MLR.4), nhưng nhà nghiên cứu bỏ sót $x_2$ và ước lượng mô hình đơn $y = \\alpha_0 + \\alpha_1 x_1 + w$. Biết $x_2 = \\delta_0 + \\delta_1 x_1 + v$ với $E(v \\mid x_1) = 0$. Hãy chứng minh $E(\\tilde{\\beta}_1) = \\beta_1 + \\beta_2 \\delta_1$ và nêu 2 điều kiện để không có chệch.",
      solutionSteps: [
        "<strong>Bước 1 (Thay $x_2$ vào mô hình đúng):</strong><br/>$y = \\beta_0 + \\beta_1 x_1 + \\beta_2(\\delta_0 + \\delta_1 x_1 + v) + u$.",
        "<strong>Bước 2 (Gom nhóm theo $x_1$):</strong><br/>$y = (\\beta_0 + \\beta_2 \\delta_0) + (\\beta_1 + \\beta_2 \\delta_1)x_1 + (\\beta_2 v + u)$.",
        "<strong>Bước 3 (Xét sai số mới $w = \\beta_2 v + u$):</strong> Vì $E(v \\mid x_1) = 0$ và $E(u \\mid x_1, x_2) = 0$, ta có $E(w \\mid x_1) = 0$. Do đó hồi quy đơn $y$ theo $x_1$ sẽ ước lượng không chệch hệ số đứng trước $x_1$ là $\\beta_1 + \\beta_2 \\delta_1$.",
        "<strong>Bước 4 (Kết luận & Điều kiện không chệch):</strong> $E(\\tilde{\\beta}_1) = \\beta_1 + \\beta_2 \\delta_1$. Độ chệch $\\beta_2 \\delta_1 = 0$ khi và chỉ khi $\\beta_2 = 0$ ($x_2$ không liên quan đến $y$) hoặc $\\delta_1 = 0$ ($x_2$ không tương quan với $x_1$)."
      ],
      rubric: [
        { criterion: "Thay thế và gom nhóm chính xác hệ số chặn, hệ số góc và sai số mới", points: 1.0 },
        { criterion: "Suy ra đúng E(β̃₁) = β₁ + β₂δ₁ và 2 điều kiện không chệch", points: 1.0 }
      ],
      commonErrors: ["Quên nêu hệ số chặn mới cũng bị chệch thành $\\beta_0 + \\beta_2\\delta_0$."]
    },
    {
      id: "c3-e5", chapter: 3, type: "2. Chứng minh & trình bày công thức", totalPoints: 2,
      title: "Trình bày Định lý Gauss–Markov (BLUE) và điều kiện cần thiết",
      prompt: "Phát biểu đầy đủ Định lý Gauss–Markov (Định lý 3.4 Wooldridge). Giải thích ý nghĩa từng chữ cái trong cụm từ <strong>BLUE</strong> và chỉ rõ nếu vi phạm MLR.4 hoặc MLR.5 thì chữ cái nào trong BLUE bị mất.",
      solutionSteps: [
        "<strong>Bước 1 (Phát biểu):</strong> Dưới 5 giả thiết MLR.1 – MLR.5, ước lượng OLS $\\hat{\\beta}_j$ là ước lượng tuyến tính không chệch tốt nhất (BLUE) của $\\beta_j$ ($j = 0, 1, \\dots, k$).",
        "<strong>Bước 2 (Ý nghĩa từng chữ BLUE):</strong><br/>• <strong>L (Linear):</strong> Tuyến tính theo biến phụ thuộc $y_i$: $\\hat{\\beta}_j = \\sum w_{ij} y_i$.<br/>• <strong>U (Unbiased):</strong> Không chệch: $E(\\hat{\\beta}_j) = \\beta_j$.<br/>• <strong>B (Best):</strong> Có phương sai nhỏ nhất trong lớp mọi ước lượng tuyến tính không chệch: $\\text{Var}(\\hat{\\beta}_j) \\le \\text{Var}(\\tilde{\\beta}_j)$.<br/>• <strong>E (Estimator):</strong> Ước lượng.",
        "<strong>Bước 3 (Khi vi phạm MLR.4):</strong> Mất tính <strong>Unbiased (U)</strong> — OLS bị chệch (nên cũng không còn là BLUE).",
        "<strong>Bước 4 (Khi vi phạm MLR.5 – phương sai thay đổi):</strong> Vẫn giữ L và U (vẫn tuyến tính, không chệch), nhưng mất tính <strong>Best (B)</strong> — không còn có phương sai nhỏ nhất (tồn tại ước lượng GLS tốt hơn)."
      ],
      rubric: [
        { criterion: "Phát biểu đúng định lý kèm đủ 5 giả thiết MLR.1–MLR.5", points: 0.75 },
        { criterion: "Giải thích đúng đủ 4 chữ B-L-U-E", points: 0.75 },
        { criterion: "Chỉ đúng chữ bị mất khi vi phạm MLR.4 vs MLR.5", points: 0.5 }
      ],
      commonErrors: ["Kể thêm cả MLR.6 vào điều kiện của Định lý Gauss–Markov."]
    },
    {
      id: "c3-e6", chapter: 3, type: "3. Bài tập tính toán", totalPoints: 2,
      title: "Tính toán R² hiệu chỉnh, σ̂² và sai số chuẩn từ thông số tổng hợp",
      prompt: "Một mô hình hồi quy bội gồm $k = 4$ biến độc lập (có hệ số chặn) được ước lượng trên $n = 105$ quan sát thu được $SST = 500$, $SSR = 100$. Biết biến $x_1$ có $SST_1 = 50$ và hồi quy phụ $x_1$ theo $x_2, x_3, x_4$ cho $R_1^2 = 0.60$. Hãy tính: (a) $R^2$ và $\\bar{R}^2$; (b) $\\hat{\\sigma}^2$ và $\\hat{\\sigma}$; (c) $VIF_1$ và $se(\\hat{\\beta}_1)$.",
      solutionSteps: [
        "<strong>Bước 1 (Dữ kiện):</strong> $n = 105, k = 4 \\Rightarrow df = n - k - 1 = 100$. $SST = 500, SSR = 100, SST_1 = 50, R_1^2 = 0.60$.",
        "<strong>Bước 2 (Công thức):</strong> $R^2 = 1 - \\frac{SSR}{SST}$; $\\bar{R}^2 = 1 - (1-R^2)\\frac{n-1}{n-k-1}$; $\\hat{\\sigma}^2 = \\frac{SSR}{df}$; $VIF_1 = \\frac{1}{1-R_1^2}$; $se(\\hat{\\beta}_1) = \\sqrt{\\frac{\\hat{\\sigma}^2}{SST_1(1-R_1^2)}}$.",
        "<strong>Bước 3 (Tính $R^2$ và $\\bar{R}^2$):</strong> $R^2 = 1 - 100/500 = 0.80$. $\\bar{R}^2 = 1 - (1 - 0.80)\\frac{104}{100} = 1 - 0.208 = 0.792$.",
        "<strong>Bước 4 (Tính $\\hat{\\sigma}^2, \\hat{\\sigma}$):</strong> $\\hat{\\sigma}^2 = 100 / 100 = 1.0 \\Rightarrow \\hat{\\sigma} = 1.0$.",
        "<strong>Bước 5 (Tính $VIF_1$ và $se(\\hat{\\beta}_1)$):</strong> $VIF_1 = \\frac{1}{1 - 0.60} = 2.5$. $se(\\hat{\\beta}_1) = \\sqrt{\\frac{1.0}{50 \\times 0.40}} = \\sqrt{\\frac{1}{20}} = \\sqrt{0.05} \\approx 0.2236$.",
        "<strong>Bước 6 (Diễn giải):</strong> Mô hình giải thích 80% biến thiên của $y$ ($\\bar{R}^2 = 79.2\\%$). Biến $x_1$ có $VIF_1 = 2.5 < 10$ (đa cộng tuyến thấp) và sai số chuẩn của $\\hat{\\beta}_1$ là $0.2236$."
      ],
      rubric: [
        { criterion: "Tính đúng R² = 0.80 và R̄² = 0.792", points: 0.75 },
        { criterion: "Tính đúng df = 100, σ̂² = 1, σ̂ = 1", points: 0.5 },
        { criterion: "Tính đúng VIF₁ = 2.5 và se(β̂₁) ≈ 0.2236", points: 0.75 }
      ],
      commonErrors: ["Tính nhầm $df = 105 - 4 = 101$ (quên trừ hệ số chặn)."]
    },
    {
      id: "c3-e7", chapter: 3, type: "3. Bài tập tính toán", totalPoints: 2,
      title: "Tính độ chệch OVB bằng số liệu cụ thể",
      prompt: "Giả sử mô hình tổng thể đúng về chi tiêu $Y$ theo thu nhập $X_1$ và số người $X_2$ là $Y = 2 + 0.60 X_1 + 1.50 X_2 + u$. Khi hồi quy phụ $X_2$ theo $X_1$ thu được hệ số góc $\\tilde{\\delta}_1 = 0.20$. Nếu bỏ sót biến $X_2$ và chỉ ước lượng $Y$ theo $X_1$, hãy tính kỳ vọng của hệ số góc chệch $E(\\tilde{\\beta}_1)$, độ lớn phần chệch và tỷ lệ % chệch so với giá trị thực.",
      solutionSteps: [
        "<strong>Bước 1 (Dữ kiện):</strong> $\\beta_1 = 0.60, \\beta_2 = 1.50, \\tilde{\\delta}_1 = 0.20$.",
        "<strong>Bước 2 (Công thức):</strong> $E(\\tilde{\\beta}_1) = \\beta_1 + \\beta_2 \\tilde{\\delta}_1$; $\\text{Bias} = \\beta_2 \\tilde{\\delta}_1$.",
        "<strong>Bước 3 (Thay số):</strong> $\\text{Bias} = 1.50 \\times 0.20 = +0.30$; $E(\\tilde{\\beta}_1) = 0.60 + 0.30 = 0.90$.",
        "<strong>Bước 4 (Tính % chệch):</strong> $\\frac{0.30}{0.60} \\times 100\\% = +50\\%$.",
        "<strong>Bước 5 (Kết quả):</strong> $E(\\tilde{\\beta}_1) = 0.90$ (chệch lên $+0.30$ hay $+50\\%$).",
        "<strong>Bước 6 (Diễn giải kinh tế lượng):</strong> Do bỏ sót số người trong hộ (vốn có tương quan dương với thu nhập và làm tăng chi tiêu), mô hình đơn ước lượng khuynh hướng tiêu dùng biên bị phóng đại lên 0.90 thay vì mức thực 0.60."
      ],
      rubric: [
        { criterion: "Áp dụng đúng công thức Bias = β₂δ̃₁", points: 0.5 },
        { criterion: "Tính chính xác Bias = +0.30, E(β̃₁) = 0.90 và +50%", points: 1.0 },
        { criterion: "Diễn giải rõ ý nghĩa kinh tế của sự phóng đại hệ số", points: 0.5 }
      ],
      commonErrors: ["Nhầm lẫn lấy $\\beta_1 \\tilde{\\delta}_1$ thay vì $\\beta_2 \\tilde{\\delta}_1$."]
    },
    {
      id: "c3-e8", chapter: 3, type: "4. Xây dựng mô hình", totalPoints: 2,
      title: "Xây dựng mô hình hồi quy bội có dạng bậc hai và tương tác",
      prompt: "Một doanh nghiệp muốn nghiên cứu tác động của chi phí quảng cáo online ($\\text{WEB}$), chi phí quảng cáo truyền hình ($\\text{TV}$) và số năm hoạt động của cửa hàng ($\\text{AGE}$) đến doanh thu ($Q$). Biết rằng: (i) Quảng cáo WEB và TV có hiệu ứng cộng hưởng với nhau; (ii) Tác động của tuổi cửa hàng có dạng tăng dần đến một đỉnh rồi giảm dần. Hãy xây dựng mô hình kinh tế lượng phù hợp, viết công thức tác động biên của $\\text{WEB}$ và $\\text{AGE}$, và nêu kỳ vọng dấu của các hệ số.",
      solutionSteps: [
        "<strong>Bước 1 (Xây dựng mô hình):</strong><br/>$$Q = \\beta_0 + \\beta_1 \\text{WEB} + \\beta_2 \\text{TV} + \\beta_3 (\\text{WEB}\\cdot\\text{TV}) + \\beta_4 \\text{AGE} + \\beta_5 \\text{AGE}^2 + u$$",
        "<strong>Bước 2 (Tác động biên của WEB):</strong> $\\frac{\\partial Q}{\\partial \\text{WEB}} = \\beta_1 + \\beta_3 \\text{TV}$.",
        "<strong>Bước 3 (Tác động biên của AGE):</strong> $\\frac{\\partial Q}{\\partial \\text{AGE}} = \\beta_4 + 2\\beta_5 \\text{AGE}$, đạt đỉnh tại $\\text{AGE}^* = -\\frac{\\beta_4}{2\\beta_5}$.",
        "<strong>Bước 4 (Kỳ vọng dấu):</strong> $\\beta_1 > 0, \\beta_2 > 0$; vì có hiệu ứng cộng hưởng nên $\\beta_3 > 0$; vì AGE tăng đến đỉnh rồi giảm (parabol úp xuống) nên $\\beta_4 > 0$ và $\\beta_5 < 0$."
      ],
      rubric: [
        { criterion: "Viết đúng mô hình chứa biến tương tác WEB*TV và bậc hai AGE²", points: 0.75 },
        { criterion: "Viết đúng 2 công thức tác động biên", points: 0.75 },
        { criterion: "Xác định đúng kỳ vọng dấu β₃ > 0, β₄ > 0, β₅ < 0", points: 0.5 }
      ],
      commonErrors: ["Nhầm dấu parabol úp xuống thành $\\beta_5 > 0$."]
    },
    {
      id: "c3-e9", chapter: 3, type: "4. Xây dựng mô hình", totalPoints: 2,
      title: "Xây dựng mô hình Cobb–Douglas và chuyển sang dạng tuyến tính theo tham số",
      prompt: "Xuất phát từ hàm sản xuất Cobb–Douglas $Q = A K^{\\beta_1} L^{\\beta_2} e^u$, hãy: (a) Chuyển mô hình về dạng hồi quy tuyến tính theo tham số để ước lượng bằng OLS; (b) Giải thích ý nghĩa kinh tế của $\\beta_1, \\beta_2$ và $\\beta_1 + \\beta_2$; (c) Cho biết điều kiện để mô hình ước lượng được không chệch.",
      solutionSteps: [
        "<strong>Bước 1 (Lấy logarit tự nhiên hai vế):</strong> $\\ln(Q) = \\ln(A) + \\beta_1 \\ln(K) + \\beta_2 \\ln(L) + u$. Đặt $\\beta_0 = \\ln(A)$, ta được mô hình tuyến tính theo tham số: $\\ln(Q) = \\beta_0 + \\beta_1 \\ln(K) + \\beta_2 \\ln(L) + u$.",
        "<strong>Bước 2 (Ý nghĩa $\\beta_1, \\beta_2$):</strong> $\\beta_1$ là độ co giãn của sản lượng theo vốn $K$ (giữ $L$ không đổi, $K$ tăng 1% $\\Rightarrow Q$ tăng $\\beta_1\\%$); $\\beta_2$ là độ co giãn của sản lượng theo lao động $L$.",
        "<strong>Bước 3 (Ý nghĩa $\\beta_1 + \\beta_2$):</strong> Đo lường hiệu quả theo quy mô ($=1$: không đổi; $>1$: tăng; $<1$: giảm theo quy mô).",
        "<strong>Bước 4 (Điều kiện không chệch):</strong> Thỏa mãn MLR.1 – MLR.4, đặc biệt $K, L > 0$ không cộng tuyến hoàn hảo và $E(u \\mid \\ln K, \\ln L) = 0$."
      ],
      rubric: [
        { criterion: "Chuyển đổi logarit chính xác và đặt β₀ = ln(A)", points: 0.75 },
        { criterion: "Diễn giải đúng độ co giãn và hiệu quả theo quy mô", points: 0.75 },
        { criterion: "Nêu đúng điều kiện MLR.1–MLR.4", points: 0.5 }
      ],
      commonErrors: ["Viết sai sai số cộng $+u$ ngay trong hàm mũ $A K^{\\beta_1} L^{\\beta_2} + u$ (dạng cộng không lấy logarit tách ra được!)."]
    },
    {
      id: "c3-e10", chapter: 3, type: "5. Phân tích & diễn giải hệ số", totalPoints: 2,
      title: "Diễn giải mô hình số lần bị bắt giữ (Wooldridge VD 3.5)",
      prompt: "Từ VD 3.5 (Wooldridge trang 5): với $n = 2725$, ước lượng được:<br/>$\\widehat{\\text{narr86}} = 0.712 - 0.150\\,\\text{pcnv} - 0.034\\,\\text{ptime86} - 0.104\\,\\text{qemp86}$, $R^2 = 0.0413$.<br/>Trong đó <code>narr86</code>: số lần bị bắt năm 1986; <code>pcnv</code>: tỷ lệ lần bắt trước bị buộc tội (từ 0 đến 1); <code>ptime86</code>: số tháng bị giam năm 1986; <code>qemp86</code>: số quý có việc làm hợp pháp năm 1986.<br/>a) Diễn giải từng hệ số góc với mức thay đổi thực tế ($\\Delta\\text{pcnv} = 0.5$, $\\Delta\\text{ptime86} = 12$ tháng, $\\Delta\\text{qemp86} = 1$ quý).<br/>b) $R^2 = 0.0413$ rất nhỏ, liệu mô hình này có vô ích không?",
      solutionSteps: [
        "<strong>Bước 1 (Diễn giải <code>pcnv</code>):</strong> Giữ các yếu tố khác cố định, nếu tỷ lệ bị buộc tội trước đó tăng 0.5 (50 điểm phần trăm), số lần bị bắt dự đoán giảm $0.150 \\times 0.5 = 0.075$ lần/người (hay giảm 7.5 vụ trên 100 người).",
        "<strong>Bước 2 (Diễn giải <code>ptime86</code>):</strong> Giữ các yếu tố khác cố định, nếu số tháng bị giam tăng 12 tháng, số lần bị bắt giảm $0.034 \\times 12 = 0.408$ lần/người.",
        "<strong>Bước 3 (Diễn giải <code>qemp86</code>):</strong> Giữ các yếu tố khác cố định, có thêm 1 quý làm việc hợp pháp làm giảm $0.104$ lần bị bắt/người (10.4 vụ trên 100 người).",
        "<strong>Bước 4 (Đánh giá $R^2 = 0.0413$):</strong> Không hề vô ích! Trong dữ liệu chéo về hành vi cá nhân, $R^2$ thấp là rất bình thường. Mô hình vẫn có giá trị phân tích tác động nhân quả riêng phần <em>ceteris paribus</em> nếu thỏa mãn MLR.4."
      ],
      rubric: [
        { criterion: "Tính và diễn giải đúng 3 tác động riêng phần (0.075; 0.408; 0.104)", points: 1.5 },
        { criterion: "Nhận xét đúng về R² thấp trong dữ liệu vi mô/hành vi", points: 0.5 }
      ],
      commonErrors: ["Hiểu nhầm <code>pcnv</code> tính bằng % nên nhân nhầm với 50 thay vì 0.5."]
    },
    {
      id: "c3-e11", chapter: 3, type: "6. Kiểm tra điều kiện & giả định", totalPoints: 2,
      title: "Kiểm tra đa cộng tuyến hoàn hảo trong bộ dữ liệu giả định (Slide 24–25 UEH)",
      prompt: "Cho dữ liệu 5 quan sát của 3 biến $x_1, x_2, x_2^*$:<br/>$x_1 = (10, 15, 18, 24, 30)$; $x_2 = (50, 75, 90, 120, 150)$; $x_2^* = (52, 75, 97, 129, 152)$.<br/>a) Xét cặp $(x_1, x_2)$: có đa cộng tuyến hoàn hảo không? Giải thích.<br/>b) Xét cặp $(x_1, x_2^*)$: có đa cộng tuyến hoàn hảo không? Biết $r(x_1, x_2^*) = 0.9959$, tính $VIF$ của hai biến trong mô hình $y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2^* + u$ và nhận xét.",
      solutionSteps: [
        "<strong>Bước 1 (Kiểm tra cặp $x_1, x_2$):</strong> Với mọi quan sát ta đều thấy $x_2 = 5 x_1$ chính xác ($50=5\\times 10, 75=5\\times 15, \\dots, 150=5\\times 30$). Do đó $r(x_1, x_2) = 1$, xảy ra <strong>đa cộng tuyến hoàn hảo</strong> (vi phạm MLR.3).",
        "<strong>Bước 2 (Kiểm tra cặp $x_1, x_2^*$):</strong> Ta có $x_2^* = 5 x_1 + v$ với $v = (2, 0, 7, 9, 2) \\neq 0$. Vì có sai số ngẫu nhiên $v$, đây là <strong>đa cộng tuyến không hoàn hảo</strong> (nhưng rất cao).",
        "<strong>Bước 3 (Tính $R_1^2$ và $VIF$):</strong> Với mô hình 2 biến độc lập, $R_1^2 = R_2^2 = r^2 = 0.9959^2 \\approx 0.99182$.<br/>$VIF = \\frac{1}{1 - 0.99182} = \\frac{1}{0.00818} \\approx 122.2$.",
        "<strong>Bước 4 (Kết luận):</strong> $VIF \\approx 122.2 \\gg 10$ báo hiệu đa cộng tuyến cực kỳ nghiêm trọng, phương sai ước lượng bị phóng đại gấp 122 lần."
      ],
      rubric: [
        { criterion: "Chứng minh đúng x₂ = 5x₁ (ĐCT hoàn hảo)", points: 0.5 },
        { criterion: "Chỉ ra đúng x₂* = 5x₁ + v (ĐCT không hoàn hảo)", points: 0.5 },
        { criterion: "Tính chính xác R² ≈ 0.9918 và VIF ≈ 122.2, kết luận đúng", points: 1.0 }
      ],
      commonErrors: ["Quên bình phương hệ số tương quan $r$ khi thay vào công thức $VIF = 1/(1 - r^2)$."]
    },
    {
      id: "c3-e12", chapter: 3, type: "6. Kiểm tra điều kiện & giả định", totalPoints: 2,
      title: "Phân tích chiều hướng chệch OVB trong bài toán chi phí trường học (Slide 2 UEH)",
      prompt: "Xét mô hình đúng về điểm thi chuẩn hóa của trường học: $\\text{avgscore} = \\beta_0 + \\beta_1 \\text{expend} + \\beta_2 \\text{avginc} + u$ (<code>expend</code>: chi phí trên mỗi học sinh; <code>avginc</code>: thu nhập trung bình của gia đình học sinh trong trường). Giả sử một nghiên cứu bỏ sót <code>avginc</code>. Hãy phân tích dấu của $\\beta_2$, dấu của tương quan giữa <code>expend</code> và <code>avginc</code>, từ đó dự đoán chiều chệch của ước lượng $\\tilde{\\beta}_1$.",
      solutionSteps: [
        "<strong>Bước 1 (Dấu $\\beta_2$):</strong> Gia đình có thu nhập cao hơn thường đầu tư tốt hơn cho học tập của con cái $\\Rightarrow$ kỳ vọng $\\beta_2 > 0$.",
        "<strong>Bước 2 (Dấu tương quan $\\text{Corr}(\\text{expend}, \\text{avginc})$):</strong> Khu vực có hộ gia đình thu nhập cao thường thu thuế địa phương lớn hơn nên ngân sách chi trên mỗi học sinh cao hơn $\\Rightarrow \\tilde{\\delta}_1 > 0$.",
        "<strong>Bước 3 (Chiều chệch):</strong> $\\text{Bias}(\\tilde{\\beta}_1) = \\beta_2 \\tilde{\\delta}_1 > 0 \\Rightarrow \\tilde{\\beta}_1$ bị <strong>chệch lên</strong>.",
        "<strong>Bước 4 (Ý nghĩa chính sách):</strong> Hồi quy đơn sẽ thổi phồng hiệu quả của việc tăng chi tiêu trường học vì nó 'gom nhầm' cả tác động tích cực từ sự giàu có của gia đình học sinh."
      ],
      rubric: [
        { criterion: "Lập luận đúng β₂ > 0 và Corr > 0", points: 1.0 },
        { criterion: "Suy ra đúng chệch lên và giải thích ý nghĩa chính sách", points: 1.0 }
      ],
      commonErrors: ["Không liên kết giữa dấu của $\\beta_2$ và dấu tương quan để kết luận chiều chệch."]
    },
    {
      id: "c3-e13", chapter: 3, type: "7. Đọc & phân tích bảng kết quả hồi quy", totalPoints: 2.5,
      title: "Đọc bảng EViews & Phát hiện đa cộng tuyến nghiêm trọng (NEU VD 5.5)",
      prompt: "Cho kết quả EViews hồi quy sản lượng $Y$ theo chi phí vốn $K$, lao động $L$, chi phí quản lý $M$ ($n = 100$, NEU slide 171–172):<br/><div class='table-wrap'><table class='eviews-table'><thead><tr><th>Variable</th><th>Coefficient</th><th>Std. Error</th><th>t-Statistic</th><th>Prob.</th></tr></thead><tbody><tr><td>C</td><td>-488.5271</td><td>96.19136</td><td>-5.078701</td><td>0.0000</td></tr><tr><td>K</td><td>0.875197</td><td>0.610312</td><td>1.434016</td><td>0.1548</td></tr><tr><td>L</td><td>0.531746</td><td>2.452609</td><td>0.216808</td><td>0.8288</td></tr><tr><td>M</td><td>8.406298</td><td>12.25247</td><td>0.686090</td><td>0.4943</td></tr></tbody></table></div><p><code>R-squared: 0.964293; F-statistic: 864.1738; Prob(F-statistic): 0.000000</code>.<br/>Hồi quy phụ $K$ theo $L, M$ cho $R^2_K = 0.994693$; hồi quy phụ $L$ theo $K, M$ cho $R^2_L = 0.999568$.</p>a) Chỉ ra dấu hiệu mâu thuẫn kinh điển của đa cộng tuyến trong bảng trên.<br/>b) Tính $VIF_K$ và $VIF_L$.<br/>c) Đề xuất 2 cách khắc phục phù hợp theo NEU slide 173–174.",
      solutionSteps: [
        "<strong>Bước 1 (Phát hiện dấu hiệu mâu thuẫn):</strong> $R^2 = 0.9643$ cực cao và $F = 864.17$ (`Prob = 0.0000` rất có ý nghĩa toàn bộ), nhưng cả 3 biến độc lập $K, L, M$ kiểm định $t$ riêng lẻ đều KHÔNG có ý nghĩa thống kê ở mức 5% (`Prob.` lần lượt là 0.1548; 0.8288; 0.4943 đều $> 0.05$).",
        "<strong>Bước 2 (Tính $VIF_K$):</strong> $VIF_K = \\frac{1}{1 - 0.994693} = \\frac{1}{0.005307} \\approx 188.43$.",
        "<strong>Bước 3 (Tính $VIF_L$):</strong> $VIF_L = \\frac{1}{1 - 0.999568} = \\frac{1}{0.000432} \\approx 2314.81$.",
        "<strong>Bước 4 (Kết luận ĐCT):</strong> Cả hai $VIF$ đều lớn hơn 10 rất nhiều $\\Rightarrow$ mô hình bị <strong>đa cộng tuyến cực kỳ nghiêm trọng</strong>.",
        "<strong>Bước 5 (Đề xuất khắc phục):</strong> (1) Bỏ bớt biến gây cộng tuyến mạnh ($M$) nếu hợp lý thuyết (NEU VD 5.5b: khi bỏ $M$, cả $K$ và $L$ đều có `Prob = 0.0000` và $R^2_K$ giảm xuống còn 0.00298); (2) Đổi dạng hàm sang Log-Log (NEU VD 5.5c: cả 3 biến $\\ln K, \\ln L, \\ln M$ đều có ý nghĩa `Prob = 0.0000`)."
      ],
      rubric: [
        { criterion: "Chỉ đúng mâu thuẫn R², F rất cao nhưng t từng biến không có ý nghĩa", points: 0.75 },
        { criterion: "Tính đúng VIF_K ≈ 188.43 và VIF_L ≈ 2314.81", points: 1.0 },
        { criterion: "Đề xuất đúng 2 biện pháp khắc phục hợp lý", points: 0.75 }
      ],
      commonErrors: ["Thay nhầm $R^2 = 0.964293$ của mô hình chính vào công thức $VIF$ thay vì $R^2_K, R^2_L$ của hồi quy phụ."]
    },
    {
      id: "c3-e14", chapter: 3, type: "7. Đọc & phân tích bảng kết quả hồi quy", totalPoints: 2,
      title: "Đọc bảng 5 dạng hàm sản xuất của NEU (Ví dụ 2.1a–2.1e)",
      prompt: "Từ các bảng kết quả EViews trên cùng bộ dữ liệu 100 doanh nghiệp ($Y$: sản lượng, $K$: vốn, $L$: lao động – NEU slide 75–79):<br/>• Mô hình (a) Lin-Lin: $\\hat{Y} = -485.96 + 1.293 K + 2.214 L$, $R^2 = 0.9641, \\bar{R}^2 = 0.9634$.<br/>• Mô hình (b) Log-Log: $\\widehat{\\ln Y} = 0.417 + 0.622 \\ln K + 0.476 \\ln L$, $R^2 = 0.9886, \\bar{R}^2 = 0.9884$.<br/>• Mô hình (e) Tương tác: $\\hat{Y} = 393.98 + 0.766 K + 1.189 L + 0.00062 K\\cdot L$, $R^2 = 0.9820, \\bar{R}^2 = 0.9814$.<br/>a) Có được phép kết luận Mô hình (b) tốt hơn Mô hình (a) chỉ vì $R^2$ của (b) lớn hơn (0.9886 > 0.9641) không? Tại sao?<br/>b) Có được so sánh $\\bar{R}^2$ giữa Mô hình (a) và Mô hình (e) không? Kết luận thế nào?",
      solutionSteps: [
        "<strong>Bước 1 (So sánh (b) vs (a)):</strong> <strong>KHÔNG ĐƯỢC</strong> so sánh $R^2$ hay $\\bar{R}^2$ trực tiếp giữa (b) và (a), vì biến phụ thuộc khác nhau: (a) có biến phụ thuộc là $Y$, còn (b) là $\\ln(Y)$ nên tổng bình phương toàn phần $SST$ hoàn toàn khác nhau.",
        "<strong>Bước 2 (So sánh (e) vs (a)):</strong> <strong>ĐƯỢC PHÉP</strong> so sánh bằng $\\bar{R}^2$ vì cả hai mô hình có <strong>cùng biến phụ thuộc $Y$</strong> và cùng cỡ mẫu $n = 100$.",
        "<strong>Bước 3 (Kết luận giữa (a) và (e)):</strong> Vì $\\bar{R}^2_{(e)} = 0.9814 > \\bar{R}^2_{(a)} = 0.9634$, việc thêm biến tương tác $K\\cdot L$ cải thiện rõ rệt mức độ phù hợp của mô hình tuyến tính."
      ],
      rubric: [
        { criterion: "Khẳng định KHÔNG được so R² giữa (b) và (a) và giải thích đúng lý do khác biến phụ thuộc", points: 1.0 },
        { criterion: "So sánh đúng (e) và (a) bằng R̄² và rút kết luận", points: 1.0 }
      ],
      commonErrors: ["Nhìn thấy $0.9886 > 0.9641$ là kết luận ngay Log-Log tốt hơn."]
    },
    {
      id: "c3-e15", chapter: 3, type: "8. Phát hiện & giải thích sai phạm", totalPoints: 2,
      title: "Phát hiện sai lầm khi tự ý xóa biến để chữa đa cộng tuyến",
      prompt: "Một sinh viên chạy hồi quy tiền lương theo <code>educ</code>, <code>exper</code> và <code>tenure</code>, thấy <code>VIF = 11</code> nên lập tức xóa biến <code>exper</code> ra khỏi mô hình để làm giảm VIF. Hãy chỉ ra rủi ro nghiêm trọng của hành động này và giải thích sự đánh đổi chệch – hiệu quả (Bias–Variance tradeoff).",
      solutionSteps: [
        "<strong>Bước 1 (Rủi ro bỏ sót biến – OVB):</strong> Nếu <code>exper</code> thực sự tác động đến tiền lương ($\\beta_{\\text{exper}} \\neq 0$) và có tương quan với <code>educ</code> hoặc <code>tenure</code>, việc xóa <code>exper</code> sẽ làm ước lượng của các biến còn lại <strong>bị chệch</strong> (vi phạm MLR.4).",
        "<strong>Bước 2 (Đánh đổi chệch – hiệu quả):</strong> Khi xóa biến, phương sai mẫu của các hệ số còn lại giảm xuống (hiệu quả hơn), nhưng ta phải trả giá bằng độ chệch — và lưu ý rằng <strong>độ chệch không hề biến mất ngay cả khi tăng cỡ mẫu $n \\to \\infty$</strong>.",
        "<strong>Bước 3 (Khuyến nghị):</strong> Với $VIF = 11$ (chỉ nhỉnh hơn ngưỡng kinh nghiệm 10 một chút), nếu các biến quan tâm vẫn có ý nghĩa thống kê và đúng dấu thì <strong>nên giữ nguyên mô hình</strong>, hoặc thu thập thêm dữ liệu thay vì tùy tiện xóa biến quan trọng."
      ],
      rubric: [
        { criterion: "Chỉ đúng rủi ro chệch OVB khi xóa biến quan trọng", points: 0.75 },
        { criterion: "Trình bày đúng sự đánh đổi chệch – hiệu quả (chệch không hết khi mẫu lớn)", points: 0.75 },
        { criterion: "Đưa ra khuyến nghị xử lý hợp lý", points: 0.5 }
      ],
      commonErrors: ["Đồng tình rằng cứ $VIF > 10$ là phải xóa biến ngay lập tức."]
    },
    {
      id: "c3-e16", chapter: 3, type: "8. Phát hiện & giải thích sai phạm", totalPoints: 2,
      title: "Phát hiện lỗi đa cộng tuyến hoàn hảo với tổng chi phí (NEU VD 5.5)",
      prompt: "Trong doanh nghiệp, tổng chi phí $TC = K + L + M$ (với $K$: chi phí vốn, $L$: chi phí lao động, $M$: chi phí quản lý). Tại sao phần mềm EViews báo lỗi (Near singular matrix) khi chạy lệnh <code>LS Y C K L M TC</code>? Cách xử lý đúng là gì?",
      solutionSteps: [
        "<strong>Bước 1 (Xác định vi phạm):</strong> Do đẳng thức kế toán $K + L + M - TC = 0$ đúng chính xác với mọi quan sát, 4 biến độc lập $K, L, M, TC$ bị <strong>đa cộng tuyến hoàn hảo</strong>, vi phạm trực tiếp giả thiết <strong>MLR.3</strong>.",
        "<strong>Bước 2 (Nguyên nhân toán học):</strong> Ma trận biến độc lập không đủ hạng (suy biến), hệ phương trình chuẩn OLS có vô số nghiệm nên không thể tách bạch tác động riêng của từng biến.",
        "<strong>Bước 3 (Cách xử lý):</strong> Hoặc chỉ đưa 3 thành phần $(K, L, M)$ vào mô hình (bỏ $TC$), hoặc chỉ đưa tổng $TC$ vào mô hình (nếu muốn đo tác động tổng chi phí)."
      ],
      rubric: [
        { criterion: "Chỉ ra đúng quan hệ tuyến tính chính xác K + L + M - TC = 0 (vi phạm MLR.3)", points: 1.0 },
        { criterion: "Giải thích hậu quả không ước lượng được OLS và cách sửa đúng", points: 1.0 }
      ],
      commonErrors: ["Nhầm là đa cộng tuyến không hoàn hảo và đề nghị thu thập thêm mẫu (thêm mẫu không bao giờ hết ĐCT hoàn hảo!)."]
    },
    {
      id: "c3-e17", chapter: 3, type: "9. So sánh các mô hình", totalPoints: 2,
      title: "So sánh mô hình hồi quy đơn và hồi quy bội khi biến thêm vào không tương quan",
      prompt: "Xét hai mô hình: (1) $Y = \\beta_0 + \\beta_1 X + u$ và (2) $Y = \\beta_0^* + \\beta_1^* X + \\beta_2 Z + u$ (NEU slide 63). Trong hai điều kiện nào thì ước lượng hệ số góc của $X$ hoàn toàn không đổi ($\\hat{\\beta}_1 = \\hat{\\beta}_1^*$)? Khi điều kiện đó xảy ra và $\\beta_2 \\neq 0$, tại sao mô hình (2) vẫn tốt hơn mô hình (1)?",
      solutionSteps: [
        "<strong>Bước 1 (2 điều kiện để $\\hat{\\beta}_1 = \\hat{\\beta}_1^*$):</strong> (1) Ước lượng hệ số của biến thêm vào bằng 0 ($\\hat{\\beta}_2 = 0$), HOẶC (2) Hệ số tương quan mẫu giữa $X$ và $Z$ bằng 0 ($r_{X,Z} = 0$).",
        "<strong>Bước 2 (So sánh khi $r_{X,Z} = 0$ nhưng $\\beta_2 \\neq 0$):</strong> Cả hai mô hình đều cho ước lượng $\\hat{\\beta}_1$ không chệch. Tuy nhiên, khi đưa biến quan trọng $Z$ vào mô hình (2), phần biến động mà $Z$ giải thích được rút ra khỏi sai số $u$, làm phương sai sai số $\\sigma^2$ <strong>giảm xuống</strong>.",
        "<strong>Bước 3 (Kết luận):</strong> Do $\\sigma^2$ giảm trong khi $R_1^2 = r_{X,Z}^2 = 0$, ta có $\\text{Var}(\\hat{\\beta}_1^*) < \\text{Var}(\\hat{\\beta}_1)$ $\\Rightarrow$ mô hình (2) ước lượng $\\beta_1$ chính xác hơn và dự báo tốt hơn."
      ],
      rubric: [
        { criterion: "Nêu đúng 2 điều kiện β̂₂ = 0 hoặc r_{X,Z} = 0", points: 1.0 },
        { criterion: "Giải thích đúng cơ chế giảm σ² làm giảm Var(β̂₁*) khi thêm biến quan trọng độc lập", points: 1.0 }
      ],
      commonErrors: ["Nghĩ rằng $r_{X,Z} = 0$ thì thêm $Z$ vào cũng không có ích gì cho mô hình."]
    },
    {
      id: "c3-e18", chapter: 3, type: "9. So sánh các mô hình", totalPoints: 2,
      title: "So sánh 4 trường hợp dấu của mô hình bậc hai (NEU Slide 72)",
      prompt: "Cho mô hình bậc hai $Y = \\beta_0 + \\beta_1 X + \\beta_2 X^2 + u$ (chỉ xét $X > 0$). Hãy phân tích hình dạng đồ thị và quy luật biến thiên của $Y$ khi $X$ tăng trong cả 4 tổ hợp dấu của $(\\beta_2, \\beta_1)$: $(+,+)$, $(+,-)$, $(-,-)$, $(-,+)$. Cho 1 ví dụ kinh tế thực tế cho trường hợp $(-,+)$.",
      solutionSteps: [
        "<strong>Bước 1 ($\\beta_2 > 0, \\beta_1 > 0$):</strong> $\\frac{dY}{dX} = \\beta_1 + 2\\beta_2 X > 0$ và tăng theo $X$ $\\Rightarrow Y$ <strong>tăng nhanh dần</strong>.",
        "<strong>Bước 2 ($\\beta_2 > 0, \\beta_1 < 0$):</strong> Parabol ngửa lên, cực tiểu tại $X_0 = -\\beta_1/(2\\beta_2) > 0$ $\\Rightarrow Y$ <strong>giảm về đáy rồi tăng</strong> (VD: đường chi phí trung bình AC theo sản lượng).",
        "<strong>Bước 3 ($\\beta_2 < 0, \\beta_1 < 0$):</strong> $\\frac{dY}{dX} < 0$ và ngày càng âm hơn $\\Rightarrow Y$ <strong>giảm nhanh dần</strong>.",
        "<strong>Bước 4 ($\\beta_2 < 0, \\beta_1 > 0$):</strong> Parabol úp xuống, cực đại tại $X_0 = -\\beta_1/(2\\beta_2) > 0$ $\\Rightarrow Y$ <strong>tăng đến đỉnh rồi giảm</strong>. Ví dụ kinh tế: Tiền lương theo tuổi hoặc kinh nghiệm làm việc (tăng dần khi tích lũy kỹ năng, đạt đỉnh ở tuổi trung niên rồi giảm dần khi sức khỏe/năng suất giảm)."
      ],
      rubric: [
        { criterion: "Phân tích đúng 4 trường hợp dấu của (β₂, β₁)", points: 1.5 },
        { criterion: "Cho ví dụ kinh tế hợp lý cho trường hợp (-, +)", points: 0.5 }
      ],
      commonErrors: ["Nhầm cực trị tại $X_0 = +\\beta_1/(2\\beta_2)$ (thiếu dấu trừ)."]
    },
    {
      id: "c3-e19", chapter: 3, type: "10. Bài tập tổng hợp", totalPoints: 2.5,
      title: "Tổng hợp: Phân tích mô hình chi phí trường học bị đa cộng tuyến (Slide 10 UEH)",
      prompt: "Xét mô hình: $\\text{avgscore} = \\beta_0 + \\beta_1 \\text{teachexp} + \\beta_2 \\text{matexp} + \\beta_3 \\text{othexp} + u$ (chi phí giáo viên, học liệu và chi phí khác của trường học).<br/>a) Giải thích tại sao 3 biến chi phí này thường bị đa cộng tuyến cao.<br/>b) Đa cộng tuyến giữa 3 biến này có ảnh hưởng đến phương sai ước lượng của một biến thứ 4 (như tỷ lệ học sinh nam, vốn không tương quan với các khoản chi phí) nếu đưa thêm vào mô hình không?<br/>c) Đề xuất giải pháp tốt nhất cho bài toán này theo Wooldridge.",
      solutionSteps: [
        "<strong>Bước 1 (Nguyên nhân ĐCT):</strong> Các trường có nguồn lực tài chính lớn thường chi tiêu cao đồng thời cho tất cả các hạng mục (giáo viên, học liệu, cơ sở vật chất); ngược lại trường ngân sách thấp chi ít cho mọi hạng mục $\\Rightarrow$ 3 biến chi phí tương quan dương rất mạnh với nhau.",
        "<strong>Bước 2 (Ảnh hưởng tới biến không cộng tuyến):</strong> <strong>KHÔNG ảnh hưởng!</strong> Theo công thức $\\text{Var}(\\hat{\\beta}_4) = \\frac{\\sigma^2}{SST_4(1 - R_4^2)}$, vì biến thứ 4 không tương quan với 3 biến chi phí nên $R_4^2 \\approx 0 \\Rightarrow VIF_4 \\approx 1$. Chỉ phương sai của các biến bị cộng tuyến mới bị phóng đại (Slide 10 UEH).",
        "<strong>Bước 3 (Giải pháp tối ưu theo Wooldridge):</strong> Gom cả 3 khoản chi phí thành một biến tổng duy nhất: $\\text{totexp} = \\text{teachexp} + \\text{matexp} + \\text{othexp}$, vừa hết đa cộng tuyến vừa tránh được chệch do bỏ sót biến."
      ],
      rubric: [
        { criterion: "Giải thích đúng nguyên nhân kinh tế gây ĐCT giữa 3 khoản chi", points: 0.75 },
        { criterion: "Chứng minh bằng công thức rằng biến thứ 4 không bị ảnh hưởng", points: 1.0 },
        { criterion: "Đề xuất đúng giải pháp gom thành tổng chi phí totexp", points: 0.75 }
      ],
      commonErrors: ["Nghĩ rằng có đa cộng tuyến trong mô hình là làm hỏng $SE$ của TẤT CẢ các biến."]
    },
    {
      id: "c3-e20", chapter: 3, type: "10. Bài tập tổng hợp", totalPoints: 2.5,
      title: "Tổng hợp: Thiết kế & phân tích phương trình lương CEO (Wooldridge 3.7)",
      prompt: "Cho mô hình ước lượng trên 177 CEO: $\\widehat{\\ln(\\text{salary})} = 4.32 + 0.280\\,\\ln(\\text{sales}) + 0.0174\\,\\text{roe} + 0.024\\,\\text{ceoten} - 0.0006\\,\\text{ceoten}^2$, $R^2 = 0.318$ (<code>salary</code>: lương CEO; <code>sales</code>: doanh thu; <code>roe</code>: % ROE; <code>ceoten</code>: số năm làm CEO).<br/>a) Diễn giải hệ số của $\\ln(\\text{sales})$ và <code>roe</code>.<br/>b) Tính tác động biên (%) của thêm 1 năm thâm niên khi CEO đã làm được 5 năm và khi đã làm được 25 năm.<br/>c) Tìm số năm thâm niên làm lương CEO đạt cực đại.",
      solutionSteps: [
        "<strong>Bước 1 (Diễn giải $\\ln(\\text{sales})$ và <code>roe</code>):</strong><br/>• Giữ <code>roe</code> và <code>ceoten</code> cố định, doanh thu tăng 1% $\\Rightarrow$ lương CEO dự đoán tăng xấp xỉ $0.280\\%$ (dạng log-log).<br/>• Giữ <code>sales</code> và <code>ceoten</code> cố định, ROE tăng 1 điểm phần trăm $\\Rightarrow$ lương CEO dự đoán tăng xấp xỉ $100 \\times 0.0174 = 1.74\\%$ (dạng log-lin).",
        "<strong>Bước 2 (Công thức tác động biên của <code>ceoten</code>):</strong> $\\frac{\\partial \\widehat{\\ln(\\text{salary})}}{\\partial \\text{ceoten}} = 0.024 - 2(0.0006)\\,\\text{ceoten} = 0.024 - 0.0012\\,\\text{ceoten}$.",
        "<strong>Bước 3 (Tại <code>ceoten = 5</code>):</strong> $0.024 - 0.0012(5) = 0.024 - 0.006 = 0.018 \\Rightarrow$ thêm 1 năm thâm niên làm lương tăng xấp xỉ $1.8\\%$.",
        "<strong>Bước 4 (Tại <code>ceoten = 25</code>):</strong> $0.024 - 0.0012(25) = 0.024 - 0.030 = -0.006 \\Rightarrow$ thêm 1 năm thâm niên làm lương giảm xấp xỉ $0.6\\%$.",
        "<strong>Bước 5 (Điểm cực đại):</strong> $0.024 - 0.0012\\,\\text{ceoten}^* = 0 \\Rightarrow \\text{ceoten}^* = \\frac{0.024}{0.0012} = 20$ năm.",
        "<strong>Bước 6 (Ý nghĩa kinh tế):</strong> Thâm niên làm CEO ban đầu giúp tăng lương nhờ tích lũy uy tín và kinh nghiệm quản trị, đạt đỉnh tại 20 năm rồi giảm nhẹ về sau."
      ],
      rubric: [
        { criterion: "Diễn giải đúng ln(sales) (0.28%) và roe (1.74%)", points: 0.75 },
        { criterion: "Tính đúng tác động biên tại 5 năm (+1.8%) và 25 năm (-0.6%)", points: 1.0 },
        { criterion: "Tính đúng điểm cực đại = 20 năm và diễn giải kinh tế", points: 0.75 }
      ],
      commonErrors: ["Quên nhân 100% khi diễn giải hệ số <code>roe</code> và <code>ceoten</code> trong mô hình có biến phụ thuộc $\\ln(\\text{salary})$."]
    }
  ]
};
