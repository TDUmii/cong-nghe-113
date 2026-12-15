const books = [
 {
  "title": "Tiếng đàn và ghi âm",
  "items": [
   {
    "title": "Vì sao có tiếng?",
    "definition": "Khi một vật rung, nó tạo ra âm thanh. Âm thanh truyền đến tai nên em nghe được.",
    "example": "Em gảy đàn. Dây rung và phát ra tiếng. Chặn dây lại, tiếng đàn tắt.",
    "blocks": [],
    "visual": "<div class=\"emoji\">🎸 → 〰️ → 👂</div>"
   },
   {
    "title": "Tiếng cao và tiếng to",
    "definition": "Dây rung nhanh thì tiếng cao. Dây rung chậm thì tiếng trầm. Số lần rung trong một giây gọi là tần số.",
    "example": "Gảy mạnh làm dây bật ra xa hơn. Biên độ rung lớn hơn, tiếng đàn thường to hơn. Nốt đàn vẫn như cũ.",
    "blocks": [],
    "visual": "<svg style=\"max-width:440px\" viewbox=\"0 0 320 140\" width=\"100%\"><text x=\"5\" y=\"15\">Tiếng trầm</text><path d=\"M5 40 Q40 5 75 40 T145 40 T215 40 T285 40\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\"></path><text x=\"5\" y=\"80\">Tiếng cao</text><path d=\"M5 110 q10 -25 20 0 q10 25 20 0 q10 -25 20 0 q10 25 20 0 q10 -25 20 0 q10 25 20 0 q10 -25 20 0 q10 25 20 0 q10 -25 20 0 q10 25 20 0 q10 -25 20 0 q10 25 20 0 q10 -25 20 0 q10 25 20 0\" fill=\"none\" stroke=\"#db2777\" stroke-width=\"3\"></path></svg>"
   },
   {
    "title": "Tiếng nào tai mình không nghe được?",
    "definition": "Có âm quá cao, gọi là siêu âm. Có âm quá trầm, gọi là hạ âm. Tai người không nghe được hai loại âm này.",
    "example": "Dơi dùng siêu âm để tìm đường. Voi có thể gọi nhau bằng hạ âm.",
    "blocks": [],
    "visual": "<div class=\"emoji\">🦇 ↔ 👂 ↔ 🐘</div>"
   },
   {
    "title": "Ghi âm để nghe lại",
    "definition": "Ghi âm là giữ lại âm thanh để nghe sau. Máy tính lưu tiếng nói bằng các số 0 và 1.",
    "example": "Đĩa CD lưu âm thanh bằng số. Đĩa than có rãnh nhỏ chạy vòng quanh.",
    "blocks": [],
    "visual": "<div class=\"emoji\">💿 → 🎵　🎙️ → 📱</div>"
   }
  ]
 },
 {
  "title": "Hộp nhớ và công tắc",
  "items": [
   {
    "title": "Biến là gì?",
    "definition": "Hãy tưởng tượng một hộp nhỏ có tên là Điểm. Máy dùng hộp ấy để nhớ số điểm của em. Hộp ấy gọi là biến.",
    "example": "Hộp đang có số 2. Em thêm 1 điểm. Hộp đổi thành số 3.",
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
    "title": "Bật hay tắt?",
    "definition": "Máy có thể nhớ câu trả lời Đúng hoặc Sai. Hộp chỉ nhớ một trong hai câu trả lời này gọi là biến logic.",
    "example": "Máy đang bật à? Nếu máy tắt, câu trả lời là Sai. Em không làm gì sai cả!",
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
    "title": "Nếu… thì…",
    "definition": "Máy xem một việc có xảy ra không rồi mới làm theo lệnh. Mỗi cách trả lời có thể dẫn đến một việc khác.",
    "example": "Nếu trời mưa thì Mây mở ô. Nếu trời tạnh thì Mây gấp ô lại.",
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
    "title": "Lặp lại và VÀ",
    "definition": "Lặp lại là làm một việc nhiều lần. VÀ nghĩa là phải đủ tất cả những điều đã nêu.",
    "example": "Cả 4 máy cùng bật thì Mây được lấy điểm. Lấy 1 điểm mỗi lần, lặp lại 3 lần, Mây có 3 điểm.",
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
  "title": "Rô-bốt và đèn nhỏ",
  "items": [
   {
    "title": "Rô-bốt làm gì?",
    "definition": "Rô-bốt là máy làm theo các lệnh đã được chỉ cho nó.",
    "example": "Rô-bốt hút bụi có thể chạy quanh phòng để hút bụi.",
    "blocks": [],
    "visual": "<div class=\"emoji\">🤖 → 🧹</div>"
   },
   {
    "title": "Đồ công nghệ em đeo được",
    "definition": "Có những đồ điện tử em đeo được trên người. Chúng được gọi là thiết bị đeo.",
    "example": "Em đeo đồng hồ thông minh trên tay. Đồng hồ đếm xem em đi được bao nhiêu bước.",
    "blocks": [],
    "visual": "<div class=\"emoji\">⌚ → 👣　👓 → ℹ️</div>"
   },
   {
    "title": "Tìm ô đèn trên imagiCharm",
    "definition": "Móc đeo này có 8 cột và 8 hàng đèn. Các số ở mép bảng bắt đầu từ 0. Cặp số chỉ chỗ của ô gọi là tọa độ.",
    "example": "Muốn tìm ô (2, 3), em tìm cột 2 ở trên. Dò xuống đến hàng 3 ở bên trái.",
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
    "title": "Ra lệnh cho đèn nháy",
    "definition": "Python là một cách viết lệnh cho máy tính. Em có thể viết lệnh bật đèn, tắt đèn và chờ.",
    "example": "Bật đèn, chờ, rồi tắt đèn. Lặp lại như vậy, đèn sẽ nhấp nháy.",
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
  "title": "Máy đếm bước",
  "items": [
   {
    "title": "Học từ thiên nhiên",
    "definition": "Con người nhìn cách cây cối, con vật hoạt động để làm ra đồ dùng. Cách học ấy gọi là phỏng sinh học.",
    "example": "Nhìn cánh chim để nghĩ cách làm cánh máy bay. Còn công nghệ nano làm việc với những hạt nhỏ đến mức mắt thường không thấy được.",
    "blocks": [],
    "visual": "<div class=\"emoji\">🐾 → 🏠</div>"
   },
   {
    "title": "Người hay rô-bốt?",
    "definition": "Rô-bốt trông giống người được gọi là Android. Người có thêm bộ phận máy giúp cơ thể hoạt động có thể được gọi là Cyborg.",
    "example": "Một bên là rô-bốt có gương mặt giống người. Bên kia là người có máy giúp tim đập đều.",
    "blocks": [],
    "visual": "<div class=\"emoji\">🧑 + ⚙️　|　🤖</div>"
   },
   {
    "title": "Máy tính tí hon",
    "definition": "micro:bit là một máy tính nhỏ. Nó có hai nút A, B và bảng đèn gồm 5 hàng, mỗi hàng 5 đèn.",
    "example": "Trong trò chơi này, bấm nút A để xem trái tim. Bấm nút B để xem số bước.",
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
    "title": "Máy biết em lắc bằng cách nào?",
    "definition": "Cảm biến giúp máy nhận ra chuyển động. Khi em lắc máy, chương trình có thể bắt đầu làm một việc.",
    "example": "Em lắc máy và một con số hiện ra. Việc em lắc máy được gọi là một sự kiện.",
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
    "title": "Đếm từng bước",
    "definition": "Máy có một hộp nhớ tên là Số bước. Mỗi khi nhận ra một bước mới, máy cộng thêm 1.",
    "example": "Đang có 2 bước. Em đi thêm 1 bước. Bây giờ hộp nhớ ghi số 3.",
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
  "title": "Gấu Đỏ lên sân khấu",
  "items": [
   {
    "title": "Em tự làm một trò chơi",
    "definition": "Khi em nghĩ ra và làm một sản phẩm, em đang làm một dự án. Em có thể bắt đầu từ một việc nhỏ.",
    "example": "Em vẽ Gấu Đỏ. Sau đó, em chỉ cho bạn ấy cách chào khán giả.",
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
    "title": "Việc nào làm trước?",
    "definition": "Máy làm từng lệnh từ trên xuống. Đổi chỗ hai lệnh có thể làm câu chuyện khác đi.",
    "example": "Gấu Đỏ nói xin chào, chờ 1 giây, rồi nói tạm biệt. Nhờ có lệnh Chờ, em đọc kịp lời chào.",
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
  "title": "Căn phòng có phép màu",
  "items": [
   {
    "title": "AR thêm gì vào cảnh thật?",
    "definition": "Em nhìn căn phòng thật qua màn hình. Máy có thể thêm vào đó một hình chỉ có trên màn hình. Đó là AR, hay thực tế tăng cường.",
    "example": "Chiếc bàn là thật. Chú mèo trên bàn chỉ hiện ra khi em nhìn qua máy.",
    "blocks": [],
    "visual": "<div class=\"pair\"><div class=\"state\">🏠<br/>Phòng thật</div><div class=\"state on\">🏠 + 🐱<br/>Thêm mèo ảo</div></div>"
   },
   {
    "title": "Chạm để ghi điểm",
    "definition": "Máy kiểm tra xem em đã chạm trúng bạn ma chưa. Nếu chạm trúng, bạn ma ẩn đi và em được thêm điểm.",
    "example": "Em có 2 điểm. Bạn ma tặng 3 điểm. Em có tất cả 5 điểm.",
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
    "title": "Ngẫu nhiên là gì?",
    "definition": "Máy chọn một số mà em chưa biết trước. Cách chọn đó gọi là ngẫu nhiên.",
    "example": "Máy chọn từ 1 đến 3. Lần này em có thể được 1, 2 hoặc 3 điểm.",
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
  "title": "Sở thú trong máy tính",
  "items": [
   {
    "title": "Sở thú trong máy tính",
    "definition": "Trong thế giới VR, máy tính tạo ra cả khung cảnh để em khám phá. VR còn gọi là thực tế ảo.",
    "example": "Em có thể nhìn quanh một sở thú mà máy tính vẽ ra, dù em vẫn đang ngồi trong lớp.",
    "blocks": [],
    "visual": "<div class=\"pair\"><div class=\"state\">🏠<br/>Phòng thật</div><div class=\"state on\">🌳 🦒 🦁<br/>Thế giới sở thú ảo</div></div>"
   },
   {
    "title": "Nhìn từ nhiều phía",
    "definition": "Đồ vật 3D có chiều dài, chiều rộng và chiều cao. Em có thể xoay nó để xem mặt trước, mặt bên và mặt sau.",
    "example": "Trong CoSpaces Edu, em có thể xoay một chú voi hay làm chú voi lớn hơn.",
    "blocks": [],
    "visual": "<div class=\"emoji\">🐘 ↔ 🔄</div>"
   },
   {
    "title": "Chạm là có lời chào",
    "definition": "Khi em bấm vào một nhân vật, máy có thể chạy lệnh ngay. Cái bấm của em là một sự kiện.",
    "example": "Em chạm vào Sư Tử. Sư Tử liền nói xin chào.",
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
  "Vì sao dây đàn phát ra tiếng?",
  [
   "Dây rung",
   "Dây đổi màu"
  ],
  "Dây rung nên em nghe thấy tiếng đàn.",
  0
 ],
 [
  "Muốn tiếng cao hơn, dây cần làm gì?",
  [
   "Bật ra xa hơn",
   "Rung nhanh hơn"
  ],
  "Dây rung nhanh hơn thì tiếng cao hơn. Khi đó, tần số lớn hơn.",
  1
 ],
 [
  "Muốn tiếng đàn to hơn, em gảy thế nào?",
  [
   "Gảy mạnh hơn",
   "Gảy nhẹ hơn"
  ],
  "Gảy mạnh làm dây bật ra xa hơn. Biên độ lớn hơn nên tiếng to hơn.",
  0
 ],
 [
  "Đĩa CD lưu tiếng đàn bằng gì?",
  [
   "Các số 0 và 1",
   "Rãnh như đĩa than"
  ],
  "Đĩa CD lưu âm thanh bằng số. Đĩa than có rãnh nhỏ.",
  0
 ],
 [
  "Hộp có tên “Điểm” giúp máy làm gì?",
  [
   "Nhớ số điểm",
   "Đổi màu của Mây"
  ],
  "Hộp nhớ số điểm gọi là một biến. Số trong hộp có thể đổi.",
  0
 ],
 [
  "Em có 2 sao. Thêm 1 sao là mấy sao?",
  [
   "2 sao",
   "3 sao"
  ],
  "Hai thêm một là ba. Hộp điểm đổi từ 2 thành 3.",
  1
 ],
 [
  "Máy đang tắt. Nói “Máy đang bật” có đúng không?",
  [
   "Sai",
   "Đúng"
  ],
  "Máy đang tắt nên câu “Máy đang bật” là sai.",
  0
 ],
 [
  "Máy 1 bật. Máy 2 tắt. Cả hai đã bật chưa?",
  [
   "Rồi",
   "Chưa"
  ],
  "Cần máy 1 VÀ máy 2 cùng bật. Vẫn còn một máy tắt.",
  1
 ],
 [
  "Bắt đầu từ 0. Thêm 1 điểm ba lần. Em có mấy điểm?",
  [
   "3 điểm",
   "1 điểm"
  ],
  "Mỗi lần thêm 1. Đếm cùng Mây nhé! Một, hai, ba.",
  0
 ],
 [
  "Em có thể đeo món nào trên tay?",
  [
   "Máy tính để bàn",
   "Đồng hồ thông minh"
  ],
  "Đồng hồ thông minh là thiết bị đeo. Nó còn đếm được bước chân.",
  1
 ],
 [
  "Bảng đèn trái tim có mấy hàng, mấy cột?",
  [
   "8 hàng, 8 cột",
   "5 hàng, 5 cột"
  ],
  "Bảng imagiCharm có 8 hàng và 8 cột. Đếm cả số 0 nhé!",
  0
 ],
 [
  "Cột 2, hàng 3 cho em biết điều gì?",
  [
   "Ô đèn cần tìm",
   "Tiếng đàn to hay nhỏ"
  ],
  "Cặp số giúp em tìm đúng ô. Cặp số ấy gọi là tọa độ.",
  0
 ],
 [
  "Nhìn chim bay để làm cánh máy bay. Ta học từ đâu?",
  [
   "Thiên nhiên",
   "Trò chơi trên máy"
  ],
  "Học cách chim bay để làm cánh máy bay là một ví dụ về phỏng sinh học.",
  0
 ],
 [
  "micro:bit có biết khi em lắc nó không?",
  [
   "Không",
   "Có"
  ],
  "Máy có cảm biến giúp nhận ra một lần lắc.",
  1
 ],
 [
  "Rô-bốt đi thêm 1 bước. Máy cần làm gì?",
  [
   "Cộng thêm 1",
   "Xóa hết số bước"
  ],
  "Máy cộng thêm 1 để nhớ đúng số bước đã đi.",
  0
 ],
 [
  "Khi vừa lên sân khấu, Gấu Đỏ nói gì trước?",
  [
   "Tạm biệt!",
   "Xin chào!"
  ],
  "Máy làm lệnh ở trên trước. Gấu Đỏ chào rồi mới tạm biệt.",
  1
 ],
 [
  "Bàn thật, mèo ảo. Đây là gì?",
  [
   "AR",
   "VR"
  ],
  "AR thêm mèo ảo vào cảnh thật. Em vẫn thấy chiếc bàn thật.",
  0
 ],
 [
  "Bạn ma cho 1, 2 hoặc 3 điểm. Em có thể nhận số nào?",
  [
   "4 điểm",
   "2 điểm"
  ],
  "Máy chỉ có thể chọn 1, 2 hoặc 3. Em chưa biết trước số nào.",
  1
 ],
 [
  "Cả sở thú do máy tính tạo ra. Đó là gì?",
  [
   "VR",
   "AR"
  ],
  "VR cho em khám phá thế giới do máy tính tạo ra.",
  0
 ],
 [
  "Em muốn Sư Tử chào khi em chạm vào bạn ấy. Chọn lệnh nào?",
  [
   "Khi bắt đầu",
   "Khi chạm Sư Tử"
  ],
  "Cái chạm của em làm Sư Tử cất lời chào. Cái chạm là một sự kiện.",
  1
 ]
];
const clues = [
 "Khi em chặn dây, tiếng đàn tắt. Lúc đó dây còn rung không?",
 "Nhớ hai dây đàn. Dây nào rung nhiều lần hơn trong một giây?",
 "Em thử vỗ tay nhẹ, rồi vỗ mạnh. Lần nào to hơn?",
 "Nhớ lúc em nghe lại hai nốt đàn. Máy đã lưu hai nốt bằng số.",
 "Khi em chơi, số nào cần được giữ lại?",
 "Giơ 2 ngón tay. Giơ thêm 1 ngón rồi đếm nhé!",
 "Màn hình tối. Máy đã bật chưa?",
 "Hãy đếm xem có mấy màn hình đang sáng.",
 "Giơ lần lượt từng ngón tay. Mỗi lần giơ thêm một ngón, đủ ba lần.",
 "Món nào có dây vừa với cổ tay em?",
 "Đếm từ 0 đến 7. Mỗi số là một hàng.",
 "Khi vẽ tim, em dò từ số ở trên xuống số ở bên trái.",
 "Chim sống và bay ở đâu?",
 "Em vừa bấm Lắc. Rô-bốt có đi thêm một bước không?",
 "Rô-bốt đã đi 2 bước. Đi thêm 1 bước thì được mấy bước?",
 "Em nói gì khi vừa gặp một người bạn?",
 "Mèo ảo xuất hiện nhưng phòng thật vẫn còn. Nhớ nút em dùng để thêm bạn ma nhé!",
 "Đọc từ một đến ba. Số nào em vừa đọc?",
 "Trong sở thú, cả cây cối và các bạn thú đều do máy tính tạo ra.",
 "Lời chào xuất hiện ngay khi em làm gì?"
];
