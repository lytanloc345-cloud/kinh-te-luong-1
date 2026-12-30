window.KTL = window.KTL || {};
window.KTL.CHAPTERS = window.KTL.CHAPTERS || {};

window.KTL.CHAPTERS[2] = {
  id: 2,
  title: "Chương 2: Mô hình hồi quy hai biến",
  subtitle: "Hồi quy tuyến tính đơn, ước lượng OLS, tính chất đại số, hệ số xác định R², đổi đơn vị, các dạng hàm logarit và 5 giả thiết SLR.1–SLR.5.",
  sourceTag: "Wooldridge Ch.2 (UEH) + NEU Ch.1",
  objectives: [
    "Phân biệt chính xác Hàm hồi quy tổng thể (PRF) với Hàm hồi quy mẫu (SRF), sai số ngẫu nhiên $u_i$ với phần dư $\\hat{u}_i$.",
    "Tính thành thạo ước lượng OLS ($\\hat{\\beta}_0, \\hat{\\beta}_1$), phân rã $SST = SSE + SSR$, hệ số xác định $R^2$, $\\hat{\\sigma}^2$ và sai số chuẩn $se(\\hat{\\beta}_0), se(\\hat{\\beta}_1)$.",
    "Nắm vững quy tắc đổi đơn vị biến và diễn giải chính xác 4 dạng hàm cơ bản (lin-lin, lin-log, log-lin, log-log) cùng dạng nghịch đảo.",
    "Hiểu rõ 5 giả thiết SLR.1–SLR.5, điều kiện để OLS không chệch (Định lý 2.1), công thức phương sai (Định lý 2.2), và lưu ý về hồi quy qua gốc tọa độ."
  ],
  overviewMap: [
    {
      title: "2.1 Mô hình & PRF vs SRF",
      items: ["$y = \\beta_0 + \\beta_1 x + u$", "PRF: $E(y|x) = \\beta_0 + \\beta_1 x$", "SRF: $\\hat{y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i$", "Sai số $u_i$ vs Phần dư $\\hat{u}_i$"]
    },
    {
      title: "2.2–2.3 OLS & Hệ số R²",
      items: ["Cực tiểu hóa $SSR = \\sum \\hat{u}_i^2$", "3 tính chất đại số OLS", "$SST = SSE + SSR$", "$R^2 = SSE/SST = (r_{x,y})^2$"]
    },
    {
      title: "2.4 Đơn vị & Dạng hàm",
      items: ["Đổi đơn vị $k_0, k_1$ ($R^2$ không đổi)", "Biên tế vs Hệ số co giãn", "Lin-lin, Lin-log, Log-lin, Log-log", "Tuyến tính theo tham số"]
    },
    {
      title: "2.5–2.6 Giả thiết SLR & Gốc tọa độ",
      items: ["SLR.1–SLR.4 → Không chệch", "SLR.5 (Phương sai thuần nhất)", "$\\hat{\\sigma}^2 = SSR/(n-2)$ & $se(\\hat{\\beta}_j)$", "Hồi quy qua gốc tọa độ ($R^2$ có thể âm)"]
    }
  ],
  sections: [
    {
      title: "2.1 Định nghĩa mô hình hồi quy tuyến tính đơn, PRF & SRF",
      tag: "Slide chính",
      body: `
        <p><strong>Mô hình hồi quy tuyến tính đơn (2 biến):</strong></p>
        <div class="formula-box">$$y = \\beta_0 + \\beta_1 x + u \\quad \\text{(NEU ký hiệu: } Y = \\beta_1 + \\beta_2 X + u\\text{)}$$</div>
        <ul>
          <li>$y$: Biến phụ thuộc / biến được giải thích / biến phản ứng / biến được hồi quy.</li>
          <li>$x$: Biến độc lập / biến giải thích / biến kiểm soát / biến hồi quy.</li>
          <li>$\\beta_0$: Hệ số chặn (tung độ gốc); $\\beta_1$: Hệ số góc (độ dốc): $\\Delta y = \\beta_1 \\Delta x$ khi $\\Delta u = 0$.</li>
          <li>$u$: Sai số ngẫu nhiên (nhiễu), luôn tồn tại.</li>
        </ul>
        <p><strong>Hàm hồi quy tổng thể (PRF):</strong> Khi thỏa giả thiết kỳ vọng có điều kiện bằng 0 ($E(u \\mid x) = 0$), ta có:</p>
        <div class="formula-box">$$E(y \\mid x) = \\beta_0 + \\beta_1 x$$</div>
        <p><strong>Hàm hồi quy mẫu (SRF):</strong> Ước lượng từ một mẫu ngẫu nhiên kích thước $n$: $\\hat{y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i$ (dạng xác định) và $y_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i + \\hat{u}_i$ (dạng ngẫu nhiên), trong đó <strong>phần dư</strong> $\\hat{u}_i = y_i - \\hat{y}_i$ phản ánh sai số $u_i$.</p>
        <div class="callout warn">
          <div class="callout-title">Cảnh báo nhân quả trong hồi quy đơn (VD 2.2)</div>
          Trong $\\text{wage} = \\beta_0 + \\beta_1 \\text{educ} + u$, giả thiết $E(u \\mid \\text{educ}) = 0$ hiếm khi thỏa mãn vì những người học vấn cao hơn xét trung bình cũng thường thông minh hơn (sự thông minh nằm trong $u$).
        </div>
      `
    },
    {
      title: "2.2 Phương pháp ước lượng Bình phương nhỏ nhất thông thường (OLS)",
      tag: "Slide chính",
      body: `
        <p>OLS tìm cặp ước lượng $(\\hat{\\beta}_0, \\hat{\\beta}_1)$ sao cho <strong>tổng bình phương phần dư nhỏ nhất</strong>:</p>
        <div class="formula-box">$$\\min_{\\hat{\\beta}_0, \\hat{\\beta}_1} \\sum_{i=1}^n \\hat{u}_i^2 = \\min \\sum_{i=1}^n (y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i)^2$$</div>
        <p>Giải điều kiện bậc nhất thu được công thức ước lượng OLS:</p>
        <div class="formula-box">$$\\hat{\\beta}_1 = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^n (x_i - \\bar{x})^2} \\qquad ; \\qquad \\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$$</div>
        <p><strong>Các ví dụ kinh điển trong slide:</strong></p>
        <ul>
          <li><strong>VD 2.3 (Lương CEO & ROE):</strong> $\\widehat{\\text{salary}} = 963.191 + 18.501\\,\\text{roe}$ (ROE tăng 1% $\\Rightarrow$ lương CEO dự đoán tăng 18.501 ngàn USD).</li>
          <li><strong>VD 2.4 (Lương & Học vấn):</strong> $\\widehat{\\text{wage}} = -0.90 + 0.54\\,\\text{educ}$ (thêm 1 năm học $\\Rightarrow$ lương tăng 0.54 USD/giờ; hệ số chặn $-0.90$ không có ý nghĩa kinh tế thực tế khi $\\text{educ}=0$).</li>
          <li><strong>VD 2.5 (Bỏ phiếu & Chi tiêu tranh cử):</strong> $\\widehat{\\text{voteA}} = 26.81 + 0.464\\,\\text{shareA}$.</li>
        </ul>
      `
    },
    {
      title: "2.3 Tính chất đại số của OLS & Hệ số xác định R²",
      tag: "Slide chính + NEU",
      body: `
        <p>Trên <strong>mọi mẫu dữ liệu bất kỳ</strong> (miễn mô hình có hệ số chặn), ước lượng OLS luôn thỏa mãn 3 tính chất đại số:</p>
        <ol>
          <li>Tổng (và trung bình mẫu) các phần dư bằng 0: $\\sum_{i=1}^n \\hat{u}_i = 0 \\Rightarrow \\bar{\\hat{u}} = 0$.</li>
          <li>Hiệp phương sai mẫu giữa biến độc lập và phần dư bằng 0: $\\sum_{i=1}^n x_i \\hat{u}_i = 0$.</li>
          <li>Điểm trung bình mẫu $(\\bar{x}, \\bar{y})$ luôn nằm trên đường SRF: $\\bar{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 \\bar{x}$ (hay $\\overline{\\hat{y}} = \\bar{y}$).</li>
        </ol>
        <p><strong>Phân rã tổng mức độ biến thiên & Hệ số xác định $R^2$:</strong></p>
        <div class="formula-box">$$SST = SSE + SSR \\quad ; \\quad R^2 = \\frac{SSE}{SST} = 1 - \\frac{SSR}{SST} = (r_{x,y})^2, \\quad 0 \\le R^2 \\le 1$$</div>
        <p>Trong đó $SSE = \\hat{\\beta}_1^2 \\sum (x_i - \\bar{x})^2$. Do đó trong hồi quy đơn, nếu $\\hat{\\beta}_1 = 0$ thì $SSE = 0 \\Rightarrow R^2 = 0$.</p>
        <div class="callout warn">
          <div class="callout-title">Cảnh báo về R²</div>
          $R^2$ chỉ đo mức độ phù hợp thống kê trong mẫu, <strong>không hàm ý quan hệ nhân quả</strong> (VD: hồi quy WAGE theo IQ và hồi quy IQ theo WAGE trên <code>wage2.wf1</code> đều cho cùng $R^2 = 0.095535$).
        </div>
      `
    },
    {
      title: "2.4 Vấn đề đơn vị tính, Khái niệm tuyến tính & 4 dạng hàm Logarit",
      tag: "Slide chính + NEU",
      body: `
        <p><strong>1. Đổi đơn vị tính:</strong> Nếu $y^* = k_0 y$ và $x^* = k_1 x$ thì:</p>
        <div class="formula-box">$$\\hat{\\beta}_0^* = k_0 \\hat{\\beta}_0 \\quad ; \\quad \\hat{\\beta}_1^* = \\frac{k_0}{k_1}\\hat{\\beta}_1 \\quad ; \\quad se(\\hat{\\beta}_1^*) = \\frac{k_0}{k_1}se(\\hat{\\beta}_1) \\quad ; \\quad R^{2*} = R^2$$</div>
        <p><strong>2. Hiểu đúng 'tuyến tính' trong hồi quy:</strong> Mô hình gọi là <strong>hồi quy tuyến tính</strong> nếu nó tuyến tính <strong>theo tham số $\\beta$</strong> (không nhất thiết tuyến tính theo biến $x$). Do đó $Y = \\beta_1 + \\beta_2(1/X) + u$, $Y = \\beta_1 + \\beta_2 X + \\beta_3 X^2 + u$, $\\ln Y = \\alpha + \\beta \\ln X + u$ đều là <strong>hồi quy tuyến tính</strong>; còn $Y = \\frac{1}{\\alpha} + \\beta X + u$ hay $Y = \\frac{1}{1+e^{\\beta_1+\\beta_2 X}} + u$ là <strong>phi tuyến</strong>.</p>
        <p><strong>3. Tóm tắt các dạng hàm phổ biến (Bảng 2.3 Wooldridge & Slide 27 UEH):</strong></p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Dạng mô hình</th><th>Phương trình</th><th>Cách diễn giải hệ số góc $\\beta_1$</th></tr></thead>
            <tbody>
              <tr><td><strong>Tuyến tính (Lin-Lin)</strong></td><td>$y = \\beta_0 + \\beta_1 x + u$</td><td>$x$ tăng 1 đơn vị $\\Rightarrow y$ thay đổi $\\beta_1$ đơn vị.</td></tr>
              <tr><td><strong>Lin-Log</strong></td><td>$y = \\beta_0 + \\beta_1 \\ln(x) + u$</td><td>$x$ tăng 1% $\\Rightarrow y$ thay đổi $0.01\\beta_1 = (\\beta_1/100)$ đơn vị.</td></tr>
              <tr><td><strong>Log-Lin (Semi-log)</strong></td><td>$\\ln(y) = \\beta_0 + \\beta_1 x + u$</td><td>$x$ tăng 1 đơn vị $\\Rightarrow y$ thay đổi $(100\\beta_1)\\%$.</td></tr>
              <tr><td><strong>Log-Log (Log kép)</strong></td><td>$\\ln(y) = \\beta_0 + \\beta_1 \\ln(x) + u$</td><td>$x$ tăng 1% $\\Rightarrow y$ thay đổi $\\beta_1\\%$ (hệ số co giãn không đổi).</td></tr>
              <tr><td><strong>Nghịch đảo</strong></td><td>$y = \\beta_0 + \\beta_1(1/x) + u$</td><td>Biên tế $-\\beta_1/x^2$; khi $x \\to \\infty$, $y$ tiệm cận $\\beta_0$.</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      title: "2.5 Các giả thiết SLR.1–SLR.5, Kỳ vọng, Phương sai & Sai số chuẩn OLS",
      tag: "Slide chính",
      body: `
        <p>Vì $\\hat{\\beta}_0, \\hat{\\beta}_1$ được tính từ mẫu ngẫu nhiên nên chúng là các <strong>biến ngẫu nhiên</strong>. Để nghiên cứu kỳ vọng và phương sai của chúng, cần bộ 5 giả thiết:</p>
        <ul>
          <li><strong>SLR.1 (Tuyến tính theo tham số):</strong> $y = \\beta_0 + \\beta_1 x + u$.</li>
          <li><strong>SLR.2 (Mẫu ngẫu nhiên):</strong> $\\{(x_i, y_i) : i = 1, \\dots, n\\}$ rút ngẫu nhiên từ tổng thể.</li>
          <li><strong>SLR.3 (Biến thiên trong mẫu của $x$):</strong> $\\sum_{i=1}^n (x_i - \\bar{x})^2 > 0$.</li>
          <li><strong>SLR.4 (Kỳ vọng có điều kiện bằng 0):</strong> $E(u_i \\mid x_i) = 0$.</li>
          <li><strong>SLR.5 (Phương sai thuần nhất – Homoskedasticity):</strong> $\\text{Var}(u_i \\mid x_i) = \\sigma^2$ không đổi với mọi $x_i$. (Nếu $\\text{Var}(u_i \\mid x_i)$ là hàm của $x_i$ thì xảy ra <em>phương sai thay đổi</em> – VD 2.13).</li>
        </ul>
        <div class="callout">
          <div class="callout-title">3 Định lý nền tảng của Chương 2</div>
          <ul style="margin:0; padding-left:18px;">
            <li><strong>Định lý 2.1 (Tính không chệch):</strong> Dưới <strong>SLR.1 – SLR.4</strong> $\\Rightarrow E(\\hat{\\beta}_0) = \\beta_0$ và $E(\\hat{\\beta}_1) = \\beta_1$.</li>
            <li><strong>Định lý 2.2 (Phương sai OLS):</strong> Dưới <strong>SLR.1 – SLR.5</strong> $\\Rightarrow \\text{Var}(\\hat{\\beta}_1) = \\frac{\\sigma^2}{SST_x}$ và $\\text{Var}(\\hat{\\beta}_0) = \\frac{\\sigma^2 n^{-1}\\sum x_i^2}{SST_x}$.</li>
            <li><strong>Định lý 2.3 (Ước lượng không chệch $\\sigma^2$):</strong> $\\hat{\\sigma}^2 = \\frac{1}{n-2}\\sum \\hat{u}_i^2$ có $E(\\hat{\\sigma}^2) = \\sigma^2$. Thay $\\hat{\\sigma}$ vào ta có sai số chuẩn $se(\\hat{\\beta}_1) = \\frac{\\hat{\\sigma}}{\\sqrt{SST_x}}$.</li>
          </ul>
        </div>
      `
    },
    {
      title: "2.6 Hồi quy qua gốc tọa độ & Cách đọc bảng kết quả Excel / EViews",
      tag: "Slide chính + NEU",
      body: `
        <p><strong>Hồi quy qua gốc tọa độ ($\beta_0 = 0$):</strong> $\\tilde{y} = \\tilde{\\beta}_1 x$ với $\\tilde{\\beta}_1 = \\frac{\\sum x_i y_i}{\\sum x_i^2}$. Lưu ý quan trọng (Slide 48–50 UEH & Slide 44 NEU):</p>
        <ul>
          <li>Khi không có hệ số chặn, $\\sum \\tilde{u}_i$ không nhất thiết bằng 0 và $SST \\neq SSE + SSR$.</li>
          <li>$R^2$ tính theo công thức thông thường $1 - \\frac{\\sum(y_i - \\tilde{\\beta}_1 x_i)^2}{\\sum(y_i - \\bar{y})^2}$ <strong>có thể nhận giá trị âm</strong> (VD <code>wage2.wf1</code> cho $R^2 = -2.226$).</li>
          <li>Không được so sánh trực tiếp $R^2$ không trừ trung bình $1 - \\frac{\\sum \\tilde{u}_i^2}{\\sum y_i^2}$ với $R^2$ thông thường của mô hình có hệ số chặn.</li>
        </ul>
        <p><strong>Đọc nhanh bảng EViews (Bổ sung NEU 1.5):</strong> Cột <code>Coefficient</code> là $\\hat{\\beta}_j$; <code>Std. Error</code> là $se(\\hat{\\beta}_j)$; <code>t-Statistic</code> là $\\hat{\\beta}_j / se(\\hat{\\beta}_j)$; <code>Prob.</code> là $p$-value 2 phía; <code>S.E. of regression</code> là $\\hat{\\sigma}$; <code>Sum squared resid</code> là $SSR$ ($RSS$).</p>
      `
    }
  ],
  examples: [
    {
      title: "Ví dụ 2.1 (NEU VD 1.1): Tính tay toàn bộ ước lượng OLS, R² và SE trên mẫu n = 5",
      problem: "Cho mẫu 5 người lao động với $X$ là số năm kinh nghiệm ($1, 2, 2, 3, 4$) và $Y$ là thu nhập ($4, 6, 5, 7, 9$). Hãy ước lượng hàm hồi quy mẫu $\\hat{Y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i$, tính $R^2$, $\\hat{\\sigma}^2$ và $se(\\hat{\\beta}_1)$.",
      steps: [
        "<strong>Bước 1 (Dữ kiện & Trung bình mẫu):</strong> $n = 5$; $\\sum X_i = 12 \\Rightarrow \\bar{X} = 2.4$; $\\sum Y_i = 31 \\Rightarrow \\bar{Y} = 6.2$.",
        "<strong>Bước 2 (Tính tổng độ lệch):</strong> $x_i = X_i - 2.4 = (-1.4, -0.4, -0.4, 0.6, 1.6)$; $y_i = Y_i - 6.2 = (-2.2, -0.2, -1.2, 0.8, 2.8)$. Suy ra $\\sum x_i^2 = 5.2$, $\\sum x_i y_i = 8.6$, $SST = \\sum y_i^2 = 14.8$.",
        "<strong>Bước 3 (Công thức OLS):</strong> $\\hat{\\beta}_1 = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\frac{8.6}{5.2} \\approx 1.6538$; $\\hat{\\beta}_0 = \\bar{Y} - \\hat{\\beta}_1 \\bar{X} = 6.2 - 1.6538(2.4) \\approx 2.2308$.",
        "<strong>Bước 4 (Tính $SSE, SSR, R^2$):</strong> $SSE = \\hat{\\beta}_1^2 \\sum x_i^2 = (8.6/5.2)^2 \\times 5.2 = 8.6^2 / 5.2 \\approx 14.2231$; $SSR = 14.8 - 14.2231 = 0.5769$; $R^2 = 14.2231 / 14.8 \\approx 0.9610$ (96.1%).",
        "<strong>Bước 5 (Tính $\\hat{\\sigma}^2$ và $se(\\hat{\\beta}_1)$):</strong> $\\hat{\\sigma}^2 = \\frac{0.5769}{5 - 2} \\approx 0.1923$; $se(\\hat{\\beta}_1) = \\sqrt{\\frac{0.1923}{5.2}} \\approx 0.1923$.",
        "<strong>Bước 6 (Diễn giải kinh tế lượng):</strong> Khi số năm kinh nghiệm tăng thêm 1 năm, thu nhập trung bình dự đoán tăng khoảng 1.654 đơn vị. Số năm kinh nghiệm giải thích được 96.1% biến thiên của thu nhập trong mẫu."
      ]
    },
    {
      title: "Ví dụ 2.2: Diễn giải 2 dạng hàm Logarit (VD 2.10 & VD 2.11 Wooldridge)",
      problem: "Cho hai phương trình ước lượng: (a) $\\widehat{\\log(\\text{wage})} = 0.584 + 0.083\\,\\text{educ}$; (b) $\\widehat{\\log(\\text{salary})} = 4.822 + 0.257\\log(\\text{sales})$. Diễn giải hệ số góc của từng mô hình.",
      steps: [
        "<strong>Bước 1 (Nhận diện dạng hàm):</strong> (a) Dạng <strong>Log-Lin</strong> (semi-log); (b) Dạng <strong>Log-Log</strong> (log kép).",
        "<strong>Bước 2 (Áp dụng công thức):</strong> Log-Lin: $\\%\\Delta y \\approx (100\\beta_1)\\Delta x$; Log-Log: $\\%\\Delta y \\approx \\beta_1 \\%\\Delta x$.",
        "<strong>Bước 3 (Kết luận a):</strong> Khi số năm đi học tăng thêm 1 năm, tiền lương theo giờ dự đoán tăng xấp xỉ $100 \\times 0.083 = 8.3\\%$ (suất sinh lợi giáo dục).",
        "<strong>Bước 4 (Kết luận b):</strong> Khi doanh số bán hàng của công ty tăng 1%, tiền lương CEO dự đoán tăng xấp xỉ $0.257\\%$ (hệ số co giãn không đổi bằng 0.257)."
      ]
    }
  ],
  commonMistakes: [
    "Nhầm công thức diễn giải giữa <strong>Lin-Log</strong> ($0.01\\beta_1$ đơn vị khi $x$ tăng 1%) và <strong>Log-Lin</strong> ($100\\beta_1\\%$ khi $x$ tăng 1 đơn vị).",
    "Tính $\\hat{\\sigma}^2 = SSR / n$ thay vì $SSR / (n - 2)$ (làm ước lượng phương sai sai số bị chệch).",
    "Cho rằng mô hình $Y = \\beta_0 + \\beta_1 (1/X) + u$ là mô hình phi tuyến (thực tế là <strong>tuyến tính theo tham số</strong>!).",
    "Nhầm lẫn $SSR$ của Wooldridge (phần dư) với $SSE$ của Wooldridge (được giải thích) khi chuyển qua lại với tài liệu NEU ($RSS$ và $ESS$)."
  ],
  confusions: [
    "<strong>Phần dư $\\hat{u}_i$ vs Sai số ngẫu nhiên $u_i$:</strong> $\\hat{u}_i = y_i - \\hat{y}_i$ (tính được từ mẫu, tổng bằng 0); $u_i = y_i - \\beta_0 - \\beta_1 x_i$ (không quan sát được).",
    "<strong>Tuyến tính theo tham số vs Tuyến tính theo biến:</strong> Kinh tế lượng định nghĩa hồi quy tuyến tính dựa trên <em>tham số</em> $\\beta$, không dựa trên biến $x$.",
    "<strong>Đổi đơn vị đo:</strong> Đơn vị đo nhỏ đi $m$ lần (VD: triệu đồng → ngàn đồng) thì giá trị số của biến TĂNG $m = 1000$ lần ($x^* = 1000x$)."
  ],
  summary: [
    "OLS cực tiểu hóa tổng bình phương phần dư $SSR = \\sum \\hat{u}_i^2$, luôn thỏa $\\sum \\hat{u}_i = 0$, $\\sum x_i \\hat{u}_i = 0$ và đi qua $(\\bar{x}, \\bar{y})$.",
    "$SST = SSE + SSR$, $R^2 = SSE/SST = 1 - SSR/SST \\in [0, 1]$ (khi có hệ số chặn); $R^2$ không đổi khi đổi đơn vị biến và không hàm ý nhân quả.",
    "SLR.1–SLR.4 đảm bảo OLS không chệch; thêm SLR.5 (phương sai thuần nhất) cho công thức phương sai chuẩn $\\text{Var}(\\hat{\\beta}_1) = \\sigma^2 / SST_x$ và $\\hat{\\sigma}^2 = SSR/(n-2)$.",
    "Hồi quy qua gốc tọa độ có thể làm $R^2$ thông thường âm và không được so sánh $R^2$ trực tiếp với mô hình có hệ số chặn."
  ],

  // 20 CÂU TRẮC NGHIỆM (5 Nhận biết, 5 Thông hiểu, 5 Vận dụng, 5 Vận dụng cao) – gồm 9 câu Đề thi mẫu
  mcqs: [
    // --- NHẬN BIẾT (5 câu) ---
    {
      id: "c2-m1", chapter: 2, level: "Nhận biết", isSampleExam: true, source: "Đề thi mẫu – Câu 1",
      question: "Phần dư $\\hat{u}_i$ được hiểu như sau:",
      options: [
        "$Y_i - \\hat{Y}_i$.",
        "$Y_i - \\beta_0 - \\beta_1 X_i$.",
        "$(Y_i - \\bar{Y})^2$.",
        "$\\hat{Y}_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i$."
      ],
      answer: 0,
      explanation: "Phần dư (residual) là chênh lệch giữa giá trị thực tế $Y_i$ và giá trị ước lượng trên đường hồi quy mẫu $\\hat{Y}_i$: $\\hat{u}_i = Y_i - \\hat{Y}_i$. Phương án B là sai số ngẫu nhiên tổng thể $u_i$."
    },
    {
      id: "c2-m2", chapter: 2, level: "Nhận biết", isSampleExam: true, source: "Đề thi mẫu – Câu 10",
      question: "Trung bình mẫu của phần dư OLS (trong mô hình có hệ số chặn):",
      options: [
        "Không biết được do hàm PRF là không biết.",
        "Là một số dương.",
        "Phụ thuộc vào hệ số ước lượng của biến giải thích là âm hay dương.",
        "Bằng 0."
      ],
      answer: 3,
      explanation: "Theo tính chất đại số của OLS (phương trình 2.30 Wooldridge), với mọi mô hình có hệ số chặn thì $\\sum_{i=1}^n \\hat{u}_i = 0$, nên trung bình mẫu $\\bar{\\hat{u}} = \\frac{1}{n}\\sum \\hat{u}_i = 0$."
    },
    {
      id: "c2-m3", chapter: 2, level: "Nhận biết", isSampleExam: true, source: "Đề thi mẫu – Câu 15",
      question: "Để xác định $Y$ biến đổi như thế nào khi $X$ thay đổi 1 đơn vị, người ta dùng:",
      options: [
        "Hệ số tương quan.",
        "Các phương án còn lại đều sai.",
        "Phương trình hồi quy.",
        "Hệ số góc."
      ],
      answer: 3,
      explanation: "Hệ số góc ($\\beta_1$ theo Wooldridge hay $\\beta_2$ theo NEU) đo lường lượng thay đổi của $Y$ khi $X$ thay đổi 1 đơn vị (trong điều kiện các yếu tố khác không đổi)."
    },
    {
      id: "c2-m4", chapter: 2, level: "Nhận biết", isSampleExam: true, source: "Đề thi mẫu – Câu 19",
      question: "Ước lượng OLS thỏa mãn điều kiện:",
      options: [
        "Tổng bình phương hồi quy nhỏ nhất.",
        "Tổng bình phương phần dư nhỏ nhất.",
        "$R^2$ nhỏ nhất.",
        "Không có phương án nào đúng."
      ],
      answer: 1,
      explanation: "OLS (Ordinary Least Squares) tìm các hệ số ước lượng bằng cách cực tiểu hóa <strong>tổng bình phương phần dư</strong> $SSR = \\sum_{i=1}^n \\hat{u}_i^2$."
    },
    {
      id: "c2-m5", chapter: 2, level: "Nhận biết", isSampleExam: true, source: "Đề thi mẫu – Câu 13",
      question: "Trong mô hình $Y_i = \\beta_1 + \\beta_2 X_i + u_i$, sai số ngẫu nhiên có phương sai thay đổi nếu:",
      options: [
        "Không có điểm dị biệt.",
        "$\\text{Var}(u_i \\mid X_i = x)$ không đổi với mọi $i = 1, 2, \\dots, n$.",
        "$\\text{Var}(u_i \\mid X_i)$ là hàm của biến $X$.",
        "Biến $X$ có phân phối chuẩn."
      ],
      answer: 2,
      explanation: "Giả thiết phương sai thuần nhất (SLR.5) yêu cầu $\\text{Var}(u_i \\mid X_i) = \\sigma^2$ không phụ thuộc vào $X_i$. Khi $\\text{Var}(u_i \\mid X_i)$ phụ thuộc vào $X$ (là hàm của $X$), mô hình bị <strong>phương sai sai số thay đổi</strong>."
    },

    // --- THÔNG HIỂU (5 câu) ---
    {
      id: "c2-m6", chapter: 2, level: "Thông hiểu", isSampleExam: true, source: "Đề thi mẫu – Câu 3",
      question: "Mô hình $Y = \\beta_1 + \\beta_2 \\frac{1}{X} + u$ là mô hình tuyến tính với:",
      options: [
        "Biến số $X$.",
        "Tham số.",
        "Không có phương án nào đúng.",
        "Tham số và biến số $X$."
      ],
      answer: 1,
      explanation: "Các tham số $\\beta_1, \\beta_2$ xuất hiện tuyến tính (bậc 1), còn biến $X$ ở dạng nghịch đảo $1/X$ (phi tuyến với $X$). Do đó đây là mô hình <strong>tuyến tính theo tham số</strong> (vẫn ước lượng được bằng OLS)."
    },
    {
      id: "c2-m7", chapter: 2, level: "Thông hiểu", isSampleExam: true, source: "Đề thi mẫu – Câu 4",
      question: "Sử dụng dữ liệu thu nhập ($I$) và chi tiêu ($C$) của 100 hộ gia đình, ta ước lượng được mô hình $C = \\beta_1 + \\beta_2 I + u$. Hệ số $\\beta_2$ cho biết:",
      options: [
        "$\\dfrac{C}{I}$.",
        "$\\dfrac{\\Delta C}{\\Delta I}$.",
        "$\\dfrac{\\Delta I}{\\Delta C}$.",
        "Không có phương án nào đúng."
      ],
      answer: 1,
      explanation: "Trong mô hình tuyến tính $C = \\beta_1 + \\beta_2 I + u$, khi giữ $u$ không đổi ($\\Delta u = 0$), ta có $\\Delta C = \\beta_2 \\Delta I \\Rightarrow \\beta_2 = \\frac{\\Delta C}{\\Delta I}$ (khuynh hướng tiêu dùng biên)."
    },
    {
      id: "c2-m8", chapter: 2, level: "Thông hiểu", isSampleExam: true, source: "Đề thi mẫu – Câu 6",
      question: "Trong mô hình $Y = \\hat{\\beta}_1 + \\hat{\\beta}_2 X + \\hat{u}$, nếu $\\hat{\\beta}_2 = 0$ thì:",
      options: [
        "$R^2 = 0$.",
        "$R^2 = \\bar{Y}$.",
        "$R^2 < 0$.",
        "$0 < R^2 < 1$."
      ],
      answer: 0,
      explanation: "Trong hồi quy đơn có hệ số chặn, $SSE = \\hat{\\beta}_2^2 \\sum(X_i - \\bar{X})^2$. Khi $\\hat{\\beta}_2 = 0 \\Rightarrow SSE = 0 \\Rightarrow R^2 = SSE / SST = 0$."
    },
    {
      id: "c2-m9", chapter: 2, level: "Thông hiểu", isSampleExam: true, source: "Đề thi mẫu – Câu 9",
      question: "Hệ số $\\beta_2$ trong phương trình $Y = \\beta_1 + \\beta_2 \\ln(X) + u$ được hiểu là:",
      options: [
        "Khi $X$ thay đổi 1 đơn vị thì $Y$ thay đổi $\\beta_2$ đơn vị.",
        "Khi $X$ thay đổi 1% thì $Y$ thay đổi $0.01 \\times \\beta_2$ đơn vị.",
        "Khi $X$ thay đổi 1 đơn vị thì $Y$ thay đổi $\\beta_2 \\times 100$ đơn vị.",
        "Khi $X$ thay đổi 1 đơn vị thì $Y$ thay đổi $\\beta_2 \\times 100\\%$."
      ],
      answer: 1,
      explanation: "Đây là mô hình dạng <strong>Lin-Log</strong>: $\\Delta Y \\approx (\\beta_2 / 100)\\%\\Delta X$. Khi $X$ thay đổi 1%, thì $Y$ thay đổi xấp xỉ $0.01 \\times \\beta_2$ đơn vị."
    },
    {
      id: "c2-m10", chapter: 2, level: "Thông hiểu",
      question: "Trong các giả thiết SLR.1 – SLR.5 của mô hình hồi quy đơn, cần tối thiểu những giả thiết nào để ước lượng OLS là KHÔNG CHỆCH ($E(\\hat{\\beta}_1) = \\beta_1$)?",
      options: [
        "Chỉ cần SLR.1 và SLR.2.",
        "SLR.1, SLR.2, SLR.3 và SLR.4.",
        "Cần cả 5 giả thiết từ SLR.1 đến SLR.5.",
        "Chỉ cần SLR.4 và SLR.5."
      ],
      answer: 1,
      explanation: "Theo Định lý 2.1 (Wooldridge trang 10), chỉ cần <strong>SLR.1 – SLR.4</strong> là đủ để OLS không chệch. Giả thiết SLR.5 (phương sai thuần nhất) chỉ cần khi tính phương sai chuẩn ở Định lý 2.2."
    },

    // --- VẬN DỤNG (5 câu) ---
    {
      id: "c2-m11", chapter: 2, level: "Vận dụng",
      question: "Biết mô hình ước lượng theo đơn vị cũ là $\\hat{y} = 2 + 0.007x$ ($y$: tấn, $x$: trăm ngàn đồng). Nếu đổi đơn vị $y^*$ sang kg ($k_0 = 1000$) và $x^*$ sang triệu đồng ($k_1 = 0.1$) thì hệ số góc mới $\\hat{\\beta}_1^*$ bằng:",
      options: ["$0.0007$", "$7$", "$70$", "$700$"],
      answer: 2,
      explanation: "Áp dụng công thức đổi đơn vị (UEH slide 24): $\\hat{\\beta}_1^* = \\frac{k_0}{k_1}\\hat{\\beta}_1 = \\frac{1000}{0.1} \\times 0.007 = 10000 \\times 0.007 = 70$. (Và $\\hat{\\beta}_0^* = 1000 \\times 2 = 2000$)."
    },
    {
      id: "c2-m12", chapter: 2, level: "Vận dụng",
      question: "Một mô hình hồi quy đơn có $n = 22$ quan sát, $SST = 400$ và $SSR = 80$. Giá trị $R^2$ và ước lượng không chệch phương sai sai số $\\hat{\\sigma}^2$ lần lượt là:",
      options: [
        "$R^2 = 0.20;\\; \\hat{\\sigma}^2 = 3.64$.",
        "$R^2 = 0.80;\\; \\hat{\\sigma}^2 = 4.00$.",
        "$R^2 = 0.80;\\; \\hat{\\sigma}^2 = 3.64$.",
        "$R^2 = 0.75;\\; \\hat{\\sigma}^2 = 4.00$."
      ],
      answer: 1,
      explanation: "$R^2 = 1 - \\frac{SSR}{SST} = 1 - \\frac{80}{400} = 1 - 0.2 = 0.80$. Với hồi quy đơn $df = n - 2 = 22 - 2 = 20$, nên $\\hat{\\sigma}^2 = \\frac{SSR}{n-2} = \\frac{80}{20} = 4.00$."
    },
    {
      id: "c2-m13", chapter: 2, level: "Vận dụng",
      question: "Cho phương trình ước lượng dạng Log-Lin: $\\widehat{\\ln(\\text{wage})} = 0.584 + 0.083\\,\\text{educ}$. Nếu số năm đi học tăng thêm 2 năm, tiền lương dự đoán tăng xấp xỉ:",
      options: ["$0.166$ USD/giờ.", "$8.3\\%$.", "$16.6\\%$.", "$0.083\\%$."],
      answer: 2,
      explanation: "Trong mô hình Log-Lin, $\\%\\Delta y \\approx (100\\hat{\\beta}_1)\\Delta x = (100 \\times 0.083) \\times 2 = 16.6\\%$."
    },
    {
      id: "c2-m14", chapter: 2, level: "Vận dụng",
      question: "Cho bảng dữ liệu với $\\bar{x} = 10, \\bar{y} = 50$ và $\\hat{\\beta}_1 = 3.2$. Hệ số chặn ước lượng OLS $\\hat{\\beta}_0$ và giá trị dự đoán $\\hat{y}$ tại $x = 12$ lần lượt là:",
      options: [
        "$\\hat{\\beta}_0 = 18;\\; \\hat{y} = 56.4$.",
        "$\\hat{\\beta}_0 = 82;\\; \\hat{y} = 120.4$.",
        "$\\hat{\\beta}_0 = 18;\\; \\hat{y} = 38.4$.",
        "$\\hat{\\beta}_0 = 15;\\; \\hat{y} = 53.4$."
      ],
      answer: 0,
      explanation: "Vì đường SRF đi qua $(\\bar{x}, \\bar{y})$: $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x} = 50 - 3.2(10) = 18$. Tại $x = 12$: $\\hat{y} = 18 + 3.2(12) = 18 + 38.4 = 56.4$."
    },
    {
      id: "c2-m15", chapter: 2, level: "Vận dụng",
      question: "Biết $\\sum(x_i - \\bar{x})^2 = 25$ và $\\hat{\\sigma} = 1.5$. Sai số chuẩn của hệ số góc $se(\\hat{\\beta}_1)$ bằng:",
      options: ["$0.06$", "$0.30$", "$0.09$", "$0.60$"],
      answer: 1,
      explanation: "Áp dụng công thức $se(\\hat{\\beta}_1) = \\frac{\\hat{\\sigma}}{\\sqrt{SST_x}} = \\frac{1.5}{\\sqrt{25}} = \\frac{1.5}{5} = 0.30$."
    },

    // --- VẬN DỤNG CAO (5 câu) ---
    {
      id: "c2-m16", chapter: 2, level: "Vận dụng cao",
      question: "Trong các mô hình sau đây (Slide 36 UEH), mô hình nào KHÔNG PHẢI là mô hình hồi quy tuyến tính theo tham số?",
      options: [
        "$Y_i = \\beta_1 + \\beta_2(1/X_i) + u_i$.",
        "$\\ln Y_i = \\alpha + \\beta \\ln X_i + u_i$.",
        "$Y_i = \\beta_1 + \\beta_2 X_i + \\beta_3 X_i^2 + u_i$.",
        "$Y_i = \\frac{1}{\\alpha} + \\beta X_i + u_i$."
      ],
      answer: 3,
      explanation: "Trong phương án D, tham số $\\alpha$ nằm dưới mẫu số ($1/\\alpha$), nên không tuyến tính theo tham số $\\alpha$ (trừ khi đặt lại tham số mới $\\gamma = 1/\\alpha$). Ba mô hình A, B, C đều tuyến tính theo tham số."
    },
    {
      id: "c2-m17", chapter: 2, level: "Vận dụng cao",
      question: "Khi ước lượng hồi quy qua gốc tọa độ $\\tilde{y} = \\tilde{\\beta}_1 x$ (bỏ hệ số chặn), phát biểu nào sau đây là ĐÚNG?",
      options: [
        "Tổng các phần dư $\\sum \\tilde{u}_i$ luôn luôn bằng 0.",
        "$R^2$ tính theo công thức thông thường $1 - SSR/SST$ có thể nhận giá trị âm.",
        "Ta có thể so sánh trực tiếp $R^2$ không trừ trung bình với $R^2$ của mô hình có hệ số chặn.",
        "Ước lượng $\\tilde{\\beta}_1$ luôn không chệch ngay cả khi $\\beta_0 \\neq 0$."
      ],
      answer: 1,
      explanation: "Slide 48–50 UEH & Slide 44 NEU: Khi bỏ hệ số chặn, $SST \\neq SSE + SSR$, tổng phần dư không nhất thiết bằng 0, $R^2$ thông thường có thể âm (VD `wage2.wf1` $R^2 = -2.226$), và nếu $\\beta_0 \\neq 0$ thực sự thì $\\tilde{\\beta}_1$ sẽ bị chệch."
    },
    {
      id: "c2-m18", chapter: 2, level: "Vận dụng cao",
      question: "Cho hồi quy đơn $Y$ theo $X$ (có hệ số chặn) cho $R^2 = 0.64$ và $\\hat{\\beta}_1 = -2.5$. Hệ số tương quan mẫu $r_{X,Y}$ giữa $X$ và $Y$ là:",
      options: ["$+0.80$", "$-0.80$", "$-0.64$", "Không đủ dữ kiện để xác định dấu."],
      answer: 1,
      explanation: "Trong hồi quy đơn có hệ số chặn, $R^2 = (r_{X,Y})^2 \\Rightarrow |r_{X,Y}| = \\sqrt{0.64} = 0.80$. Vì $\\hat{\\beta}_1 = r_{X,Y}\\frac{s_Y}{s_X} = -2.5 < 0$, dấu của $r_{X,Y}$ cùng dấu với $\\hat{\\beta}_1$, nên $r_{X,Y} = -0.80$."
    },
    {
      id: "c2-m19", chapter: 2, level: "Vận dụng cao",
      question: "Một sinh viên hồi quy <code>WAGE</code> theo <code>IQ</code> trên 935 quan sát được $R^2 = 0.0955$, sau đó đổi ngược lại hồi quy <code>IQ</code> theo <code>WAGE</code> trên cùng dữ liệu. Hệ số $R^2$ mới bằng bao nhiêu và điều này nói lên điều gì?",
      options: [
        "$R^2$ mới bằng $1 - 0.0955 = 0.9045$.",
        "$R^2$ mới vẫn đúng bằng $0.0955$, chứng tỏ $R^2$ không xác định được chiều nhân quả giữa hai biến.",
        "$R^2$ mới bằng $1/0.0955$.",
        "$R^2$ mới bằng 0."
      ],
      answer: 1,
      explanation: "Slide 22 UEH (<code>wage2.wf1</code>): Vì $R^2 = (r_{X,Y})^2 = (r_{Y,X})^2$, đổi vai trò $Y$ và $X$ trong hồi quy đơn cho đúng cùng giá trị $R^2 = 0.095535$. Điều này khẳng định $R^2$ không hề cho biết chiều nhân quả."
    },
    {
      id: "c2-m20", chapter: 2, level: "Vận dụng cao",
      question: "Nếu tăng gấp đôi độ lệch chuẩn của sai số ngẫu nhiên $\\sigma$ (tức $\\sigma^2$ tăng 4 lần) trong khi giữ nguyên dữ liệu $x$, thì sai số chuẩn đúng của $\\hat{\\beta}_1$ thay đổi như thế nào?",
      options: [
        "Tăng 4 lần.",
        "Tăng 2 lần.",
        "Giảm 2 lần.",
        "Không đổi."
      ],
      answer: 1,
      explanation: "Ta có $sd(\\hat{\\beta}_1) = \\sqrt{\\text{Var}(\\hat{\\beta}_1)} = \\frac{\\sigma}{\\sqrt{SST_x}}$. Khi $\\sigma$ tăng 2 lần (phương sai $\\sigma^2$ tăng 4 lần) và $SST_x$ không đổi thì $sd(\\hat{\\beta}_1)$ tăng 2 lần."
    }
  ],

  // 20 BÀI TỰ LUẬN (đủ 10 dạng bài, lời giải 6 bước)
  essays: [
    {
      id: "c2-e1", chapter: 2, type: "1. Giải thích lý thuyết", totalPoints: 2,
      title: "Phân biệt PRF và SRF, sai số uᵢ và phần dư ûᵢ",
      prompt: "Phân biệt rõ: (a) Hàm hồi quy tổng thể (PRF) và Hàm hồi quy mẫu (SRF) về tính duy nhất và khả năng biết được; (b) Sai số ngẫu nhiên $u_i$ và phần dư $\\hat{u}_i$. Viết cả dạng xác định và dạng ngẫu nhiên của PRF và SRF.",
      solutionSteps: [
        "<strong>Bước 1 (PRF):</strong> Dạng xác định: $E(y \\mid x) = \\beta_0 + \\beta_1 x$; Dạng ngẫu nhiên: $y = \\beta_0 + \\beta_1 x + u$. PRF là <strong>duy nhất</strong> trong tổng thể nhưng <strong>không biết được</strong>.",
        "<strong>Bước 2 (SRF):</strong> Dạng xác định: $\\hat{y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i$; Dạng ngẫu nhiên: $y_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i + \\hat{u}_i$. SRF <strong>biết được</strong> từ mẫu nhưng <strong>không duy nhất</strong> (phụ thuộc vào mẫu cụ thể rút ra).",
        "<strong>Bước 3 (Phân biệt $u_i$ và $\\hat{u}_i$):</strong> $u_i = y_i - \\beta_0 - \\beta_1 x_i$ là sai số tổng thể (không quan sát được); $\\hat{u}_i = y_i - \\hat{y}_i$ là phần dư mẫu (tính được, phản ánh $u_i$).",
        "<strong>Bước 4 (Ý nghĩa):</strong> Ta dùng SRF để ước lượng PRF, và dùng các tính chất của phần dư $\\hat{u}_i$ để đánh giá độ phù hợp và kiểm định giả thiết về $u_i$."
      ],
      rubric: [
        { criterion: "Viết đúng dạng xác định và ngẫu nhiên của PRF & SRF", points: 0.75 },
        { criterion: "Nêu đúng tính duy nhất & biết/không biết của PRF vs SRF", points: 0.75 },
        { criterion: "Phân biệt chính xác uᵢ và ûᵢ", points: 0.5 }
      ],
      commonErrors: ["Viết nhầm $+\\hat{u}_i$ vào phương trình dạng xác định $\\hat{y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i$."]
    },
    {
      id: "c2-e2", chapter: 2, type: "1. Giải thích lý thuyết", totalPoints: 2,
      title: "Ý nghĩa của 5 giả thiết SLR.1 – SLR.5 trong hồi quy đơn",
      prompt: "Liệt kê và giải thích ngắn gọn ý nghĩa của 5 giả thiết SLR.1 – SLR.5 (Wooldridge). Chỉ rõ giả thiết nào đảm bảo tính không chệch của OLS và giả thiết nào cần thêm để thiết lập công thức phương sai chuẩn.",
      solutionSteps: [
        "<strong>Bước 1 (SLR.1 – Tuyến tính theo tham số):</strong> $y = \\beta_0 + \\beta_1 x + u$ trong tổng thể.",
        "<strong>Bước 2 (SLR.2 – Mẫu ngẫu nhiên):</strong> Các quan sát $(x_i, y_i)$ được rút ngẫu nhiên độc lập từ tổng thể.",
        "<strong>Bước 3 (SLR.3 – Biến thiên trong mẫu):</strong> $\\sum(x_i - \\bar{x})^2 > 0$ (các giá trị $x_i$ không giống hệt nhau, đảm bảo mẫu số của $\\hat{\\beta}_1$ khác 0).",
        "<strong>Bước 4 (SLR.4 – Kỳ vọng có điều kiện bằng 0):</strong> $E(u_i \\mid x_i) = 0$ ($x$ không chứa thông tin về trung bình của $u$). Kết hợp <strong>SLR.1–SLR.4</strong> đảm bảo OLS <strong>không chệch</strong> (Định lý 2.1).",
        "<strong>Bước 5 (SLR.5 – Phương sai thuần nhất):</strong> $\\text{Var}(u_i \\mid x_i) = \\sigma^2$ không đổi theo $x_i$. Cần thêm SLR.5 để có công thức phương sai $\\text{Var}(\\hat{\\beta}_1) = \\sigma^2/SST_x$ (Định lý 2.2) và $\\hat{\\sigma}^2$ không chệch (Định lý 2.3)."
      ],
      rubric: [
        { criterion: "Liệt kê và giải thích đúng 5 giả thiết SLR.1–SLR.5", points: 1.25 },
        { criterion: "Phân tách đúng vai trò SLR.1–4 (không chệch) và SLR.5 (phương sai)", points: 0.75 }
      ],
      commonErrors: ["Nói rằng cần SLR.5 để OLS không chệch (sai!)."]
    },
    {
      id: "c2-e3", chapter: 2, type: "2. Chứng minh & trình bày công thức", totalPoints: 2,
      title: "Thiết lập công thức ước lượng OLS từ bài toán cực tiểu hóa SSR",
      prompt: "Xuất phát từ hàm mục tiêu $S(\\hat{\\beta}_0, \\hat{\\beta}_1) = \\sum_{i=1}^n (y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i)^2 \\to \\min$, hãy lấy đạo hàm riêng bậc nhất để chứng minh 3 tính chất đại số của OLS và suy ra công thức $\\hat{\\beta}_0, \\hat{\\beta}_1$.",
      solutionSteps: [
        "<strong>Bước 1 (Điều kiện bậc nhất theo $\\hat{\\beta}_0$):</strong> $\\frac{\\partial S}{\\partial \\hat{\\beta}_0} = -2\\sum_{i=1}^n (y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i) = 0 \\Rightarrow \\sum \\hat{u}_i = 0$ (Tính chất 1).",
        "<strong>Bước 2 (Suy ra $\\hat{\\beta}_0$):</strong> Chia hai vế cho $n$: $\\bar{y} - \\hat{\\beta}_0 - \\hat{\\beta}_1 \\bar{x} = 0 \\Rightarrow \\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$ (Tính chất 3: đường SRF đi qua $(\\bar{x}, \\bar{y})$).",
        "<strong>Bước 3 (Điều kiện bậc nhất theo $\\hat{\\beta}_1$):</strong> $\\frac{\\partial S}{\\partial \\hat{\\beta}_1} = -2\\sum_{i=1}^n x_i(y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i) = 0 \\Rightarrow \\sum x_i \\hat{u}_i = 0$ (Tính chất 2).",
        "<strong>Bước 4 (Thay $\\hat{\\beta}_0$ để tìm $\\hat{\\beta}_1$):</strong> $\\sum x_i[(y_i - \\bar{y}) - \\hat{\\beta}_1(x_i - \\bar{x})] = 0$. Vì $\\sum \\bar{x}(y_i-\\bar{y})=0$ và $\\sum \\bar{x}(x_i-\\bar{x})=0$, suy ra $\\hat{\\beta}_1 = \\frac{\\sum(x_i-\\bar{x})(y_i-\\bar{y})}{\\sum(x_i-\\bar{x})^2}$ (với $\\sum(x_i-\\bar{x})^2 > 0$)."
      ],
      rubric: [
        { criterion: "Lấy đúng 2 đạo hàm riêng và suy ra ∑ûᵢ = 0, ∑xᵢûᵢ = 0", points: 1.0 },
        { criterion: "Rút đúng công thức β̂₀ và β̂₁", points: 1.0 }
      ],
      commonErrors: ["Quên điều kiện $\\sum(x_i-\\bar{x})^2 > 0$ khi chia để rút $\\hat{\\beta}_1$."]
    },
    {
      id: "c2-e4", chapter: 2, type: "2. Chứng minh & trình bày công thức", totalPoints: 2,
      title: "Chứng minh phân rã SST = SSE + SSR và công thức R²",
      prompt: "Chứng minh đẳng thức $SST = SSE + SSR$ trong mô hình hồi quy đơn có hệ số chặn, chỉ rõ vai trò của tính chất đại số OLS trong bước khử tích chéo, và từ đó định nghĩa hệ số xác định $R^2$.",
      solutionSteps: [
        "<strong>Bước 1 (Tách độ lệch):</strong> Với mọi $i$, viết $y_i - \\bar{y} = (y_i - \\hat{y}_i) + (\\hat{y}_i - \\bar{y}) = \\hat{u}_i + (\\hat{y}_i - \\bar{y})$.",
        "<strong>Bước 2 (Bình phương và lấy tổng):</strong> $\\sum(y_i - \\bar{y})^2 = \\sum(\\hat{y}_i - \\bar{y})^2 + \\sum \\hat{u}_i^2 + 2\\sum \\hat{u}_i(\\hat{y}_i - \\bar{y})$.",
        "<strong>Bước 3 (Khử tích chéo nhờ tính chất OLS):</strong> Ta có $\\sum \\hat{u}_i(\\hat{y}_i - \\bar{y}) = \\sum \\hat{u}_i(\\hat{\\beta}_0 + \\hat{\\beta}_1 x_i - \\bar{y}) = (\\hat{\\beta}_0 - \\bar{y})\\sum \\hat{u}_i + \\hat{\\beta}_1\\sum x_i \\hat{u}_i = 0 + 0 = 0$.",
        "<strong>Bước 4 (Kết luận & $R^2$):</strong> Suy ra $SST = SSE + SSR$. Chia hai vế cho $SST$: $1 = \\frac{SSE}{SST} + \\frac{SSR}{SST} \\Rightarrow R^2 = \\frac{SSE}{SST} = 1 - \\frac{SSR}{SST} \\in [0, 1]$."
      ],
      rubric: [
        { criterion: "Tách đúng yᵢ - ȳ và khai triển bình phương", points: 0.75 },
        { criterion: "Chứng minh chính xác tích chéo = 0 nhờ ∑ûᵢ = 0 và ∑xᵢûᵢ = 0", points: 0.75 },
        { criterion: "Suy ra R² và khoảng giá trị [0, 1]", points: 0.5 }
      ],
      commonErrors: ["Không chứng minh số hạng tích chéo bằng 0 mà bỏ thẳng."]
    },
    {
      id: "c2-e5", chapter: 2, type: "3. Bài tập tính toán", totalPoints: 3,
      title: "Tính tay OLS, R², σ̂² và SE(β̂₁) cho dữ liệu chi phí quảng cáo – doanh thu",
      prompt: "Cho dữ liệu 5 cửa hàng với $X$ là chi phí quảng cáo (triệu đồng) và $Y$ là doanh thu (triệu đồng):<br/>$X = (2,\\; 4,\\; 6,\\; 8,\\; 10)$ và $Y = (10,\\; 14,\\; 18,\\; 25,\\; 28)$.<br/>a) Ước lượng hàm hồi quy mẫu OLS $\\hat{Y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_i$.<br/>b) Tính $SST, SSE, SSR$ và hệ số xác định $R^2$.<br/>c) Tính $\\hat{\\sigma}^2, \\hat{\\sigma}$ và sai số chuẩn $se(\\hat{\\beta}_1)$, sau đó diễn giải kết quả.",
      solutionSteps: [
        "<strong>Bước 1 (Dữ kiện):</strong> $n = 5$; $\\bar{X} = \\frac{2+4+6+8+10}{5} = 6$; $\\bar{Y} = \\frac{10+14+18+25+28}{5} = 19$.",
        "<strong>Bước 2 (Công thức):</strong> $\\hat{\\beta}_1 = \\frac{\\sum x_i y_i}{\\sum x_i^2}$; $\\hat{\\beta}_0 = \\bar{Y} - \\hat{\\beta}_1 \\bar{X}$; $SSE = \\hat{\\beta}_1^2 \\sum x_i^2$; $R^2 = \\frac{SSE}{SST}$; $\\hat{\\sigma}^2 = \\frac{SSR}{n-2}$; $se(\\hat{\\beta}_1) = \\sqrt{\\frac{\\hat{\\sigma}^2}{\\sum x_i^2}}$.",
        "<strong>Bước 3 (Tính bảng độ lệch):</strong> $x_i = (-4, -2, 0, 2, 4)$; $y_i = (-9, -5, -1, 6, 9)$. Ta được: $\\sum x_i^2 = 16+4+0+4+16 = 40$; $\\sum x_i y_i = 36+10+0+12+36 = 94$; $SST = \\sum y_i^2 = 81+25+1+36+81 = 224$.",
        "<strong>Bước 4 (Tính toán từng bước):</strong><br/>• $\\hat{\\beta}_1 = 94 / 40 = 2.35$; $\\hat{\\beta}_0 = 19 - 2.35 \\times 6 = 19 - 14.1 = 4.9$.<br/>• $SSE = 2.35^2 \\times 40 = 5.5225 \\times 40 = 220.9$; $SSR = 224 - 220.9 = 3.1$.<br/>• $R^2 = 220.9 / 224 \\approx 0.9862$ (98.62%).<br/>• $\\hat{\\sigma}^2 = 3.1 / (5 - 2) = 1.0333$; $\\hat{\\sigma} = \\sqrt{1.0333} \\approx 1.0165$.<br/>• $se(\\hat{\\beta}_1) = \\sqrt{1.0333 / 40} = \\sqrt{0.02583} \\approx 0.1607$.",
        "<strong>Bước 5 (Kết quả):</strong> $\\hat{Y}_i = 4.9 + 2.35 X_i$; $R^2 = 98.62\\%$; $se(\\hat{\\beta}_1) = 0.1607$.",
        "<strong>Bước 6 (Diễn giải kinh tế lượng):</strong> Khi chi phí quảng cáo tăng thêm 1 triệu đồng, doanh thu trung bình dự đoán tăng 2.35 triệu đồng. Biến chi phí quảng cáo giải thích được 98.62% sự biến động của doanh thu trong mẫu."
      ],
      rubric: [
        { criterion: "Tính đúng x̄, ȳ, ∑xᵢ², ∑xᵢyᵢ, SST", points: 0.75 },
        { criterion: "Tính đúng β̂₁ = 2.35 và β̂₀ = 4.9", points: 0.75 },
        { criterion: "Tính đúng SSE = 220.9, SSR = 3.1, R² = 98.62%", points: 0.75 },
        { criterion: "Tính đúng σ̂², se(β̂₁) và diễn giải chính xác", points: 0.75 }
      ],
      commonErrors: ["Chia $SSR$ cho 5 thay vì $n - 2 = 3$.", "Lấy nhầm $se(\\hat{\\beta}_1) = \\hat{\\sigma}^2 / \\sum x_i^2$ mà quên khai căn."]
    },
    {
      id: "c2-e6", chapter: 2, type: "3. Bài tập tính toán", totalPoints: 2,
      title: "Bài tập đổi đơn vị tính của cả hai biến (NEU 1.6 & UEH 2.4)",
      prompt: "Một mô hình hồi quy chi tiêu ($C$, triệu đồng/tháng) theo thu nhập ($I$, triệu đồng/tháng) ước lượng được:<br/>$\\hat{C} = 1.5 + 0.72 I$, với $se(\\hat{\\beta}_0) = 0.40$, $se(\\hat{\\beta}_1) = 0.06$, $R^2 = 0.81$.<br/>Hãy viết lại phương trình hồi quy mẫu, các sai số chuẩn và $R^2$ nếu:<br/>a) Đổi $C^*$ sang <strong>triệu đồng/năm</strong> và giữ nguyên $I$ (triệu đồng/tháng).<br/>b) Đổi $C^*$ sang <strong>ngàn đồng/tháng</strong> và đổi $I^*$ sang <strong>tỷ đồng/năm</strong>.",
      solutionSteps: [
        "<strong>Bước 1 (Dữ kiện):</strong> $\\hat{\\beta}_0 = 1.5, \\hat{\\beta}_1 = 0.72, se(\\hat{\\beta}_0) = 0.40, se(\\hat{\\beta}_1) = 0.06, R^2 = 0.81$.",
        "<strong>Bước 2 (Công thức):</strong> Với $y^* = k_0 y, x^* = k_1 x$: $\\hat{\\beta}_0^* = k_0 \\hat{\\beta}_0$; $\\hat{\\beta}_1^* = \\frac{k_0}{k_1}\\hat{\\beta}_1$; $se$ nhân cùng tỷ lệ; $R^{2*} = R^2$.",
        "<strong>Bước 3 (Câu a – xác định $k_0, k_1$):</strong> 1 triệu/tháng = 12 triệu/năm $\\Rightarrow k_0 = 12, k_1 = 1$.",
        "<strong>Bước 4 (Tính câu a):</strong> $\\hat{\\beta}_0^* = 12(1.5) = 18$; $\\hat{\\beta}_1^* = 12(0.72) = 8.64$; $se(\\hat{\\beta}_0^*) = 4.8$; $se(\\hat{\\beta}_1^*) = 0.72$; $R^{2*} = 0.81$.",
        "<strong>Bước 5 (Câu b – xác định $k_0, k_1$ & tính):</strong> 1 triệu/tháng = 1000 ngàn/tháng $\\Rightarrow k_0 = 1000$. 1 triệu/tháng = 12 triệu/năm = $12/1000 = 0.012$ tỷ/năm $\\Rightarrow k_1 = 0.012$.<br/>$\\hat{\\beta}_0^* = 1000(1.5) = 1500$; $\\hat{\\beta}_1^* = \\frac{1000}{0.012}(0.72) = 60000$; $se(\\hat{\\beta}_0^*) = 400$; $se(\\hat{\\beta}_1^*) = \\frac{1000}{0.012}(0.06) = 5000$; $R^{2*} = 0.81$.",
        "<strong>Bước 6 (Diễn giải):</strong> Đổi đơn vị chỉ co giãn hệ số và sai số chuẩn theo tỷ lệ tuyến tính, hoàn toàn không ảnh hưởng đến độ phù hợp $R^2$ hay ý nghĩa kinh tế gốc."
      ],
      rubric: [
        { criterion: "Tính đúng câu a (k₀=12, k₁=1)", points: 0.75 },
        { criterion: "Xác định đúng k₀=1000, k₁=0.012 và tính đúng câu b", points: 1.0 },
        { criterion: "Khẳng định đúng R² không đổi ở cả hai trường hợp", points: 0.25 }
      ],
      commonErrors: ["Xác định ngược $k_1 = 1000/12$ thay vì $12/1000$ khi đổi từ triệu/tháng sang tỷ/năm."]
    },
    {
      id: "c2-e7", chapter: 2, type: "4. Xây dựng mô hình", totalPoints: 2,
      title: "Chọn dạng hàm phù hợp (Log-Log, Log-Lin, Lin-Log) cho bài toán kinh tế",
      prompt: "Với mỗi mục tiêu nghiên cứu sau, hãy đề xuất dạng mô hình hồi quy hai biến phù hợp nhất và giải thích tại sao:<br/>a) Đo độ co giãn không đổi của lượng cầu cà phê ($Q$) theo giá bán ($P$).<br/>b) Đo tỷ lệ tăng trưởng (%) hàng năm của tiền lương ($W$) theo số năm kinh nghiệm ($E$).<br/>c) Phân tích đường cong Phillips: tỷ lệ lạm phát ($\\text{INF}$) giảm chậm dần về một ngưỡng tiệm cận khi tỷ lệ thất nghiệp ($\\text{UNE}$) tăng rất cao.",
      solutionSteps: [
        "<strong>Bước 1 (Câu a – Log-Log):</strong> $\\ln(Q) = \\beta_0 + \\beta_1 \\ln(P) + u$. Vì dạng log-log cho hệ số co giãn không đổi $E_{QP} = \\beta_1$ (kỳ vọng $\\beta_1 < 0$).",
        "<strong>Bước 2 (Câu b – Log-Lin):</strong> $\\ln(W) = \\beta_0 + \\beta_1 E + u$. Vì dạng log-lin (mô hình tăng trưởng) cho biết $E$ tăng 1 năm thì $W$ tăng $100\\beta_1\\%$.",
        "<strong>Bước 3 (Câu c – Nghịch đảo):</strong> $\\text{INF} = \\beta_0 + \\beta_1 (1/\\text{UNE}) + u$ (NEU slide 73). Khi $\\text{UNE} \\to \\infty$, $\\text{INF}$ tiệm cận $\\beta_0$; nếu $\\beta_1 > 0$ thì lạm phát giảm chậm dần khi thất nghiệp tăng.",
        "<strong>Bước 4 (Kiểm tra tính tuyến tính):</strong> Cả 3 mô hình trên đều tuyến tính theo tham số nên đều ước lượng được bằng OLS."
      ],
      rubric: [
        { criterion: "Đề xuất đúng Log-Log cho câu a và giải thích", points: 0.65 },
        { criterion: "Đề xuất đúng Log-Lin cho câu b và giải thích", points: 0.65 },
        { criterion: "Đề xuất đúng dạng Nghịch đảo cho câu c và giải thích", points: 0.7 }
      ],
      commonErrors: ["Dùng nhầm Lin-Log cho câu b thay vì Log-Lin."]
    },
    {
      id: "c2-e8", chapter: 2, type: "4. Xây dựng mô hình", totalPoints: 2,
      title: "Quyết định có nên bỏ hệ số chặn (Hồi quy qua gốc tọa độ) không?",
      prompt: "Một sinh viên ước lượng mối quan hệ giữa tổng chi phí sản xuất ($TC$) và sản lượng ($Q$) của doanh nghiệp, rồi đề xuất bỏ hệ số chặn để ép mô hình đi qua gốc tọa độ: $TC = \\beta_1 Q + u$. Hãy đánh giá đề xuất này về cả mặt lý thuyết kinh tế lẫn kỹ thuật kinh tế lượng.",
      solutionSteps: [
        "<strong>Bước 1 (Góc độ kinh tế vi mô):</strong> Trong ngắn hạn, doanh nghiệp luôn có <strong>chi phí cố định (FC > 0)</strong> ngay cả khi sản lượng $Q = 0$ (tiền thuê xưởng, khấu hao máy móc). Do đó $\\beta_0 = FC > 0$, không thể ép bằng 0.",
        "<strong>Bước 2 (Góc độ kỹ thuật OLS):</strong> Nếu $\\beta_0 \\neq 0$ thực sự mà ép bỏ hệ số chặn, ước lượng $\\tilde{\\beta}_1$ sẽ <strong>bị chệch</strong>.",
        "<strong>Bước 3 (Hệ lụy thống kê):</strong> Không có hệ số chặn thì $\\sum \\tilde{u}_i \\neq 0$, $SST \\neq SSE + SSR$, và $R^2$ tính thông thường có thể âm (mất ý nghĩa so sánh).",
        "<strong>Bước 4 (Kết luận):</strong> Phải giữ lại hệ số chặn: $TC = \\beta_0 + \\beta_1 Q + u$ (kể cả khi $\\beta_0$ không có ý nghĩa kinh tế ở các bài toán khác, vẫn nên giữ vì lý do kỹ thuật)."
      ],
      rubric: [
        { criterion: "Phân tích đúng chi phí cố định (FC > 0) về mặt kinh tế", points: 0.75 },
        { criterion: "Chỉ rõ hậu quả kỹ thuật: ước lượng chệch và R² có thể âm", points: 0.75 },
        { criterion: "Kết luận giữ lại hệ số chặn đúng đắn", points: 0.5 }
      ],
      commonErrors: ["Đồng tình bỏ hệ số chặn vì thấy $Q=0$ thì không sản xuất."]
    },
    {
      id: "c2-e9", chapter: 2, type: "5. Phân tích & diễn giải hệ số", totalPoints: 2,
      title: "Diễn giải hệ số 4 dạng hàm với số liệu cụ thể",
      prompt: "Cho 4 phương trình ước lượng độc lập (với $W$: lương theo giờ tính bằng USD; $E$: số năm đi học; $S$: doanh số công ty tính bằng triệu USD):<br/>(1) $\\hat{W} = -0.90 + 0.54 E$<br/>(2) $\\widehat{\\ln(W)} = 0.584 + 0.083 E$<br/>(3) $\\hat{W} = 1.25 + 2.40 \\ln(S)$<br/>(4) $\\widehat{\\ln(W)} = 1.10 + 0.257 \\ln(S)$<br/>Hãy diễn giải chính xác ý nghĩa kinh tế của từng hệ số góc (kèm đơn vị) và nhận xét hệ số chặn của phương trình (1).",
      solutionSteps: [
        "<strong>Bước 1 (Phương trình 1 – Lin-Lin):</strong> Khi số năm đi học tăng thêm 1 năm, tiền lương dự đoán tăng 0.54 USD/giờ. Hệ số chặn $-0.90$ cho biết khi $E=0$ lương dự đoán là $-0.90$ USD/giờ — <strong>không có ý nghĩa kinh tế</strong> (vì lương không thể âm), chỉ mang ý nghĩa kỹ thuật ngoại suy.",
        "<strong>Bước 2 (Phương trình 2 – Log-Lin):</strong> Khi số năm đi học tăng thêm 1 năm, tiền lương dự đoán tăng xấp xỉ $100 \\times 0.083 = 8.3\\%$.",
        "<strong>Bước 3 (Phương trình 3 – Lin-Log):</strong> Khi doanh số công ty tăng 1%, tiền lương dự đoán tăng xấp xỉ $2.40 / 100 = 0.024$ USD/giờ.",
        "<strong>Bước 4 (Phương trình 4 – Log-Log):</strong> Khi doanh số công ty tăng 1%, tiền lương dự đoán tăng xấp xỉ $0.257\\%$."
      ],
      rubric: [
        { criterion: "Diễn giải đúng PT (1) và nhận xét đúng hệ số chặn âm", points: 0.5 },
        { criterion: "Diễn giải đúng PT (2) (8.3%)", points: 0.5 },
        { criterion: "Diễn giải đúng PT (3) (0.024 USD/giờ)", points: 0.5 },
        { criterion: "Diễn giải đúng PT (4) (0.257%)", points: 0.5 }
      ],
      commonErrors: ["Diễn giải PT (3) là tăng 2.40 USD/giờ (quên chia 100)."]
    },
    {
      id: "c2-e10", chapter: 2, type: "5. Phân tích & diễn giải hệ số", totalPoints: 2,
      title: "Tính giá trị dự đoán, phần dư và diễn giải cho quan sát cụ thể (VD 2.3)",
      prompt: "Từ mô hình lương CEO (ngàn USD) theo ROE (%) trên 209 CEO (Wooldridge VD 2.3):<br/>$\\widehat{\\text{salary}} = 963.191 + 18.501\\,\\text{roe}$, $R^2 = 0.0132$.<br/>a) Dự đoán tiền lương cho CEO có $\\text{roe} = 26.8\\%$.<br/>b) Biết tiền lương thực tế của CEO này (quan sát số 12) là $933$ ngàn USD. Tính phần dư $\\hat{u}_{12}$ và diễn giải ý nghĩa.<br/>c) Nhận xét về giá trị $R^2 = 0.0132$.",
      solutionSteps: [
        "<strong>Bước 1 (Dữ kiện):</strong> $\\hat{\\beta}_0 = 963.191, \\hat{\\beta}_1 = 18.501, x_{12} = 26.8, y_{12} = 933, R^2 = 0.0132$.",
        "<strong>Bước 2 (Công thức):</strong> $\\hat{y}_{12} = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_{12}$; $\\hat{u}_{12} = y_{12} - \\hat{y}_{12}$.",
        "<strong>Bước 3 (Thay số & tính $\\hat{y}_{12}$):</strong> $\\widehat{\\text{salary}}_{12} = 963.191 + 18.501 \\times 26.8 = 963.191 + 495.8268 = 1459.0178$ ngàn USD.",
        "<strong>Bước 4 (Tính phần dư):</strong> $\\hat{u}_{12} = 933 - 1459.0178 = -526.0178$ ngàn USD (khớp số liệu Table 2.2 slide 5 UEH là $-526.023$ do làm tròn hệ số).",
        "<strong>Bước 5 (Kết quả):</strong> $\\hat{y}_{12} \\approx 1459.02$ ngàn USD; $\\hat{u}_{12} \\approx -526.02$ ngàn USD.",
        "<strong>Bước 6 (Diễn giải):</strong> Tiền lương thực tế của CEO số 12 thấp hơn mức dự đoán theo ROE khoảng 526.02 ngàn USD. Giá trị $R^2 = 0.0132$ cho thấy ROE chỉ giải thích được 1.32% biến thiên lương CEO, hàm ý còn nhiều yếu tố quan trọng khác (quy mô doanh thu, thâm niên...) chưa đưa vào mô hình."
      ],
      rubric: [
        { criterion: "Tính đúng giá trị dự đoán ≈ 1459.02 ngàn USD", points: 0.75 },
        { criterion: "Tính đúng phần dư âm ≈ -526.02 và giải thích đúng ý nghĩa 'thấp hơn dự đoán'", points: 0.75 },
        { criterion: "Diễn giải đúng R² = 1.32%", points: 0.5 }
      ],
      commonErrors: ["Tính ngược phần dư thành $\\hat{y} - y$ nên ra dấu dương sai."]
    },
    {
      id: "c2-e11", chapter: 2, type: "6. Kiểm tra điều kiện & giả định", totalPoints: 2,
      title: "Kiểm tra điều kiện tồn tại và tính không chệch của OLS",
      prompt: "Cho mô hình $y = \\beta_0 + \\beta_1 x + u$. Phân tích điều gì xảy ra với ước lượng OLS $\\hat{\\beta}_1$ trong hai tình huống sau:<br/>a) Tất cả $n$ quan sát trong mẫu đều có cùng một giá trị $x_i = 10$.<br/>b) Biến $x$ có tương quan dương mạnh với một yếu tố không quan sát được trong $u$.",
      solutionSteps: [
        "<strong>Bước 1 (Tình huống a – Vi phạm SLR.3):</strong> Khi mọi $x_i = 10$, ta có $\\bar{x} = 10 \\Rightarrow \\sum(x_i - \\bar{x})^2 = 0$. Mẫu số của công thức $\\hat{\\beta}_1$ bằng 0 nên <strong>không thể tính được ước lượng OLS</strong> (không thể quan sát xem $y$ đổi ra sao khi $x$ không đổi).",
        "<strong>Bước 2 (Tình huống b – Vi phạm SLR.4):</strong> Khi $\\text{Corr}(x, u) \\neq 0$, điều kiện $E(u \\mid x) = 0$ bị vi phạm.",
        "<strong>Bước 3 (Hậu quả tình huống b):</strong> Theo Định lý 2.1, ước lượng OLS $\\hat{\\beta}_1$ vẫn tính được từ mẫu nhưng <strong>bị chệch</strong> ($E(\\hat{\\beta}_1) \\neq \\beta_1$) và không thể diễn giải dưới dạng quan hệ nhân quả."
      ],
      rubric: [
        { criterion: "Chỉ đúng vi phạm SLR.3 và mẫu số = 0 ở câu a", points: 1.0 },
        { criterion: "Chỉ đúng vi phạm SLR.4 và hậu quả ước lượng chệch ở câu b", points: 1.0 }
      ],
      commonErrors: ["Nhầm lẫn giữa không tính được (vi phạm SLR.3) và tính được nhưng bị chệch (vi phạm SLR.4)."]
    },
    {
      id: "c2-e12", chapter: 2, type: "6. Kiểm tra điều kiện & giả định", totalPoints: 2,
      title: "Phân tích giả thiết phương sai thuần nhất (SLR.5) trong phương trình tiền lương",
      prompt: "Dựa vào VD 2.13 (Wooldridge – Tiền lương và học vấn): hãy giải thích trực quan vì sao phương sai sai số $\\text{Var}(u \\mid \\text{educ})$ trong thực tế thường TĂNG theo mức học vấn, và cho biết nếu SLR.5 bị vi phạm thì Định lý 2.1 (tính không chệch) và Định lý 2.2 (công thức phương sai) bị ảnh hưởng thế nào?",
      solutionSteps: [
        "<strong>Bước 1 (Giải thích thực tế – VD 2.13):</strong> Nhóm lao động học vấn thấp (8 năm) thường làm công việc phổ thông có khung lương khá sát nhau (độ phân tán nhỏ). Nhóm học vấn cao (16 năm) có dải nghề nghiệp và thu nhập cực kỳ rộng (từ nhân viên văn phòng đến giám đốc), nên phương sai các yếu tố ẩn $u$ tăng mạnh cùng <code>educ</code>.",
        "<strong>Bước 2 (Ảnh hưởng lên Định lý 2.1):</strong> Vì Định lý 2.1 chỉ cần SLR.1–SLR.4, nên vi phạm SLR.5 <strong>KHÔNG làm OLS bị chệch</strong> ($E(\\hat{\\beta}_1) = \\beta_1$ vẫn đúng).",
        "<strong>Bước 3 (Ảnh hưởng lên Định lý 2.2):</strong> Công thức phương sai chuẩn $\\text{Var}(\\hat{\\beta}_1) = \\sigma^2 / SST_x$ và sai số chuẩn $se(\\hat{\\beta}_1)$ thông thường <strong>bị sai (chệch)</strong>, dẫn đến suy diễn kiểm định $t$ ở Chương 4 không còn đáng tin cậy."
      ],
      rubric: [
        { criterion: "Giải thích kinh tế thuyết phục vì sao phương sai tăng theo educ", points: 0.75 },
        { criterion: "Khẳng định đúng OLS vẫn không chệch (ĐL 2.1 không đổi)", points: 0.65 },
        { criterion: "Nêu đúng công thức Var và SE bị sai (ĐL 2.2 bị ảnh hưởng)", points: 0.6 }
      ],
      commonErrors: ["Cho rằng phương sai thay đổi làm ước lượng OLS bị chệch."]
    },
    {
      id: "c2-e13", chapter: 2, type: "7. Đọc & phân tích bảng kết quả hồi quy", totalPoints: 2,
      title: "Đọc bảng kết quả EViews (Tập tin wage2.wf1 – WAGE theo IQ)",
      prompt: "Cho kết quả EViews (Slide 22 UEH):<br/><div class='table-wrap'><table class='eviews-table'><thead><tr><th>Variable</th><th>Coefficient</th><th>Std. Error</th><th>t-Statistic</th><th>Prob.</th></tr></thead><tbody><tr><td>C</td><td>116.9916</td><td>85.64153</td><td>1.366061</td><td>0.1722</td></tr><tr><td>IQ</td><td>8.303064</td><td>0.836395</td><td>9.927203</td><td>0.0000</td></tr></tbody></table></div><p><code>Included observations: 935; R-squared: 0.095535; Mean dependent var: 957.9455</code></p>a) Viết phương trình hồi quy mẫu kèm sai số chuẩn dưới dấu ngoặc.<br/>b) Diễn giải hệ số góc của <code>IQ</code> và hệ số $R^2$.<br/>c) Dự đoán tiền lương trung bình của người có <code>IQ = 115</code> và tính trung bình mẫu $\\overline{\\text{IQ}}$ từ tính chất OLS.",
      solutionSteps: [
        "<strong>Bước 1 (Viết phương trình mẫu):</strong> $\\widehat{\\text{WAGE}} = \\underset{(85.642)}{116.992} + \\underset{(0.836)}{8.303}\\,\\text{IQ}$, $n = 935, R^2 = 0.0955$.",
        "<strong>Bước 2 (Diễn giải):</strong> Khi chỉ số IQ tăng thêm 1 điểm, tiền lương tháng dự đoán tăng trung bình 8.303 USD. Biến IQ giải thích được 9.55% biến thiên của tiền lương trong mẫu.",
        "<strong>Bước 3 (Dự đoán tại IQ = 115):</strong> $\\widehat{\\text{WAGE}} = 116.9916 + 8.303064 \\times 115 = 116.9916 + 954.8524 = 1071.844$ USD.",
        "<strong>Bước 4 (Tính $\\overline{\\text{IQ}}$ nhờ tính chất OLS):</strong> Vì $\\overline{\\text{WAGE}} = \\hat{\\beta}_0 + \\hat{\\beta}_1 \\overline{\\text{IQ}} \\Rightarrow 957.9455 = 116.9916 + 8.303064\\,\\overline{\\text{IQ}} \\Rightarrow \\overline{\\text{IQ}} = \\frac{840.9539}{8.303064} \\approx 101.2824$ (khớp hoàn toàn Mean dependent var ở bảng thứ 2 slide 22 UEH!)."
      ],
      rubric: [
        { criterion: "Viết đúng phương trình có SE trong ngoặc", points: 0.5 },
        { criterion: "Diễn giải đúng hệ số góc và R² = 9.55%", points: 0.5 },
        { criterion: "Tính đúng dự đoán tại IQ = 115 (1071.844)", points: 0.5 },
        { criterion: "Vận dụng đúng tính chất (x̄, ȳ) nằm trên SRF để tìm IQ̄ = 101.28", points: 0.5 }
      ],
      commonErrors: ["Không biết cách suy ra $\\overline{\\text{IQ}}$ dù đã có <code>Mean dependent var</code>."]
    },
    {
      id: "c2-e14", chapter: 2, type: "7. Đọc & phân tích bảng kết quả hồi quy", totalPoints: 2,
      title: "Đọc bảng kết quả Microsoft Excel ANOVA (NEU Slide 42)",
      prompt: "Từ bảng kết quả Excel (NEU VD 1.1): <code>Observations = 5</code>, <code>ANOVA: Regression SS = 14.223 (df=1), Residual SS = 0.577 (df=3), Total SS = 14.8 (df=4)</code>; <code>Intercept Coef = 2.231 (SE = 0.501)</code>, <code>X Coef = 1.654 (SE = 0.192)</code>.<br/>Hãy đối chiếu và kiểm chứng lại bằng công thức các chỉ số: <code>R Square</code>, <code>Multiple R</code>, <code>Standard Error</code> (của hồi quy) và <code>Residual MS</code>.",
      solutionSteps: [
        "<strong>Bước 1 (Dữ kiện):</strong> $n = 5, ESS = 14.223, RSS = 0.577, TSS = 14.8, df_{resid} = 3$.",
        "<strong>Bước 2 (Tính R Square):</strong> $R^2 = \\frac{ESS}{TSS} = \\frac{14.223}{14.8} \\approx 0.961$.",
        "<strong>Bước 3 (Tính Multiple R):</strong> $|r_{X,Y}| = \\sqrt{R^2} = \\sqrt{0.961} \\approx 0.980$.",
        "<strong>Bước 4 (Tính Residual MS = $\\hat{\\sigma}^2$):</strong> $MS_{resid} = \\frac{RSS}{n - 2} = \\frac{0.577}{3} \\approx 0.1923$.",
        "<strong>Bước 5 (Tính Standard Error = $\\hat{\\sigma}$):</strong> $\\hat{\\sigma} = \\sqrt{0.1923} \\approx 0.4385$ (khớp bảng EViews 0.4385 và Excel làm tròn 0.436 từ số trung gian).",
        "<strong>Bước 6 (Diễn giải):</strong> Đọc thành thạo bảng ANOVA giúp tính nhanh $R^2, \\hat{\\sigma}^2$ và kiểm tra chéo sai sót số liệu."
      ],
      rubric: [
        { criterion: "Tính đúng R² = 0.961 và Multiple R = 0.980", points: 1.0 },
        { criterion: "Tính đúng Residual MS = 0.192 và Standard Error ≈ 0.438", points: 1.0 }
      ],
      commonErrors: ["Nhầm <code>Standard Error</code> ở bảng Regression Statistics (là $\\hat{\\sigma}$) với <code>S.Error</code> của từng hệ số $\\hat{\\beta}_j$."]
    },
    {
      id: "c2-e15", chapter: 2, type: "8. Phát hiện & giải thích sai phạm", totalPoints: 2,
      title: "Phát hiện lỗi gán quan hệ nhân quả từ R² cao (Cảnh báo Slide 6 UEH)",
      prompt: "Một sinh viên chạy hồi quy đơn: $\\widehat{\\text{lượng mưa}} = \\hat{\\beta}_0 + \\hat{\\beta}_1 \\cdot \\text{năng suất lúa}$ và thu được $R^2 = 0.86$, từ đó kết luận: 'Năng suất lúa giải thích 86% lượng mưa, nên muốn trời mưa nhiều thì hãy tăng năng suất lúa'. Hãy chỉ ra 2 sai lầm cốt lõi của kết luận này.",
      solutionSteps: [
        "<strong>Bước 1 (Sai lầm 1 – Ngược chiều nhân quả):</strong> Về mặt tự nhiên/kinh tế, lượng mưa tác động lên năng suất lúa chứ không thể ngược lại. Đưa biến bị tác động làm biến độc lập là định dạng mô hình sai về bản chất lý thuyết.",
        "<strong>Bước 2 (Sai lầm 2 – Hiểu sai $R^2$):</strong> $R^2 = (r_{X,Y})^2$ có tính đối xứng hoàn toàn giữa $X$ và $Y$. $R^2 = 0.86$ chỉ phản ánh mức độ tương quan tuyến tính mạnh trong mẫu, <strong>không chứng minh chiều nhân quả</strong>.",
        "<strong>Bước 3 (Cách sửa):</strong> Đảo lại đúng chiều nhân quả lý thuyết: $\\text{năng suất lúa} = \\beta_0 + \\beta_1 \\cdot \\text{lượng mưa} + u$."
      ],
      rubric: [
        { criterion: "Chỉ rõ sai lầm ngược chiều nhân quả lý thuyết", points: 0.75 },
        { criterion: "Giải thích tính đối xứng của R² = r² không hàm ý nhân quả", points: 0.75 },
        { criterion: "Đề xuất lại đúng mô hình", points: 0.5 }
      ],
      commonErrors: ["Chỉ nói 'vô lý' mà không chứng minh bằng tính đối xứng của $R^2 = (r_{X,Y})^2$."]
    },
    {
      id: "c2-e16", chapter: 2, type: "8. Phát hiện & giải thích sai phạm", totalPoints: 2,
      title: "Phân tích lỗi đọc kết quả R² âm trong hồi quy qua gốc tọa độ (Slide 50 UEH)",
      prompt: "Trên tập tin <code>wage2.wf1</code> ($n = 852$), hồi quy <code>WAGE</code> theo <code>BRTHORD</code> (thứ tự sinh):<br/>• Có hệ số chặn: $\\widehat{\\text{WAGE}} = 1054.736 - 36.822\\,\\text{BRTHORD}$, $R^2 = 0.0212$.<br/>• Qua gốc tọa độ: $\\widehat{\\text{WAGE}} = 273.960\\,\\text{BRTHORD}$, $R^2 = -2.2262$.<br/>Giải thích tại sao dấu hệ số góc đảo ngược từ âm sang dương và tại sao $R^2$ lại âm.",
      solutionSteps: [
        "<strong>Bước 1 (Tại sao hệ số đảo dấu):</strong> Mức lương trung bình mẫu là $970.89$ USD (rất xa 0). Khi ép đường thẳng đi qua gốc tọa độ $(0, 0)$ trong khi đám mây điểm nằm cao quanh 970, đường hồi quy bắt buộc phải dốc lên dương ($+273.96$) để đi từ $(0,0)$ lên đám mây điểm, dù thực tế mối quan hệ là âm ($-36.82$)!",
        "<strong>Bước 2 (Tại sao $R^2$ âm):</strong> Khi ép qua gốc tọa độ sai thực tế, tổng bình phương phần dư $SSR$ của đường thẳng ép qua gốc lớn hơn cả tổng bình phương toàn phần $SST = \\sum(y_i - \\bar{y})^2$ (tức tệ hơn cả việc dự đoán bằng hằng số $\\bar{y}$), nên $R^2 = 1 - SSR/SST < 0$.",
        "<strong>Bước 3 (Kết luận):</strong> Tuyệt đối không bỏ hệ số chặn khi không có cơ sở lý thuyết vững chắc rằng $\\beta_0 = 0$."
      ],
      rubric: [
        { criterion: "Giải thích đúng cơ chế hình học làm đảo dấu hệ số góc", points: 1.0 },
        { criterion: "Giải thích đúng công thức làm R² = 1 - SSR/SST < 0 (SSR > SST)", points: 1.0 }
      ],
      commonErrors: ["Cho rằng phần mềm EViews bị lỗi tính toán khi in ra $R^2 < 0$."]
    },
    {
      id: "c2-e17", chapter: 2, type: "9. So sánh các mô hình", totalPoints: 2,
      title: "So sánh mô hình Tuyến tính, Log-Lin và Log-Log về biên tế và độ co giãn",
      prompt: "Lập bảng so sánh 3 mô hình: (1) $Y = \\beta_0 + \\beta_1 X + u$; (2) $\\ln Y = \\beta_0 + \\beta_1 X + u$; (3) $\\ln Y = \\beta_0 + \\beta_1 \\ln X + u$ theo 3 tiêu chí: (a) Giá trị biên tế $M_{YX} = dY/dX$; (b) Hệ số co giãn $E_{YX}$; (c) Có phụ thuộc vào đơn vị đo của $X$ và $Y$ không?",
      solutionSteps: [
        "<strong>Bước 1 (Mô hình Lin-Lin):</strong> $M_{YX} = \\beta_1$ (hằng số); $E_{YX} = \\beta_1 (X/Y)$ (thay đổi theo điểm). Hệ số $\\beta_1$ phụ thuộc đơn vị đo của cả $X$ và $Y$.",
        "<strong>Bước 2 (Mô hình Log-Lin):</strong> $M_{YX} = \\beta_1 Y$; $E_{YX} = \\beta_1 X$. Hệ số $\\beta_1$ phụ thuộc đơn vị của $X$, nhưng KHÔNG phụ thuộc đơn vị của $Y$ (vì $\\ln(k_0 Y) = \\ln k_0 + \\ln Y$ chỉ làm đổi hệ số chặn).",
        "<strong>Bước 3 (Mô hình Log-Log):</strong> $M_{YX} = \\beta_1 (Y/X)$; $E_{YX} = \\beta_1$ (hằng số). Hệ số $\\beta_1$ <strong>không phụ thuộc đơn vị đo của cả $X$ lẫn $Y$</strong>."
      ],
      rubric: [
        { criterion: "Tính đúng biên tế và độ co giãn của cả 3 mô hình", points: 1.25 },
        { criterion: "Phân tích đúng tính phụ thuộc đơn vị đo của từng mô hình", points: 0.75 }
      ],
      commonErrors: ["Cho rằng đổi đơn vị $Y$ làm thay đổi hệ số góc $\\beta_1$ trong mô hình Log-Lin."]
    },
    {
      id: "c2-e18", chapter: 2, type: "9. So sánh các mô hình", totalPoints: 2,
      title: "So sánh ước lượng phương sai chệch (chia n) và không chệch (chia n-2)",
      prompt: "Slide 12 (UEH – Chương 2) viết hai công thức ước lượng phương sai sai số: $\\bar{\\sigma}^2 = \\frac{1}{n}\\sum \\hat{u}_i^2$ và $\\hat{\\sigma}^2 = \\frac{1}{n-2}\\sum \\hat{u}_i^2$. Giải thích tại sao $\\bar{\\sigma}^2$ bị chệch còn $\\hat{\\sigma}^2$ là không chệch, và tính chênh lệch giữa hai ước lượng khi $n = 10$ với $SSR = 36$.",
      solutionSteps: [
        "<strong>Bước 1 (Giải thích bậc tự do):</strong> Trong hồi quy đơn, ta phải ước lượng 2 tham số $(\\hat{\\beta}_0, \\hat{\\beta}_1)$ từ mẫu, tạo ra 2 ràng buộc đại số ($\\sum \\hat{u}_i = 0$ và $\\sum x_i \\hat{u}_i = 0$). Do đó chỉ có $n - 2$ phần dư độc lập tự do (bậc tự do $df = n - 2$).",
        "<strong>Bước 2 (Tính chất chệch):</strong> Vì OLS tối thiểu hóa $\\sum \\hat{u}_i^2$, nên chia cho $n$ sẽ ước lượng thấp hơn phương sai thực $\\sigma^2$ (chệch xuống). Chia cho $n - 2$ cho ước lượng không chệch: $E(\\hat{\\sigma}^2) = \\sigma^2$ (Định lý 2.3).",
        "<strong>Bước 3 (Tính toán với $n = 10, SSR = 36$):</strong> $\\bar{\\sigma}^2 = 36 / 10 = 3.6$; $\\hat{\\sigma}^2 = 36 / (10 - 2) = 36 / 8 = 4.5$. Chênh lệch là $4.5 - 3.6 = 0.9$ (khác biệt tới 20% khi cỡ mẫu nhỏ!)."
      ],
      rubric: [
        { criterion: "Giải thích đúng bản chất 2 ràng buộc / bậc tự do n - 2", points: 1.0 },
        { criterion: "Tính đúng 3.6 vs 4.5 và nêu nhận xét khi n nhỏ", points: 1.0 }
      ],
      commonErrors: ["Nói rằng khi $n$ nhỏ dùng $n-2$, khi $n$ lớn dùng $n$ (thực tế công thức chuẩn luôn là $n-2$)."]
    },
    {
      id: "c2-e19", chapter: 2, type: "10. Bài tập tổng hợp", totalPoints: 2.5,
      title: "Tổng hợp: Thay đổi một giá trị ngoại lai (Outlier) trong NEU VD 1.1",
      prompt: "Trong NEU VD 1.1 ($n = 5$): $X = (1, 2, 2, 3, 4)$, $Y = (4, 6, 5, 7, 9)$ cho kết quả $\\hat{Y}_i = 2.23 + 1.65 X_i$. Theo câu (f) trong slide 33 NEU: nếu thay $Y_5 = 9$ bằng $Y_5 = 14$ (giữ nguyên các giá trị khác), hãy tính lại $\\hat{\\beta}_1, \\hat{\\beta}_0$ và nhận xét độ nhạy của ước lượng OLS trước điểm ngoại lai.",
      solutionSteps: [
        "<strong>Bước 1 (Dữ kiện mới):</strong> $X = (1, 2, 2, 3, 4) \\Rightarrow \\bar{X} = 2.4, \\sum x_i^2 = 5.2$ (không đổi). $Y_{mới} = (4, 6, 5, 7, 14) \\Rightarrow \\sum Y_{mới} = 36 \\Rightarrow \\bar{Y}_{mới} = 7.2$.",
        "<strong>Bước 2 (Công thức):</strong> $\\hat{\\beta}_1^{mới} = \\frac{\\sum x_i y_i^{mới}}{\\sum x_i^2}$; $\\hat{\\beta}_0^{mới} = \\bar{Y}_{mới} - \\hat{\\beta}_1^{mới} \\bar{X}$.",
        "<strong>Bước 3 (Tính độ lệch mới):</strong> $x_i = (-1.4, -0.4, -0.4, 0.6, 1.6)$; $y_i^{mới} = (-3.2, -1.2, -2.2, -0.2, 6.8)$.",
        "<strong>Bước 4 (Tính $\\sum x_i y_i^{mới}$):</strong> $(-1.4)(-3.2) + (-0.4)(-1.2) + (-0.4)(-2.2) + (0.6)(-0.2) + (1.6)(6.8) = 4.48 + 0.48 + 0.88 - 0.12 + 10.88 = 16.60$.",
        "<strong>Bước 5 (Kết quả):</strong> $\\hat{\\beta}_1^{mới} = 16.60 / 5.2 \\approx 3.1923$; $\\hat{\\beta}_0^{mới} = 7.2 - 3.1923(2.4) \\approx -0.4615$. Phương trình mới: $\\hat{Y}_i = -0.46 + 3.19 X_i$.",
        "<strong>Bước 6 (Diễn giải kinh tế lượng):</strong> Chỉ thay đổi 1 quan sát cuối tăng 5 đơn vị mà hệ số góc nhảy gần gấp đôi (từ 1.65 lên 3.19) và hệ số chặn đổi dấu sang âm! Điều này cho thấy <strong>ước lượng OLS rất nhạy cảm với các điểm dị biệt (outliers)</strong>, đặc biệt khi cỡ mẫu nhỏ."
      ],
      rubric: [
        { criterion: "Tính đúng Ȳ mới = 7.2 và cột yᵢ mới", points: 0.5 },
        { criterion: "Tính chính xác ∑xᵢyᵢ mới = 16.60", points: 0.75 },
        { criterion: "Tính đúng β̂₁ ≈ 3.19 và β̂₀ ≈ -0.46", points: 0.75 },
        { criterion: "Nhận xét đúng độ nhạy của OLS với ngoại lai", points: 0.5 }
      ],
      commonErrors: ["Tính nhầm dấu ở tích $(0.6)(-0.2) = -0.12$."]
    },
    {
      id: "c2-e20", chapter: 2, type: "10. Bài tập tổng hợp", totalPoints: 2.5,
      title: "Tổng hợp: Phân tích yếu tố tác động đến độ chính xác của ước lượng OLS",
      prompt: "Cho công thức phương sai của hệ số góc OLS trong hồi quy đơn: $\\text{Var}(\\hat{\\beta}_1) = \\frac{\\sigma^2}{\\sum_{i=1}^n (x_i - \\bar{x})^2}$.<br/>a) Nêu 2 yếu tố quyết định độ chính xác (precision) của $\\hat{\\beta}_1$ và chiều tác động của từng yếu tố.<br/>b) Giải thích vì sao tăng kích thước mẫu $n$ giúp giảm $\\text{Var}(\\hat{\\beta}_1)$ dù $\\sigma^2$ không đổi.<br/>c) Một nghiên cứu có $\\hat{\\sigma}^2 = 9, SST_x = 100$. Nếu thu thập thêm mẫu sao cho $SST_x$ tăng lên $400$ (với $\\hat{\\sigma}^2$ không đổi), sai số chuẩn $se(\\hat{\\beta}_1)$ giảm đi bao nhiêu phần trăm?",
      solutionSteps: [
        "<strong>Bước 1 (2 yếu tố):</strong> (1) Phương sai sai số $\\sigma^2$: càng lớn thì $\\text{Var}(\\hat{\\beta}_1)$ càng lớn (kém chính xác hơn). (2) Tổng biến thiên $SST_x = \\sum(x_i - \\bar{x})^2$: càng lớn thì $\\text{Var}(\\hat{\\beta}_1)$ càng nhỏ (chính xác hơn).",
        "<strong>Bước 2 (Vai trò cỡ mẫu $n$):</strong> Vì $SST_x$ là tổng các bình phương không âm, khi $n$ tăng thêm quan sát mới, $SST_x$ tự động tăng lên (tỷ lệ thuận với $n$), kéo mẫu số lớn lên và làm $\\text{Var}(\\hat{\\beta}_1) \\to 0$ khi $n \\to \\infty$.",
        "<strong>Bước 3 (Tính $se$ ban đầu):</strong> $se_1 = \\sqrt{9 / 100} = 3 / 10 = 0.30$.",
        "<strong>Bước 4 (Tính $se$ sau khi tăng $SST_x$):</strong> $se_2 = \\sqrt{9 / 400} = 3 / 20 = 0.15$.",
        "<strong>Bước 5 (Kết quả):</strong> Mức giảm $= \\frac{0.30 - 0.15}{0.30} \\times 100\\% = 50\\%$.",
        "<strong>Bước 6 (Ý nghĩa):</strong> Để giảm sai số chuẩn đi một nửa (tăng gấp đôi độ chính xác), ta cần tăng lượng thông tin biến thiên $SST_x$ (tức xấp xỉ tăng cỡ mẫu $n$) lên gấp 4 lần."
      ],
      rubric: [
        { criterion: "Nêu đúng 2 yếu tố và chiều tác động", points: 0.75 },
        { criterion: "Giải thích đúng cơ chế tăng n làm tăng SSTₓ", points: 0.75 },
        { criterion: "Tính chính xác se₁ = 0.30, se₂ = 0.15 và mức giảm 50%", points: 1.0 }
      ],
      commonErrors: ["Nhầm lẫn nghĩ rằng $SST_x$ tăng 4 lần thì $se$ giảm 4 lần (quên căn bậc hai)."]
    }
  ]
};
