window.KTL = window.KTL || {};
window.KTL.CHAPTERS = window.KTL.CHAPTERS || {};

window.KTL.CHAPTERS[4] = {
  id: 4,
  title: "Chương 4: Suy diễn thống kê trong mô hình hồi quy",
  subtitle: "Giả thiết MLR.6 (phân phối chuẩn), kiểm định t (1 phía, 2 phía, p-value), khoảng tin cậy, kiểm định tổ hợp tuyến tính, kiểm định F nhiều ràng buộc và dự báo.",
  sourceTag: "Wooldridge Ch.4 (UEH) + NEU Ch.3",
  objectives: [
    "Hiểu vai trò của giả thiết MLR.6 (phân phối chuẩn của sai số), mô hình CLM, Định lý giới hạn trung tâm (CLT) và kiểm định Jarque–Bera.",
    "Thực hiện thành thạo quy trình 7 bước kiểm định giả thuyết $t$ (1 phía, 2 phía, tổng quát $H_0: \\beta_j = a_j$, $p$-value) và phân biệt ý nghĩa thống kê vs ý nghĩa kinh tế.",
    "Xây dựng và diễn giải chính xác khoảng tin cậy (đối xứng & 1 phía), vận dụng mối liên hệ giữa KTC 2 phía và kiểm định $t$.",
    "Kiểm định tổ hợp tuyến tính tham số (hiệp phương sai / biến đổi mô hình / Wald), kiểm định $F$ nhiều ràng buộc (công thức $SSR$ vs $R^2$), kiểm định sự phù hợp toàn bộ, quan hệ $F = t^2$, và dự báo (RMSE, MAE, MAPE)."
  ],
  overviewMap: [
    {
      title: "4.1 MLR.6 & Phân phối mẫu",
      items: ["$u \\sim N(0, \\sigma^2)$ độc lập $\\mathbf{x}$", "CLM = MLR.1–MLR.6", "CLT & Kiểm định Jarque–Bera", "$\\hat{\\beta}_j \\sim N(\\beta_j, \\text{Var}(\\hat{\\beta}_j))$"]
    },
    {
      title: "4.2 Kiểm định t & p-value",
      items: ["$t = (\\hat{\\beta}_j - a_j)/se(\\hat{\\beta}_j) \\sim t_{n-k-1}$", "1 phía (phải/trái) vs 2 phía", "$p\\text{-value}(1p) = p\\text{-value}(2p)/2$", "Ý nghĩa thống kê vs kinh tế"]
    },
    {
      title: "4.3–4.4 KTC & Tổ hợp tuyến tính",
      items: ["$\\hat{\\beta}_j \\pm t_{\\alpha/2}(df)\\cdot se(\\hat{\\beta}_j)$", "Liên hệ KTC và kiểm định 2 phía", "$se(\\hat{\\beta}_1 \\pm \\hat{\\beta}_2)$ từ Cov", "Đặt $\\theta = \\beta_1 - \\beta_2$ biến đổi mô hình"]
    },
    {
      title: "4.5–4.6 Kiểm định F & Dự báo",
      items: ["$F$ theo $SSR$ (mọi TH) & $R^2$ (cùng $y$)", "Kiểm định sự phù hợp toàn bộ", "$q=1 \\Rightarrow F = t^2$", "Dự báo & RMSE, MAE, MAPE (NEU)"]
    }
  ],
  sections: [
    {
      title: "4.1 Phân phối mẫu của ước lượng OLS & Giả thiết MLR.6",
      tag: "Slide chính",
      body: `
        <p>Để kiểm định giả thuyết và lập khoảng tin cậy, ngoài kỳ vọng và phương sai, ta cần biết <strong>phân phối xác suất</strong> của $\\hat{\\beta}_j$. Ta bổ sung giả thiết thứ 6:</p>
        <div class="callout">
          <div class="callout-title">Giả thiết MLR.6 (Phân phối chuẩn của sai số)</div>
          Sai số $u_i \\sim N(0, \\sigma^2)$ và độc lập với các biến giải thích $x_{i1}, \\dots, x_{ik}$.<br/>
          • <strong>MLR.1 – MLR.5:</strong> Các giả thiết Gauss–Markov.<br/>
          • <strong>MLR.1 – MLR.6:</strong> Các giả thiết của <strong>Mô hình hồi quy tuyến tính cổ điển (CLM)</strong>. Dưới CLM, OLS là ước lượng không chệch tốt nhất (kể cả trong lớp ước lượng phi tuyến).
        </div>
        <p><strong>Định lý 4.1 (Phân phối chuẩn trong mẫu):</strong> Dưới MLR.1–MLR.6: $\\hat{\\beta}_j \\sim N(\\beta_j, \\text{Var}(\\hat{\\beta}_j))$ và $\\frac{\\hat{\\beta}_j - \\beta_j}{sd(\\hat{\\beta}_j)} \\sim N(0, 1)$.</p>
        <p><strong>Kiểm định MLR.6 bằng Jarque–Bera (JB):</strong> $H_0$: phần dư có phân phối chuẩn; $H_1$: không có phân phối chuẩn. VD <code>gpa1.wf1</code> (trang 2 UEH): $JB = 1.5592, p\\text{-value} = 0.4586 > 0.05 \\Rightarrow$ chấp nhận $H_0$. <em>Quan trọng:</em> Khi cỡ mẫu $n$ đủ lớn, nhờ Định lý giới hạn trung tâm (CLT), suy diễn thống kê vẫn hợp lệ dù $u$ không chuẩn chính xác.</p>
      `
    },
    {
      title: "4.2 Kiểm định giả thuyết t (1 phía, 2 phía, tổng quát & p-value)",
      tag: "Slide chính + NEU",
      body: `
        <p><strong>Định lý 4.2:</strong> Vì không biết $\\sigma$ nên ta thay $sd(\\hat{\\beta}_j)$ bằng sai số chuẩn $se(\\hat{\\beta}_j)$, khi đó phân phối chuẩn tắc chuyển sang phân phối Student $t$ với $n - k - 1$ bậc tự do:</p>
        <div class="formula-box">$$t = \\frac{\\hat{\\beta}_j - a_j}{se(\\hat{\\beta}_j)} \\sim t_{n - k - 1} \\quad \\text{(dưới } H_0: \\beta_j = a_j\\text{)}$$</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Loại kiểm định</th><th>Giả thuyết $H_0$ & $H_1$</th><th>Quy tắc bác bỏ $H_0$ theo $t$</th><th>Quy tắc theo $p$-value</th></tr></thead>
            <tbody>
              <tr><td><strong>Phía phải (1 phía)</strong></td><td>$H_0: \\beta_j = a_j$; $H_1: \\beta_j > a_j$</td><td>$t > t_{\\alpha}(n - k - 1)$</td><td>$p\\text{-value}(1p) < \\alpha$</td></tr>
              <tr><td><strong>Phía trái (1 phía)</strong></td><td>$H_0: \\beta_j = a_j$; $H_1: \\beta_j < a_j$</td><td>$t < -t_{\\alpha}(n - k - 1)$</td><td>$p\\text{-value}(1p) < \\alpha$</td></tr>
              <tr><td><strong>Hai phía</strong></td><td>$H_0: \\beta_j = a_j$; $H_1: \\beta_j \\neq a_j$</td><td>$|t| > t_{\\alpha/2}(n - k - 1)$</td><td>$p\\text{-value}(2p) < \\alpha$</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Quy tắc kinh nghiệm khi $df$ lớn (xấp xỉ chuẩn tắc):</strong> Hai phía: $|t| > 1.645$ (có ý nghĩa 10%, <code>*</code>); $|t| > 1.96$ (5%, <code>**</code>); $|t| > 2.576$ (1%, <code>***</code>). Lưu ý: $p\\text{-value}(1p) = p\\text{-value}(2p)/2$ (khi $t$ cùng dấu với $H_1$).</p>
        <p><strong>Ý nghĩa thống kê vs Ý nghĩa kinh tế:</strong> Một biến có ý nghĩa thống kê ($|t|$ lớn) <strong>không nhất thiết</strong> có ý nghĩa kinh tế/thực tiễn (VD 4.2: $\\log(\\text{enroll})$ có ý nghĩa ở mức 5% nhưng tăng 10% sinh viên chỉ giảm 0.129% tỷ lệ đậu Toán — tác động rất nhỏ). Ngược lại, biến có ý nghĩa nhưng 'sai dấu' là dấu hiệu mô hình định dạng sai.</p>
      `
    },
    {
      title: "4.3 Khoảng tin cậy (Confidence Interval) & Liên hệ kiểm định 2 phía",
      tag: "Slide chính + NEU",
      body: `
        <p><strong>Khoảng tin cậy đối xứng $(1 - \\alpha)$ cho $\\beta_j$:</strong></p>
        <div class="formula-box">$$\\hat{\\beta}_j - t_{\\alpha/2}(n - k - 1)\\cdot se(\\hat{\\beta}_j) \\;\\le\\; \\beta_j \\;\\le\\; \\hat{\\beta}_j + t_{\\alpha/2}(n - k - 1)\\cdot se(\\hat{\\beta}_j)$$</div>
        <p><strong>Bổ sung từ NEU (3.2):</strong> Khoảng tin cậy <strong>tối đa</strong>: $\\beta_j < \\hat{\\beta}_j + t_{\\alpha}(df)\\cdot se(\\hat{\\beta}_j)$; Khoảng tin cậy <strong>tối thiểu</strong>: $\\beta_j > \\hat{\\beta}_j - t_{\\alpha}(df)\\cdot se(\\hat{\\beta}_j)$.</p>
        <p><strong>Diễn giải đúng:</strong> Các giới hạn của khoảng là <em>ngẫu nhiên</em> (thay đổi theo mẫu), còn $\\beta_j$ cố định. Khi lặp lại việc lấy mẫu nhiều lần, 95% các khoảng tin cậy xây dựng được sẽ chứa tham số tổng thể $\\beta_j$.</p>
        <div class="callout">
          <div class="callout-title">Liên hệ với kiểm định giả thuyết hai phía</div>
          • Nếu $a_j$ <strong>không thuộc</strong> khoảng tin cậy $(1 - \\alpha)$ $\\Rightarrow$ <strong>bác bỏ</strong> $H_0: \\beta_j = a_j$ ở mức ý nghĩa $\\alpha$.<br/>
          • Nếu $a_j$ <strong>thuộc</strong> khoảng tin cậy $(1 - \\alpha)$ $\\Rightarrow$ chưa có cơ sở bác bỏ $H_0$.
        </div>
      `
    },
    {
      title: "4.4 Kiểm định giả thuyết về tổ hợp tuyến tính của các tham số",
      tag: "Slide chính + NEU",
      body: `
        <p>Bài toán kinh điển (VD <code>twoyear.wf1</code>): kiểm định $H_0: \\beta_1 = \\beta_2$ (hay $\\beta_1 - \\beta_2 = 0$) với $H_1: \\beta_1 - \\beta_2 < 0$ trong $\\log(\\text{wage}) = \\beta_0 + \\beta_1 \\text{jc} + \\beta_2 \\text{univ} + \\beta_3 \\text{exper} + u$.</p>
        <p>Thống kê $t = \\frac{\\hat{\\beta}_1 - \\hat{\\beta}_2}{se(\\hat{\\beta}_1 - \\hat{\\beta}_2)}$, nhưng $se(\\hat{\\beta}_1 - \\hat{\\beta}_2)$ không có sẵn trên bảng hồi quy thông thường vì cần hiệp phương sai:</p>
        <div class="formula-box">$$se(\\hat{\\beta}_1 \\pm \\hat{\\beta}_2) = \\sqrt{\\text{Var}(\\hat{\\beta}_1) + \\text{Var}(\\hat{\\beta}_2) \\pm 2\\,\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2)}$$</div>
        <p><strong>3 cách giải quyết trong thực hành:</strong></p>
        <ol>
          <li>Lấy $\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2)$ từ ma trận hiệp phương sai (Coefficient Covariance Matrix) để tính trực tiếp.</li>
          <li><strong>Biến đổi mô hình (Cách chuẩn khi thi tự luận):</strong> Đặt $\\theta_1 = \\beta_1 - \\beta_2 \\Rightarrow \\beta_1 = \\theta_1 + \\beta_2$. Thay vào mô hình gốc được $\\log(\\text{wage}) = \\beta_0 + \\theta_1 \\text{jc} + \\beta_2 (\\text{jc} + \\text{univ}) + \\beta_3 \\text{exper} + u$. Chạy OLS mới để đọc thẳng $se(\\hat{\\theta}_1)$ và $t$-stat của <code>jc</code>!</li>
          <li>Dùng kiểm định <strong>Wald Test</strong> trên EViews (<code>C(2) - C(3) = 0</code>), nhớ chia đôi <code>Probability</code> nếu kiểm định 1 phía.</li>
        </ol>
      `
    },
    {
      title: "4.5 Kiểm định F về nhiều ràng buộc tuyến tính & Sự phù hợp toàn bộ",
      tag: "Slide chính + NEU",
      body: `
        <p>Khi kiểm định đồng thời $q$ ràng buộc tuyến tính (NEU ký hiệu $m$), ta ước lượng hai mô hình: <strong>Chưa gán ràng buộc (UR)</strong> và <strong>Đã gán ràng buộc (R)</strong>:</p>
        <div class="formula-box">$$F = \\frac{(SSR_r - SSR_{ur})/q}{SSR_{ur}/(n - k - 1)} \\quad \\overset{\\text{CHỈ khi cùng } y}{=}\\quad \\frac{(R^2_{ur} - R^2_r)/q}{(1 - R^2_{ur})/(n - k - 1)} \\sim F_{q,\\; n - k - 1}$$</div>
        <ul>
          <li><strong>Quy tắc bác bỏ:</strong> Bác bỏ $H_0$ nếu $F_{qs} > F_{\\alpha}(q, n - k - 1)$ hoặc $p\\text{-value} < \\alpha$. (Phân phối $F$ chỉ nhận giá trị dương, miền bác bỏ luôn nằm ở đuôi phải).</li>
          <li><strong>Lưu ý sống còn (Slide 15 UEH):</strong> Khi ràng buộc làm đổi biến phụ thuộc của mô hình (R) — VD $H_0: \\beta_1 = 1, \\beta_2 = \\beta_3 = \\beta_4 = 0$ biến vế trái thành $y - x_1$ — <strong>CHỈ ĐƯỢC dùng công thức SSR (4.37), CẤM dùng công thức $R^2$ (4.41)!</strong></li>
          <li><strong>Kiểm định sự phù hợp toàn bộ mô hình:</strong> $H_0: \\beta_1 = \\beta_2 = \\dots = \\beta_k = 0$ (tức $R^2 = 0$, không bao gồm $\\beta_0$), $F = \\frac{R^2/k}{(1 - R^2)/(n - k - 1)} \\sim F_{k, n-k-1}$.</li>
          <li><strong>Mối liên hệ $t$ và $F$:</strong> Với $q = 1$ ràng buộc kiểm định 2 phía: $F_{qs} = (t_{qs})^2$ và $F_{\\alpha}(1, df) = [t_{\\alpha/2}(df)]^2$, kết luận hoàn toàn giống nhau.</li>
        </ul>
      `
    },
    {
      title: "4.6 Trình bày kết quả, Kiểm định χ² và Dự báo (Bổ sung từ NEU Ch.3)",
      tag: "Mở rộng từ NEU",
      body: `
        <p><strong>1. Trình bày bảng nhiều mô hình (VD 4.10 Wooldridge & NEU Slide 110):</strong> Mỗi cột là một mô hình, ghi hệ số ước lượng và sai số chuẩn trong ngoặc đơn bên dưới, gắn sao <code>*</code> (10%), <code>**</code> (5%), <code>***</code> (1%), kèm số quan sát $n$ và $R^2$.</p>
        <p><strong>2. Kiểm định $\\chi^2$ (NEU 3.5):</strong> Trong bảng Wald Test của EViews có thêm dòng <code>Chi-square</code> bậc tự do $q$ (sử dụng hàm hợp lý, tương đương $q \\times F$ khi cỡ mẫu lớn).</p>
        <p><strong>3. Dự báo biến phụ thuộc (NEU 3.6):</strong> Tại $X = X_0$ trong hồi quy đơn, ước lượng điểm là $\\hat{Y}_0 = \\hat{\\beta}_0 + \\hat{\\beta}_1 X_0$, khoảng dự báo $(1-\\alpha)$ là $\\hat{Y}_0 \\pm t_{\\alpha/2}(n-2)\\cdot Se(\\hat{Y}_0)$ với $Se(\\hat{Y}_0) = \\hat{\\sigma}\\sqrt{\\frac{1}{n} + \\frac{(X_0 - \\bar{X})^2}{\\sum(X_i - \\bar{X})^2}}$ (cho trung bình $E(Y|X_0)$; thêm $+1$ trong căn nếu dự báo cá biệt).</p>
        <p><strong>4. Đánh giá chất lượng dự báo:</strong> Dùng $RMSE = \\sqrt{\\frac{1}{m}\\sum(\\hat{Y}_i - Y_i)^2}$, $MAE = \\frac{1}{m}\\sum|\\hat{Y}_i - Y_i|$, $MAPE = \\frac{1}{m}\\sum\\left|\\frac{\\hat{Y}_i - Y_i}{Y_i}\\right|\\times 100\\%$ — càng nhỏ dự báo càng tốt.</p>
      `
    }
  ],
  examples: [
    {
      title: "Ví dụ 4.1 (Slide 11–12 UEH – mlb1.wf1): Kiểm định F ràng buộc loại trừ",
      problem: "Trong mô hình lương cầu thủ bóng chày ($n = 353$): $\\log(\\text{salary}) = \\beta_0 + \\beta_1 \\text{years} + \\beta_2 \\text{gamesyr} + \\beta_3 \\text{bavg} + \\beta_4 \\text{hrunsyr} + \\beta_5 \\text{rbisyr} + u$. Biết $SSR_{ur} = 183.186$ ($R^2_{ur} = 0.6278$) và khi bỏ 3 biến <code>bavg, hrunsyr, rbisyr</code> thu được $SSR_r = 198.311$ ($R^2_r = 0.5971$). Kiểm định $H_0: \\beta_3 = \\beta_4 = \\beta_5 = 0$ ở mức 1%, biết $F_{0.01}(3, 347) = 3.78$.",
      steps: [
        "<strong>Bước 1 (Giả thuyết):</strong> $H_0: \\beta_3 = \\beta_4 = \\beta_5 = 0$ ($q = 3$ ràng buộc); $H_1$: ít nhất một trong 3 hệ số khác 0.",
        "<strong>Bước 2 (Mức ý nghĩa & bậc tự do):</strong> $\\alpha = 1\\%$; $df_{ur} = n - k - 1 = 353 - 5 - 1 = 347$.",
        "<strong>Bước 3 (Thống kê kiểm định $F$):</strong><br/>$F = \\frac{(198.311 - 183.186)/3}{183.186 / 347} = \\frac{15.125 / 3}{0.52791} = \\frac{5.0417}{0.52791} \\approx 9.55$.<br/>(Kiểm tra bằng $R^2$: $F = \\frac{(0.6278 - 0.5971)/3}{(1 - 0.6278)/347} \\approx 9.55$).",
        "<strong>Bước 4 (Miền bác bỏ):</strong> Bác bỏ $H_0$ nếu $F > F_{0.01}(3, 347) = 3.78$.",
        "<strong>Bước 5 (Quyết định & Kết luận):</strong> Vì $F = 9.55 > 3.78$, <strong>bác bỏ $H_0$</strong> ở mức ý nghĩa 1%. Ba chỉ số hiệu quả thi đấu có ý nghĩa đồng thời rất mạnh đến tiền lương cầu thủ (dù từng biến riêng lẻ không có ý nghĩa do đa cộng tuyến giữa chúng)."
      ]
    },
    {
      title: "Ví dụ 4.2 (Slide 14–15 UEH – hprice1.wf1): Kiểm định F tổng quát khi đổi biến phụ thuộc",
      problem: "Xét mô hình định giá nhà ($n = 88$): $\\log(\\text{price}) = \\beta_0 + \\beta_1 \\log(\\text{assess}) + \\beta_2 \\log(\\text{lotsize}) + \\beta_3 \\log(\\text{sqrft}) + \\beta_4 \\text{bdrms} + u$ có $SSR_{ur} = 1.822$. Kiểm định $H_0: \\beta_1 = 1, \\beta_2 = \\beta_3 = \\beta_4 = 0$ ở mức 5%, biết mô hình gán ràng buộc hồi quy $\\log(\\text{price}) - \\log(\\text{assess})$ theo hằng số cho $SSR_r = 1.880$ và $F_{0.05}(4, 83) = 2.50$.",
      steps: [
        "<strong>Bước 1 (Giả thuyết):</strong> $H_0: \\beta_1 = 1, \\beta_2 = \\beta_3 = \\beta_4 = 0$ ($q = 4$ ràng buộc); $H_1: H_0$ sai.",
        "<strong>Bước 2 (Chọn công thức):</strong> Vì mô hình (R) có biến phụ thuộc bị đổi thành $[\\log(\\text{price}) - \\log(\\text{assess})]$, <strong>bắt buộc dùng công thức $SSR$</strong> (không được dùng $R^2$).",
        "<strong>Bước 3 (Tính $F$):</strong> $df_{ur} = 88 - 4 - 1 = 83$. $F = \\frac{(1.880 - 1.822)/4}{1.822 / 83} = \\frac{0.0145}{0.02195} \\approx 0.661$.",
        "<strong>Bước 4 (Quyết định & Kết luận):</strong> Vì $F = 0.661 < F_{0.05}(4, 83) = 2.50$, <strong>chưa có cơ sở bác bỏ $H_0$</strong> ở mức 5%. Kết quả ủng hộ tính hợp lý của việc định giá nhà."
      ]
    }
  ],
  commonMistakes: [
    "Lấy trực tiếp cột <code>t-Statistic</code> trên bảng EViews để kiểm định $H_0: \\beta_j = 1$ (quên rằng EViews luôn tính cho $H_0: \\beta_j = 0$).",
    "Quên chia đôi cột <code>Prob.</code> (p-value 2 phía) của EViews khi thực hiện kiểm định 1 phía.",
    "Dùng công thức $F$ theo $R^2$ khi mô hình (R) đã bị biến đổi biến phụ thuộc (như $y - x_1$).",
    "Đưa cả hệ số chặn $\\beta_0 = 0$ vào giả thuyết $H_0$ của kiểm định $F$ về sự phù hợp toàn bộ mô hình."
  ],
  confusions: [
    "<strong>Giá trị tới hạn $t_{\\alpha}$ vs $t_{\\alpha/2}$:</strong> Kiểm định 1 phía & KTC tối đa/tối thiểu dùng $t_{\\alpha}$; Kiểm định 2 phía & KTC đối xứng dùng $t_{\\alpha/2}$.",
    "<strong>'Chưa đủ cơ sở bác bỏ $H_0$' vs 'Chứng minh $H_0$ đúng':</strong> Trong thống kê, khi không bác bỏ $H_0$ không có nghĩa là $H_0$ chắc chắn đúng 100%, mà chỉ là dữ liệu mẫu hiện tại chưa đủ bằng chứng chống lại $H_0$.",
    "<strong>Ý nghĩa thống kê vs Ý nghĩa kinh tế:</strong> $p$-value nhỏ chỉ xác nhận hệ số khác 0 về mặt thống kê, luôn phải xem thêm độ lớn hệ số để đánh giá tác động thực tiễn."
  ],
  summary: [
    "Bổ sung MLR.6 ($u \\sim N(0, \\sigma^2)$) tạo thành mô hình CLM, cho phân phối chính xác $t_{n-k-1}$ và $F_{q, n-k-1}$.",
    "Kiểm định $t$ dùng cho 1 ràng buộc đơn (1 phía hoặc 2 phía); kiểm định $F$ dùng cho $q \\ge 1$ ràng buộc tuyến tính đồng thời (khi $q=1$ hai phía thì $F = t^2$).",
    "Khoảng tin cậy 2 phía và kiểm định $t$ 2 phía luôn cho kết luận nhất quán: $a_j \\notin CI \\Leftrightarrow$ bác bỏ $H_0: \\beta_j = a_j$.",
    "Khi kiểm định tổ hợp tuyến tính ($\\beta_1 - \\beta_2 = 0$), có thể dùng công thức Cov, biến đổi mô hình hoặc Wald test."
  ],

  // 20 CÂU TRẮC NGHIỆM (5 Nhận biết, 5 Thông hiểu, 5 Vận dụng, 5 Vận dụng cao) – gồm 6 câu Đề thi mẫu
  mcqs: [
    // --- NHẬN BIẾT (5 câu) ---
    {
      id: "c4-m1", chapter: 4, level: "Nhận biết", isSampleExam: true, source: "Đề thi mẫu – Câu 5",
      question: "$p$-value có giá trị rất nhỏ hàm ý điều gì?",
      options: [
        "Điều này chỉ xảy ra với xác suất là 5%.",
        "Đây là bằng chứng bác bỏ giả thuyết không ($H_0$).",
        "Đây là bằng chứng ủng hộ giả thuyết không ($H_0$).",
        "Hàm ý thống kê $t$ nhỏ hơn 1.96."
      ],
      answer: 1,
      explanation: "$p$-value là mức ý nghĩa nhỏ nhất mà tại đó $H_0$ bị bác bỏ. Do đó $p$-value rất nhỏ (nhỏ hơn $\\alpha$) là bằng chứng mạnh để <strong>bác bỏ giả thuyết không $H_0$</strong>."
    },
    {
      id: "c4-m2", chapter: 4, level: "Nhận biết", isSampleExam: true, source: "Đề thi mẫu – Câu 14",
      question: "Nếu giá trị tuyệt đối của thống kê $t$ lớn hơn giá trị tới hạn ($|t| > t_{\\alpha/2}$), chúng ta có thể:",
      options: [
        "Kết luận hầu hết các giá trị thực rất gần đường hồi quy.",
        "Kết luận kết quả ước lượng được không có ý nghĩa thống kê.",
        "Bác bỏ giả thiết phương sai sai số thuần nhất.",
        "Bác bỏ giả thuyết không ($H_0$)."
      ],
      answer: 3,
      explanation: "Quy tắc bác bỏ kiểm định $t$ hai phía (4.11 Wooldridge): nếu $|t| > t_{\\alpha/2}(n - k - 1)$ thì <strong>bác bỏ giả thuyết không $H_0$</strong>."
    },
    {
      id: "c4-m3", chapter: 4, level: "Nhận biết", isSampleExam: true, source: "Đề thi mẫu – Câu 20",
      question: "Kiểm định $F$ về sự phù hợp toàn bộ của hàm hồi quy có giả thiết không ($H_0$) là:",
      options: [
        "Hệ số góc của biến quan tâm bằng 0 và hệ số góc của tất cả các biến còn lại khác 0.",
        "Hệ số chặn bằng 1 và không phải tất cả các hệ số góc đều bằng 0.",
        "Hệ số chặn và tất cả các hệ số góc đều bằng 0.",
        "Toàn bộ các biến độc lập trong mô hình đều không ảnh hưởng đến biến phụ thuộc ($\\beta_1 = \\beta_2 = \\dots = \\beta_k = 0$)."
      ],
      answer: 3,
      explanation: "Giả thuyết không của kiểm định $F$ tổng thể (4.44 Wooldridge) là tất cả các hệ số góc đồng thời bằng 0 ($\\beta_1 = \\dots = \\beta_k = 0$, tức toàn bộ các biến độc lập không ảnh hưởng đến $y$). KHÔNG bao gồm hệ số chặn $\\beta_0$."
    },
    {
      id: "c4-m4", chapter: 4, level: "Nhận biết", isSampleExam: true, source: "Đề thi mẫu – Câu 18",
      question: "Khoảng tin cậy 95% của $\\beta_j$:",
      options: [
        "Có thể dùng để kiểm định $H_0: \\beta_j = a_j$ (hai phía ở mức ý nghĩa 5%).",
        "Giúp chúng ta kết luận ý nghĩa kinh tế của biến $\\beta_j$ mà không cần xét độ lớn.",
        "Dùng để so sánh giá trị của hệ số góc với hệ số chặn.",
        "Các phương án còn lại đều đúng."
      ],
      answer: 0,
      explanation: "Slide 8 UEH (Chương 4): Khoảng tin cậy 95% tương đương trực tiếp với kiểm định giả thuyết hai phía $H_0: \\beta_j = a_j$ ở mức 5% (nếu $a_j$ nằm ngoài khoảng thì bác bỏ $H_0$)."
    },
    {
      id: "c4-m5", chapter: 4, level: "Nhận biết", isSampleExam: true, source: "Đề thi mẫu – Câu 11",
      question: "Trong các bước thực hiện kiểm định giả thuyết $t$ dưới các giả thiết CLM sau đây, bước nào KHÔNG nằm trong quy trình tính toán trực tiếp của kiểm định $t$?",
      options: [
        "Tính $p$-value.",
        "Tính độ lệch chuẩn (sai số chuẩn) của hệ số ước lượng.",
        "Kiểm định xem phần dư có phân phối chuẩn hay không.",
        "Tính thống kê $t$."
      ],
      answer: 2,
      explanation: "Khi tiến hành kiểm định $t$ dưới mô hình CLM, ta cần $se(\\hat{\\beta}_j)$, tính thống kê $t$, và so sánh với giá trị tới hạn hoặc tính $p$-value. Kiểm định phân phối chuẩn của phần dư (Jarque–Bera) là kiểm định chẩn đoán giả thiết MLR.6 riêng biệt, không phải một bước trong công thức kiểm định $t$."
    },

    // --- THÔNG HIỂU (5 câu) ---
    {
      id: "c4-m6", chapter: 4, level: "Thông hiểu", isSampleExam: true, source: "Đề thi mẫu – Câu 7",
      question: "Sự khác nhau cốt lõi giữa kiểm định $t$ một phía và kiểm định $t$ hai phía nằm ở:",
      options: [
        "Giả thuyết không $H_0$ (công thức $H_0: \\beta_j = a_j$ khác nhau).",
        "Cách phát biểu giả thuyết đối $H_1$ và cách xác định miền bác bỏ / diễn giải thống kê $t$ (dùng $t_\\alpha$ hay $t_{\\alpha/2}$).",
        "Dấu của hệ số góc tổng thể.",
        "Phụ thuộc hoàn toàn vào kích cỡ mẫu $n$."
      ],
      answer: 1,
      explanation: "Cả kiểm định 1 phía và 2 phía đều có cùng $H_0: \\beta_j = a_j$ và cùng công thức thống kê $t$. Khác biệt nằm ở giả thuyết đối $H_1$ ($>$ hoặc $<$ thay vì $\\neq$) kéo theo cách diễn giải miền bác bỏ của thống kê $t$ ($t_\\alpha$ vs $t_{\\alpha/2}$)."
    },
    {
      id: "c4-m7", chapter: 4, level: "Thông hiểu",
      question: "Khi số bậc tự do $df = n - k - 1$ đủ lớn, theo quy tắc kinh nghiệm (Slide 6 UEH), một biến độc lập được gọi là 'có ý nghĩa thống kê ở mức 5%' trong kiểm định hai phía nếu:",
      options: ["$|t| > 1.645$", "$|t| > 1.96$", "$|t| > 2.576$", "$|t| < 1.96$"],
      answer: 1,
      explanation: "Quy tắc kinh nghiệm khi $df$ lớn (phân phối $t$ xấp xỉ chuẩn tắc $Z$): 10% ứng với $1.645$; 5% ứng với $1.96$; 1% ứng với $2.576$."
    },
    {
      id: "c4-m8", chapter: 4, level: "Thông hiểu",
      question: "Giả sử kiểm định $H_0: \\beta_1 = 0$ với $H_1: \\beta_1 \\neq 0$ cho kết quả $p\\text{-value} = 0.032$. Ta sẽ bác bỏ $H_0$ ở mức ý nghĩa nào sau đây?",
      options: [
        "Ở mức 1%, 5% và 10%.",
        "Ở mức 5% và 10%, nhưng KHÔNG bác bỏ ở mức 1%.",
        "Chỉ ở mức 1%.",
        "Không bác bỏ ở bất kỳ mức ý nghĩa nào."
      ],
      answer: 1,
      explanation: "Quy tắc: bác bỏ $H_0$ khi $p\\text{-value} < \\alpha$. Vì $0.01 < 0.032 < 0.05 < 0.10$, ta bác bỏ $H_0$ ở mức 5% và 10%, nhưng không đủ cơ sở bác bỏ ở mức 1%."
    },
    {
      id: "c4-m9", chapter: 4, level: "Thông hiểu",
      question: "Trong kiểm định $F$ cho nhiều ràng buộc tuyến tính, khi nào KHÔNG ĐƯỢC sử dụng công thức $F = \\frac{(R^2_{ur} - R^2_r)/q}{(1 - R^2_{ur})/(n - k - 1)}$?",
      options: [
        "Khi số ràng buộc $q > 2$.",
        "Khi mô hình đã gán ràng buộc (R) có biến phụ thuộc khác với mô hình chưa gán ràng buộc (UR).",
        "Khi cỡ mẫu $n > 100$.",
        "Khi $R^2_{ur} < 0.5$."
      ],
      answer: 1,
      explanation: "Slide 15 UEH nhấn mạnh: công thức $F$ theo $R^2$ chỉ tương đương với công thức $SSR$ khi hai mô hình (UR) và (R) có cùng $SST$, tức <strong>cùng biến phụ thuộc</strong>. Nếu biến phụ thuộc đổi (VD $y - x_1$), bắt buộc dùng công thức $SSR$."
    },
    {
      id: "c4-m10", chapter: 4, level: "Thông hiểu",
      question: "Trong kiểm định Jarque–Bera về phân phối chuẩn của phần dư (MLR.6), kết quả EViews cho <code>Jarque-Bera = 1.559, Probability = 0.4586</code>. Ở mức ý nghĩa 5%, ta kết luận:",
      options: [
        "Bác bỏ $H_0$: phần dư không có phân phối chuẩn.",
        "Chưa có cơ sở bác bỏ $H_0$: có thể chấp nhận phần dư có phân phối chuẩn.",
        "Mô hình bị đa cộng tuyến cao.",
        "Mô hình bị phương sai sai số thay đổi."
      ],
      answer: 1,
      explanation: "Kiểm định JB có $H_0$: phần dư có phân phối chuẩn. Vì $p\\text{-value} = 0.4586 > 0.05$, chưa đủ cơ sở bác bỏ $H_0$ (chấp nhận $H_0$ – Slide 2 UEH)."
    },

    // --- VẬN DỤNG (5 câu) ---
    {
      id: "c4-m11", chapter: 4, level: "Vận dụng",
      question: "Từ kết quả ước lượng trên $n = 97$ quan sát: $\\widehat{\\log(\\text{crime})} = -6.63 + \\underset{(0.11)}{1.27}\\,\\log(\\text{enroll})$. Thống kê $t$ để kiểm định $H_0: \\beta_1 = 1$ (VD 4.4 Wooldridge) bằng:",
      options: ["$11.55$", "$2.45$", "$-2.45$", "$1.27$"],
      answer: 1,
      explanation: "Áp dụng công thức tổng quát: $t = \\frac{\\hat{\\beta}_1 - 1}{se(\\hat{\\beta}_1)} = \\frac{1.27 - 1}{0.11} = \\frac{0.27}{0.11} \\approx 2.45$."
    },
    {
      id: "c4-m12", chapter: 4, level: "Vận dụng",
      question: "Trong bảng EViews của mô hình hồi quy với $n = 408, k = 3$, biến <code>log(enroll)</code> có $\\hat{\\beta} = -1.29, se = 0.69$, <code>Prob.</code> (hai phía) $= 0.062$. Với kiểm định một phía trái $H_0: \\beta = 0, H_1: \\beta < 0$ ở mức 5%, $p$-value một phía và kết luận là:",
      options: [
        "$p\\text{-value}(1p) = 0.062 > 0.05 \\Rightarrow$ không bác bỏ $H_0$.",
        "$p\\text{-value}(1p) = 0.031 < 0.05 \\Rightarrow$ bác bỏ $H_0$.",
        "$p\\text{-value}(1p) = 0.124 > 0.05 \\Rightarrow$ không bác bỏ $H_0$.",
        "$p\\text{-value}(1p) = 0.031 < 0.01 \\Rightarrow$ bác bỏ $H_0$ ở mức 1%."
      ],
      answer: 1,
      explanation: "Vì $t = -1.29/0.69 = -1.87 < 0$ (cùng dấu với $H_1: \\beta < 0$), nên $p\\text{-value}(1p) = p\\text{-value}(2p) / 2 = 0.062 / 2 = 0.031 < 0.05 \\Rightarrow$ bác bỏ $H_0$ ở mức 5%."
    },
    {
      id: "c4-m13", chapter: 4, level: "Vận dụng",
      question: "Cho $\\hat{\\beta}_1 = 1.084, se(\\hat{\\beta}_1) = 0.060, df = 29, t_{0.025}(29) = 2.045$ (VD 4.8). Khoảng tin cậy 95% của $\\beta_1$ là:",
      options: [
        "$(0.961;\\; 1.207)$",
        "$(1.024;\\; 1.144)$",
        "$(0.850;\\; 1.318)$",
        "$(0.985;\\; 1.183)$"
      ],
      answer: 0,
      explanation: "Biên độ sai số $= 2.045 \\times 0.060 = 0.1227$. KTC 95%: $(1.084 - 0.1227;\\; 1.084 + 0.1227) = (0.9613;\\; 1.2067) \\approx (0.961;\\; 1.207)$."
    },
    {
      id: "c4-m14", chapter: 4, level: "Vận dụng",
      question: "Một mô hình hồi quy bội có $n = 64$ quan sát, $k = 3$ biến độc lập và $R^2 = 0.40$. Giá trị thống kê $F$ kiểm định sự phù hợp toàn bộ của mô hình là:",
      options: ["$13.33$", "$10.00$", "$40.00$", "$20.00$"],
      answer: 0,
      explanation: "$df_{ur} = 64 - 3 - 1 = 60$. $F = \\frac{R^2 / k}{(1 - R^2)/(n - k - 1)} = \\frac{0.40 / 3}{0.60 / 60} = \\frac{0.13333}{0.01} = 13.33$."
    },
    {
      id: "c4-m15", chapter: 4, level: "Vận dụng",
      question: "Kiểm định giả thuyết 1 ràng buộc $H_0: \\beta_2 = 63, H_1: \\beta_2 \\neq 63$ cho thống kê $t_{qs} = 1.8156$ (Slide 16 UEH). Giá trị thống kê $F_{qs}$ tương ứng trong Wald Test bằng:",
      options: ["$1.8156$", "$3.2965$", "$1.3474$", "$3.6312$"],
      answer: 1,
      explanation: "Với 1 ràng buộc ($q = 1$) kiểm định hai phía, ta luôn có $F_{qs} = (t_{qs})^2 = (1.8156)^2 \\approx 3.2965$ (khớp bảng Wald Test trang 16 UEH: `F-statistic = 3.296518`)."
    },

    // --- VẬN DỤNG CAO (5 câu) ---
    {
      id: "c4-m16", chapter: 4, level: "Vận dụng cao",
      question: "Cho mô hình $y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\beta_3 x_3 + u$. Để kiểm định $H_0: \\beta_1 = 2\\beta_2$ bằng cách chạy lại 1 phương trình OLS (không dùng ma trận hiệp phương sai), ta đặt $\\theta = \\beta_1 - 2\\beta_2$ và ước lượng phương trình nào sau đây?",
      options: [
        "$y = \\beta_0 + \\theta x_1 + \\beta_2(x_1 + x_2) + \\beta_3 x_3 + u$.",
        "$y = \\beta_0 + \\theta x_1 + \\beta_2(2x_1 + x_2) + \\beta_3 x_3 + u$.",
        "$y = \\beta_0 + \\theta x_1 + \\beta_2(x_1 + 2x_2) + \\beta_3 x_3 + u$.",
        "$y - 2x_2 = \\beta_0 + \\theta x_1 + \\beta_3 x_3 + u$."
      ],
      answer: 1,
      explanation: "Đặt $\\theta = \\beta_1 - 2\\beta_2 \\Rightarrow \\beta_1 = \\theta + 2\\beta_2$. Thay vào mô hình gốc: $y = \\beta_0 + (\\theta + 2\\beta_2)x_1 + \\beta_2 x_2 + \\beta_3 x_3 + u = \\beta_0 + \\theta x_1 + \\beta_2(2x_1 + x_2) + \\beta_3 x_3 + u$."
    },
    {
      id: "c4-m17", chapter: 4, level: "Vận dụng cao",
      question: "Biết $\\hat{\\beta}_1 = 0.62, \\hat{\\beta}_2 = 0.48$, $se(\\hat{\\beta}_1) = 0.04, se(\\hat{\\beta}_2) = 0.03$ và $\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2) = 0.0005$. Sai số chuẩn $se(\\hat{\\beta}_1 + \\hat{\\beta}_2)$ bằng:",
      options: ["$0.0700$", "$0.0500$", "$0.0592$", "$0.0387$"],
      answer: 2,
      explanation: "$\\text{Var}(\\hat{\\beta}_1 + \\hat{\\beta}_2) = 0.04^2 + 0.03^2 + 2(0.0005) = 0.0016 + 0.0009 + 0.0010 = 0.0035 \\Rightarrow se(\\hat{\\beta}_1 + \\hat{\\beta}_2) = \\sqrt{0.0035} \\approx 0.0592$."
    },
    {
      id: "c4-m18", chapter: 4, level: "Vận dụng cao",
      question: "Trong kiểm định $F$ trên $n = 88$ quan sát: mô hình (UR) có $k = 4$ biến độc lập và $R^2_{ur} = 0.829$; mô hình (R) bỏ đi 3 biến có $R^2_r = 0.820$. Thống kê $F$ và bậc tự do $(q, df_{ur})$ là:",
      options: [
        "$F = 1.456;\\; df = (3, 83)$.",
        "$F = 1.456;\\; df = (3, 84)$.",
        "$F = 4.368;\\; df = (3, 83)$.",
        "$F = 0.661;\\; df = (4, 83)$."
      ],
      answer: 0,
      explanation: "Số ràng buộc $q = 3$, bậc tự do UR là $88 - 4 - 1 = 83$. $F = \\frac{(0.829 - 0.820)/3}{(1 - 0.829)/83} = \\frac{0.003}{0.002060} \\approx 1.456$ (chính là ý d Câu 2 Đề thi mẫu!)."
    },
    {
      id: "c4-m19", chapter: 4, level: "Vận dụng cao",
      question: "Khoảng tin cậy 95% của $\\beta_1$ trong một mô hình là $(0.12;\\; 0.88)$. Dựa vào khoảng tin cậy này, ta có thể kết luận chắc chắn điều nào sau đây ở mức ý nghĩa 5% (kiểm định 2 phía)?",
      options: [
        "Bác bỏ cả $H_0: \\beta_1 = 0$ và $H_0: \\beta_1 = 1$.",
        "Chưa đủ cơ sở bác bỏ $H_0: \\beta_1 = 0$, nhưng bác bỏ $H_0: \\beta_1 = 1$.",
        "Bác bỏ $H_0: \\beta_1 = 0$, nhưng chưa đủ cơ sở bác bỏ $H_0: \\beta_1 = 0.5$.",
        "Cả A và C đều đúng."
      ],
      answer: 3,
      explanation: "Vì $0 \\notin (0.12; 0.88)$ và $1 \\notin (0.12; 0.88)$ nên bác bỏ cả $H_0: \\beta_1 = 0$ và $H_0: \\beta_1 = 1$ ở mức 5%. Đồng thời vì $0.5 \\in (0.12; 0.88)$ nên chưa bác bỏ $H_0: \\beta_1 = 0.5$. Cả A và C đều đúng!"
    },
    {
      id: "c4-m20", chapter: 4, level: "Vận dụng cao",
      question: "Trong Excel và EViews (Slide 8 UEH), để tính giá trị tới hạn hai phía $t_{0.025}(6) = 2.4469$ (ứng với mức ý nghĩa $\\alpha = 5\\%, df = 6$), công thức nào sau đây ĐÚNG?",
      options: [
        "Excel: <code>=TINV(0.05, 6)</code>; EViews: <code>@abs(@qtdist(0.025, 6))</code>.",
        "Excel: <code>=TINV(0.025, 6)</code>; EViews: <code>@abs(@qtdist(0.05, 6))</code>.",
        "Excel: <code>=TDIST(0.05, 6, 2)</code>; EViews: <code>@tdist(0.05, 6)</code>.",
        "Excel: <code>=FINV(0.05, 1, 6)</code>; EViews: <code>@qtdist(0.95, 6)</code>."
      ],
      answer: 0,
      explanation: "Slide 8 UEH: Hàm <code>TINV(xác suất 2 phía, df)</code> trong Excel nhận xác suất 2 phía là 0.05; còn <code>@qtdist(p, df)</code> trong EViews nhận xác suất đuôi trái là 0.025 (lấy <code>@abs</code> để ra số dương 2.4469)."
    }
  ],

  // 20 BÀI TỰ LUẬN (bao gồm Câu 2 Đề thi mẫu price/assess đầy đủ 4 ý a, b, c, d)
  essays: [
    {
      id: "c4-e1", chapter: 4, type: "6. Bài tập kiểm định giả thuyết", totalPoints: 4, isSampleExam: true,
      title: "[Đề thi mẫu – Tự luận Câu 2] Kiểm định t và kiểm định F về sự hợp lý của định giá nhà",
      prompt: "Xét mô hình hồi quy đơn: $\\text{price} = \\beta_0 + \\beta_1 \\cdot \\text{assess} + u$ (<code>price</code>: giá nhà; <code>assess</code>: giá trị định giá trước khi bán). Việc định giá được xem là hợp lý nếu $\\beta_1 = 1$ và $\\beta_0 = 0$. Kết quả ước lượng:<br/>$$\\widehat{\\text{price}} = \\underset{(16.27)}{-14.47} + \\underset{(0.049)}{0.976}\\cdot \\text{assess}, \\quad n = 88,\\; SSR = 165644.51,\\; R^2 = 0.820$$<br/>a) Kiểm định $H_0: \\beta_0 = 0$ với giả thuyết đối hai phía ở mức $\\alpha = 5\\%$, biết $t_{0.025}(86) \\approx 1.987$. (1đ)<br/>b) Kiểm định $H_0: \\beta_1 = 1$ với giả thuyết đối hai phía ở mức $\\alpha = 5\\%$, biết $t_{0.025}(86) \\approx 1.987$. (1đ)<br/>c) Để kiểm định đồng thời $\\beta_0 = 0$ và $\\beta_1 = 1$, biết $SSR_r = 209448.99$ và $F_{0.01}(2, 86) \\approx 4.85$. Tiến hành kiểm định $F$ ở mức $\\alpha = 1\\%$. (1đ)<br/>d) Xét mô hình mở rộng $\\text{price} = \\beta_0 + \\beta_1\\text{assess} + \\beta_2\\text{lotsize} + \\beta_3\\text{sqrft} + \\beta_4\\text{bdrms} + u$ trên cùng 88 căn nhà có $R^2 = 0.829$. Kiểm định $H_0: \\beta_2 = \\beta_3 = \\beta_4 = 0$ ở mức $\\alpha = 10\\%$, biết $F_{0.1}(3, 83) \\approx 2.15$. (1đ)",
      solutionSteps: [
        "<strong>Ý (a) – Kiểm định $H_0: \\beta_0 = 0$ (hai phía, $\\alpha = 5\\%$):</strong><br/>• Giả thuyết: $H_0: \\beta_0 = 0$; $H_1: \\beta_0 \\neq 0$. Mức ý nghĩa $\\alpha = 5\\%$, $df = 88 - 2 = 86$.<br/>• Thống kê: $t = \\frac{\\hat{\\beta}_0 - 0}{se(\\hat{\\beta}_0)} = \\frac{-14.47}{16.27} \\approx -0.889$.<br/>• Miền bác bỏ: $|t| > t_{0.025}(86) = 1.987$.<br/>• Quyết định: Vì $|t| = 0.889 < 1.987 \\Rightarrow$ <strong>chưa đủ cơ sở bác bỏ $H_0$</strong>. Xét riêng hệ số chặn, chưa có bằng chứng chống lại $\\beta_0 = 0$.",
        "<strong>Ý (b) – Kiểm định $H_0: \\beta_1 = 1$ (hai phía, $\\alpha = 5\\%$):</strong><br/>• Giả thuyết: $H_0: \\beta_1 = 1$; $H_1: \\beta_1 \\neq 1$. Mức ý nghĩa $\\alpha = 5\\%$, $df = 86$.<br/>• Thống kê: $t = \\frac{\\hat{\\beta}_1 - 1}{se(\\hat{\\beta}_1)} = \\frac{0.976 - 1}{0.049} = \\frac{-0.024}{0.049} \\approx -0.490$.<br/>• Miền bác bỏ: $|t| > 1.987$.<br/>• Quyết định: Vì $|t| = 0.490 < 1.987 \\Rightarrow$ <strong>chưa đủ cơ sở bác bỏ $H_0$</strong>. Xét riêng hệ số góc, chưa có bằng chứng chống lại $\\beta_1 = 1$.",
        "<strong>Ý (c) – Kiểm định $F$ đồng thời $H_0: \\beta_0 = 0$ và $\\beta_1 = 1$ ($\\alpha = 1\\%$):</strong><br/>• Giả thuyết: $H_0: \\beta_0 = 0 \\text{ và } \\beta_1 = 1$ ($q = 2$ ràng buộc); $H_1$: ít nhất một ràng buộc sai.<br/>• Thống kê $F$ (dùng công thức $SSR$): $F = \\frac{(SSR_r - SSR_{ur})/q}{SSR_{ur}/df_{ur}} = \\frac{(209448.99 - 165644.51)/2}{165644.51 / 86} = \\frac{21902.24}{1926.099} \\approx 11.371$.<br/>• Miền bác bỏ: $F > F_{0.01}(2, 86) = 4.85$.<br/>• Quyết định & Kết luận kinh tế: Vì $F = 11.371 > 4.85 \\Rightarrow$ <strong>Bác bỏ $H_0$ ở mức ý nghĩa 1%</strong>! Dù kiểm định riêng lẻ ở (a) và (b) đều không bác bỏ được, nhưng xét đồng thời có bằng chứng rất mạnh cho thấy việc định giá nhà KHÔNG hợp lý (do $\\hat{\\beta}_0$ và $\\hat{\\beta}_1$ có tương quan mẫu mạnh).",
        "<strong>Ý (d) – Kiểm định $F$ ràng buộc loại trừ $H_0: \\beta_2 = \\beta_3 = \\beta_4 = 0$ ($\\alpha = 10\\%$):</strong><br/>• Giả thuyết: $H_0: \\beta_2 = \\beta_3 = \\beta_4 = 0$ ($q = 3$); $H_1$: ít nhất 1 hệ số khác 0. $df_{ur} = 88 - 4 - 1 = 83$.<br/>• Vì mô hình (UR) và (R) có <strong>cùng biến phụ thuộc <code>price</code></strong>, dùng công thức $R^2$: $F = \\frac{(0.829 - 0.820)/3}{(1 - 0.829)/83} = \\frac{0.003}{0.002060} \\approx 1.456$.<br/>• Miền bác bỏ: $F > F_{0.1}(3, 83) = 2.15$.<br/>• Quyết định & Kết luận kinh tế: Vì $F = 1.456 < 2.15 \\Rightarrow$ <strong>Chưa đủ cơ sở bác bỏ $H_0$</strong> ở mức 10%. Khi đã biết giá định giá <code>assess</code>, ba biến <code>lotsize, sqrft, bdrms</code> không có ý nghĩa đồng thời trong việc giải thích thêm giá bán nhà."
      ],
      rubric: [
        { criterion: "Ý (a): Nêu đủ H₀, H₁, tính đúng t = -0.889 và kết luận không bác bỏ H₀", points: 1.0 },
        { criterion: "Ý (b): Nêu đủ H₀, H₁, tính đúng t = -0.490 và kết luận không bác bỏ H₀", points: 1.0 },
        { criterion: "Ý (c): Tính đúng F = 11.371 > 4.85, bác bỏ H₀ và nêu kết luận kinh tế", points: 1.0 },
        { criterion: "Ý (d): Tính đúng F = 1.456 < 2.15, không bác bỏ H₀ và nêu kết luận kinh tế", points: 1.0 }
      ],
      commonErrors: ["Ở ý (b) tính nhầm $t = 0.976 / 0.049$ (quên trừ 1).", "Ở ý (d) chia nhầm mẫu số cho $86$ thay vì $df_{ur} = 83$.", "Thiếu kết luận theo ngữ cảnh kinh tế."]
    },
    {
      id: "c4-e2", chapter: 4, type: "1. Giải thích lý thuyết", totalPoints: 2,
      title: "Vai trò của giả thiết MLR.6 và khi nào có thể nới lỏng MLR.6",
      prompt: "Phát biểu giả thiết MLR.6 (phân phối chuẩn của sai số). Nêu 3 ví dụ thực tế mà MLR.6 không thể thỏa mãn chính xác (theo Slide 2 UEH) và giải thích tại sao trong nhiều nghiên cứu cỡ mẫu lớn người ta vẫn thực hiện được kiểm định $t, F$.",
      solutionSteps: [
        "<strong>Bước 1 (Phát biểu MLR.6):</strong> $u_i \\sim N(0, \\sigma^2)$ độc lập với tất cả các biến giải thích $x_{i1}, \\dots, x_{ik}$. Khi đó $y \\mid \\mathbf{x} \\sim N(\\beta_0 + \\beta_1 x_1 + \\dots + \\beta_k x_k, \\sigma^2)$.",
        "<strong>Bước 2 (3 ví dụ thực tế vi phạm MLR.6):</strong> (1) Tiền lương (không âm, thường bị chặn dưới bởi lương tối thiểu); (2) Số lần bị bắt giữ (chỉ nhận vài giá trị nguyên không âm 0, 1, 2...); (3) Trạng thái thất nghiệp (biến giả chỉ nhận 0 và 1).",
        "<strong>Bước 3 (Cách khắc phục nhẹ):</strong> Đôi khi đổi dạng biến phụ thuộc sang $\\log(y)$ (như $\\log(\\text{wage})$) giúp phần dư gần phân phối chuẩn hơn.",
        "<strong>Bước 4 (Vai trò cỡ mẫu lớn – CLT):</strong> Khi cỡ mẫu $n$ đủ lớn, nhờ Định lý giới hạn trung tâm (CLT), các ước lượng OLS vẫn có phân phối <em>xấp xỉ chuẩn</em> và thống kê $t, F$ vẫn dùng được mà không cần MLR.6 chính xác."
      ],
      rubric: [
        { criterion: "Phát biểu đúng MLR.6 (cả chuẩn lẫn độc lập với x)", points: 0.75 },
        { criterion: "Nêu đúng 3 ví dụ vi phạm chuẩn trong slide", points: 0.75 },
        { criterion: "Giải thích đúng vai trò cỡ mẫu lớn (CLT) và biến đổi log(y)", points: 0.5 }
      ],
      commonErrors: ["Nghĩ rằng vi phạm MLR.6 làm OLS bị chệch (sai: OLS vẫn BLUE dưới MLR.1–MLR.5!)."]
    },
    {
      id: "c4-e3", chapter: 4, type: "1. Giải thích lý thuyết", totalPoints: 2,
      title: "Phân biệt Ý nghĩa thống kê và Ý nghĩa kinh tế (VD 4.2 & Slide 6 UEH)",
      prompt: "Giải thích sự khác biệt giữa <strong>ý nghĩa thống kê</strong> (statistical significance) và <strong>ý nghĩa kinh tế / thực tiễn</strong> (economic significance). Lấy ví dụ minh họa cụ thể từ slide Chương 4 (VD 4.2) và nêu lưu ý khi thấy một biến có ý nghĩa thống kê nhưng bị 'sai dấu'.",
      solutionSteps: [
        "<strong>Bước 1 (Ý nghĩa thống kê):</strong> Dựa vào thống kê $t$ hoặc $p$-value để xem hệ số $\\beta_j$ có khác 0 một cách có ý nghĩa thống kê hay không.",
        "<strong>Bước 2 (Ý nghĩa kinh tế):</strong> Dựa vào <strong>độ lớn</strong> và <strong>dấu</strong> của $\\hat{\\beta}_j$ xem mức tác động có đủ lớn để tạo ra giá trị thực tiễn hay đáng để ban hành chính sách không.",
        "<strong>Bước 3 (Ví dụ minh họa VD 4.2):</strong> Trong $\\widehat{\\text{math10}} = -207.66 + 21.16\\log(\\text{totcomp}) + 3.98\\log(\\text{staff}) - 1.29\\log(\\text{enroll})$, biến $\\log(\\text{enroll})$ có $t = -1.87 < -1.645$ (có ý nghĩa thống kê ở mức 5% phía trái), nhưng quy mô trường tăng 10% chỉ làm tỷ lệ đậu Toán giảm $0.0129 \\times 10 = 0.129\\%$ — tác động quá nhỏ về mặt thực tiễn!",
        "<strong>Bước 4 (Lưu ý biến 'sai dấu'):</strong> Nếu một biến vừa có ý nghĩa thống kê vừa có độ lớn đáng kể nhưng mang dấu ngược hoàn toàn lý thuyết, đó là tín hiệu cảnh báo mạnh mẽ rằng mô hình bị <strong>định dạng sai</strong> (thiếu biến quan trọng, đa cộng tuyến hoặc tính đồng thời)."
      ],
      rubric: [
        { criterion: "Phân biệt rõ ý nghĩa thống kê vs ý nghĩa kinh tế", points: 0.75 },
        { criterion: "Nêu đúng ví dụ số liệu minh họa", points: 0.75 },
        { criterion: "Giải thích đúng nguyên nhân khi biến có ý nghĩa nhưng sai dấu", points: 0.5 }
      ],
      commonErrors: ["Đồng nhất $p$-value càng nhỏ nghĩa là tác động kinh tế càng lớn."]
    },
    {
      id: "c4-e4", chapter: 4, type: "2. Chứng minh & trình bày công thức", totalPoints: 2,
      title: "Thiết lập công thức Khoảng tin cậy đối xứng và chứng minh liên hệ với kiểm định 2 phía",
      prompt: "Xuất phát từ Định lý 4.2: $T = \\frac{\\hat{\\beta}_j - \\beta_j}{se(\\hat{\\beta}_j)} \\sim t_{n-k-1}$, hãy thiết lập công thức khoảng tin cậy đối xứng $(1 - \\alpha)$ cho $\\beta_j$ và chứng minh rằng quy tắc '$a_j$ nằm ngoài khoảng tin cậy $(1 - \\alpha)$' hoàn toàn tương đương với quy tắc '$|t_{qs}| > t_{\\alpha/2}(n-k-1)$' trong kiểm định hai phía $H_0: \\beta_j = a_j$.",
      solutionSteps: [
        "<strong>Bước 1 (Xuất phát từ phân phối $t$):</strong> $P\\left(-t_{\\alpha/2} \\le \\frac{\\hat{\\beta}_j - \\beta_j}{se(\\hat{\\beta}_j)} \\le t_{\\alpha/2}\\right) = 1 - \\alpha$.",
        "<strong>Bước 2 (Biến đổi tách $\\beta_j$):</strong> Nhân $se(\\hat{\\beta}_j) > 0$ và đảo dấu bất đẳng thức:<br/>$P\\left(\\hat{\\beta}_j - t_{\\alpha/2}\\cdot se(\\hat{\\beta}_j) \\le \\beta_j \\le \\hat{\\beta}_j + t_{\\alpha/2}\\cdot se(\\hat{\\beta}_j)\\right) = 1 - \\alpha$.",
        "<strong>Bước 3 (Chứng minh tương đương):</strong> Điểm $a_j$ nằm NGOÀI khoảng tin cậy khi và chỉ khi:<br/>$a_j < \\hat{\\beta}_j - t_{\\alpha/2}\\cdot se(\\hat{\\beta}_j)$ hoặc $a_j > \\hat{\\beta}_j + t_{\\alpha/2}\\cdot se(\\hat{\\beta}_j)$<br/>$\\Leftrightarrow |\\hat{\\beta}_j - a_j| > t_{\\alpha/2}\\cdot se(\\hat{\\beta}_j) \\Leftrightarrow \\left|\\frac{\\hat{\\beta}_j - a_j}{se(\\hat{\\beta}_j)}\\right| = |t_{qs}| > t_{\\alpha/2}$.",
        "<strong>Bước 4 (Kết luận):</strong> Hai cách tiếp cận luôn dẫn đến cùng một quyết định bác bỏ hay không bác bỏ $H_0$ ở mức ý nghĩa $\\alpha$."
      ],
      rubric: [
        { criterion: "Biến đổi đúng từ phân phối t ra công thức KTC", points: 1.0 },
        { criterion: "Chứng minh chặt chẽ sự tương đương với |t| > t_{α/2}", points: 1.0 }
      ],
      commonErrors: ["Dùng nhầm $t_\\alpha$ thay vì $t_{\\alpha/2}$ trong bước biến đổi."]
    },
    {
      id: "c4-e5", chapter: 4, type: "2. Chứng minh & trình bày công thức", totalPoints: 2,
      title: "Chứng minh công thức F theo R² từ công thức F theo SSR và nêu điều kiện tương đương",
      prompt: "Từ công thức kiểm định $F$ theo tổng bình phương phần dư $F = \\frac{(SSR_r - SSR_{ur})/q}{SSR_{ur}/(n-k-1)}$, hãy chứng minh công thức $F = \\frac{(R^2_{ur} - R^2_r)/q}{(1 - R^2_{ur})/(n-k-1)}$ và chỉ rõ điều kiện bắt buộc để phép biến đổi này hợp lệ.",
      solutionSteps: [
        "<strong>Bước 1 (Liên hệ $SSR$ và $R^2$):</strong> Trong mô hình có hệ số chặn, $R^2 = 1 - \\frac{SSR}{SST} \\Rightarrow SSR = SST(1 - R^2)$.",
        "<strong>Bước 2 (Áp dụng cho UR và R):</strong> Nếu hai mô hình (UR) và (R) có <strong>cùng biến phụ thuộc $y$</strong> trên cùng bộ mẫu thì $SST_{ur} = SST_r = SST$. Do đó:<br/>$SSR_{ur} = SST(1 - R^2_{ur})$ và $SSR_r = SST(1 - R^2_r)$.",
        "<strong>Bước 3 (Thay vào công thức $F$):</strong><br/>$F = \\frac{[SST(1 - R^2_r) - SST(1 - R^2_{ur})]/q}{SST(1 - R^2_{ur})/(n - k - 1)} = \\frac{SST(R^2_{ur} - R^2_r)/q}{SST(1 - R^2_{ur})/(n - k - 1)}$.",
        "<strong>Bước 4 (Rút gọn $SST$ & Điều kiện):</strong> Triệt tiêu $SST > 0$ ở tử và mẫu ta được $F = \\frac{(R^2_{ur} - R^2_r)/q}{(1 - R^2_{ur})/(n-k-1)}$. Phép rút gọn này CHỈ hợp lệ khi $SST_{ur} = SST_r$ (tức hai mô hình có cùng biến phụ thuộc và cùng mẫu quan sát)."
      ],
      rubric: [
        { criterion: "Biểu diễn đúng SSR = SST(1 - R²)", points: 0.5 },
        { criterion: "Thay thế và rút gọn đúng công thức F theo R²", points: 1.0 },
        { criterion: "Nêu rõ điều kiện SST_ur = SST_r (cùng biến phụ thuộc)", points: 0.5 }
      ],
      commonErrors: ["Quên nêu điều kiện cùng biến phụ thuộc $y$."]
    },
    {
      id: "c4-e6", chapter: 4, type: "3. Bài tập tính toán", totalPoints: 2,
      title: "Tính toán khoảng tin cậy đối xứng, tối đa và tối thiểu của hệ số hồi quy",
      prompt: "Từ bảng kết quả hồi quy chi tiêu R&D (VD 4.8 `rdchem.wf1`, $n = 32, k = 2$):<br/>$\\widehat{\\log(\\text{rd})} = -4.38 + \\underset{(0.060)}{1.084}\\,\\log(\\text{sales}) + \\underset{(0.0128)}{0.0217}\\,\\text{profmarg}$.<br/>Biết $t_{0.025}(29) = 2.045$ và $t_{0.05}(29) = 1.699$.<br/>a) Xây dựng khoảng tin cậy đối xứng 95% cho $\\beta_1$ và $\\beta_2$.<br/>b) Dựa vào KTC 95%, kết luận ngay biến nào có ý nghĩa thống kê ở mức 5% và kiểm định $H_0: \\beta_1 = 1$.<br/>c) Xây dựng khoảng tin cậy <strong>tối thiểu</strong> 95% cho $\\beta_1$.",
      solutionSteps: [
        "<strong>Bước 1 (Dữ kiện):</strong> $df = 32 - 2 - 1 = 29$; $\\hat{\\beta}_1 = 1.084, se(\\hat{\\beta}_1) = 0.060$; $\\hat{\\beta}_2 = 0.0217, se(\\hat{\\beta}_2) = 0.0128$; $t_{0.025}(29) = 2.045, t_{0.05}(29) = 1.699$.",
        "<strong>Bước 2 (Công thức):</strong> Đối xứng 95%: $\\hat{\\beta}_j \\pm t_{0.025}(29)\\cdot se(\\hat{\\beta}_j)$. Tối thiểu 95%: $\\beta_1 > \\hat{\\beta}_1 - t_{0.05}(29)\\cdot se(\\hat{\\beta}_1)$.",
        "<strong>Bước 3 (Tính KTC 95% cho $\\beta_1$):</strong> $1.084 \\pm 2.045(0.060) = 1.084 \\pm 0.1227 = (0.9613;\\; 1.2067)$.",
        "<strong>Bước 4 (Tính KTC 95% cho $\\beta_2$):</strong> $0.0217 \\pm 2.045(0.0128) = 0.0217 \\pm 0.0262 = (-0.0045;\\; 0.0479)$.",
        "<strong>Bước 5 (Suy luận từ KTC 95%):</strong><br/>• $0 \\notin (0.9613; 1.2067) \\Rightarrow \\beta_1$ có ý nghĩa thống kê ở mức 5%. Tuy nhiên $1 \\in (0.9613; 1.2067) \\Rightarrow$ chưa đủ cơ sở bác bỏ $H_0: \\beta_1 = 1$ ở mức 5%.<br/>• $0 \\in (-0.0045; 0.0479) \\Rightarrow \\beta_2$ KHÔNG có ý nghĩa thống kê ở mức 5%.",
        "<strong>Bước 6 (KTC tối thiểu 95% cho $\\beta_1$):</strong> $\\beta_1 > 1.084 - 1.699(0.060) = 1.084 - 0.1019 = 0.9821$. Nghĩa là với độ tin cậy 95%, khi doanh thu tăng 1% thì chi tiêu R&D tăng tối thiểu $0.982\\%$."
      ],
      rubric: [
        { criterion: "Tính đúng KTC 95% của β₁ (0.961; 1.207) và β₂ (-0.0045; 0.0479)", points: 0.75 },
        { criterion: "Kết luận đúng ý nghĩa thống kê và H₀: β₁ = 1 từ KTC", points: 0.75 },
        { criterion: "Tính đúng KTC tối thiểu dùng t_{0.05} = 1.699 (0.982)", points: 0.5 }
      ],
      commonErrors: ["Dùng nhầm $t_{0.025} = 2.045$ thay vì $t_{0.05} = 1.699$ khi tính KTC tối thiểu 95%."]
    },
    {
      id: "c4-e7", chapter: 4, type: "3. Bài tập tính toán", totalPoints: 2,
      title: "Kiểm định tổ hợp tuyến tính bằng Ma trận hiệp phương sai (NEU VD 3.1g)",
      prompt: "Từ NEU VD 3.1 ($n = 100, k = 2$ biến độc lập $K, L$, $df = 97$): $\\hat{Y} = -485.96 + \\underset{(0.0444)}{1.2928} K + \\underset{(0.0509)}{2.2141} L$. Biết hiệp phương sai ước lượng $\\text{Cov}(\\hat{\\beta}_K, \\hat{\\beta}_L) = 0.00012$ và $t_{0.025}(97) \\approx 1.985$. Hãy kiểm định giả thuyết tổng hai hệ số góc bằng $3.6$ ($H_0: \\beta_K + \\beta_L = 3.6$) ở mức ý nghĩa 5%.",
      solutionSteps: [
        "<strong>Bước 1 (Giả thuyết):</strong> $H_0: \\beta_K + \\beta_L = 3.6$; $H_1: \\beta_K + \\beta_L \\neq 3.6$. Mức ý nghĩa $\\alpha = 5\\%, df = 97$.",
        "<strong>Bước 2 (Công thức):</strong> $t = \\frac{(\\hat{\\beta}_K + \\hat{\\beta}_L) - 3.6}{se(\\hat{\\beta}_K + \\hat{\\beta}_L)}$, với $se(\\hat{\\beta}_K + \\hat{\\beta}_L) = \\sqrt{se(\\hat{\\beta}_K)^2 + se(\\hat{\\beta}_L)^2 + 2\\text{Cov}(\\hat{\\beta}_K, \\hat{\\beta}_L)}$.",
        "<strong>Bước 3 (Tính tử số và mẫu số):</strong><br/>• $\\hat{\\beta}_K + \\hat{\\beta}_L = 1.2928 + 2.2141 = 3.5069$.<br/>• $\\widehat{\\text{Var}}(\\hat{\\beta}_K + \\hat{\\beta}_L) = 0.0444^2 + 0.0509^2 + 2(0.00012) = 0.001971 + 0.002591 + 0.000240 = 0.004802$.<br/>• $se(\\hat{\\beta}_K + \\hat{\\beta}_L) = \\sqrt{0.004802} \\approx 0.0693$.",
        "<strong>Bước 4 (Tính thống kê $t$):</strong> $t = \\frac{3.5069 - 3.6}{0.0693} = \\frac{-0.0931}{0.0693} \\approx -1.343$ (khớp hoàn toàn bảng Wald Test slide 103 NEU: `t-statistic = -1.3418`).",
        "<strong>Bước 5 (Quy tắc & Quyết định):</strong> Miền bác bỏ $|t| > t_{0.025}(97) = 1.985$. Vì $|t| = 1.343 < 1.985 \\Rightarrow$ <strong>chưa đủ cơ sở bác bỏ $H_0$</strong> ở mức ý nghĩa 5%.",
        "<strong>Bước 6 (Kết luận kinh tế):</strong> Có thể chấp nhận giả thuyết tổng tác động biên của vốn và lao động lên sản lượng bằng 3.6 đơn vị."
      ],
      rubric: [
        { criterion: "Đặt đúng H₀, H₁ và công thức se(β̂_K + β̂_L)", points: 0.5 },
        { criterion: "Tính chính xác se ≈ 0.0693 và t ≈ -1.343", points: 1.0 },
        { criterion: "So sánh với 1.985 và kết luận đầy đủ", points: 0.5 }
      ],
      commonErrors: ["Quên nhân 2 vào $\\text{Cov}$ hoặc lấy nhầm dấu trừ khi tính tổng hai hệ số."]
    },
    {
      id: "c4-e8", chapter: 4, type: "4. Xây dựng mô hình & biến đổi kiểm định", totalPoints: 2,
      title: "Biến đổi mô hình để kiểm định suất sinh lợi cao đẳng vs đại học (Slide 9–10 UEH)",
      prompt: "Cho mô hình $\\log(\\text{wage}) = \\beta_0 + \\beta_1 \\text{jc} + \\beta_2 \\text{univ} + \\beta_3 \\text{exper} + u$ (<code>jc</code>: số năm học cao đẳng 2 năm; <code>univ</code>: số năm học đại học 4 năm). Ta muốn kiểm định giả thuyết $H_0: \\beta_1 = \\beta_2$ chống lại $H_1: \\beta_1 < \\beta_2$ (1 năm cao đẳng cho suất sinh lợi thấp hơn 1 năm đại học).<br/>a) Trình bày cách biến đổi phương trình để kiểm định trực tiếp bằng 1 lần chạy OLS.<br/>b) Kết quả chạy mô hình mới trên $n = 6763$ cho $\\hat{\\theta}_1 = -0.0102, se(\\hat{\\theta}_1) = 0.0069$. Thực hiện kiểm định 1 phía ở mức $\\alpha = 5\\%$ và $\\alpha = 10\\%$ (biết $t_{0.05}(\\infty) = 1.645, t_{0.10}(\\infty) = 1.282$).",
      solutionSteps: [
        "<strong>Bước 1 (Biến đổi mô hình):</strong> Đặt $\\theta_1 = \\beta_1 - \\beta_2 \\Rightarrow \\beta_1 = \\theta_1 + \\beta_2$. Thay vào mô hình gốc:<br/>$\\log(\\text{wage}) = \\beta_0 + (\\theta_1 + \\beta_2)\\text{jc} + \\beta_2 \\text{univ} + \\beta_3 \\text{exper} + u = \\beta_0 + \\theta_1 \\text{jc} + \\beta_2(\\text{jc} + \\text{univ}) + \\beta_3 \\text{exper} + u$.<br/>Đặt biến mới $\\text{totcoll} = \\text{jc} + \\text{univ}$ (tổng số năm học bậc cao đẳng/đại học). Giả thuyết trở thành $H_0: \\theta_1 = 0, H_1: \\theta_1 < 0$.",
        "<strong>Bước 2 (Tính thống kê $t$):</strong> $t = \\frac{-0.0102}{0.0069} \\approx -1.478$.",
        "<strong>Bước 3 (Kiểm định ở mức 5%):</strong> Miền bác bỏ phía trái $t < -1.645$. Vì $-1.478 > -1.645 \\Rightarrow$ <strong>chưa đủ cơ sở bác bỏ $H_0$ ở mức 5%</strong>.",
        "<strong>Bước 4 (Kiểm định ở mức 10%):</strong> Miền bác bỏ phía trái $t < -1.282$. Vì $-1.478 < -1.282 \\Rightarrow$ <strong>bác bỏ $H_0$ ở mức 10%</strong>. Kết luận: có bằng chứng yếu (ở mức 10%, không đạt mức 5%) cho thấy 1 năm học cao đẳng mang lại suất sinh lợi thấp hơn 1 năm học đại học."
      ],
      rubric: [
        { criterion: "Biến đổi đúng mô hình với biến mới totcoll = jc + univ", points: 1.0 },
        { criterion: "Tính đúng t ≈ -1.478 và kết luận chính xác ở cả 2 mức 5% và 10%", points: 1.0 }
      ],
      commonErrors: ["Dùng nhầm giá trị tới hạn 2 phía ($-1.96$) thay vì 1 phía ($-1.645$)."]
    },
    {
      id: "c4-e9", chapter: 4, type: "4. Xây dựng mô hình & biến đổi kiểm định", totalPoints: 2,
      title: "Viết mô hình có ràng buộc (R) cho kiểm định F tổng quát (Slide 15 UEH & NEU 3.4)",
      prompt: "Cho mô hình chưa gán ràng buộc (UR): $y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\beta_3 x_3 + \\beta_4 x_4 + u$.<br/>Hãy viết phương trình mô hình đã gán ràng buộc (R) có thể chạy trực tiếp bằng OLS, xác định số ràng buộc $q$, và cho biết có dùng được công thức $F$ theo $R^2$ không trong 2 trường hợp:<br/>a) $H_0: \\beta_2 + \\beta_3 = 0$.<br/>b) $H_0: \\beta_1 = 2$ và $\\beta_3 + \\beta_4 = 1$.",
      solutionSteps: [
        "<strong>Bước 1 (Câu a – $H_0: \\beta_2 + \\beta_3 = 0$):</strong> Số ràng buộc $q = 1$. Thay $\\beta_3 = -\\beta_2$ vào (UR):<br/>$y = \\beta_0 + \\beta_1 x_1 + \\beta_2(x_2 - x_3) + \\beta_4 x_4 + u$.<br/>Biến phụ thuộc vẫn là $y$ $\\Rightarrow$ <strong>Dùng được</strong> cả công thức $SSR$ và công thức $R^2$.",
        "<strong>Bước 2 (Câu b – $H_0: \\beta_1 = 2$ và $\\beta_3 + \\beta_4 = 1$):</strong> Số ràng buộc $q = 2$. Thay $\\beta_1 = 2$ và $\\beta_4 = 1 - \\beta_3$ vào (UR):<br/>$y = \\beta_0 + 2x_1 + \\beta_2 x_2 + \\beta_3 x_3 + (1 - \\beta_3)x_4 + u \\Rightarrow (y - 2x_1 - x_4) = \\beta_0 + \\beta_2 x_2 + \\beta_3(x_3 - x_4) + u$.",
        "<strong>Bước 3 (Công thức $F$ cho câu b):</strong> Vì biến phụ thuộc của (R) đã đổi thành $y^* = y - 2x_1 - x_4 \\neq y$, nên <strong>KHÔNG được dùng công thức $R^2$</strong>, bắt buộc dùng công thức $SSR$."
      ],
      rubric: [
        { criterion: "Viết đúng mô hình (R) câu a, q=1 và xác định dùng được công thức R²", points: 0.75 },
        { criterion: "Biến đổi đúng mô hình (R) câu b sang vế trái y - 2x₁ - x₄, q=2", points: 0.75 },
        { criterion: "Khẳng định đúng câu b chỉ dùng công thức SSR", points: 0.5 }
      ],
      commonErrors: ["Để nguyên $2x_1$ ở vế phải mà không chuyển sang vế trái khi chạy OLS."]
    },
    {
      id: "c4-e10", chapter: 4, type: "5. Phân tích & diễn giải kết quả", totalPoints: 2,
      title: "Phân tích đồng thời kiểm định t trên phương trình GPA (VD 4.3 Wooldridge)",
      prompt: "Từ VD 4.3 (Slide 6 UEH): với $n = 141$ sinh viên:<br/>$$\\widehat{\\text{colGPA}} = \\underset{(0.33)}{1.39} + \\underset{(0.094)}{0.412}\\,\\text{hsGPA} + \\underset{(0.011)}{0.015}\\,\\text{ACT} - \\underset{(0.026)}{0.083}\\,\\text{skipped}, \\quad R^2 = 0.234$$<br/>a) Tính thống kê $t$ cho cả 3 biến độc lập (<code>hsGPA, ACT, skipped</code>) để kiểm định ý nghĩa thống kê (hai phía).<br/>b) Biết $df = 137$ (dùng xấp xỉ chuẩn: $t_{0.05}=1.645, t_{0.025}=1.96, t_{0.005}=2.576$), kết luận mức ý nghĩa thống kê của từng biến.<br/>c) Nhận xét ý nghĩa kinh tế của biến <code>skipped</code> (số buổi cúp học trung bình mỗi tuần).",
      solutionSteps: [
        "<strong>Bước 1 (Tính thống kê $t$):</strong><br/>• $t_{\\text{hsGPA}} = 0.412 / 0.094 \\approx 4.383$.<br/>• $t_{\\text{ACT}} = 0.015 / 0.011 \\approx 1.364$.<br/>• $t_{\\text{skipped}} = -0.083 / 0.026 \\approx -3.192$.",
        "<strong>Bước 2 (Kết luận ý nghĩa thống kê):</strong><br/>• <code>hsGPA</code>: $|t| = 4.383 > 2.576 \\Rightarrow$ có ý nghĩa thống kê rất mạnh ở mức <strong>1%</strong>.<br/>• <code>skipped</code>: $|t| = 3.192 > 2.576 \\Rightarrow$ có ý nghĩa thống kê ở mức <strong>1%</strong>.<br/>• <code>ACT</code>: $|t| = 1.364 < 1.645 \\Rightarrow$ <strong>không có ý nghĩa thống kê</strong> ngay cả ở mức 10%.",
        "<strong>Bước 3 (Ý nghĩa kinh tế của <code>skipped</code>):</strong> Giữ cố định <code>hsGPA</code> và <code>ACT</code>, nếu sinh viên cúp thêm 1 buổi học mỗi tuần thì điểm GPA đại học dự đoán giảm 0.083 điểm (cúp 4 buổi/tuần giảm tới ~0.33 điểm GPA — có cả ý nghĩa thống kê lẫn ý nghĩa thực tiễn rõ rệt)."
      ],
      rubric: [
        { criterion: "Tính đúng 3 thống kê t (4.38; 1.36; -3.19)", points: 0.75 },
        { criterion: "Kết luận đúng mức ý nghĩa 1% và không có ý nghĩa ở 10%", points: 0.75 },
        { criterion: "Diễn giải rõ ý nghĩa kinh tế của skipped", points: 0.5 }
      ],
      commonErrors: ["Quên lấy trị tuyệt đối khi so sánh $t_{\\text{skipped}} = -3.192$ trong kiểm định 2 phía."]
    },
    {
      id: "c4-e11", chapter: 4, type: "6. Bài tập kiểm định giả thuyết", totalPoints: 2,
      title: "Kiểm định t một phía (phía phải) trên phương trình tiền lương (VD 4.1 Wooldridge)",
      prompt: "Từ VD 4.1 (Slide 4 UEH, $n = 526$):<br/>$$\\widehat{\\log(\\text{wage})} = \\underset{(0.104)}{0.284} + \\underset{(0.007)}{0.092}\\,\\text{educ} + \\underset{(0.0017)}{0.0041}\\,\\text{exper} + \\underset{(0.003)}{0.022}\\,\\text{tenure}, \\quad R^2 = 0.316$$<br/>Hãy thực hiện đầy đủ 7 bước kiểm định giả thuyết rằng sau khi kiểm soát học vấn và thâm niên chức vụ, kinh nghiệm làm việc có <strong>tác động dương</strong> đến tiền lương theo giờ ở cả mức $\\alpha = 5\\%$ và $\\alpha = 1\\%$ (biết $t_{0.05}(522) = 1.645, t_{0.01}(522) = 2.326$).",
      solutionSteps: [
        "<strong>Bước 1 (Giả thuyết):</strong> $H_0: \\beta_{\\text{exper}} = 0$; $H_1: \\beta_{\\text{exper}} > 0$ (kiểm định 1 phía phải).",
        "<strong>Bước 2 (Mức ý nghĩa & bậc tự do):</strong> $\\alpha = 5\\%$ và $\\alpha = 1\\%$; $df = 526 - 3 - 1 = 522$.",
        "<strong>Bước 3 (Thống kê kiểm định):</strong> $t_{\\text{exper}} = \\frac{0.0041 - 0}{0.0017} \\approx 2.412$.",
        "<strong>Bước 4 (Miền bác bỏ):</strong> Bác bỏ $H_0$ nếu $t > t_{0.05}(522) = 1.645$ (mức 5%) hoặc $t > t_{0.01}(522) = 2.326$ (mức 1%).",
        "<strong>Bước 5 (Quy tắc & Quyết định):</strong> Vì $t = 2.412 > 2.326 > 1.645$, ta <strong>bác bỏ $H_0$</strong> ở mức ý nghĩa 5% và thậm chí cả mức 1%.",
        "<strong>Bước 6 (Kết luận kinh tế):</strong> Sau khi kiểm soát học vấn và thâm niên chức vụ, kinh nghiệm làm việc thực sự có tác động dương lên tiền lương theo giờ (mỗi năm kinh nghiệm tăng thêm làm lương tăng khoảng $0.41\\%$, có ý nghĩa thống kê ở mức 1%)."
      ],
      rubric: [
        { criterion: "Đặt đúng H₀ và H₁ 1 phía phải, df = 522", points: 0.5 },
        { criterion: "Tính chính xác t = 2.412", points: 0.5 },
        { criterion: "So sánh đúng với 1.645 & 2.326 và kết luận thống kê + kinh tế", points: 1.0 }
      ],
      commonErrors: ["Dùng nhầm giá trị tới hạn 2 phía (1.96 và 2.576) nên kết luận sai ở mức 1%."]
    },
    {
      id: "c4-e12", chapter: 4, type: "6. Bài tập kiểm định giả thuyết", totalPoints: 2,
      title: "Kiểm định hiệu quả không đổi theo quy mô bằng cả T và F (NEU VD 3.2)",
      prompt: "Từ NEU VD 3.2 ($n = 100$):<br/>• Mô hình (UR): $\\widehat{\\ln Y} = 0.4166 + \\underset{(0.0145)}{0.6217}\\,\\ln K + \\underset{(0.0059)}{0.4764}\\,\\ln L$, $SSR_{ur} = 0.2050$, $\\text{Cov}(\\hat{\\beta}_K, \\hat{\\beta}_L) \\approx 0$.<br/>• Mô hình (R) áp đặt $\\beta_K + \\beta_L = 1$: hồi quy $\\ln(Y/L)$ theo $\\ln(K/L)$ thu được $SSR_r = 0.2882$.<br/>Kiểm định giả thuyết 'quá trình sản xuất có hiệu quả không đổi theo quy mô' ($H_0: \\beta_K + \\beta_L = 1$) ở mức 5% bằng <strong>cả kiểm định T và kiểm định F</strong> (biết $t_{0.025}(97) = 1.985, F_{0.05}(1, 97) = 3.94$).",
      solutionSteps: [
        "<strong>Bước 1 (Giả thuyết):</strong> $H_0: \\beta_K + \\beta_L = 1$; $H_1: \\beta_K + \\beta_L \\neq 1$ ($q = 1, df_{ur} = 100 - 2 - 1 = 97, \\alpha = 5\\%$).",
        "<strong>Bước 2 (Cách 1 – Kiểm định T):</strong><br/>• $\\hat{\\beta}_K + \\hat{\\beta}_L = 0.6217 + 0.4764 = 1.0981$.<br/>• $se(\\hat{\\beta}_K + \\hat{\\beta}_L) = \\sqrt{0.0145^2 + 0.0059^2 + 0} = \\sqrt{0.00021025 + 0.00003481} = \\sqrt{0.00024506} \\approx 0.01565$.<br/>• $t = \\frac{1.0981 - 1}{0.01565} \\approx 6.268$. Vì $|t| = 6.268 > 1.985 \\Rightarrow$ <strong>Bác bỏ $H_0$</strong>.",
        "<strong>Bước 3 (Cách 2 – Kiểm định F dùng $SSR$):</strong><br/>Vì biến phụ thuộc ở (R) đổi thành $\\ln(Y/L)$, bắt buộc dùng công thức $SSR$:<br/>$F = \\frac{(0.2882 - 0.2050)/1}{0.2050 / 97} = \\frac{0.0832}{0.0021134} \\approx 39.37$.<br/>(Kiểm tra chéo: $t^2 = 6.268^2 \\approx 39.29 \\approx F$ sai khác rất nhỏ do làm tròn!). Vì $F = 39.37 > 3.94 \\Rightarrow$ <strong>Bác bỏ $H_0$</strong>.",
        "<strong>Bước 4 (Kết luận kinh tế):</strong> Cả hai kiểm định đều nhất quán bác bỏ hiệu quả không đổi theo quy mô ở mức 5%; vì $\\hat{\\beta}_K + \\hat{\\beta}_L = 1.098 > 1$, quá trình sản xuất có hiệu quả tăng theo quy mô."
      ],
      rubric: [
        { criterion: "Tính đúng kiểm định T (se ≈ 0.01565, t ≈ 6.27)", points: 0.75 },
        { criterion: "Tính đúng kiểm định F bằng SSR (F ≈ 39.37)", points: 0.75 },
        { criterion: "Đối chiếu F ≈ t² và kết luận kinh tế chính xác", points: 0.5 }
      ],
      commonErrors: ["Dùng nhầm $R^2$ ở cách 2 dù biến phụ thuộc đã đổi sang $\\ln(Y/L)$."]
    },
    {
      id: "c4-e13", chapter: 4, type: "7. Đọc & phân tích bảng kết quả hồi quy", totalPoints: 2.5,
      title: "Đọc bảng EViews mô hình lương giáo viên (VD 4.10 – Slide 17 UEH)",
      prompt: "Cho bảng kết quả EViews (Slide 17 UEH, $n = 408$, biến phụ thuộc <code>LOG(SALARY)</code>):<br/><div class='table-wrap'><table class='eviews-table'><thead><tr><th>Variable</th><th>Coefficient</th><th>Std. Error</th><th>t-Statistic</th><th>Prob.</th></tr></thead><tbody><tr><td>BENEFITS/SALARY</td><td>-0.589320</td><td>0.164874</td><td>-3.574366</td><td>0.0004</td></tr><tr><td>LOG(ENROLL)</td><td>0.088120</td><td>0.007324</td><td>12.03171</td><td>0.0000</td></tr><tr><td>LOG(STAFF)</td><td>-0.218278</td><td>0.049950</td><td>-4.369893</td><td>0.0000</td></tr><tr><td>DROPRATE</td><td>-0.000283</td><td>0.001615</td><td>-0.175071</td><td>0.8611</td></tr><tr><td>GRADRATE</td><td>0.000967</td><td>0.000663</td><td>1.460142</td><td>0.1450</td></tr><tr><td>C</td><td>10.73846</td><td>0.258265</td><td>41.57922</td><td>0.0000</td></tr></tbody></table></div><p><code>R-squared: 0.361030; Adjusted R-squared: 0.353083; F-statistic: 45.42754; Prob(F-statistic): 0.000000</code></p>a) Nhận xét ý nghĩa toàn bộ của mô hình và liệt kê các biến có ý nghĩa thống kê ở mức 5%.<br/>b) Kiểm định giả thuyết đánh đổi 1-đổi-1 hoàn hảo giữa lương và phụ cấp $H_0: \\beta_{b/s} = -1$ chống lại $H_1: \\beta_{b/s} \\neq -1$ ở mức 5% ($t_{0.025}(402) \\approx 1.96$).",
      solutionSteps: [
        "<strong>Bước 1 (Ý nghĩa toàn bộ):</strong> <code>F-statistic = 45.4275</code> với <code>Prob(F-statistic) = 0.0000 < 0.05</code> $\\Rightarrow$ bác bỏ $H_0: \\beta_1=\\dots=\\beta_5=0$, hàm hồi quy phù hợp có ý nghĩa thống kê rất cao ($R^2 = 36.1\\%$).",
        "<strong>Bước 2 (Các biến có ý nghĩa ở mức 5%):</strong> Dựa vào cột <code>Prob. < 0.05</code>: có 3 biến độc lập là <code>BENEFITS/SALARY</code> (0.0004), <code>LOG(ENROLL)</code> (0.0000), <code>LOG(STAFF)</code> (0.0000). Hai biến <code>DROPRATE</code> (0.8611) và <code>GRADRATE</code> (0.1450) không có ý nghĩa ở mức 5%.",
        "<strong>Bước 3 (Kiểm định $H_0: \\beta_{b/s} = -1$):</strong><br/>• $H_0: \\beta_{b/s} = -1$; $H_1: \\beta_{b/s} \\neq -1$; $\\alpha = 5\\%, df = 408 - 5 - 1 = 402$.<br/>• $t = \\frac{-0.589320 - (-1)}{0.164874} = \\frac{0.410680}{0.164874} \\approx 2.491$.",
        "<strong>Bước 4 (Quyết định & Kết luận kinh tế):</strong> Vì $|t| = 2.491 > 1.96 \\Rightarrow$ <strong>bác bỏ $H_0$ ở mức 5%</strong>. Kết luận: có sự đánh đổi giữa lương và phụ cấp ($\\hat{\\beta} = -0.589 < 0$), nhưng mức đánh đổi nhỏ hơn mức 1-đổi-1 hoàn hảo ($-1$)."
      ],
      rubric: [
        { criterion: "Đọc đúng F-stat và liệt kê đúng 3 biến có ý nghĩa, 2 biến không có ý nghĩa", points: 1.0 },
        { criterion: "Tính chính xác t = 2.491 cho H₀: β = -1", points: 1.0 },
        { criterion: "Kết luận thống kê và giải thích ý nghĩa kinh tế về sự đánh đổi", points: 0.5 }
      ],
      commonErrors: ["Nhìn cột <code>t-Statistic = -3.574</code> trên bảng EViews để kết luận cho $H_0: \\beta = -1$."]
    },
    {
      id: "c4-e14", chapter: 4, type: "7. Đọc & phân tích bảng kết quả hồi quy", totalPoints: 2,
      title: "Đọc bảng Wald Test & đối chiếu 3 thống kê t, F, Chi-square (Slide 16 UEH)",
      prompt: "Cho bảng kết quả Wald Test trên EViews (<code>wage2.wf1</code>, $n = 935, k = 3$ biến độc lập) cho giả thuyết <code>Null Hypothesis: C(2) = 63</code>:<br/><code>t-statistic = 1.815632 (df = 931, Prob = 0.0697)</code>;<br/><code>F-statistic = 3.296518 (df = (1, 931), Prob = 0.0697)</code>;<br/><code>Chi-square = 3.296518 (df = 1, Prob = 0.0694)</code>.<br/>a) Kiểm tra mối liên hệ toán học giữa <code>t-statistic</code> và <code>F-statistic</code>.<br/>b) Đưa ra kết luận ở mức $\\alpha = 5\\%$ cho: (i) $H_1: \\beta_{\\text{educ}} \\neq 63$ và (ii) $H_1: \\beta_{\\text{educ}} > 63$.",
      solutionSteps: [
        "<strong>Bước 1 (Liên hệ $t$ và $F$):</strong> $(1.815632)^2 = 3.296519 \\approx 3.296518 = F$, và <code>Prob.</code> của hai kiểm định hoàn toàn bằng nhau ($0.0697$) vì $q = 1$ ràng buộc.",
        "<strong>Bước 2 (Trường hợp i – Hai phía $H_1: \\beta_{\\text{educ}} \\neq 63$):</strong> Dùng trực tiếp $p\\text{-value}(2p) = 0.0697 > 0.05 \\Rightarrow$ <strong>chưa đủ cơ sở bác bỏ $H_0$</strong> ở mức 5%.",
        "<strong>Bước 3 (Trường hợp ii – Phía phải $H_1: \\beta_{\\text{educ}} > 63$):</strong> Vì $t = +1.8156 > 0$ (cùng chiều $H_1$), tính $p\\text{-value}(1p) = 0.0697 / 2 = 0.03485 < 0.05 \\Rightarrow$ <strong>bác bỏ $H_0$</strong> ở mức 5% (có đủ bằng chứng cho thấy $\\beta_{\\text{educ}} > 63$)."
      ],
      rubric: [
        { criterion: "Kiểm chứng đúng t² = F và cùng p-value", points: 0.6 },
        { criterion: "Kết luận đúng kiểm định 2 phía (không bác bỏ ở 5%)", points: 0.7 },
        { criterion: "Tính đúng p-value(1p) = 0.03485 và kết luận bác bỏ ở 5%", points: 0.7 }
      ],
      commonErrors: ["Không chia đôi `Prob.` khi chuyển sang kiểm định 1 phía nên kết luận sai."]
    },
    {
      id: "c4-e15", chapter: 4, type: "8. Phát hiện & giải thích sai phạm", totalPoints: 2,
      title: "Phát hiện lỗi kiểm định đồng thời bằng nhiều kiểm định t riêng lẻ",
      prompt: "Một sinh viên thấy trong mô hình hồi quy 5 biến độc lập (VD `mlb1.wf1`), ba biến <code>bavg</code> ($t = 0.89$), <code>hrunsyr</code> ($t = 0.90$) và <code>rbisyr</code> ($t = 1.50$) đều không có ý nghĩa ở mức 5%, nên lập tức xóa cả 3 biến cùng lúc khỏi mô hình mà không chạy kiểm định $F$. Hãy giải thích tại sao cách làm này sai lầm và có thể gây hậu quả gì?",
      solutionSteps: [
        "<strong>Bước 1 (Bản chất sai lầm):</strong> Mỗi kiểm định $t$ chỉ kiểm tra việc bỏ đi <strong>duy nhất 1 biến</strong> trong khi vẫn giữ các biến kia ở lại mô hình; nó KHÔNG kiểm định giả thuyết bỏ đồng thời cả 3 biến ($H_0: \\beta_3 = \\beta_4 = \\beta_5 = 0$).",
        "<strong>Bước 2 (Nguyên nhân phổ biến – Đa cộng tuyến):</strong> Ba biến đo hiệu quả đánh bóng có tương quan cao với nhau, làm $se$ của từng biến bị phóng đại nên từng $t$-stat đều nhỏ. Tuy nhiên khi kiểm định đồng thời bằng $F$, ta thu được $F = 9.55$ ($p = 0.0000$) — cực kỳ có ý nghĩa!",
        "<strong>Bước 3 (Hậu quả):</strong> Xóa cả 3 biến cùng lúc sẽ gây ra <strong>chệch do bỏ sót biến quan trọng (OVB)</strong> cho các biến còn lại (<code>years, gamesyr</code>) và làm mô hình giảm chất lượng nghiêm trọng."
      ],
      rubric: [
        { criterion: "Giải thích đúng sự khác nhau giữa t riêng lẻ và F đồng thời", points: 0.75 },
        { criterion: "Chỉ đúng nguyên nhân đa cộng tuyến và dẫn chứng F = 9.55", points: 0.75 },
        { criterion: "Nêu đúng hậu quả gây chệch OVB", points: 0.5 }
      ],
      commonErrors: ["Cho rằng cứ $t$ từng biến không có ý nghĩa thì bỏ hết cùng lúc là an toàn."]
    },
    {
      id: "c4-e16", chapter: 4, type: "8. Phát hiện & giải thích sai phạm", totalPoints: 2,
      title: "Phát hiện lỗi diễn giải sai Khoảng tin cậy 95%",
      prompt: "Sau khi tính khoảng tin cậy 95% cho hệ số $\\beta_1$ là $(0.42;\\; 0.78)$, một bạn viết vào báo cáo: 'Có 95% xác suất để hệ số tổng thể $\\beta_1$ nằm trong khoảng từ 0.42 đến 0.78'. Hãy chỉ ra chỗ chưa chuẩn về mặt xác suất thống kê và viết lại cách diễn giải chính xác theo Wooldridge.",
      solutionSteps: [
        "<strong>Bước 1 (Chỉ ra lỗi):</strong> Trong thống kê cổ điển (frequentist), tham số tổng thể $\\beta_1$ là một <strong>hằng số cố định chưa biết</strong>, KHÔNG phải biến ngẫu nhiên. Với một khoảng số cụ thể $(0.42; 0.78)$ đã tính ra, $\\beta_1$ hoặc nằm trong đó (xác suất 1) hoặc không nằm trong đó (xác suất 0).",
        "<strong>Bước 2 (Bản chất ngẫu nhiên):</strong> Thứ mang tính ngẫu nhiên là <strong>hai đầu mút của khoảng tin cậy</strong> (vì chúng được tính từ mẫu ngẫu nhiên $\\hat{\\beta}_1$ và $se(\\hat{\\beta}_1)$).",
        "<strong>Bước 3 (Cách diễn giải chuẩn – Slide 8 UEH):</strong> 'Nếu lặp lại việc lấy mẫu ngẫu nhiên nhiều lần và mỗi lần xây dựng một khoảng tin cậy 95% theo công thức chuẩn, thì trong dài hạn có khoảng 95% số khoảng đó sẽ chứa giá trị đúng của $\\beta_1$ (và ta kỳ vọng khoảng $(0.42; 0.78)$ nằm trong số 95% khoảng đúng đó).'"
      ],
      rubric: [
        { criterion: "Chỉ đúng β₁ là hằng số cố định, còn đầu mút khoảng mới là ngẫu nhiên", points: 1.0 },
        { criterion: "Viết lại đúng cách diễn giải theo lấy mẫu lặp lại", points: 1.0 }
      ],
      commonErrors: ["Không phân biệt được tính ngẫu nhiên của ước lượng mẫu với tính cố định của tham số tổng thể."]
    },
    {
      id: "c4-e17", chapter: 4, type: "9. So sánh các mô hình", totalPoints: 2,
      title: "So sánh chất lượng dự báo 5 mô hình bằng RMSE, MAE, MAPE (NEU VD 3.3)",
      prompt: "Từ bảng đánh giá dự báo cho biến sản lượng $Y$ (đã quy ngược $\\ln Y$ về $Y$) trên 100 quan sát (NEU slide 108):<br/><div class='table-wrap'><table><thead><tr><th>Mô hình</th><th>RMSE</th><th>MAE</th><th>MAPE (%)</th></tr></thead><tbody><tr><td>(a) Lin-Lin</td><td>268.74</td><td>218.47</td><td>6.86</td></tr><tr><td>(b) Log-Log</td><td>151.79</td><td>111.37</td><td>3.30</td></tr><tr><td>(c) Lin-Log</td><td>446.67</td><td>312.39</td><td>11.99</td></tr><tr><td>(d) Log-Lin</td><td>524.88</td><td>360.99</td><td>11.17</td></tr><tr><td>(e) Tương tác</td><td>190.32</td><td>147.39</td><td>5.74</td></tr></tbody></table></div>a) Xếp hạng 2 mô hình dự báo tốt nhất và giải thích ý nghĩa con số <code>MAPE = 3.30%</code>.<br/>b) Tại sao trước khi tính RMSE/MAE/MAPE phải quy biến phụ thuộc $\\ln(Y)$ của mô hình (b) và (d) về giá trị gốc $Y$?",
      solutionSteps: [
        "<strong>Bước 1 (Xếp hạng):</strong> Tiêu chí sai số dự báo càng nhỏ càng tốt:<br/>• Hạng 1: <strong>Mô hình (b) Log-Log</strong> (nhỏ nhất ở cả 3 chỉ tiêu: $RMSE = 151.79, MAE = 111.37, MAPE = 3.30\\%$).<br/>• Hạng 2: <strong>Mô hình (e) Tương tác</strong> ($RMSE = 190.32, MAE = 147.39, MAPE = 5.74\\%$).",
        "<strong>Bước 2 (Ý nghĩa MAPE = 3.30%):</strong> Sai số dự báo tuyệt đối trung bình theo phần trăm của mô hình Log-Log chỉ là 3.30% so với giá trị thực tế $Y_i$ — độ chính xác dự báo rất cao.",
        "<strong>Bước 3 (Lý do quy về $Y$):</strong> Vì mô hình (a), (c), (e) dự báo trên thang đo $Y$ (hàng nghìn), còn (b), (d) dự báo trên thang đo $\\ln(Y)$ (khoảng ~8). Nếu không quy về cùng đơn vị $Y$ thì sai số của $\\ln(Y)$ sẽ nhỏ giả tạo và không thể so sánh công bằng."
      ],
      rubric: [
        { criterion: "Xếp hạng đúng Log-Log (1) và Tương tác (2)", points: 0.75 },
        { criterion: "Giải thích đúng ý nghĩa MAPE = 3.30%", points: 0.5 },
        { criterion: "Giải thích đúng lý do bắt buộc quy cùng đơn vị Y", points: 0.75 }
      ],
      commonErrors: ["Chọn nhầm mô hình có RMSE lớn nhất là tốt nhất."]
    },
    {
      id: "c4-e18", chapter: 4, type: "9. So sánh các mô hình", totalPoints: 2,
      title: "So sánh kiểm định t, kiểm định F và kiểm định χ² (Wald)",
      prompt: "Lập bảng so sánh 3 kiểm định thường gặp ở Chương 4: Kiểm định $t$, Kiểm định $F$ và Kiểm định $\\chi^2$ (NEU 3.5) theo các tiêu chí: (1) Số lượng ràng buộc kiểm định được; (2) Có kiểm định được giả thuyết đối 1 phía không?; (3) Công thức / phân phối chuẩn; (4) Mối liên hệ giữa chúng khi $q = 1$.",
      solutionSteps: [
        "<strong>Bước 1 (Kiểm định $t$):</strong> Chỉ kiểm định <strong>1 ràng buộc tuyến tính</strong> ($q = 1$); kiểm định được <strong>cả 1 phía và 2 phía</strong>; tuân theo $t_{n-k-1}$.",
        "<strong>Bước 2 (Kiểm định $F$):</strong> Kiểm định <strong>$q \\ge 1$ ràng buộc đồng thời</strong>; <strong>chỉ kiểm định 2 phía</strong> (hướng bác bỏ luôn ở đuôi phải $F > F_\\alpha$); tuân theo $F_{q, n-k-1}$.",
        "<strong>Bước 3 (Kiểm định $\\chi^2$):</strong> Kiểm định <strong>$q \\ge 1$ ràng buộc đồng thời</strong> (dựa trên hàm hợp lý / mẫu lớn); chỉ 2 phía; tuân theo $\\chi^2(q)$.",
        "<strong>Bước 4 (Liên hệ khi $q = 1$ hai phía):</strong> $F_{qs} = (t_{qs})^2$, $p$-value của $t$ và $F$ bằng nhau chính xác; còn $\\chi^2_{qs} = q \\cdot F_{qs} = F_{qs}$ (nhưng $p$-value lệch nhẹ ở mẫu nhỏ vì dùng phân phối tiệm cận $\\chi^2$)."
      ],
      rubric: [
        { criterion: "So sánh đúng số ràng buộc và khả năng kiểm định 1 phía/2 phía", points: 1.0 },
        { criterion: "Nêu đúng phân phối và mối liên hệ F = t² khi q = 1", points: 1.0 }
      ],
      commonErrors: ["Nghĩ rằng kiểm định $F$ có thể kiểm định 1 phía như kiểm định $t$."]
    },
    {
      id: "c4-e19", chapter: 4, type: "10. Bài tập tổng hợp", totalPoints: 2.5,
      title: "Tổng hợp: Kiểm định thêm biến và bớt biến trên kết quả sản lượng (NEU VD 3.1i–k)",
      prompt: "Từ NEU VD 3.1 ($n = 100$): mô hình gốc $Y = \\beta_0 + \\beta_1 K + \\beta_2 L + u$ có $R^2 = 0.964118, SSR = 7221985$.<br/>a) Khi bớt biến $K$, hệ số xác định giảm xuống còn $R^2_r = 0.65$. Dùng kiểm định $F$ ở mức 5% (biết $F_{0.05}(1, 97) = 3.94$) xem có nên bỏ biến $K$ không?<br/>b) Khi thêm đồng thời 2 biến $K^2$ và $K^3$ vào mô hình gốc, hệ số xác định tăng lên $R^2_{ur} = 0.9664$. Dùng kiểm định $F$ ở mức 5% (biết $F_{0.05}(2, 95) = 3.09$) xem có nên thêm 2 biến này vào không?",
      solutionSteps: [
        "<strong>Ý (a) – Kiểm định bớt biến $K$ ($H_0: \\beta_1 = 0$):</strong><br/>• $q = 1$, mô hình (UR) là mô hình gốc ($k = 2 \\Rightarrow df_{ur} = 100 - 2 - 1 = 97$, $R^2_{ur} = 0.964118$); mô hình (R) có $R^2_r = 0.65$.<br/>• $F = \\frac{(0.964118 - 0.65)/1}{(1 - 0.964118)/97} = \\frac{0.314118}{0.0003699} \\approx 849.2$.<br/>• Vì $F = 849.2 > 3.94 \\Rightarrow$ <strong>Bác bỏ $H_0$</strong> ở mức 5%. Không được bỏ biến $K$ (vốn có tác động cực kỳ quan trọng lên sản lượng).",
        "<strong>Ý (b) – Kiểm định thêm 2 biến $K^2, K^3$ ($H_0: \\beta_3 = \\beta_4 = 0$):</strong><br/>• $q = 2$, mô hình (UR) là mô hình SAU khi thêm 2 biến ($k = 4 \\Rightarrow df_{ur} = 100 - 4 - 1 = 95$, $R^2_{ur} = 0.9664$); mô hình (R) là mô hình gốc ($R^2_r = 0.964118$).<br/>• $F = \\frac{(0.9664 - 0.964118)/2}{(1 - 0.9664)/95} = \\frac{0.001141}{0.0003537} \\approx 3.226$.<br/>• Vì $F = 3.226 > F_{0.05}(2, 95) = 3.09 \\Rightarrow$ <strong>Bác bỏ $H_0$</strong> ở mức 5%.",
        "<strong>Kết luận kinh tế lượng:</strong> Ở mức ý nghĩa 5%, việc thêm $K^2$ và $K^3$ có ý nghĩa thống kê đồng thời (nên cân nhắc giữ hoặc kiểm tra thêm dạng hàm phi tuyến như log-log)."
      ],
      rubric: [
        { criterion: "Ý (a): Xác định đúng UR/R, tính đúng F ≈ 849.2 và kết luận không bỏ K", points: 1.0 },
        { criterion: "Ý (b): Xác định đúng df_ur = 95, tính đúng F ≈ 3.226", points: 1.0 },
        { criterion: "So sánh với 3.09 và kết luận đầy đủ", points: 0.5 }
      ],
      commonErrors: ["Ở ý (b) vẫn lấy $df_{ur} = 97$ thay vì $100 - 4 - 1 = 95$ (nhầm UR với R)."]
    },
    {
      id: "c4-e20", chapter: 4, type: "10. Bài tập tổng hợp", totalPoints: 2.5,
      title: "Tổng hợp: Dự báo điểm, khoảng dự báo & Kiểm định toàn bộ (Hồi quy đơn)",
      prompt: "Từ NEU VD 1.1 ($n = 5$): $\\hat{Y}_i = 2.231 + 1.654 X_i$, biết $\\bar{X} = 2.4$, $\\sum(X_i - \\bar{X})^2 = 5.2$, $\\hat{\\sigma} = 0.4385$, $R^2 = 0.9610$, $t_{0.025}(3) = 3.182$, $F_{0.05}(1, 3) = 10.13$.<br/>a) Tính ước lượng điểm cho thu nhập trung bình của người có $X_0 = 5$ năm kinh nghiệm.<br/>b) Tính sai số chuẩn dự báo $Se(\\hat{Y}_0)$ và khoảng dự báo 95% cho $E(Y \\mid X_0 = 5)$.<br/>c) Kiểm định sự phù hợp toàn bộ của mô hình ở mức 5% bằng thống kê $F$.",
      solutionSteps: [
        "<strong>Bước 1 (Dự báo điểm tại $X_0 = 5$):</strong> $\\hat{Y}_0 = 2.231 + 1.654(5) = 2.231 + 8.270 = 10.501$.",
        "<strong>Bước 2 (Tính $Se(\\hat{Y}_0)$ cho giá trị trung bình):</strong><br/>$Se(\\hat{Y}_0) = \\hat{\\sigma}\\sqrt{\\frac{1}{n} + \\frac{(X_0 - \\bar{X})^2}{\\sum(X_i - \\bar{X})^2}} = 0.4385\\sqrt{\\frac{1}{5} + \\frac{(5 - 2.4)^2}{5.2}} = 0.4385\\sqrt{0.2 + \\frac{6.76}{5.2}} = 0.4385\\sqrt{0.2 + 1.3} = 0.4385\\sqrt{1.5} \\approx 0.4385 \\times 1.2247 \\approx 0.537$.",
        "<strong>Bước 3 (Khoảng dự báo 95%):</strong> $10.501 \\pm 3.182(0.537) = 10.501 \\pm 1.709 = (8.792;\\; 12.210)$.",
        "<strong>Bước 4 (Kiểm định $F$ sự phù hợp toàn bộ):</strong><br/>• $H_0: \\beta_1 = 0$ (mô hình không phù hợp); $H_1: \\beta_1 \\neq 0$.<br/>• $F = \\frac{R^2 / 1}{(1 - R^2)/(5 - 2)} = \\frac{0.9610}{0.0390 / 3} = \\frac{0.9610}{0.0130} \\approx 73.92$ (khớp bảng Excel/EViews slide 42–43 NEU: `F = 73.96`).<br/>• Vì $F = 73.92 > F_{0.05}(1, 3) = 10.13 \\Rightarrow$ <strong>bác bỏ $H_0$</strong> ở mức 5%: hàm hồi quy phù hợp với dữ liệu mẫu."
      ],
      rubric: [
        { criterion: "Tính đúng dự báo điểm Ŷ₀ = 10.501", points: 0.5 },
        { criterion: "Tính chính xác Se(Ŷ₀) ≈ 0.537 và khoảng dự báo (8.792; 12.210)", points: 1.0 },
        { criterion: "Tính đúng F ≈ 73.92 > 10.13 và kết luận mô hình phù hợp", points: 1.0 }
      ],
      commonErrors: ["Quên nhân thêm $\\hat{\\sigma} = 0.4385$ vào trước căn bậc hai của $Se(\\hat{Y}_0)$."]
    }
  ]
};
