const books = [
 {
  "title": "Âm thanh và ghi âm",
  "items": [
   {
    "title": "Âm thanh",
    "definition": "Âm thanh được tạo ra khi một vật rung. Sự rung truyền qua không khí, nước hoặc vật rắn đến tai em.",
    "example": "Gảy dây đàn, dây rung và em nghe tiếng đàn.",
    "blocks": [],
    "visual": "<div class=\"emoji\">🎸 → 〰️ → 👂</div>"
   },
   {
    "title": "Tần số và độ lớn",
    "definition": "Tần số cho biết vật rung nhanh hay chậm. Rung nhanh tạo tiếng cao, rung chậm tạo tiếng trầm. Biên độ rung lớn thường tạo tiếng to hơn.",
    "example": "Tiếng chim hót cao hơn tiếng trống. Gõ trống mạnh thường nghe to hơn gõ nhẹ.",
    "blocks": [],
    "visual": "<svg style=\"max-width:440px\" viewbox=\"0 0 320 140\" width=\"100%\"><text x=\"5\" y=\"15\">Tiếng trầm</text><path d=\"M5 40 Q40 5 75 40 T145 40 T215 40 T285 40\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\"></path><text x=\"5\" y=\"80\">Tiếng cao</text><path d=\"M5 110 q10 -25 20 0 q10 25 20 0 q10 -25 20 0 q10 25 20 0 q10 -25 20 0 q10 25 20 0 q10 -25 20 0 q10 25 20 0 q10 -25 20 0 q10 25 20 0 q10 -25 20 0 q10 25 20 0 q10 -25 20 0 q10 25 20 0\" fill=\"none\" stroke=\"#db2777\" stroke-width=\"3\"></path></svg>"
   },
   {
    "title": "Siêu âm và hạ âm",
    "definition": "Siêu âm có tần số cao hơn tai người nghe được. Hạ âm có tần số thấp hơn tai người nghe được.",
    "example": "Dơi dùng siêu âm để tìm đường. Voi có thể dùng hạ âm để liên lạc.",
    "blocks": [],
    "visual": "<div class=\"emoji\">🦇 ↔ 👂 ↔ 🐘</div>"
   },
   {
    "title": "Ghi âm",
    "definition": "Ghi âm là lưu lại âm thanh để nghe sau. Ghi âm tương tự lưu âm thanh bằng dấu vết vật lý; ghi âm kỹ thuật số lưu bằng dữ liệu số.",
    "example": "Đĩa nhạc có rãnh; điện thoại lưu lời em nói thành tệp âm thanh.",
    "blocks": [],
    "visual": "<div class=\"emoji\">💿 → 🎵　🎙️ → 📱</div>"
   }
  ]
 },
 {
  "title": "Biến logic và điều kiện",
  "items": [
   {
    "title": "Biến",
    "definition": "Biến là một chiếc hộp có tên để lưu thông tin. Thông tin trong hộp có thể thay đổi.",
    "example": "Hộp điểm ban đầu có số 0. Khi được thêm một điểm, hộp có số 1.",
    "blocks": [
     [
      "ev",
      0,
      "Khi bắt đầu"
     ],
     [
      "va",
      0,
      "Đặt <span class=\"slot\">điểm</span> thành <span class=\"slot\">0</span>"
     ],
     [
      "va",
      0,
      "Thay đổi <span class=\"slot\">điểm</span> thêm <span class=\"slot\">1</span>"
     ]
    ],
    "visual": "<div class=\"emoji\">📦 Điểm: 0 → 📦 Điểm: 1</div>"
   },
   {
    "title": "Biến logic",
    "definition": "Biến logic là biến chỉ có hai giá trị: Đúng hoặc Sai.",
    "example": "Biến Máy đang bật: máy tắt là Sai, máy bật là Đúng. Sai ở đây không có nghĩa là em làm sai.",
    "blocks": [
     [
      "ev",
      0,
      "Khi bắt đầu"
     ],
     [
      "va",
      0,
      "Đặt <span class=\"slot\">máy đang bật</span> thành <span class=\"slot\">Sai</span>"
     ],
     [
      "ct",
      0,
      "Nếu chạm <span class=\"slot\">rồng</span> thì"
     ],
     [
      "va",
      1,
      "Đặt <span class=\"slot\">máy đang bật</span> thành <span class=\"slot\">Đúng</span>"
     ]
    ],
    "visual": "<div class=\"pair\"><div class=\"state off\"><svg viewbox=\"0 0 120 85\" width=\"120\"><rect fill=\"#64748b\" height=\"60\" rx=\"6\" width=\"100\" x=\"10\" y=\"5\"></rect><rect fill=\"#1e293b\" height=\"48\" rx=\"3\" width=\"88\" x=\"16\" y=\"11\"></rect><path d=\"M60 65 V77 M40 78 H80\" stroke=\"#64748b\" stroke-width=\"6\"></path><text fill=\"white\" font-size=\"24\" text-anchor=\"middle\" x=\"60\" y=\"43\">○</text></svg><b>Máy tắt</b><br/>Máy đang bật = SAI</div><div class=\"state on\"><svg viewbox=\"0 0 120 85\" width=\"120\"><rect fill=\"#64748b\" height=\"60\" rx=\"6\" width=\"100\" x=\"10\" y=\"5\"></rect><rect fill=\"#16a34a\" height=\"48\" rx=\"3\" width=\"88\" x=\"16\" y=\"11\"></rect><path d=\"M60 65 V77 M40 78 H80\" stroke=\"#64748b\" stroke-width=\"6\"></path><text fill=\"white\" font-size=\"24\" text-anchor=\"middle\" x=\"60\" y=\"43\">✓</text></svg><b>Máy bật</b><br/>Máy đang bật = ĐÚNG</div></div>"
   },
   {
    "title": "Nếu thì / Nếu không thì",
    "definition": "Điều kiện là câu hỏi có kết quả Đúng hoặc Sai. Nếu đúng thì làm việc bên trong. Nếu có nhánh nếu không thì, máy làm nhánh đó khi điều kiện sai.",
    "example": "Nếu trời mưa thì mang ô, nếu không thì không cần mang ô.",
    "blocks": [
     [
      "ct",
      0,
      "Nếu <span class=\"slot\">máy đang bật</span> = <span class=\"slot\">Đúng</span> thì"
     ],
     [
      "lo",
      1,
      "Đổi trang phục thành <span class=\"slot\">máy bật</span>"
     ],
     [
      "ct",
      0,
      "Nếu không thì"
     ],
     [
      "lo",
      1,
      "Đổi trang phục thành <span class=\"slot\">máy tắt</span>"
     ]
    ],
    "visual": "<div class=\"emoji\">🌧️ → ☂️　☀️ → 🚶</div>"
   },
   {
    "title": "Vòng lặp và VÀ",
    "definition": "Vòng lặp giúp máy làm lại một việc. VÀ nghĩa là tất cả điều kiện phải đúng.",
    "example": "Trong dự án chú rồng, cả bốn máy tính phải bật thì điểm mới tăng.",
    "blocks": [
     [
      "ev",
      0,
      "Khi bắt đầu"
     ],
     [
      "ct",
      0,
      "Lặp mãi mãi"
     ],
     [
      "ct",
      1,
      "Nếu <span class=\"slot\">máy 1</span> VÀ <span class=\"slot\">máy 2</span> VÀ <span class=\"slot\">máy 3</span> VÀ <span class=\"slot\">máy 4</span> đều Đúng thì"
     ],
     [
      "va",
      2,
      "Thay đổi <span class=\"slot\">điểm</span> thêm <span class=\"slot\">1</span>"
     ]
    ],
    "visual": "<div class=\"pair\"><div class=\"state off\"><svg viewbox=\"0 0 120 85\" width=\"120\"><rect fill=\"#64748b\" height=\"60\" rx=\"6\" width=\"100\" x=\"10\" y=\"5\"></rect><rect fill=\"#1e293b\" height=\"48\" rx=\"3\" width=\"88\" x=\"16\" y=\"11\"></rect><path d=\"M60 65 V77 M40 78 H80\" stroke=\"#64748b\" stroke-width=\"6\"></path><text fill=\"white\" font-size=\"24\" text-anchor=\"middle\" x=\"60\" y=\"43\">○</text></svg><b>Máy tắt</b><br/>Máy đang bật = SAI</div><div class=\"state on\"><svg viewbox=\"0 0 120 85\" width=\"120\"><rect fill=\"#64748b\" height=\"60\" rx=\"6\" width=\"100\" x=\"10\" y=\"5\"></rect><rect fill=\"#16a34a\" height=\"48\" rx=\"3\" width=\"88\" x=\"16\" y=\"11\"></rect><path d=\"M60 65 V77 M40 78 H80\" stroke=\"#64748b\" stroke-width=\"6\"></path><text fill=\"white\" font-size=\"24\" text-anchor=\"middle\" x=\"60\" y=\"43\">✓</text></svg><b>Máy bật</b><br/>Máy đang bật = ĐÚNG</div></div><p>🟢 Máy 1 + 🟢 Máy 2 + 🟢 Máy 3 + 🟢 Máy 4 → ⭐ Tăng điểm</p><p>Chỉ một máy tắt → chưa tăng điểm.</p>"
   }
  ]
 },
 {
  "title": "Robot và công nghệ đeo",
  "items": [
   {
    "title": "Robot",
    "definition": "Robot là máy có thể làm nhiệm vụ theo chương trình.",
    "example": "Robot hút bụi chạy theo chương trình để dọn nhà.",
    "blocks": [],
    "visual": "<div class=\"emoji\">🤖 → 🧹</div>"
   },
   {
    "title": "Công nghệ đeo",
    "definition": "Thiết bị điện tử thông minh có thể đeo trên người. Một số thiết bị đo tín hiệu cơ thể.",
    "example": "Đồng hồ thông minh có thể đếm bước chân hoặc đo nhịp tim. Kính thông minh có thể hiện thông tin.",
    "blocks": [],
    "visual": "<div class=\"emoji\">⌚ → 👣　👓 → ℹ️</div>"
   },
   {
    "title": "imagiCharm và tọa độ",
    "definition": "imagiCharm là phụ kiện lập trình được, có 64 đèn LED xếp thành 8 hàng và 8 cột. Tọa độ là địa chỉ của một ô; các số từ 0 đến 7.",
    "example": "Ô có tọa độ (2, 3) nằm ở cột 2, hàng 3 khi đếm từ 0.",
    "blocks": [
     [
      "mo",
      0,
      "Chọn ô <span class=\"slot\">2, 3</span>"
     ],
     [
      "lo",
      0,
      "Bật đèn ở ô đã chọn"
     ]
    ],
    "visual": "<svg viewbox=\"0 0 230 230\" width=\"230\"><text font-size=\"11\" text-anchor=\"middle\" x=\"32\" y=\"15\">0</text><text font-size=\"11\" x=\"10\" y=\"36\">0</text><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"20\" y=\"20\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"45\" y=\"20\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"70\" y=\"20\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"95\" y=\"20\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"120\" y=\"20\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"145\" y=\"20\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"170\" y=\"20\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"195\" y=\"20\"></rect><text font-size=\"11\" text-anchor=\"middle\" x=\"57\" y=\"15\">1</text><text font-size=\"11\" x=\"10\" y=\"61\">1</text><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"20\" y=\"45\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"45\" y=\"45\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"70\" y=\"45\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"95\" y=\"45\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"120\" y=\"45\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"145\" y=\"45\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"170\" y=\"45\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"195\" y=\"45\"></rect><text font-size=\"11\" text-anchor=\"middle\" x=\"82\" y=\"15\">2</text><text font-size=\"11\" x=\"10\" y=\"86\">2</text><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"20\" y=\"70\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"45\" y=\"70\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"70\" y=\"70\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"95\" y=\"70\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"120\" y=\"70\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"145\" y=\"70\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"170\" y=\"70\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"195\" y=\"70\"></rect><text font-size=\"11\" text-anchor=\"middle\" x=\"107\" y=\"15\">3</text><text font-size=\"11\" x=\"10\" y=\"111\">3</text><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"20\" y=\"95\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"45\" y=\"95\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"70\" y=\"95\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"95\" y=\"95\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"120\" y=\"95\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"145\" y=\"95\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"170\" y=\"95\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"195\" y=\"95\"></rect><text font-size=\"11\" text-anchor=\"middle\" x=\"132\" y=\"15\">4</text><text font-size=\"11\" x=\"10\" y=\"136\">4</text><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"20\" y=\"120\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"45\" y=\"120\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"70\" y=\"120\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"95\" y=\"120\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"120\" y=\"120\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"145\" y=\"120\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"170\" y=\"120\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"195\" y=\"120\"></rect><text font-size=\"11\" text-anchor=\"middle\" x=\"157\" y=\"15\">5</text><text font-size=\"11\" x=\"10\" y=\"161\">5</text><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"20\" y=\"145\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"45\" y=\"145\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"70\" y=\"145\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"95\" y=\"145\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"120\" y=\"145\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"145\" y=\"145\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"170\" y=\"145\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"195\" y=\"145\"></rect><text font-size=\"11\" text-anchor=\"middle\" x=\"182\" y=\"15\">6</text><text font-size=\"11\" x=\"10\" y=\"186\">6</text><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"20\" y=\"170\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"45\" y=\"170\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"70\" y=\"170\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"95\" y=\"170\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"120\" y=\"170\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"145\" y=\"170\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"170\" y=\"170\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"195\" y=\"170\"></rect><text font-size=\"11\" text-anchor=\"middle\" x=\"207\" y=\"15\">7</text><text font-size=\"11\" x=\"10\" y=\"211\">7</text><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"20\" y=\"195\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"45\" y=\"195\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"70\" y=\"195\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"95\" y=\"195\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"120\" y=\"195\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"145\" y=\"195\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"170\" y=\"195\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"195\" y=\"195\"></rect></svg>"
   },
   {
    "title": "Python và nhấp nháy",
    "definition": "Python là ngôn ngữ lập trình. Ta có thể viết lệnh để bật đèn hoặc đổi tốc độ nhấp nháy.",
    "example": "Đèn trên móc khóa sáng rồi tắt nhiều lần.",
    "blocks": [
     [
      "lo",
      0,
      "Bật đèn tại <span class=\"slot\">2, 3</span>"
     ],
     [
      "ct",
      0,
      "Đặt tốc độ nhấp nháy thành <span class=\"slot\">2</span>"
     ]
    ],
    "visual": "<div class=\"emoji\">💡 → ⚫ → 💡</div>"
   }
  ]
 },
 {
  "title": "Con người và micro:bit",
  "items": [
   {
    "title": "Công nghệ nano và phỏng sinh học",
    "definition": "Công nghệ nano làm việc với vật chất rất nhỏ. Phỏng sinh học (Bionics) học cách tự nhiên hoạt động để tạo công nghệ.",
    "example": "Học cách động vật sống dưới đất làm mát hang để thiết kế nhà.",
    "blocks": [],
    "visual": "<div class=\"emoji\">🐾 → 🏠</div>"
   },
   {
    "title": "Cyborg và Android",
    "definition": "Cyborg là sinh vật sống có thêm bộ phận công nghệ hỗ trợ. Android là robot được thiết kế giống người.",
    "example": "Người có thiết bị trợ tim cấy trong cơ thể là ví dụ về cyborg theo giáo trình; robot hình người là android.",
    "blocks": [],
    "visual": "<div class=\"emoji\">🧑 + ⚙️　|　🤖</div>"
   },
   {
    "title": "micro:bit",
    "definition": "micro:bit là máy tính nhỏ có nút A, B và bảng 25 đèn LED (5 × 5).",
    "example": "Bấm nút A để hiện trái tim.",
    "blocks": [
     [
      "ev",
      0,
      "Khi nhấn nút <span class=\"slot\">A</span>"
     ],
     [
      "lo",
      0,
      "Hiện hình <span class=\"slot\">trái tim</span>"
     ]
    ],
    "visual": "<svg viewbox=\"0 0 155 155\" width=\"155\"><text font-size=\"11\" text-anchor=\"middle\" x=\"32\" y=\"15\">0</text><text font-size=\"11\" x=\"10\" y=\"36\">0</text><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"20\" y=\"20\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"45\" y=\"20\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"70\" y=\"20\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"95\" y=\"20\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"120\" y=\"20\"></rect><text font-size=\"11\" text-anchor=\"middle\" x=\"57\" y=\"15\">1</text><text font-size=\"11\" x=\"10\" y=\"61\">1</text><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"20\" y=\"45\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"45\" y=\"45\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"70\" y=\"45\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"95\" y=\"45\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"120\" y=\"45\"></rect><text font-size=\"11\" text-anchor=\"middle\" x=\"82\" y=\"15\">2</text><text font-size=\"11\" x=\"10\" y=\"86\">2</text><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"20\" y=\"70\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"45\" y=\"70\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"70\" y=\"70\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"95\" y=\"70\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"120\" y=\"70\"></rect><text font-size=\"11\" text-anchor=\"middle\" x=\"107\" y=\"15\">3</text><text font-size=\"11\" x=\"10\" y=\"111\">3</text><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"20\" y=\"95\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"45\" y=\"95\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"70\" y=\"95\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"95\" y=\"95\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"120\" y=\"95\"></rect><text font-size=\"11\" text-anchor=\"middle\" x=\"132\" y=\"15\">4</text><text font-size=\"11\" x=\"10\" y=\"136\">4</text><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"20\" y=\"120\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"45\" y=\"120\"></rect><rect fill=\"#ef4444\" height=\"23\" rx=\"4\" width=\"23\" x=\"70\" y=\"120\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"95\" y=\"120\"></rect><rect fill=\"#cbd5e1\" height=\"23\" rx=\"4\" width=\"23\" x=\"120\" y=\"120\"></rect></svg>"
   },
   {
    "title": "Sự kiện và cảm biến",
    "definition": "Sự kiện là việc xảy ra làm chương trình chạy. Cảm biến giúp thiết bị nhận biết chuyển động, ánh sáng hoặc nhiệt độ.",
    "example": "Lắc micro:bit để hiện một số ngẫu nhiên. Cảm biến chuyển động giúp đếm bước chân.",
    "blocks": [
     [
      "ev",
      0,
      "Khi lắc"
     ],
     [
      "lo",
      0,
      "Hiện số <span class=\"slot\">ngẫu nhiên từ 1 đến 6</span>"
     ]
    ],
    "visual": "<div class=\"emoji\">✋ ↔ 📟 → 🔢</div>"
   },
   {
    "title": "Đếm bước chân",
    "definition": "Biến lưu số bước chân. Mỗi lần phát hiện một chuyển động phù hợp, chương trình có thể tăng số bước.",
    "example": "Ban đầu có 0 bước. Sau một lần lắc mô phỏng, số bước tăng lên 1.",
    "blocks": [
     [
      "ev",
      0,
      "Khi bắt đầu"
     ],
     [
      "va",
      0,
      "Đặt <span class=\"slot\">bước chân</span> thành <span class=\"slot\">0</span>"
     ],
     [
      "ev",
      0,
      "Khi lắc"
     ],
     [
      "va",
      0,
      "Thay đổi <span class=\"slot\">bước chân</span> thêm <span class=\"slot\">1</span>"
     ],
     [
      "lo",
      0,
      "Hiện số <span class=\"slot\">bước chân</span>"
     ]
    ],
    "visual": "<div class=\"emoji\">👣 0 → 👣 1</div>"
   }
  ]
 },
 {
  "title": "Sáng tạo dự án",
  "items": [
   {
    "title": "Dự án lập trình",
    "definition": "Dự án là sản phẩm em tự tạo bằng những kiến thức đã học.",
    "example": "Em có thể tạo nhân vật, vẽ nền hoặc lập trình đèn LED.",
    "blocks": [
     [
      "ev",
      0,
      "Khi bắt đầu"
     ],
     [
      "lo",
      0,
      "Hiện nhân vật"
     ],
     [
      "lo",
      0,
      "Nói <span class=\"slot\">Xin chào!</span>"
     ]
    ],
    "visual": "<div class=\"emoji\">🎨 → 🧩 → 💻</div>"
   },
   {
    "title": "Thứ tự câu lệnh",
    "definition": "Máy thực hiện các lệnh trong một nhóm theo thứ tự từ trên xuống.",
    "example": "Giống như mang tất trước rồi mới mang giày.",
    "blocks": [
     [
      "ev",
      0,
      "Khi bắt đầu"
     ],
     [
      "lo",
      0,
      "Nói <span class=\"slot\">Xin chào!</span>"
     ],
     [
      "ct",
      0,
      "Chờ <span class=\"slot\">1</span> giây"
     ],
     [
      "lo",
      0,
      "Nói <span class=\"slot\">Tạm biệt!</span>"
     ]
    ],
    "visual": "<div class=\"emoji\">🧦 → 👟</div>"
   }
  ]
 },
 {
  "title": "Thực tế tăng cường – AR",
  "items": [
   {
    "title": "AR",
    "definition": "AR thêm hình ảnh hoặc thông tin ảo vào môi trường thật mà em đang nhìn.",
    "example": "Camera điện thoại hiện thêm một chú mèo ảo trên bàn thật.",
    "blocks": [],
    "visual": "<div class=\"pair\"><div class=\"state\">🏠<br/>Phòng thật</div><div class=\"state on\">🏠 + 🐱<br/>Thêm mèo ảo</div></div>"
   },
   {
    "title": "Chạm và điểm",
    "definition": "Điều kiện chạm kiểm tra hai nhân vật có chạm nhau không. Biến điểm lưu điểm của trò chơi.",
    "example": "Trong dự án Ectoplasm, tia chạm ma thì ma ẩn và điểm tăng ngẫu nhiên từ 1 đến 3. Đây là trò chơi trên màn hình, không phải AR thật.",
    "blocks": [
     [
      "ct",
      0,
      "Nếu chạm <span class=\"slot\">tia</span> thì"
     ],
     [
      "lo",
      1,
      "Ẩn"
     ],
     [
      "va",
      1,
      "Thay đổi <span class=\"slot\">điểm</span> thêm <span class=\"slot\">ngẫu nhiên từ 1 đến 3</span>"
     ]
    ],
    "visual": "<div class=\"emoji\">✨ → 👻 → ⭐</div>"
   },
   {
    "title": "Ngẫu nhiên",
    "definition": "Ngẫu nhiên nghĩa là máy chọn một giá trị trong khoảng cho trước mà em không biết trước kết quả.",
    "example": "Giống như tung xúc xắc. Chọn từ 1 đến 3 có thể ra 1, 2 hoặc 3.",
    "blocks": [
     [
      "ct",
      0,
      "Chờ <span class=\"slot\">ngẫu nhiên từ 1 đến 2</span> giây"
     ],
     [
      "lo",
      0,
      "Hiện nhân vật"
     ]
    ],
    "visual": "<div class=\"emoji\">🎲 → 1 / 2 / 3</div>"
   }
  ]
 },
 {
  "title": "Thực tế ảo – VR",
  "items": [
   {
    "title": "VR",
    "definition": "VR là môi trường được máy tính mô phỏng. Em có thể nhìn và khám phá một thế giới khác.",
    "example": "Tham quan sở thú ảo trên máy tính hoặc qua kính VR phù hợp.",
    "blocks": [],
    "visual": "<div class=\"pair\"><div class=\"state\">🏠<br/>Phòng thật</div><div class=\"state on\">🌳 🦒 🦁<br/>Thế giới sở thú ảo</div></div>"
   },
   {
    "title": "Môi trường 3D",
    "definition": "Vật 3D có chiều dài, chiều rộng và chiều cao. Em có thể nhìn từ nhiều phía.",
    "example": "Trong CoSpaces Edu, em thêm con vật, đổi kích thước và xoay nó.",
    "blocks": [],
    "visual": "<div class=\"emoji\">🐘 ↔ 🔄</div>"
   },
   {
    "title": "Sự kiện nhấp chuột",
    "definition": "Khi em nhấp vào nhân vật, chương trình có thể thực hiện một việc.",
    "example": "Nhấp vào con vật trong sở thú ảo để nó nói xin chào.",
    "blocks": [
     [
      "ev",
      0,
      "Khi nhấp vào <span class=\"slot\">con vật</span>"
     ],
     [
      "lo",
      0,
      "Nói <span class=\"slot\">Xin chào!</span>"
     ]
    ],
    "visual": "<div class=\"emoji\">🐯 → 💬 Xin chào!</div>"
   }
  ]
 }
];
const questions = [
 [
  "Âm thanh được tạo ra khi nào?",
  [
   "Vật rung",
   "Vật đổi màu"
  ],
  "Vật rung tạo ra âm thanh. Ví dụ dây đàn rung khi em gảy.",
  0
 ],
 [
  "Muốn tiếng bổng hơn, em làm gì?",
  [
   "Tăng biên độ",
   "Tăng tần số"
  ],
  "Tần số tăng nghĩa là vật rung nhanh hơn, âm cao hơn.",
  1
 ],
 [
  "Muốn âm to hơn, em làm gì?",
  [
   "Tăng biên độ",
   "Giảm tần số"
  ],
  "Biên độ là độ lớn của dao động. Dao động mạnh hơn thì âm thường to hơn.",
  0
 ],
 [
  "Đĩa CD lưu âm thanh bằng gì?",
  [
   "Dữ liệu số 0 và 1",
   "Rãnh âm tương tự"
  ],
  "CD lưu dữ liệu kỹ thuật số; đĩa than lưu âm bằng rãnh.",
  0
 ],
 [
  "Biến dùng để làm gì?",
  [
   "Lưu thông tin",
   "Chỉ đổi màu nhân vật"
  ],
  "Biến giống chiếc hộp có tên, chứa thông tin có thể thay đổi.",
  0
 ],
 [
  "Điểm đang là 2. Thay đổi điểm thêm 1 thì được mấy?",
  [
   "2",
   "3"
  ],
  "Thêm 1 vào 2 được 3. Giá trị cũ thay đổi.",
  1
 ],
 [
  "Máy đang tắt. Biến máy đang bật có giá trị gì?",
  [
   "Sai",
   "Đúng"
  ],
  "Máy chưa bật nên biến máy đang bật là Sai.",
  0
 ],
 [
  "Phép VÀ: máy 1 bật, máy 2 tắt. Cả hai đã bật chưa?",
  [
   "Rồi",
   "Chưa"
  ],
  "Phép VÀ chỉ Đúng khi cả hai điều kiện đều Đúng.",
  1
 ],
 [
  "Lặp 3 lần lệnh thêm 1 điểm, bắt đầu từ 0. Có mấy điểm?",
  [
   "3",
   "1"
  ],
  "Mỗi lượt thêm 1: 0 → 1 → 2 → 3.",
  0
 ],
 [
  "Thiết bị nào là công nghệ đeo?",
  [
   "Máy tính bàn",
   "Đồng hồ thông minh"
  ],
  "Đồng hồ thông minh được đeo trên cổ tay.",
  1
 ],
 [
  "imagiCharm có bảng đèn kích thước nào?",
  [
   "8 × 8",
   "5 × 5"
  ],
  "imagiCharm có 64 đèn, xếp thành 8 hàng và 8 cột.",
  0
 ],
 [
  "Tọa độ giúp em biết điều gì?",
  [
   "Vị trí ô đèn",
   "Âm thanh to hay nhỏ"
  ],
  "Tọa độ chỉ vị trí ô theo hai số.",
  0
 ],
 [
  "Phỏng sinh học học ý tưởng từ đâu?",
  [
   "Thiên nhiên",
   "Chỉ từ máy tính"
  ],
  "Phỏng sinh học học cách sinh vật hoạt động để tạo công nghệ.",
  0
 ],
 [
  "micro:bit có thể nhận biết khi em lắc không?",
  [
   "Không",
   "Có"
  ],
  "Cảm biến chuyển động giúp micro:bit nhận biết thao tác lắc.",
  1
 ],
 [
  "Muốn đếm bước chân, biến bước chân cần làm gì mỗi bước?",
  [
   "Tăng thêm 1",
   "Luôn đặt về 0"
  ],
  "Mỗi bước thêm 1 để lưu tổng số bước.",
  0
 ],
 [
  "Muốn nhân vật chào rồi tạm biệt, lệnh nào trước?",
  [
   "Nói Tạm biệt",
   "Nói Xin chào"
  ],
  "Máy thực hiện lệnh theo thứ tự từ trên xuống.",
  1
 ],
 [
  "Thấy hình con mèo ảo trong phòng thật qua camera là gì?",
  [
   "AR",
   "VR"
  ],
  "AR thêm hình ảnh ảo vào môi trường thật.",
  0
 ],
 [
  "Chọn ngẫu nhiên từ 1 đến 3 có thể ra số nào?",
  [
   "4",
   "2"
  ],
  "Máy chỉ chọn trong khoảng 1, 2, 3.",
  1
 ],
 [
  "Tham quan sở thú hoàn toàn do máy tính tạo là gì?",
  [
   "VR",
   "AR"
  ],
  "VR mô phỏng một môi trường khác.",
  0
 ],
 [
  "Muốn con vật nói khi em bấm vào nó, dùng sự kiện nào?",
  [
   "Khi bắt đầu",
   "Khi nhấp vào con vật"
  ],
  "Sự kiện nhấp chuột chạy lệnh khi em bấm vào nhân vật.",
  1
 ]
];
