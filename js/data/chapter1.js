window.KTL = window.KTL || {};
window.KTL.CHAPTERS = window.KTL.CHAPTERS || {};

window.KTL.CHAPTERS[1] = {
  id: 1,
  title: "Chương 1: Tổng quan về Kinh tế lượng",
  subtitle: "Bản chất của Kinh tế lượng, quy trình phân tích, cấu trúc dữ liệu kinh tế và tư duy nhân quả (Ceteris Paribus).",
  sourceTag: "Wooldridge Ch.1 (UEH) + NEU Mở đầu",
  objectives: [
    "Hiểu rõ bản chất Kinh tế lượng và 4 mục tiêu đặc trưng của phân tích kinh tế lượng.",
    "Phân biệt được Mô hình kinh tế (lý thuyết) và Mô hình kinh tế lượng (thực nghiệm có sai số $u$), nắm vững quy trình 8 bước phân tích.",
    "Nhận diện chính xác 4 loại cấu trúc dữ liệu kinh tế: dữ liệu chéo, chuỗi thời gian, chéo gộp và dữ liệu bảng.",
    "Hiểu sâu khái niệm quan hệ nhân quả, nguyên lý <em>ceteris paribus</em> và các rào cản thực tế (không thể thí nghiệm ngẫu nhiên, yếu tố không quan sát được, tính đồng thời)."
  ],
  overviewMap: [
    {
      title: "1.1 Bản chất & Mục tiêu",
      items: ["Phân tích thống kê dữ liệu kinh tế", "Chủ yếu dữ liệu phi thí nghiệm", "4 mục tiêu: Ước lượng, Kiểm định, Dự báo, Đánh giá chính sách"]
    },
    {
      title: "1.2 Quy trình phân tích",
      items: ["Mô hình kinh tế → Mô hình KTL", "Vai trò cốt lõi của sai số $u$", "Phương pháp luận 8 bước (NEU)"]
    },
    {
      title: "1.3 Cấu trúc dữ liệu",
      items: ["Dữ liệu chéo (Cross-sectional)", "Chuỗi thời gian (Time series)", "Chéo gộp (Pooled) vs Dữ liệu bảng (Panel)"]
    },
    {
      title: "1.4 Nhân quả & Ceteris Paribus",
      items: ["Giữ các yếu tố khác không đổi", "Thiết kế thí nghiệm lý tưởng", "Rào cản: Năng lực ẩn & Tính đồng thời"]
    }
  ],
  sections: [
    {
      title: "1.1 Kinh tế lượng là gì & Các mục tiêu đặc trưng",
      tag: "Slide chính",
      body: `
        <p><strong>Định nghĩa (Wooldridge):</strong> Kinh tế lượng (<em>Econometrics</em>) là việc sử dụng các phương pháp thống kê để phân tích dữ liệu kinh tế. Điểm khác biệt cốt lõi so với khoa học tự nhiên là các nhà kinh tế lượng thường phải phân tích <strong>dữ liệu phi thí nghiệm</strong> (<em>nonexperimental / observational data</em>) — dữ liệu thu thập từ thực tế quan sát chứ không phải từ thí nghiệm có kiểm soát trong phòng lab.</p>
        <p><strong>Bổ sung từ NEU (Frisch & Tinbergen, 1930):</strong> <em>Econo</em> (Kinh tế) + <em>Metric</em> (Đo lường). Kinh tế lượng là sự kết hợp giữa <strong>Kinh tế học</strong>, <strong>Toán học</strong> và <strong>Thống kê toán</strong> nhằm lượng hóa, kiểm định và dự báo các quan hệ kinh tế.</p>
        <div class="callout">
          <div class="callout-title">4 mục tiêu đặc trưng của phân tích kinh tế lượng</div>
          <ol style="margin:0; padding-left:18px;">
            <li><strong>Ước lượng</strong> các mối quan hệ giữa các biến kinh tế (VD: thêm 1 năm học thì lương tăng bao nhiêu?).</li>
            <li><strong>Kiểm định</strong> các lý thuyết và giả thuyết kinh tế (VD: giả thuyết kỳ vọng lãi suất có đúng không?).</li>
            <li><strong>Dự báo</strong> các biến kinh tế vĩ mô và vi mô (VD: GDP quý tới, doanh số bán hàng).</li>
            <li><strong>Đánh giá và bổ sung chính sách</strong> của chính phủ và doanh nghiệp (VD: tác động của chương trình đào tạo nghề hoặc tăng lương tối thiểu).</li>
          </ol>
        </div>
      `
    },
    {
      title: "1.2 Các bước phân tích: Từ Mô hình kinh tế đến Mô hình kinh tế lượng",
      tag: "Slide chính + NEU",
      body: `
        <p>Theo Wooldridge, có 2 bước cốt lõi: <strong>(1) Mô hình kinh tế</strong> (thường dựa trên nguyên tắc tối đa hóa lợi ích, tối đa hóa lợi nhuận hoặc cân bằng thị trường; bước này đôi khi được bỏ qua nếu dựa vào trực giác kinh tế rõ ràng) và <strong>(2) Mô hình kinh tế lượng</strong>.</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Tiêu chí</th><th>Mô hình kinh tế (Toán kinh tế)</th><th>Mô hình kinh tế lượng</th></tr></thead>
            <tbody>
              <tr><td><strong>Dạng hàm</strong></td><td>Tổng quát, không nêu rõ: $y = f(x_1, x_2, \\dots, x_k)$</td><td>Bắt buộc định rõ dạng hàm: $y = \\beta_0 + \\beta_1 x_1 + \\dots + \\beta_k x_k + u$</td></tr>
              <tr><td><strong>Biến số</strong></td><td>Khái niệm lý thuyết (VD: "số tiền nhận được từ phạm tội")</td><td>Biến quan sát/đo lường được hoặc biến xấp xỉ (VD: tiền lương hợp pháp, số lần bị bắt trước đây)</td></tr>
              <tr><td><strong>Sai số ngẫu nhiên $u$</strong></td><td>Không có (quan hệ tất định)</td><td><strong>Luôn luôn có</strong>, đại diện cho các yếu tố không quan sát được (tính cách, năng lực bẩm sinh, nền tảng gia đình...)</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Ví dụ kinh điển trong slide:</strong></p>
        <ul>
          <li><strong>VD 1.1 – Tội phạm (Becker, 1968):</strong> Từ hàm kinh tế $y = f(x_1, \\dots, x_7)$ chuyển sang phương trình kinh tế lượng:
            $$\\text{crime} = \\beta_0 + \\beta_1 \\text{wage}_m + \\beta_2 \\text{othinc} + \\beta_3 \\text{freqarr} + \\beta_4 \\text{freqconv} + \\beta_5 \\text{avgsen} + \\beta_6 \\text{age} + u$$
          </li>
          <li><strong>VD 1.2 – Đào tạo nghề & năng suất:</strong> $\\text{wage} = \\beta_0 + \\beta_1 \\text{educ} + \\beta_2 \\text{exper} + \\beta_3 \\text{training} + u$. Tham số $\\beta_3$ đo tác động của đào tạo nghề lên tiền lương. <em>Phần lớn nội dung môn Kinh tế lượng là xử lý vấn đề định dạng sai số $u$.</em></li>
        </ul>
        <div class="callout info">
          <div class="callout-title">Mở rộng từ slide NEU – Phương pháp luận 8 bước</div>
          Bước 1: Nêu giả thuyết/giả thiết → Bước 2: Định dạng mô hình toán học → Bước 3: Định dạng mô hình kinh tế lượng (thêm $u$) → Bước 4: Thu thập số liệu → Bước 5: Ước lượng tham số → Bước 6: Phân tích kết quả (cả mặt kinh tế & thống kê; nếu sai quay lại các bước trên) → Bước 7: Dự báo → Bước 8: Kiểm tra, đề ra chính sách.
        </div>
      `
    },
    {
      title: "1.3 Các loại dữ liệu kinh tế & Lưu ý thực hành",
      tag: "Slide chính + NEU",
      body: `
        <p>Phương pháp kinh tế lượng phụ thuộc chặt chẽ vào bản chất dữ liệu. Dùng sai phương pháp cho loại dữ liệu tương ứng có thể dẫn đến kết quả và suy diễn sai lầm.</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Loại dữ liệu</th><th>Đặc điểm cấu trúc</th><th>Tính chất & Vấn đề thường gặp</th><th>Ví dụ trong slide</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>1. Dữ liệu chéo</strong><br/>(<em>Cross-sectional</em>)</td>
                <td>Nhiều cá thể (người, hộ, DN, quốc gia) tại <strong>một thời điểm</strong> hoặc một khoảng thời gian cho trước.</td>
                <td>Thường lấy mẫu ngẫu nhiên nên các quan sát độc lập nhau (có thể bị vi phạm nếu từ chối trả lời hoặc lấy mẫu phân cụm). Hay gặp trong kinh tế vi mô.</td>
                <td>Table 1.1: Tiền lương & nhân khẩu 526 người.<br/>Table 1.2: Tăng trưởng GDP của 61 quốc gia.</td>
              </tr>
              <tr>
                <td><strong>2. Chuỗi thời gian</strong><br/>(<em>Time series</em>)</td>
                <td>Quan sát một hay nhiều biến <strong>theo thời gian</strong> (hàng ngày, tháng, quý, năm).</td>
                <td><strong>Thứ tự quan sát rất quan trọng</strong>. Thường gặp <strong>tương quan chuỗi</strong>, có <strong>xu thế (trend)</strong> và <strong>thời vụ (seasonality)</strong>. Hay gặp trong vĩ mô & tài chính.</td>
                <td>Table 1.3: Lương tối thiểu, thất nghiệp, GNP Puerto Rico (1950–1987).<br/>Lạm phát VN 1970–2006.</td>
              </tr>
              <tr>
                <td><strong>3. Dữ liệu chéo gộp</strong><br/>(<em>Pooled cross sections</em>)</td>
                <td>Gộp 2 hay nhiều bộ dữ liệu chéo rút ra <strong>độc lập</strong> ở các năm khác nhau.</td>
                <td>Các cá thể ở năm sau <strong>không giống</strong> năm trước. Rất hay dùng đánh giá tác động thay đổi chính sách (so sánh trước/sau).</td>
                <td>Table 1.4: Giá nhà năm 1993 (trước đổi thuế tài sản) và mẫu nhà khác năm 1995 (sau đổi thuế).</td>
              </tr>
              <tr>
                <td><strong>4. Dữ liệu bảng / dọc</strong><br/>(<em>Panel / Longitudinal</em>)</td>
                <td>Quan sát <strong>CÙNG một nhóm đơn vị chéo</strong> lặp lại qua nhiều thời kỳ.</td>
                <td>Có cả chiều không gian và thời gian. Giúp <strong>kiểm soát yếu tố không quan sát được bất biến theo thời gian</strong> và lập mô hình có biến trễ.</td>
                <td>Table 1.5: Thống kê tội phạm của 150 thành phố giống nhau trong 2 năm 1986 và 1990.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="callout info">
          <div class="callout-title">Bổ sung từ slide NEU – Phân loại khác & Khai báo EViews</div>
          <ul>
            <li><strong>Theo tính chất:</strong> Biến định lượng (có đơn vị đo) và biến định tính (phạm trù, mã hóa bằng biến chỉ báo 0/1).</li>
            <li><strong>Theo nguồn gốc:</strong> Số liệu sơ cấp (tự khảo sát) và thứ cấp (cơ quan chính thức, mua lại). Lưu ý sai số đo lường, mẫu không đại diện.</li>
            <li><strong>Trong EViews:</strong> Dữ liệu chéo chọn <code>Unstructured / Undated</code>; Chuỗi thời gian chọn <code>Dated - regular frequency</code> (<code>yyyyQx</code> cho quý, <code>yyyyMxx</code> cho tháng); Dữ liệu bảng chọn <code>Balanced panel</code>.</li>
          </ul>
        </div>
      `
    },
    {
      title: "1.4 Quan hệ nhân quả & Nguyên lý 'Các yếu tố khác không đổi' (Ceteris Paribus)",
      tag: "Slide chính",
      body: `
        <p><strong>Định nghĩa tác động nhân quả của $x$ đến $y$:</strong> Cách thức biến $y$ thay đổi khi biến $x$ thay đổi <strong>trong điều kiện tất cả các yếu tố liên quan khác được giữ cố định</strong> (<em>ceteris paribus</em>).</p>
        <p>Để tư duy đúng về nhân quả, Wooldridge nhấn mạnh: <em>luôn phải hình dung cách thiết kế một thí nghiệm lý tưởng</em> cho câu hỏi nghiên cứu, từ đó nhận diện xem dữ liệu thực tế vi phạm điều kiện ngẫu nhiên ở điểm nào:</p>
        <ul>
          <li><strong>VD 1.3 (Phân bón & Đậu nành):</strong> Có thể thí nghiệm ngẫu nhiên bằng cách gán ngẫu nhiên lượng phân bón cho các thửa đất $\\Rightarrow$ lượng phân bón độc lập với chất đất, lượng mưa $\\Rightarrow$ đo được nhân quả thuần túy.</li>
          <li><strong>VD 1.4 (Suất sinh lợi giáo dục):</strong> Không thể bắt ngẫu nhiên người này học 12 năm, người kia học 16 năm! Trong thực tế, người học cao thường có năng lực bẩm sinh (sự thông minh) cao hơn $\\Rightarrow$ số năm đi học tương quan với yếu tố không quan sát được trong $u$.</li>
          <li><strong>VD 1.5 (Cảnh sát & Tội phạm):</strong> Nếu hai thành phố giống hệt nhau trừ việc A có thêm 10 cảnh sát, tội phạm giảm bao nhiêu? Thực tế xảy ra <strong>tính đồng thời (simultaneity)</strong>: thành phố có tỷ lệ tội phạm cao sẽ tuyển thêm nhiều cảnh sát, làm mối quan hệ quan sát được bị nhiễu ngược chiều!</li>
          <li><strong>VD 1.6 (Lương tối thiểu & Thất nghiệp):</strong> Thực tế mức lương tối thiểu phụ thuộc các yếu tố kinh tế – chính trị vốn cũng tác động trực tiếp lên thất nghiệp.</li>
          <li><strong>VD 1.7 (Kiểm định dự đoán lý thuyết):</strong> Không phải mọi bài toán kinh tế lượng đều là nhân quả. VD: giả thuyết kỳ vọng lãi suất $(1 + r_{lt})^n = (1 + r^e_{\\text{year } 1})\\cdots(1 + r^e_{\\text{year } n})$ là bài toán kiểm định dự đoán của lý thuyết tài chính.</li>
        </ul>
      `
    }
  ],
  examples: [
    {
      title: "Ví dụ 1.1: Nhận diện cấu trúc dữ liệu & chọn phương pháp",
      problem: "Một nhóm nghiên cứu thu thập dữ liệu doanh thu và chi phí quảng cáo của <strong>cùng 80 doanh nghiệp bán lẻ Việt Nam</strong> liên tục qua 5 năm (2020–2024). Đây là loại dữ liệu nào? Ưu điểm lớn nhất của nó so với dữ liệu chéo gộp là gì?",
      steps: [
        "<strong>Bước 1 (Xác định dữ kiện):</strong> Có $N = 80$ doanh nghiệp (chiều không gian) và $T = 5$ năm (chiều thời gian), tổng $80 \\times 5 = 400$ quan sát. Đặc biệt: <em>cùng một tập 80 doanh nghiệp</em> được theo dõi lặp lại.",
        "<strong>Bước 2 (Phân loại):</strong> Đây là <strong>Dữ liệu bảng (Panel / Longitudinal data)</strong>.",
        "<strong>Bước 3 (So sánh với chéo gộp):</strong> Nếu mỗi năm chọn ngẫu nhiên 80 doanh nghiệp khác nhau thì mới là dữ liệu chéo gộp.",
        "<strong>Bước 4 (Ý nghĩa kinh tế lượng):</strong> Dữ liệu bảng cho phép kiểm soát các đặc điểm không quan sát được nhưng bất biến theo thời gian của từng doanh nghiệp (như văn hóa doanh nghiệp, vị trí mặt bằng cố định) và cho phép đưa biến trễ của biến phụ thuộc vào mô hình."
      ]
    },
    {
      title: "Ví dụ 1.2: Thiết kế thí nghiệm lý tưởng & phát hiện rào cản nhân quả",
      problem: "Câu hỏi nghiên cứu: 'Nếu một doanh nghiệp tăng thêm 10 giờ đào tạo kỹ năng cho nhân viên thì năng suất lao động tăng bao nhiêu?' Hãy mô tả thí nghiệm lý tưởng và chỉ ra rào cản nếu chỉ dùng dữ liệu khảo sát thực tế.",
      steps: [
        "<strong>Bước 1 (Phát biểu Ceteris Paribus):</strong> Đo sự thay đổi của năng suất khi số giờ đào tạo tăng 10 giờ, giữ cố định học vấn, kinh nghiệm, năng lực bẩm sinh, thiết bị làm việc...",
        "<strong>Bước 2 (Thí nghiệm lý tưởng):</strong> Chọn ngẫu nhiên một nhóm nhân viên, chia ngẫu nhiên thành 2 nhóm (nhóm được đào tạo thêm 10 giờ và nhóm đối chứng không đào tạo), sau đó so sánh năng suất.",
        "<strong>Bước 3 (Rào cản dữ liệu phi thí nghiệm):</strong> Trong thực tế, doanh nghiệp thường cử những nhân viên có tiềm năng cao hoặc tự nguyện đăng ký đi đào tạo (tự chọn lọc). Khi đó số giờ đào tạo tương quan với năng lực/động lực nằm trong sai số $u$, dễ làm ước lượng tác động của đào tạo bị sai lệch."
      ]
    }
  ],
  commonMistakes: [
    "Nhầm lẫn giữa <strong>Dữ liệu chéo gộp</strong> (mỗi năm lấy mẫu cá thể MỚI độc lập) với <strong>Dữ liệu bảng</strong> (theo dõi CÙNG một nhóm cá thể qua nhiều năm).",
    "Viết mô hình kinh tế lượng nhưng bỏ quên thành phần sai số ngẫu nhiên $u$.",
    "Đồng nhất tương quan thống kê với quan hệ nhân quả mà không xét điều kiện <em>ceteris paribus</em> và các yếu tố ẩn trong $u$.",
    "Xáo trộn thứ tự các quan sát trong dữ liệu chuỗi thời gian (thứ tự thời gian chứa thông tin về xu thế, thời vụ và tương quan chuỗi)."
  ],
  confusions: [
    "<strong>Dữ liệu chéo gộp vs Dữ liệu bảng:</strong> Cả hai đều có yếu tố thời gian và nhiều cá thể, nhưng điểm quyết định là các cá thể có <em>giống nhau</em> qua các kỳ hay không.",
    "<strong>Mô hình kinh tế vs Mô hình kinh tế lượng:</strong> Mô hình kinh tế chưa cần dạng hàm cụ thể và không có $u$; mô hình kinh tế lượng phải có dạng hàm rõ ràng và có $u$.",
    "<strong>Biến chỉ báo (0/1) trong dữ liệu chéo:</strong> Dù ghi bằng số 0 và 1 (như <code>female</code>, <code>married</code> ở Table 1.1), bản chất chúng là biến định tính (biến giả), không có đơn vị đo lường."
  ],
  summary: [
    "Kinh tế lượng dùng thống kê phân tích dữ liệu kinh tế (chủ yếu phi thí nghiệm) với 4 mục tiêu: ước lượng, kiểm định, dự báo và đánh giá chính sách.",
    "Chuyển từ mô hình kinh tế sang mô hình kinh tế lượng đòi hỏi chỉ rõ dạng hàm, biến đo lường được và sai số ngẫu nhiên $u$.",
    "4 cấu trúc dữ liệu chính: Chéo, Chuỗi thời gian, Chéo gộp, Dữ liệu bảng — mỗi loại cần phương pháp xử lý phù hợp.",
    "Trọng tâm phân tích kinh tế là tác động nhân quả <em>ceteris paribus</em>; phải luôn cảnh giác với yếu tố không quan sát được và tính đồng thời."
  ],

  // 20 CÂU TRẮC NGHIỆM (5 Nhận biết, 5 Thông hiểu, 5 Vận dụng, 5 Vận dụng cao)
  mcqs: [
    // --- NHẬN BIẾT (5 câu) ---
    {
      id: "c1-m1", chapter: 1, level: "Nhận biết", isSampleExam: true, source: "Đề thi mẫu – Câu 12",
      question: "Mục tiêu đặc trưng của kinh tế lượng là:",
      options: [
        "Ước lượng mối quan hệ giữa các biến kinh tế.",
        "Đánh giá và bổ sung chính sách của chính phủ và doanh nghiệp.",
        "Dự báo các biến kinh tế.",
        "Các phương án còn lại đều đúng."
      ],
      answer: 3,
      explanation: "Theo slide Wooldridge mục 1.1, 4 mục tiêu đặc trưng của phân tích kinh tế lượng gồm: (1) Ước lượng mối quan hệ giữa các biến kinh tế, (2) Kiểm định lý thuyết/giả thuyết kinh tế, (3) Dự báo các biến kinh tế, và (4) Đánh giá & bổ sung chính sách. Do đó cả A, B, C đều đúng."
    },
    {
      id: "c1-m2", chapter: 1, level: "Nhận biết", isSampleExam: true, source: "Đề thi mẫu – Câu 17",
      question: "Dữ liệu lạm phát của Việt Nam từ năm 1970 đến năm 2006 là loại dữ liệu:",
      options: ["Chéo gộp.", "Chéo.", "Bảng.", "Chuỗi thời gian."],
      answer: 3,
      explanation: "Dữ liệu quan sát một biến (lạm phát) của một đối tượng duy nhất (Việt Nam) liên tục theo các năm từ 1970 đến 2006 là <strong>dữ liệu chuỗi thời gian (time series)</strong>."
    },
    {
      id: "c1-m3", chapter: 1, level: "Nhận biết",
      question: "Trong thực tế, các nhà kinh tế lượng thường phân tích loại dữ liệu nào nhiều nhất?",
      options: [
        "Dữ liệu thí nghiệm có kiểm soát hoàn toàn trong phòng thí nghiệm.",
        "Dữ liệu phi thí nghiệm (dữ liệu quan sát).",
        "Dữ liệu mô phỏng ngẫu nhiên trên máy tính.",
        "Chỉ dữ liệu chuỗi thời gian vĩ mô."
      ],
      answer: 1,
      explanation: "Theo mục 1.1 (Wooldridge), khác với vật lý hay sinh học, các nhà kinh tế lượng chủ yếu làm việc với <strong>dữ liệu phi thí nghiệm</strong> thu thập từ quan sát thực tế."
    },
    {
      id: "c1-m4", chapter: 1, level: "Nhận biết",
      question: "Hai nhà kinh tế học nào đã đặt nền móng thuật ngữ 'Econometrics' (1930) theo bài giảng NEU?",
      options: [
        "A. Smith và D. Ricardo.",
        "R. A. K. Frisch và J. Tinbergen.",
        "J. M. Keynes và M. Friedman.",
        "C. F. Gauss và A. A. Markov."
      ],
      answer: 1,
      explanation: "Theo slide mở đầu NEU (trang 7), R. A. K. Frisch và J. Tinbergen (1930) đưa ra thuật ngữ Econometrics (Econo = Kinh tế + Metric = Đo lường)."
    },
    {
      id: "c1-m5", chapter: 1, level: "Nhận biết",
      question: "Thành phần sai số ngẫu nhiên $u$ trong mô hình kinh tế lượng đại diện cho:",
      options: [
        "Chỉ các lỗi nhập liệu của người làm khảo sát.",
        "Tất cả các yếu tố khác tác động đến biến phụ thuộc nhưng không quan sát được hoặc không đưa vào mô hình.",
        "Giá trị trung bình của biến phụ thuộc.",
        "Hệ số góc của biến độc lập quan trọng nhất."
      ],
      answer: 1,
      explanation: "Trong mô hình kinh tế lượng (VD 1.1, 1.2), sai số $u$ chứa toàn bộ các yếu tố tác động đến $y$ nhưng không được đưa tường minh vào phương trình (năng lực bẩm sinh, tính cách, nền tảng gia đình...)."
    },

    // --- THÔNG HIỂU (5 câu) ---
    {
      id: "c1-m6", chapter: 1, level: "Thông hiểu",
      question: "Điểm khác biệt cơ bản giữa dữ liệu chéo gộp (pooled cross sections) và dữ liệu bảng (panel data) là:",
      options: [
        "Dữ liệu chéo gộp không có yếu tố thời gian còn dữ liệu bảng có.",
        "Dữ liệu bảng quan sát cùng một nhóm đơn vị chéo lặp lại theo thời gian, còn dữ liệu chéo gộp rút các mẫu chéo độc lập ở các thời điểm khác nhau.",
        "Dữ liệu chéo gộp chỉ dùng cho kinh tế vĩ mô, dữ liệu bảng chỉ dùng cho vi mô.",
        "Dữ liệu bảng không thể chứa biến định tính."
      ],
      answer: 1,
      explanation: "Cả hai đều có nhiều đơn vị chéo ở nhiều thời điểm, nhưng dữ liệu bảng theo dõi <strong>cùng các đơn vị chéo</strong> qua thời gian (VD 150 thành phố năm 1986 và 1990), còn chéo gộp lấy các mẫu ngẫu nhiên <strong>độc lập</strong> mỗi kỳ (VD nhà bán năm 1993 và nhà khác bán năm 1995)."
    },
    {
      id: "c1-m7", chapter: 1, level: "Thông hiểu",
      question: "Tại sao thứ tự các quan sát trong dữ liệu chuỗi thời gian lại quan trọng hơn so với dữ liệu chéo ngẫu nhiên?",
      options: [
        "Vì dữ liệu chuỗi thời gian luôn có cỡ mẫu lớn hơn.",
        "Vì các quan sát liên tiếp theo thời gian thường có tương quan chuỗi, xu thế và tính thời vụ.",
        "Vì phần mềm thống kê không đọc được dữ liệu chuỗi thời gian nếu không sắp xếp theo bảng chữ cái.",
        "Vì dữ liệu chuỗi thời gian không có sai số ngẫu nhiên."
      ],
      answer: 1,
      explanation: "Trong chuỗi thời gian, giá trị hôm nay thường phụ thuộc quá khứ (tương quan chuỗi), đi kèm xu thế (trend) và tính thời vụ (seasonality). Đảo lộn thứ tự sẽ phá hủy hoàn toàn cấu trúc động này."
    },
    {
      id: "c1-m8", chapter: 1, level: "Thông hiểu",
      question: "Cụm từ 'phân tích trong điều kiện các yếu tố khác không đổi' (<em>ceteris paribus</em>) có ý nghĩa gì?",
      options: [
        "Giả sử mọi biến kinh tế trong thực tế đều đứng yên không thay đổi.",
        "Cô lập tác động của một biến giải thích lên biến phụ thuộc bằng cách giữ cố định tất cả các yếu tố liên quan khác.",
        "Chỉ sử dụng một biến độc lập duy nhất trong mô hình.",
        "Loại bỏ sai số ngẫu nhiên khỏi mô hình kinh tế lượng."
      ],
      answer: 1,
      explanation: "Ceteris paribus là nền tảng để định nghĩa tác động nhân quả của $x$ lên $y$: xem $y$ đổi ra sao khi $x$ đổi trong lúc mọi yếu tố khác được giữ nguyên."
    },
    {
      id: "c1-m9", chapter: 1, level: "Thông hiểu",
      question: "Trong quy trình chuyển từ mô hình kinh tế sang mô hình kinh tế lượng (VD 1.1 của Becker về tội phạm), yêu cầu bắt buộc nào phải thực hiện?",
      options: [
        "Giữ nguyên dạng hàm tổng quát $y = f(x_1, \\dots, x_7)$ để không bị sai lệch.",
        "Chỉ rõ dạng hàm cụ thể, thay các biến trừu tượng bằng biến đo được/xấp xỉ và thêm sai số ngẫu nhiên $u$.",
        "Bỏ hết các biến khó đo lường mà không cần quan tâm đến sai số $u$.",
        "Chứng minh tất cả các biến đều có phân phối chuẩn trước khi viết mô hình."
      ],
      answer: 1,
      explanation: "Slide Wooldridge mục 1.2 nêu rõ: mô hình kinh tế lượng phải định rõ dạng hàm, xấp xỉ các biến không quan sát trực tiếp được (như 'xác suất bị bắt' bằng 'số lần bị bắt trước đây') và đưa sai số $u$ vào."
    },
    {
      id: "c1-m10", chapter: 1, level: "Thông hiểu",
      question: "Một ưu điểm nổi bật của dữ liệu bảng (panel data) so với dữ liệu chéo đơn lẻ là:",
      options: [
        "Luôn đảm bảo không có sai số đo lường.",
        "Có thể kiểm soát các yếu tố không quan sát được nhưng không đổi theo thời gian của từng đối tượng.",
        "Không bao giờ xảy ra hiện tượng tương quan chuỗi.",
        "Không cần lấy mẫu ngẫu nhiên."
      ],
      answer: 1,
      explanation: "Slide Wooldridge trang 4–5: Dữ liệu bảng có cả chiều chéo và chiều thời gian, giúp kiểm soát các đặc điểm ẩn bất biến theo thời gian của mỗi đơn vị (như đặc thù địa lý/văn hóa của thành phố) và mô hình hóa biến trễ."
    },

    // --- VẬN DỤNG (5 câu) ---
    {
      id: "c1-m11", chapter: 1, level: "Vận dụng",
      question: "Khảo sát thu nhập, số năm đi học và giới tính của 500 lao động tại TP.HCM trong tháng 10/2025. Đây là cấu trúc dữ liệu gì và trong EViews chọn cấu trúc Workfile nào?",
      options: [
        "Chuỗi thời gian – Dated regular frequency.",
        "Dữ liệu chéo – Unstructured / Undated.",
        "Dữ liệu bảng – Balanced panel.",
        "Dữ liệu chéo gộp – Dated regular frequency."
      ],
      answer: 1,
      explanation: "Quan sát 500 cá nhân khác nhau trong cùng một khoảng thời gian cố định (tháng 10/2025) là <strong>dữ liệu chéo</strong>. Theo slide NEU trang 15, dữ liệu chéo khai báo trong EViews là <code>Unstructured / Undated</code>."
    },
    {
      id: "c1-m12", chapter: 1, level: "Vận dụng",
      question: "Để đánh giá tác động của luật thuế nhà đất mới năm 2024, nhà nghiên cứu lấy mẫu ngẫu nhiên 300 căn nhà giao dịch năm 2023 và một mẫu ngẫu nhiên khác gồm 320 căn nhà giao dịch năm 2025 rồi gộp chung. Đây là loại dữ liệu nào?",
      options: [
        "Dữ liệu bảng cân bằng.",
        "Dữ liệu chuỗi thời gian.",
        "Dữ liệu chéo gộp (Pooled cross sections).",
        "Dữ liệu thí nghiệm ngẫu nhiên."
      ],
      answer: 2,
      explanation: "Gộp hai mẫu chéo rút ra độc lập ở hai năm trước và sau chính sách (2023 và 2025, các căn nhà khác nhau) chính là <strong>dữ liệu chéo gộp</strong> (tương tự Table 1.4 trong Wooldridge)."
    },
    {
      id: "c1-m13", chapter: 1, level: "Vận dụng",
      question: "Trong Table 1.1 (Wooldridge), biến <code>female</code> nhận giá trị 1 nếu là nữ, 0 nếu là nam; biến <code>wage</code> là tiền lương theo giờ (USD). Theo cách phân loại theo tính chất (NEU), cặp biến này thuộc loại nào?",
      options: [
        "Cả hai đều là biến định lượng.",
        "<code>female</code> là biến định tính (biến chỉ báo), <code>wage</code> là biến định lượng.",
        "<code>female</code> là biến định lượng, <code>wage</code> là biến định tính.",
        "Cả hai đều là biến chuỗi thời gian."
      ],
      answer: 1,
      explanation: "<code>wage</code> có đơn vị đo lường (USD/giờ) nên là biến định lượng; <code>female</code> chỉ mã hóa trạng thái đúng/sai (1/0) nên là biến định tính (biến chỉ báo / biến giả)."
    },
    {
      id: "c1-m14", chapter: 1, level: "Vận dụng",
      question: "Dữ liệu GDP theo quý của Việt Nam từ Q1/2010 đến Q4/2024 được nhập vào EViews với định dạng nào sau đây theo hướng dẫn NEU?",
      options: [
        "<code>2010M01</code> đến <code>2024M12</code> (Monthly).",
        "<code>2010Q1</code> đến <code>2024Q4</code> (Quarterly).",
        "<code>Unstructured / Undated</code> với 60 quan sát.",
        "<code>Balanced panel</code> với 15 năm."
      ],
      answer: 1,
      explanation: "Slide NEU trang 15: Dữ liệu chuỗi thời gian theo quý (Quarterly) trong EViews có định dạng <code>yyyyQx</code> (VD: <code>2010Q1</code> đến <code>2024Q4</code>)."
    },
    {
      id: "c1-m15", chapter: 1, level: "Vận dụng",
      question: "Trong mô hình $\\text{wage} = \\beta_0 + \\beta_1 \\text{educ} + \\beta_2 \\text{exper} + \\beta_3 \\text{training} + u$, nếu muốn kiểm định xem khóa đào tạo nghề có thực sự làm tăng tiền lương hay không, ta cần tập trung vào tham số nào?",
      options: ["$\\beta_0$", "$\\beta_1$", "$\\beta_2$", "$\\beta_3$"],
      answer: 3,
      explanation: "Tham số $\\beta_3$ gắn với biến <code>training</code> đo lường tác động riêng của số tuần đào tạo nghề lên tiền lương theo giờ (trong điều kiện học vấn và kinh nghiệm không đổi)."
    },

    // --- VẬN DỤNG CAO (5 câu) ---
    {
      id: "c1-m16", chapter: 1, level: "Vận dụng cao",
      question: "Tại sao khi dùng dữ liệu phi thí nghiệm để ước lượng tác động của số năm đi học (<code>educ</code>) lên tiền lương (<code>wage</code>), ta khó khẳng định ngay đó là tác động nhân quả thuần túy?",
      options: [
        "Vì số năm đi học không thể đo lường được bằng số nguyên.",
        "Vì số năm đi học không được gán ngẫu nhiên và có thể tương quan với các yếu tố không quan sát được trong $u$ như sự thông minh hay nền tảng gia đình.",
        "Vì tiền lương luôn là dữ liệu chuỗi thời gian.",
        "Vì lý thuyết kinh tế không đề cập đến mối quan hệ giữa học vấn và tiền lương."
      ],
      answer: 1,
      explanation: "Theo VD 1.4 (Wooldridge): Không thể gán ngẫu nhiên số năm học cho con người; thực tế người thông minh hơn thường học lâu hơn VÀ cũng có năng suất/lương cao hơn. Sự tương quan giữa <code>educ</code> và yếu tố ẩn trong $u$ phá vỡ điều kiện <em>ceteris paribus</em>."
    },
    {
      id: "c1-m17", chapter: 1, level: "Vận dụng cao",
      question: "Một nghiên cứu trên dữ liệu chéo của 100 thành phố thấy nơi nào có nhiều cảnh sát hơn thì tỷ lệ tội phạm cũng cao hơn. Kết luận 'tăng cảnh sát làm tăng tội phạm' bị sai vì vấn đề kinh tế lượng nào được nêu trong VD 1.5?",
      options: [
        "Sai số làm tròn số liệu.",
        "Tính đồng thời (simultaneity): tỷ lệ tội phạm cao khiến chính quyền tuyển thêm cảnh sát.",
        "Dữ liệu không có tính thời vụ.",
        "Thiếu hệ số chặn trong mô hình."
      ],
      answer: 1,
      explanation: "Slide Wooldridge VD 1.5 chỉ rõ: trong thực tế số cảnh sát bị quyết định ngược lại bởi tỷ lệ tội phạm (có sự đồng thời giữa tỷ lệ tội phạm và lực lượng cảnh sát), nên tương quan dương quan sát được không phải tác động nhân quả của cảnh sát lên tội phạm."
    },
    {
      id: "c1-m18", chapter: 1, level: "Vận dụng cao",
      question: "Trong một cuộc khảo sát thu nhập hộ gia đình, nhiều hộ giàu từ chối trả lời câu hỏi về thu nhập. Vấn đề này vi phạm điều kiện nào của dữ liệu chéo?",
      options: [
        "Vi phạm tính chất lấy mẫu ngẫu nhiên (random sampling).",
        "Vi phạm cấu trúc dữ liệu bảng.",
        "Gây ra tính thời vụ trong dữ liệu.",
        "Làm mất tính tuyến tính của tham số."
      ],
      answer: 0,
      explanation: "Slide Wooldridge mục 1.3 (trang 3) nêu rõ: việc lấy mẫu ngẫu nhiên trong dữ liệu chéo bị vi phạm khi các đơn vị từ chối trả lời một cách có hệ thống (nonresponse) hoặc lấy mẫu phân cụm."
    },
    {
      id: "c1-m19", chapter: 1, level: "Vận dụng cao",
      question: "Phát biểu nào sau đây ĐÚNG về mối liên hệ giữa lý thuyết kinh tế và phân tích kinh tế lượng (theo VD 1.7 Wooldridge)?",
      options: [
        "Mọi lý thuyết kinh tế đều phải được phát biểu dưới dạng quan hệ nhân quả trước khi kiểm định bằng kinh tế lượng.",
        "Kinh tế lượng có thể kiểm định các dự đoán của lý thuyết kinh tế (như giả thuyết kỳ vọng lãi suất) ngay cả khi lý thuyết đó không phát biểu dưới dạng tác động nhân quả.",
        "Nếu không có mô hình kinh tế chính thức thì tuyệt đối không được xây dựng phương trình kinh tế lượng.",
        "Kinh tế lượng chỉ dùng để dự báo, không dùng để kiểm định lý thuyết."
      ],
      answer: 1,
      explanation: "VD 1.7 (Wooldridge trang 6) khẳng định: các lý thuyết kinh tế không phải lúc nào cũng phát biểu dưới dạng nhân quả (VD: giả thuyết kỳ vọng lãi suất dài hạn), nhưng vẫn hoàn toàn kiểm định được bằng kinh tế lượng."
    },
    {
      id: "c1-m20", chapter: 1, level: "Vận dụng cao",
      question: "Trong thí nghiệm phân bón và năng suất đậu nành (VD 1.3), yếu tố quyết định giúp thí nghiệm này đo được tác động nhân quả đúng là gì?",
      options: [
        "Chọn các thửa đất có cùng diện tích một mẫu nhưng để nông dân tự chọn lượng phân bón.",
        "Gán ngẫu nhiên các lượng phân bón khác nhau cho các thửa đất, đảm bảo lượng phân bón không liên quan đến chất đất hay các yếu tố khác.",
        "Bón cùng một lượng phân bón cho tất cả các thửa đất để dễ so sánh.",
        "Thu thập dữ liệu sản lượng đậu nành của cả nước trong 30 năm."
      ],
      answer: 1,
      explanation: "Cốt lõi của thí nghiệm ngẫu nhiên (VD 1.3) là việc <strong>gán ngẫu nhiên</strong> lượng phân bón, nhờ đó biến giải thích độc lập với mọi yếu tố khác tác động đến năng suất (chất đất, lượng mưa, sâu bệnh...)."
    }
  ],

  // 20 BÀI TỰ LUẬN (bao phủ đủ 10 dạng bài)
  essays: [
    {
      id: "c1-e1", chapter: 1, type: "1. Giải thích lý thuyết", totalPoints: 2,
      title: "Bản chất Kinh tế lượng và đặc thù dữ liệu phi thí nghiệm",
      prompt: "Trình bày khái niệm Kinh tế lượng, 4 mục tiêu đặc trưng của phân tích kinh tế lượng và giải thích vì sao việc phân tích dữ liệu phi thí nghiệm lại khó khăn hơn dữ liệu thí nghiệm trong khoa học tự nhiên.",
      solutionSteps: [
        "<strong>Bước 1 (Khái niệm):</strong> Kinh tế lượng sử dụng các phương pháp thống kê để phân tích dữ liệu kinh tế (Wooldridge); là sự kết hợp giữa kinh tế học, toán học và thống kê toán nhằm lượng hóa, kiểm định và dự báo các quan hệ kinh tế (NEU).",
        "<strong>Bước 2 (4 mục tiêu):</strong> (1) Ước lượng mối quan hệ giữa các biến kinh tế; (2) Kiểm định lý thuyết và giả thuyết kinh tế; (3) Dự báo biến kinh tế; (4) Đánh giá và bổ sung chính sách của chính phủ, doanh nghiệp.",
        "<strong>Bước 3 (Đặc thù dữ liệu phi thí nghiệm):</strong> Nhà kinh tế không thể gán ngẫu nhiên mức học vấn, thuế suất hay lương tối thiểu cho các đối tượng như trong phòng thí nghiệm.",
        "<strong>Bước 4 (Hệ quả phân tích):</strong> Các biến giải thích trong dữ liệu quan sát thường tương quan với các yếu tố không quan sát được (trong $u$) hoặc chịu tác động ngược (tính đồng thời), nên rất khó cô lập tác động nhân quả <em>ceteris paribus</em>."
      ],
      rubric: [
        { criterion: "Nêu đúng khái niệm Kinh tế lượng", points: 0.5 },
        { criterion: "Liệt kê đủ 4 mục tiêu đặc trưng", points: 0.5 },
        { criterion: "Giải thích rõ bản chất dữ liệu phi thí nghiệm và khó khăn khi suy diễn nhân quả", points: 1.0 }
      ],
      commonErrors: ["Chỉ nêu 1–2 mục tiêu.", "Không liên hệ giữa dữ liệu phi thí nghiệm với nguyên lý ceteris paribus."]
    },
    {
      id: "c1-e2", chapter: 1, type: "1. Giải thích lý thuyết", totalPoints: 2,
      title: "Vai trò của thành phần sai số ngẫu nhiên u",
      prompt: "Giải thích tại sao mô hình kinh tế lượng luôn phải có sai số ngẫu nhiên $u$, khác với mô hình toán học thuần túy. Nêu ít nhất 3 nhóm yếu tố nằm trong $u$ khi nghiên cứu phương trình tiền lương của người lao động.",
      solutionSteps: [
        "<strong>Bước 1 (So sánh):</strong> Mô hình toán học mô tả quan hệ tất định chính xác $y = f(x)$, còn thực tế kinh tế có vô số yếu tố tác động mà không thể đưa hết vào mô hình.",
        "<strong>Bước 2 (Vai trò của $u$):</strong> $u$ gom toàn bộ các yếu tố không quan sát được, yếu tố bị bỏ qua, hành vi ngẫu nhiên của con người và sai số đo lường.",
        "<strong>Bước 3 (Ví dụ phương trình tiền lương – VD 1.2):</strong> Với $\\text{wage} = \\beta_0 + \\beta_1 \\text{educ} + \\beta_2 \\text{exper} + \\beta_3 \\text{training} + u$, sai số $u$ chứa: (1) Năng lực bẩm sinh / trí thông minh; (2) Chất lượng trường học / đào tạo; (3) Nền tảng gia đình, mối quan hệ, đạo đức nghề nghiệp.",
        "<strong>Bước 4 (Kết luận):</strong> Cách xử lý và giả định đặt lên $u$ quyết định liệu ta có ước lượng đúng được các tham số $\\beta$ hay không."
      ],
      rubric: [
        { criterion: "Giải thích đúng sự khác nhau giữa mô hình toán học và kinh tế lượng", points: 0.5 },
        { criterion: "Nêu đúng bản chất của sai số ngẫu nhiên u", points: 0.5 },
        { criterion: "Chỉ ra được ít nhất 3 yếu tố cụ thể trong phương trình tiền lương", points: 1.0 }
      ],
      commonErrors: ["Nhầm lẫn sai số $u$ là 'lỗi tính toán sai của người làm bài'."]
    },
    {
      id: "c1-e3", chapter: 1, type: "2. Trình bày công thức & quy trình", totalPoints: 2,
      title: "Quy trình 8 bước phân tích kinh tế lượng (Phương pháp luận)",
      prompt: "Trình bày đầy đủ quy trình phân tích kinh tế lượng (kết hợp 2 bước cốt lõi của Wooldridge và phương pháp luận 8 bước của NEU), nêu rõ bước nào có vòng lặp quay lại khi kiểm tra thấy sai lầm.",
      solutionSteps: [
        "<strong>Bước 1 – 2 (Mô hình kinh tế / toán học):</strong> Nêu giả thuyết kinh tế dựa trên lý thuyết → Định dạng mô hình toán học (xác định biến, tham số, phương trình).",
        "<strong>Bước 3 (Mô hình kinh tế lượng):</strong> Chỉ rõ dạng hàm cụ thể và bổ sung sai số ngẫu nhiên $u$.",
        "<strong>Bước 4 – 5 (Số liệu & Ước lượng):</strong> Thu thập số liệu mẫu phù hợp → Dùng phương pháp hồi quy (như OLS) ước lượng các tham số.",
        "<strong>Bước 6 (Phân tích kết quả – Điểm kiểm soát):</strong> Kiểm tra về mặt kinh tế (dấu, độ lớn có hợp lý thuyết?) và kỹ thuật (ý nghĩa thống kê, giả thiết OLS). Nếu có sai lầm, <strong>quay lại các bước 1–5</strong> để điều chỉnh mô hình hoặc số liệu.",
        "<strong>Bước 7 – 8 (Ứng dụng):</strong> Dùng mô hình đạt chuẩn để dự báo và đề xuất/đánh giá chính sách."
      ],
      rubric: [
        { criterion: "Trình bày đúng thứ tự 8 bước", points: 1.0 },
        { criterion: "Nêu rõ sự chuyển đổi từ mô hình kinh tế sang KTL", points: 0.5 },
        { criterion: "Chỉ đúng cơ chế phản hồi/quay lại ở Bước 6", points: 0.5 }
      ],
      commonErrors: ["Bỏ sót bước kiểm tra lý thuyết kinh tế ở Bước 6 (chỉ kiểm tra thống kê)."]
    },
    {
      id: "c1-e4", chapter: 1, type: "2. Trình bày công thức & quy trình", totalPoints: 2,
      title: "Kiểm định giả thuyết kỳ vọng lãi suất dài hạn (VD 1.7)",
      prompt: "Viết biểu thức toán học của giả thuyết kỳ vọng lãi suất dài hạn (VD 1.7 Wooldridge), giải thích từng ký hiệu và cho biết ví dụ này minh họa điều gì về phạm vi của Kinh tế lượng.",
      solutionSteps: [
        "<strong>Bước 1 (Công thức):</strong> $$(1 + r_{lt})^n = (1 + r^e_{\\text{year } 1})(1 + r^e_{\\text{year } 2})\\cdots(1 + r^e_{\\text{year } n})$$",
        "<strong>Bước 2 (Ký hiệu):</strong> $r_{lt}$ là lãi suất dài hạn kỳ hạn $n$ năm; $r^e_{\\text{year } t}$ là lãi suất ngắn hạn kỳ vọng ở năm thứ $t$ ($t = 1, \\dots, n$).",
        "<strong>Bước 3 (Hàm ý kinh tế):</strong> Lãi suất dài hạn bằng kỳ vọng của lãi kép ngắn hạn (VD: lãi suất trái phiếu 3 tháng nên bằng lãi suất kỳ vọng 3 tháng đầu của trái phiếu 6 tháng).",
        "<strong>Bước 4 (Ý nghĩa phương pháp luận):</strong> Minh họa rằng kinh tế lượng không chỉ dùng để ước lượng quan hệ nhân quả, mà còn dùng để kiểm định các dự đoán cân bằng của lý thuyết kinh tế/tài chính."
      ],
      rubric: [
        { criterion: "Viết chính xác công thức lãi kép kỳ vọng", points: 0.75 },
        { criterion: "Giải thích đúng các ký hiệu", points: 0.5 },
        { criterion: "Nêu đúng hàm ý kinh tế và ý nghĩa phương pháp luận", points: 0.75 }
      ],
      commonErrors: ["Viết nhầm phép cộng thay vì phép nhân lãi kép."]
    },
    {
      id: "c1-e5", chapter: 1, type: "3. Bài tập tính toán", totalPoints: 2,
      title: "Tính toán số quan sát và cấu trúc dữ liệu bảng / chéo gộp",
      prompt: "a) Một bộ dữ liệu bảng cân bằng theo dõi 63 tỉnh thành Việt Nam theo từng quý từ Q1/2018 đến Q4/2023. Tính tổng số quan sát $N_{total}$.<br/>b) Một bộ dữ liệu chéo gộp khảo sát 250 hộ gia đình năm 2021, 300 hộ khác năm 2022 và 280 hộ khác năm 2023. Tính tổng số quan sát và cho biết có thể theo dõi biến động thu nhập của cùng một hộ gia đình qua 3 năm không?",
      solutionSteps: [
        "<strong>Bước 1 (Dữ kiện):</strong> (a) $N = 63$ tỉnh, từ Q1/2018 đến Q4/2023 gồm 6 năm $\\times$ 4 quý/năm. (b) Ba mẫu chéo độc lập: $n_1 = 250, n_2 = 300, n_3 = 280$.",
        "<strong>Bước 2 (Công thức):</strong> Dữ liệu bảng cân bằng: $N_{total} = N \\times T$. Dữ liệu chéo gộp: $N_{total} = \\sum n_t$.",
        "<strong>Bước 3 (Thay số):</strong> (a) $T = 6 \\times 4 = 24$ quý $\\Rightarrow N_{total} = 63 \\times 24 = 1512$ quan sát. (b) $N_{total} = 250 + 300 + 280 = 830$ quan sát.",
        "<strong>Bước 4 (Kiểm tra tính toán):</strong> $63 \\times 24 = 63 \\times 20 + 63 \\times 4 = 1260 + 252 = 1512$; $250 + 300 + 280 = 830$.",
        "<strong>Bước 5 (Kết quả):</strong> (a) 1512 quan sát; (b) 830 quan sát.",
        "<strong>Bước 6 (Diễn giải kinh tế lượng):</strong> Ở câu (b) KHÔNG thể theo dõi cùng một hộ gia đình qua 3 năm vì các mẫu chéo được rút độc lập từng năm (không phải dữ liệu bảng)."
      ],
      rubric: [
        { criterion: "Tính đúng số quý T = 24 và tổng quan sát bảng = 1512", points: 0.75 },
        { criterion: "Tính đúng tổng quan sát chéo gộp = 830", points: 0.5 },
        { criterion: "Giải thích đúng lý do không theo dõi được từng hộ ở dữ liệu chéo gộp", points: 0.75 }
      ],
      commonErrors: ["Tính nhầm số năm 2018–2023 là 5 năm thay vì 6 năm (2023 - 2018 + 1 = 6)."]
    },
    {
      id: "c1-e6", chapter: 1, type: "3. Bài tập tính toán", totalPoints: 2,
      title: "Tính lãi suất dài hạn theo giả thuyết kỳ vọng (VD 1.7)",
      prompt: "Theo giả thuyết kỳ vọng ở VD 1.7, giả sử lãi suất ngắn hạn kỳ vọng cho năm 1 là $r^e_1 = 4\\%$/năm và năm 2 là $r^e_2 = 6\\%$/năm. Hãy tính lãi suất dài hạn lý thuyết $r_{lt}$ cho trái phiếu kỳ hạn $n = 2$ năm (làm tròn 4 chữ số thập phân) và so sánh với trung bình cộng đơn giản của hai lãi suất ngắn hạn.",
      solutionSteps: [
        "<strong>Bước 1 (Dữ kiện):</strong> $n = 2$, $r^e_1 = 0.04$, $r^e_2 = 0.06$.",
        "<strong>Bước 2 (Công thức):</strong> $(1 + r_{lt})^2 = (1 + r^e_1)(1 + r^e_2) \\Rightarrow r_{lt} = \\sqrt{(1 + r^e_1)(1 + r^e_2)} - 1$.",
        "<strong>Bước 3 (Thay số):</strong> $1 + r_{lt} = \\sqrt{1.04 \\times 1.06} = \\sqrt{1.1024}$.",
        "<strong>Bước 4 (Tính toán):</strong> $\\sqrt{1.1024} \\approx 1.049952 \\Rightarrow r_{lt} \\approx 0.049952$ hay $4.9952\\%$. Trung bình cộng đơn giản: $(4\\% + 6\\%)/2 = 5.0000\\%$.",
        "<strong>Bước 5 (Kết quả):</strong> $r_{lt} \\approx 4.9952\\%$/năm.",
        "<strong>Bước 6 (Diễn giải):</strong> Lãi suất kỳ vọng theo lãi kép ($4.9952\\%$) xấp xỉ nhưng hơi thấp hơn trung bình cộng ($5\\%$). Nếu dữ liệu thực tế cho thấy $r_{lt}$ lệch đáng kể so với mức này, nhà kinh tế lượng có thể kiểm định bác bỏ giả thuyết kỳ vọng."
      ],
      rubric: [
        { criterion: "Viết đúng công thức tính r_lt", points: 0.5 },
        { criterion: "Tính chính xác 1.04 × 1.06 = 1.1024 và căn bậc hai ≈ 4.9952%", points: 1.0 },
        { criterion: "So sánh với trung bình cộng và nêu ý nghĩa kiểm định", points: 0.5 }
      ],
      commonErrors: ["Lấy trung bình cộng trực tiếp thay vì trung bình nhân theo công thức lãi kép."]
    },
    {
      id: "c1-e7", chapter: 1, type: "4. Xây dựng mô hình", totalPoints: 2,
      title: "Xây dựng mô hình kinh tế lượng về chi tiêu hộ gia đình",
      prompt: "Một nhà nghiên cứu muốn phân tích các yếu tố quyết định chi tiêu hàng tháng của hộ gia đình tại đô thị Việt Nam. Hãy: (a) Đề xuất mô hình kinh tế lượng dạng tuyến tính gồm ít nhất 3 biến giải thích phù hợp; (b) Giải thích đơn vị đo và kỳ vọng dấu của từng hệ số; (c) Nêu 2 yếu tố không quan sát được nằm trong sai số $u$.",
      solutionSteps: [
        "<strong>Bước 1 (Xác định biến):</strong> Biến phụ thuộc: $C$ (chi tiêu/tháng, triệu đồng). Biến độc lập: $I$ (thu nhập khả dụng/tháng, triệu đồng), $S$ (số nhân khẩu trong hộ, người), $A$ (tài sản tích lũy, triệu đồng).",
        "<strong>Bước 2 (Mô hình kinh tế lượng):</strong> $C = \\beta_0 + \\beta_1 I + \\beta_2 S + \\beta_3 A + u$.",
        "<strong>Bước 3 (Kỳ vọng dấu):</strong> $\\beta_1 > 0$ (thu nhập tăng làm tăng chi tiêu, theo Keynes $0 < \\beta_1 < 1$); $\\beta_2 > 0$ (đông người hơn thì chi tiêu cao hơn); $\\beta_3 > 0$ (hiệu ứng tài sản).",
        "<strong>Bước 4 (Thành phần trong $u$):</strong> Thói quen tiết kiệm/tiêu dùng của gia chủ, biến cố sức khỏe đột xuất, kỳ vọng lạm phát tương lai."
      ],
      rubric: [
        { criterion: "Viết đúng phương trình KTL có đủ β₀, ít nhất 3 biến và sai số u", points: 0.75 },
        { criterion: "Chỉ rõ đơn vị đo và lập luận đúng kỳ vọng dấu", points: 0.75 },
        { criterion: "Nêu đúng 2 yếu tố không quan sát được nằm trong u", points: 0.5 }
      ],
      commonErrors: ["Quên sai số $u$ khi viết mô hình.", "Không giải thích đơn vị đo của các biến."]
    },
    {
      id: "c1-e8", chapter: 1, type: "4. Xây dựng mô hình", totalPoints: 2,
      title: "Chuyển đổi Mô hình tội phạm Becker (1968) sang Kinh tế lượng",
      prompt: "Từ hàm kinh tế tổng quát về tội phạm của Becker (1968): $y = f(x_1, x_2, x_3, x_4, x_5, x_6, x_7)$, hãy trình bày cách Wooldridge chuyển sang mô hình kinh tế lượng cụ thể ở VD 1.1, nêu rõ những biến nào phải dùng đại lượng xấp xỉ và tại sao.",
      solutionSteps: [
        "<strong>Bước 1 (Mô hình KTL VD 1.1):</strong> $\\text{crime} = \\beta_0 + \\beta_1 \\text{wage}_m + \\beta_2 \\text{othinc} + \\beta_3 \\text{freqarr} + \\beta_4 \\text{freqconv} + \\beta_5 \\text{avgsen} + \\beta_6 \\text{age} + u$.",
        "<strong>Bước 2 (Các biến xấp xỉ):</strong> Xác suất bị bắt (không quan sát trực tiếp) được xấp xỉ bằng số lần bị bắt giữ trước đây (<code>freqarr</code>); xác suất bị kết án xấp xỉ bằng số lần bị kết án (<code>freqconv</code>); mức án dự kiến xấp xỉ bằng độ dài bản án trung bình (<code>avgsen</code>).",
        "<strong>Bước 3 (Biến bỏ vào $u$):</strong> 'Số tiền thu được từ hoạt động phạm tội' hầu như không thể thống kê trung thực nên bị gộp vào sai số $u$ cùng với tính cách và nền tảng gia đình.",
        "<strong>Bước 4 (Kỳ vọng dấu):</strong> $\\beta_1 < 0, \\beta_2 < 0, \\beta_3 < 0, \\beta_4 < 0, \\beta_5 < 0$ (thu nhập hợp pháp cao và rủi ro phạt nặng làm giảm hành vi phạm tội)."
      ],
      rubric: [
        { criterion: "Viết đúng mô hình KTL VD 1.1 có đủ sai số u", points: 0.75 },
        { criterion: "Chỉ ra đúng các biến phải xấp xỉ và lý do", points: 0.75 },
        { criterion: "Nêu đúng các yếu tố rơi vào sai số u", points: 0.5 }
      ],
      commonErrors: ["Nhầm lẫn các biến trừu tượng trong mô hình kinh tế là có sẵn số liệu trực tiếp."]
    },
    {
      id: "c1-e9", chapter: 1, type: "5. Phân tích & diễn giải hệ số", totalPoints: 2,
      title: "Diễn giải ý nghĩa các tham số trong mô hình đào tạo nghề (VD 1.2)",
      prompt: "Cho mô hình kinh tế lượng về tiền lương theo giờ (USD/giờ): $\\text{wage} = \\beta_0 + \\beta_1 \\text{educ} + \\beta_2 \\text{exper} + \\beta_3 \\text{training} + u$, với <code>educ</code> (năm học), <code>exper</code> (năm kinh nghiệm), <code>training</code> (tuần đào tạo nghề). Hãy giải thích ý nghĩa kinh tế của $\\beta_1, \\beta_3$ theo tinh thần <em>ceteris paribus</em> và nêu ý nghĩa của việc kiểm định $\\beta_3 = 0$.",
      solutionSteps: [
        "<strong>Bước 1 (Ý nghĩa $\\beta_1$):</strong> Khi giữ nguyên số năm kinh nghiệm, số tuần đào tạo nghề và các yếu tố không quan sát được trong $u$, nếu số năm đi học tăng thêm 1 năm thì tiền lương theo giờ dự kiến thay đổi $\\beta_1$ USD/giờ.",
        "<strong>Bước 2 (Ý nghĩa $\\beta_3$):</strong> Trong điều kiện học vấn, kinh nghiệm và $u$ không đổi, nếu người lao động tham gia thêm 1 tuần đào tạo nghề thì tiền lương theo giờ thay đổi $\\beta_3$ USD/giờ.",
        "<strong>Bước 3 (Kiểm định $\\beta_3 = 0$):</strong> Kiểm tra xem chương trình đào tạo nghề có thực sự tác động đến năng suất/tiền lương hay không. Nếu $\\beta_3 = 0$, đào tạo nghề không mang lại cải thiện lương; nếu $\\beta_3 > 0$ và đủ lớn, chính sách đào tạo có hiệu quả thực tiễn."
      ],
      rubric: [
        { criterion: "Diễn giải đúng β₁ kèm điều kiện ceteris paribus và đơn vị USD/giờ", points: 0.75 },
        { criterion: "Diễn giải đúng β₃ kèm điều kiện ceteris paribus", points: 0.75 },
        { criterion: "Nêu đúng ý nghĩa thực tiễn của kiểm định β₃ = 0", points: 0.5 }
      ],
      commonErrors: ["Quên nêu điều kiện 'giữ các yếu tố khác không đổi' và quên đơn vị đo."]
    },
    {
      id: "c1-e10", chapter: 1, type: "5. Phân tích & diễn giải hệ số", totalPoints: 2,
      title: "Phân tích dấu và bản chất biến chỉ báo trong Table 1.1",
      prompt: "Quan sát Table 1.1 (Wooldridge – dữ liệu chéo tiền lương): quan sát số 5 có <code>wage = 5.30</code>, <code>educ = 12</code>, <code>exper = 7</code>, <code>female = 0</code>, <code>married = 1</code>. Hãy giải thích thông tin của quan sát số 5 và cho biết tại sao <code>female</code>, <code>married</code> được gọi là biến chỉ báo.",
      solutionSteps: [
        "<strong>Bước 1 (Đọc dữ liệu quan sát 5):</strong> Người lao động thứ 5 là <strong>nam</strong> (<code>female = 0</code>), <strong>đã kết hôn</strong> (<code>married = 1</code>), có 12 năm đi học, 7 năm kinh nghiệm và nhận mức lương 5.30 USD/giờ.",
        "<strong>Bước 2 (Khái niệm biến chỉ báo):</strong> Biến chỉ báo (indicator / dummy variable) chỉ nhận 2 giá trị 1 (đúng/có đặc tính) và 0 (sai/không có đặc tính) để lượng hóa thông tin định tính vào mô hình hồi quy.",
        "<strong>Bước 3 (Lưu ý phân tích):</strong> Không được hiểu '<code>married</code> tăng thêm 1 đơn vị' theo nghĩa liên tục, mà là so sánh chênh lệch giữa nhóm đã kết hôn (=1) với nhóm chưa kết hôn (=0)."
      ],
      rubric: [
        { criterion: "Đọc chính xác đủ 5 thuộc tính của quan sát thứ 5", points: 0.75 },
        { criterion: "Giải thích đúng bản chất biến chỉ báo (1=đúng, 0=sai)", points: 0.75 },
        { criterion: "Nêu lưu ý đúng khi diễn giải biến định tính", points: 0.5 }
      ],
      commonErrors: ["Đọc nhầm <code>female = 0</code> là nữ."]
    },
    {
      id: "c1-e11", chapter: 1, type: "6. Bài tập kiểm định giả thuyết", totalPoints: 2,
      title: "Đặt câu hỏi kiểm định cho chính sách tăng lương tối thiểu (VD 1.6)",
      prompt: "Dựa vào VD 1.6 (Wooldridge): 'Tác động của lương tối thiểu đến thất nghiệp'. Hãy: (a) Phát biểu rõ giả thuyết kinh tế cần kiểm định; (b) Mô tả thí nghiệm lý tưởng để kiểm định; (c) Giải thích vì sao trong thực tế việc kiểm định bằng chuỗi thời gian dễ gặp trở ngại.",
      solutionSteps: [
        "<strong>Bước 1 (Giả thuyết kinh tế):</strong> Tăng mức lương tối thiểu có làm tăng tỷ lệ thất nghiệp (trong điều kiện các yếu tố kinh tế khác không đổi) hay không?",
        "<strong>Bước 2 (Thí nghiệm lý tưởng):</strong> Chính phủ chọn ngẫu nhiên mức lương tối thiểu mỗi năm rồi quan sát tỷ lệ thất nghiệp. Khi đó lương tối thiểu không liên hệ với các cú sốc kinh tế khác.",
        "<strong>Bước 3 (Trở ngại thực tế):</strong> Trong thực tế, chính phủ chỉ tăng lương tối thiểu dựa vào tình hình lạm phát, tăng trưởng kinh tế và áp lực chính trị — chính những yếu tố này cũng đồng thời tác động mạnh lên thất nghiệp, làm khó tách bạch tác động riêng của lương tối thiểu."
      ],
      rubric: [
        { criterion: "Phát biểu đúng giả thuyết gắn với ceteris paribus", points: 0.5 },
        { criterion: "Mô tả đúng thí nghiệm lý tưởng", points: 0.75 },
        { criterion: "Chỉ ra đúng sự phụ thuộc của chính sách vào bối cảnh kinh tế - chính trị", points: 0.75 }
      ],
      commonErrors: ["Chỉ nói 'vì dữ liệu ít' mà không phân tích mối liên hệ nội sinh của chính sách."]
    },
    {
      id: "c1-e12", chapter: 1, type: "6. Bài tập kiểm định giả thuyết", totalPoints: 2,
      title: "Thiết kế đánh giá chính sách thuế tài sản bằng dữ liệu chéo gộp",
      prompt: "Dựa trên Table 1.4 (Wooldridge): chính phủ thay đổi thuế tài sản vào năm 1994. Ta có dữ liệu giá nhà (<code>hprice</code>), diện tích (<code>sqrft</code>), số phòng ngủ (<code>bdrms</code>), thuế tài sản (<code>proptax</code>) của 250 căn nhà năm 1993 và 70 căn nhà khác năm 1995. Trình bày cách tư duy để kiểm định xem chính sách thuế mới có tác động lên giá nhà hay không.",
      solutionSteps: [
        "<strong>Bước 1 (Nhận diện dữ liệu):</strong> Đây là dữ liệu chéo gộp (2 mẫu độc lập trước và sau năm 1994, tổng 320 quan sát).",
        "<strong>Bước 2 (Tại sao không chỉ so sánh giá trung bình 1995 vs 1993?):</strong> Vì các căn nhà bán năm 1995 có thể có diện tích, số phòng ngủ, số phòng tắm khác các căn nhà bán năm 1993.",
        "<strong>Bước 3 (Kiểm soát ceteris paribus):</strong> Cần đưa các đặc điểm căn nhà (<code>sqrft</code>, <code>bdrms</code>, <code>bthrms</code>) và thuế tài sản / biến thời điểm sau 1994 vào cùng một mô hình hồi quy để so sánh giá nhà có cùng đặc điểm trước và sau chính sách."
      ],
      rubric: [
        { criterion: "Nhận diện đúng dữ liệu chéo gộp", points: 0.5 },
        { criterion: "Giải thích vì sao so sánh trung bình đơn thuần bị sai lệch", points: 0.75 },
        { criterion: "Nêu đúng hướng kiểm soát các biến đặc điểm nhà", points: 0.75 }
      ],
      commonErrors: ["Nhầm Table 1.4 là dữ liệu bảng."]
    },
    {
      id: "c1-e13", chapter: 1, type: "7. Đọc & phân tích bảng dữ liệu", totalPoints: 2,
      title: "Đọc và phân tích cấu trúc Table 1.3 (Dữ liệu chuỗi thời gian Puerto Rico)",
      prompt: "Quan sát Table 1.3 (Wooldridge): gồm các cột <code>year</code> (1950–1987), <code>avgmin</code> (lương tối thiểu TB), <code>avgcov</code> (tỷ lệ bảo hộ), <code>prunemp</code> (tỷ lệ thất nghiệp), <code>prgnp</code> (GNP). Hãy cho biết: (a) Tần suất và số quan sát của chuỗi; (b) Ý nghĩa dòng quan sát số 3 (năm 1952: <code>avgmin=0.23, avgcov=22.6, prunemp=14.8, prgnp=1015.9</code>); (c) 2 đặc trưng kinh tế lượng cần lưu ý khi hồi quy bảng này.",
      solutionSteps: [
        "<strong>Bước 1 (Cấu trúc):</strong> Tần suất hàng năm (Annual), kéo dài 38 năm (1950–1987, $n = 38$).",
        "<strong>Bước 2 (Đọc quan sát 3):</strong> Năm 1952 tại Puerto Rico, tiền lương tối thiểu trung bình là 0.23 USD, tỷ lệ lao động được luật lương tối thiểu bảo hộ là 22.6%, tỷ lệ thất nghiệp là 14.8%, và tổng sản phẩm quốc dân là 1015.9.",
        "<strong>Bước 3 (Lưu ý kinh tế lượng):</strong> (1) Các biến vĩ mô theo năm thường có <strong>xu thế tăng theo thời gian</strong> (như GNP và lương tối thiểu); (2) Các quan sát liên tiếp có thể gặp <strong>tương quan chuỗi</strong>, vi phạm tính độc lập như dữ liệu chéo."
      ],
      rubric: [
        { criterion: "Xác định đúng tần suất hàng năm và n = 38", points: 0.5 },
        { criterion: "Đọc chính xác toàn bộ 4 chỉ tiêu năm 1952", points: 0.75 },
        { criterion: "Nêu đúng 2 đặc trưng (xu thế và tương quan chuỗi)", points: 0.75 }
      ],
      commonErrors: ["Tính nhầm số năm $1987 - 1950 = 37$ thay vì $38$."]
    },
    {
      id: "c1-e14", chapter: 1, type: "7. Đọc & phân tích bảng dữ liệu", totalPoints: 2,
      title: "Đọc và phân tích cấu trúc Table 1.5 (Dữ liệu bảng tội phạm thành phố)",
      prompt: "Table 1.5 (Wooldridge) gồm 300 dòng cho 150 thành phố ở hai năm 1986 và 1990 (các cột: <code>city, year, murders, population, unem, police</code>). Ví dụ thành phố 149 có <code>police = 286</code> (1986) và <code>334</code> (1990). Hãy phân tích cấu trúc bảng này và giải thích lợi thế của nó khi nghiên cứu tác động của cảnh sát lên tội phạm.",
      solutionSteps: [
        "<strong>Bước 1 (Cấu trúc):</strong> Dữ liệu bảng 2 năm ($N = 150$ thành phố, $T = 2$ năm: 1986 & 1990, tổng $150 \\times 2 = 300$ quan sát). Thành phố 149 đã tăng lực lượng cảnh sát từ 286 lên 334 người (+48 cảnh sát).",
        "<strong>Bước 2 (Lợi thế kiểm soát yếu tố ẩn):</strong> Mỗi thành phố có đặc thù địa lý, lịch sử, văn hóa không đổi giữa 1986 và 1990; dữ liệu bảng cho phép loại bỏ các yếu tố bất biến này.",
        "<strong>Bước 3 (Lợi thế động học):</strong> Cho phép phân tích tác động có độ trễ theo thời gian của việc tăng cảnh sát lên số vụ án mạng."
      ],
      rubric: [
        { criterion: "Xác định đúng N = 150, T = 2, tổng 300 quan sát", points: 0.5 },
        { criterion: "Đọc đúng sự thay đổi của thành phố 149", points: 0.5 },
        { criterion: "Nêu đúng 2 lợi thế kinh tế lượng của dữ liệu bảng", points: 1.0 }
      ],
      commonErrors: ["Nhầm tổng 300 dòng là 300 thành phố khác nhau."]
    },
    {
      id: "c1-e15", chapter: 1, type: "8. Phát hiện & giải thích sai phạm", totalPoints: 2,
      title: "Phát hiện lỗi thiết kế mẫu trong khảo sát dữ liệu chéo",
      prompt: "Một sinh viên làm khóa luận về chi tiêu sinh viên bằng cách chỉ phát phiếu khảo sát cho 100 sinh viên đang ngồi uống cà phê ở một quán cao cấp gần trường, rồi suy luận cho toàn bộ sinh viên đại học. Hãy chỉ ra sai phạm về dữ liệu và hậu quả.",
      solutionSteps: [
        "<strong>Bước 1 (Nhận diện sai phạm):</strong> Vi phạm nguyên tắc <strong>lấy mẫu ngẫu nhiên (random sampling)</strong> từ tổng thể sinh viên đại học (mẫu bị chọn lệch / mẫu không đại diện).",
        "<strong>Bước 2 (Phân tích nguyên nhân):</strong> Nhóm sinh viên ngồi quán cà phê cao cấp thường có mức thu nhập/trợ cấp gia đình cao hơn mặt bằng chung.",
        "<strong>Bước 3 (Hậu quả):</strong> Ước lượng mức chi tiêu trung bình và các mối quan hệ hồi quy bị chệch lên, không thể suy diễn đáng tin cậy cho toàn bộ tổng thể sinh viên."
      ],
      rubric: [
        { criterion: "Gọi đúng tên sai phạm (vi phạm lấy mẫu ngẫu nhiên / mẫu không đại diện)", points: 0.75 },
        { criterion: "Giải thích rõ cơ chế gây lệch mẫu", points: 0.75 },
        { criterion: "Chỉ ra hậu quả lên ước lượng và suy diễn", points: 0.5 }
      ],
      commonErrors: ["Chỉ nói 'cỡ mẫu 100 là nhỏ' mà bỏ qua lỗi cốt lõi là mẫu bị chọn lệch."]
    },
    {
      id: "c1-e16", chapter: 1, type: "8. Phát hiện & giải thích sai phạm", totalPoints: 2,
      title: "Phát hiện sai lầm tính đồng thời trong đánh giá lực lượng cảnh sát",
      prompt: "Báo cáo của một địa phương cho thấy giai đoạn 2015–2023 những quận có nhiều cảnh sát hơn lại có số vụ trộm cắp cao hơn, từ đó đề xuất cắt giảm cảnh sát để giảm trộm cắp. Dựa trên kiến thức Chương 1 (VD 1.5), hãy phản biện lập luận này.",
      solutionSteps: [
        "<strong>Bước 1 (Chỉ ra lỗi ngụy biện):</strong> Báo cáo đã đồng nhất mối tương quan dương quan sát được với quan hệ nhân quả một chiều từ cảnh sát sang tội phạm.",
        "<strong>Bước 2 (Giải thích tính đồng thời – VD 1.5):</strong> Trong thực tế, các quận vốn có mật độ dân số cao và tình hình tội phạm phức tạp hơn sẽ được phân bổ nhiều cảnh sát hơn. Tức là tội phạm tác động ngược lại số lượng cảnh sát.",
        "<strong>Bước 3 (Kết luận chính sách):</strong> Đề xuất cắt giảm cảnh sát là sai lầm nghiêm trọng về mặt nhân quả. Cần phương pháp kinh tế lượng kiểm soát các yếu tố đặc thù của quận và xử lý tính đồng thời."
      ],
      rubric: [
        { criterion: "Chỉ rõ lỗi nhầm tương quan thành nhân quả", points: 0.5 },
        { criterion: "Giải thích đúng cơ chế tính đồng thời (simultaneity)", points: 1.0 },
        { criterion: "Đưa ra phản biện chính sách hợp lý", points: 0.5 }
      ],
      commonErrors: ["Trả lời cảm tính mà không dùng thuật ngữ 'tính đồng thời' và 'ceteris paribus'."]
    },
    {
      id: "c1-e17", chapter: 1, type: "9. So sánh các mô hình / cấu trúc", totalPoints: 2,
      title: "So sánh toàn diện 4 loại cấu trúc dữ liệu kinh tế",
      prompt: "Lập bảng so sánh 4 loại cấu trúc dữ liệu kinh tế (Chéo, Chuỗi thời gian, Chéo gộp, Dữ liệu bảng) theo 4 tiêu chí: (1) Số chiều không gian/thời gian; (2) Tính độc lập giữa các quan sát; (3) Lĩnh vực ứng dụng phổ biến; (4) Ví dụ cụ thể.",
      solutionSteps: [
        "<strong>Bước 1 (Dữ liệu chéo):</strong> 1 thời điểm – nhiều đối tượng; các quan sát thường độc lập nếu lấy mẫu ngẫu nhiên; kinh tế vi mô ứng dụng; VD: khảo sát lương 526 người.",
        "<strong>Bước 2 (Chuỗi thời gian):</strong> 1 đối tượng – nhiều thời điểm; có tương quan chuỗi, thứ tự quan trọng; kinh tế vĩ mô & tài chính; VD: GDP VN 1990–2024.",
        "<strong>Bước 3 (Chéo gộp):</strong> Nhiều đối tượng khác nhau ở ≥2 thời điểm; các mẫu chéo độc lập nhau; đánh giá chính sách trước/sau; VD: giá nhà 1993 và 1995.",
        "<strong>Bước 4 (Dữ liệu bảng):</strong> Cùng một tập đối tượng qua ≥2 thời điểm; các quan sát cùng đối tượng theo thời gian có tương quan; kiểm soát yếu tố ẩn bất biến; VD: 150 thành phố năm 1986 và 1990."
      ],
      rubric: [
        { criterion: "So sánh đúng cả 4 loại dữ liệu về cấu trúc không gian/thời gian", points: 0.75 },
        { criterion: "Phân tích đúng tính độc lập / tương quan của từng loại", points: 0.75 },
        { criterion: "Cho ví dụ và ứng dụng chính xác cho từng loại", points: 0.5 }
      ],
      commonErrors: ["Nhầm ứng dụng kinh tế vĩ mô cho dữ liệu chéo."]
    },
    {
      id: "c1-e18", chapter: 1, type: "9. So sánh các mô hình / cấu trúc", totalPoints: 2,
      title: "So sánh phân loại dữ liệu theo Wooldridge và NEU",
      prompt: "So sánh cách tiếp cận phân loại dữ liệu của Wooldridge (theo cấu trúc) và phần bổ sung trong bài giảng NEU (theo tính chất và nguồn gốc). Cho ví dụ một tập dữ liệu cụ thể và phân loại nó theo cả 3 góc độ.",
      solutionSteps: [
        "<strong>Bước 1 (Theo cấu trúc – Wooldridge & NEU):</strong> Chéo, Chuỗi thời gian, Chéo gộp, Dữ liệu bảng.",
        "<strong>Bước 2 (Theo tính chất – NEU):</strong> Định lượng (có đơn vị đo: thu nhập, GDP) và Định tính (phạm trù: giới tính, vùng miền).",
        "<strong>Bước 3 (Theo nguồn gốc – NEU):</strong> Sơ cấp (tự điều tra khảo sát) và Thứ cấp (Tổng cục Thống kê, World Bank, báo cáo tài chính công bố).",
        "<strong>Bước 4 (Ví dụ áp dụng):</strong> Dữ liệu tự khảo sát chi tiêu và giới tính của 200 sinh viên tháng 12/2025 $\\Rightarrow$ Cấu trúc: Dữ liệu chéo; Tính chất: gồm cả biến định lượng (chi tiêu) và định tính (giới tính); Nguồn gốc: Sơ cấp."
      ],
      rubric: [
        { criterion: "Trình bày đủ 3 tiêu chí phân loại", points: 1.0 },
        { criterion: "Cho ví dụ thực tế và phân loại đúng theo cả 3 góc độ", points: 1.0 }
      ],
      commonErrors: ["Gộp lẫn tiêu chí 'nguồn gốc' với 'cấu trúc'."]
    },
    {
      id: "c1-e19", chapter: 1, type: "10. Bài tập tổng hợp", totalPoints: 2,
      title: "Tổng hợp: Thiết kế nghiên cứu đánh giá suất sinh lợi giáo dục đại học",
      prompt: "Bạn được giao thiết kế một nghiên cứu kinh tế lượng đánh giá tác động của việc tốt nghiệp đại học đến thu nhập sau 5 năm ra trường. Hãy trình bày: (a) Câu hỏi <em>ceteris paribus</em>; (b) Đề xuất loại dữ liệu tốt nhất nên thu thập và giải thích; (c) Viết mô hình kinh tế lượng sơ bộ; (d) Chỉ ra 1 yếu tố ẩn trong $u$ có thể gây khó khăn cho suy diễn nhân quả.",
      solutionSteps: [
        "<strong>Bước 1 (Câu hỏi ceteris paribus):</strong> Nếu hai người giống hệt nhau về năng lực, kinh nghiệm, nền tảng gia đình, vùng sinh sống... nhưng một người có bằng đại học và một người không, thu nhập sau 5 năm chênh lệch bao nhiêu?",
        "<strong>Bước 2 (Loại dữ liệu tốt nhất):</strong> <strong>Dữ liệu bảng (Panel data)</strong> theo dõi cùng một nhóm thanh niên từ lúc tốt nghiệp THPT qua 5 năm đi làm, vì giúp kiểm soát các đặc điểm cá nhân bất biến theo thời gian.",
        "<strong>Bước 3 (Mô hình sơ bộ):</strong> $\\text{income} = \\beta_0 + \\beta_1 \\text{univ} + \\beta_2 \\text{exper} + \\beta_3 \\text{female} + u$ (trong đó <code>univ</code> = 1 nếu tốt nghiệp ĐH, 0 nếu không).",
        "<strong>Bước 4 (Rào cản nhân quả):</strong> Năng lực bẩm sinh (IQ, sự kiên trì) nằm trong $u$ thường tương quan dương với xác suất học đại học, dễ làm phóng đại ước lượng $\\beta_1$."
      ],
      rubric: [
        { criterion: "Đặt đúng câu hỏi ceteris paribus", points: 0.5 },
        { criterion: "Chọn đúng dữ liệu bảng và giải thích thuyết phục", points: 0.5 },
        { criterion: "Viết mô hình KTL hợp lý có u", points: 0.5 },
        { criterion: "Chỉ ra đúng cơ chế gây nhiễu từ yếu tố ẩn trong u", points: 0.5 }
      ],
      commonErrors: ["Không giải thích vì sao dữ liệu bảng ưu việt hơn dữ liệu chéo trong tình huống này."]
    },
    {
      id: "c1-e20", chapter: 1, type: "10. Bài tập tổng hợp", totalPoints: 2,
      title: "Tổng hợp: Phân tích tình huống chính sách trợ cấp học phí",
      prompt: "Chính phủ áp dụng gói trợ cấp học phí cho sinh viên vùng khó khăn từ năm học 2024. Một nhóm thu thập tỷ lệ nhập học đại học của 20 tỉnh trước (2023) và sau (2025) chính sách. Hãy: (a) Xác định loại dữ liệu; (b) Viết mô hình kinh tế lượng cơ bản; (c) Chỉ rõ mục tiêu kinh tế lượng của nghiên cứu; (d) Nêu ít nhất 2 biến kiểm soát cần đưa vào mô hình để tránh kết luận nhân quả sai.",
      solutionSteps: [
        "<strong>Bước 1 (Loại dữ liệu):</strong> Vì theo dõi <strong>cùng 20 tỉnh</strong> ở 2 năm 2023 và 2025, đây là <strong>dữ liệu bảng 2 kỳ</strong> ($N = 20, T = 2$, tổng 40 quan sát).",
        "<strong>Bước 2 (Mô hình KTL):</strong> $\\text{enroll}_{it} = \\beta_0 + \\beta_1 \\text{subsidy}_{it} + \\beta_2 \\text{avginc}_{it} + \\beta_3 \\text{highschool}_{it} + u_{it}$.",
        "<strong>Bước 3 (Mục tiêu KTL):</strong> Đánh giá hiệu quả chính sách công của chính phủ (mục tiêu thứ 4 trong 4 mục tiêu đặc trưng).",
        "<strong>Bước 4 (Biến kiểm soát):</strong> Thu nhập bình quân đầu người của tỉnh (<code>avginc</code>), tỷ lệ tốt nghiệp THPT (<code>highschool</code>), số lượng cơ sở đại học trong vùng — nếu không kiểm soát, sự tăng trưởng kinh tế chung giữa 2023 và 2025 có thể bị gán nhầm cho gói trợ cấp."
      ],
      rubric: [
        { criterion: "Xác định đúng dữ liệu bảng 2 kỳ (40 quan sát)", points: 0.5 },
        { criterion: "Viết đúng mô hình KTL có chỉ số và sai số u", points: 0.5 },
        { criterion: "Xác định đúng mục tiêu đánh giá chính sách", points: 0.5 },
        { criterion: "Đề xuất ít nhất 2 biến kiểm soát hợp lý và giải thích lý do", points: 0.5 }
      ],
      commonErrors: ["Nhầm lẫn giữa 20 tỉnh giống nhau qua 2 năm (bảng) với dữ liệu chéo gộp."]
    }
  ]
};
