/* =========================================================
 * divisible-checker - i18n (vi/en/ja)
 * Từ điển mặc định được nhúng trực tiếp (không cần lang.json)
 * ========================================================= */

/* ---------- TỪ ĐIỂN MẶC ĐỊNH (thay cho lang.json) ---------- */
const DEFAULT_TRANSLATIONS = {
  vi: {
    page_title: "Kiểm tra dấu hiệu chia hết",
    heading: "Kiểm tra dấu hiệu chia hết",
    lang_label: "Ngôn ngữ",
    button_home: "Về trang chủ",
    placeholder_number: "Nhập số nguyên",
    select_divisor_placeholder: "Chọn số chia",
    button_check: "OK",
    table_heading: "Bảng dấu hiệu chia hết",
    table_headers: ["Ước số", "Điều kiện chia hết", "Số được ví dụ", "Xét ví dụ"],
    error_invalid: "Vui lòng nhập một số nguyên hợp lệ.",
    result_header: "Kiểm tra số {number} chia hết cho {divisor}:\n\n",
    verdict_yes: "chia hết",
    verdict_no: "không chia hết",
    verdict_yes_by: "chia hết cho {div}",
    verdict_no_by: "không chia hết cho {div}",
    parity_even: "chẵn",
    parity_odd: "lẻ",
    results: {
      case1: "Bất kỳ số nào cũng chia hết cho 1.",
      case2: "Chữ số tận cùng là {lastDigit} ({parity}), nên {verdictBy2}.",
      case3: "Tổng các chữ số: {sum}, {verdictBy3}.",
      case4: "Hai chữ số cuối: {lastTwo}, {verdictBy4}.",
      case5: "Chữ số tận cùng là {lastDigit}, nên {verdictBy5}.",
      case6: "Số {number} có chữ số tận cùng {parity} và tổng các chữ số {verdictBy3}, nên {verdictBy6}.",
      case7: "Phần còn lại: {rem}, chữ số tận cùng: {lastDigit}. 5 × {lastDigit} + {rem} = {sum}, nên {verdictBy7}.",
      case8: "Ba chữ số cuối: {lastThree}, {verdictBy8}.",
      case9: "Tổng các chữ số: {sum}, {verdictBy9}.",
      case10: "Chữ số tận cùng là {lastDigit}, nên {verdictBy10}.",
      case11: "Tổng xen kẽ đan dấu: {altSum}, {verdictBy11}.",
      case12: "Số {number} {verdictBy3} và {verdictBy4}, nên {verdictBy12}.",
      case13: "Phần còn lại: {rem}, chữ số tận cùng: {lastDigit}. 4 × {lastDigit} + {rem} = {sum}, nên {verdictBy13}.",
      case14: "Số {number} {verdictBy2} và {verdictBy7}, nên {verdictBy14}.",
      case15: "Số {number} {verdictBy3} và {verdictBy5}, nên {verdictBy15}.",
      case16: "Bốn chữ số cuối: {lastFour}, {verdictBy16}.",
      case17: "Phần còn lại: {rem}, chữ số tận cùng: {lastDigit}. {rem} - 5 × {lastDigit} = {diff}, nên {verdictBy17}.",
      case18: "Số {number} {verdictBy2} và {verdictBy9}, nên {verdictBy18}.",
      case19: "Phần còn lại: {rem}, chữ số tận cùng: {lastDigit}. {rem} + 2 × {lastDigit} = {sum}, nên {verdictBy19}.",
      case20: "Số {number} {verdictBy10} và chữ số hàng chục là số {parity}, nên {verdictBy20}.",
      case21: "Số {number} {verdictBy3} và {verdictBy7}, nên {verdictBy21}.",
      case22: "Số {number} {verdictBy2} và {verdictBy11}, nên {verdictBy22}.",
      case23: "Phần còn lại: {rem}, chữ số tận cùng: {lastDigit}. {rem} + 7 × {lastDigit} = {sum}, nên {verdictBy23}.",
      case24: "Số {number} {verdictBy3} và {verdictBy8}, nên {verdictBy24}.",
      case25: "Hai chữ số cuối: {lastTwo}, {verdictBy25}.",
      case26: "Số {number} {verdictBy2} và {verdictBy13}, nên {verdictBy26}.",
      case27: "Tổng các nhóm ba chữ số từ phải qua trái: {sum}, {verdictBy27}.",
      case28: "Số {number} {verdictBy4} và {verdictBy7}, nên {verdictBy28}.",
      case29: "Phần còn lại: {rem}, chữ số tận cùng: {lastDigit}. {rem} + 3 × {lastDigit} = {sum}, nên {verdictBy29}.",
      case30: "Số {number} {verdictBy3} và {verdictBy10}, nên {verdictBy30}."
    },
    divisibility_table: [
      ["1", "Bất kỳ số nào", "2", "chia hết cho 1."],
      ["2", "Chữ số tận cùng (hàng đơn vị) là chẵn (0, 2, 4, 6, hay 8).", "1294", "chữ số 4 chẵn nên chia hết cho 2."],
      ["3", "Cộng các chữ số của số cần kiểm tra. Tổng phải chia hết cho 3.", "405.636", "405 → 4 + 0 + 5 = 9 và 636 → 6 + 3 + 6 = 15, cả hai đều chia hết cho 3."],
      ["4", "Hai chữ số cuối cùng tạo thành một số chia hết cho 4.", "40.832", "có 32 chia hết cho 4."],
      ["5", "Chữ số tận cùng là 0 hoặc 5.", "495", "chữ số tận cùng là 5."],
      ["6", "Số chia hết cho cả 2 và 3 thì chia hết cho 6.", "1458", "có 1 + 4 + 5 + 8 = 18, chia hết cho 3 và chữ số tận cùng chẵn, nên chia hết cho 6."],
      ["7", "Lấy 5 nhân chữ số tận cùng rồi cộng vào phần còn lại, được số chia hết cho 7.", "483", "có 48 + (3 × 5) = 63 = 7 × 9."],
      ["8", "Ba chữ số sau cùng tạo thành số chia hết cho 8.", "34.152", "chỉ cần xét 152 = 19 × 8."],
      ["9", "Tính tổng các chữ số, được kết quả chia hết cho 9.", "2880", "có 2 + 8 + 8 + 0 = 18, và 1 + 8 = 9."],
      ["10", "Chữ số hàng đơn vị là 0.", "130", "chữ số hàng đơn vị là 0."],
      ["11", "Lập tổng xen kẽ đan dấu giữa các chữ số, được kết quả chia hết cho 11.", "918.082", "có 9 − 1 + 8 − 0 + 8 − 2 = 22 = 2 × 11."],
      ["12", "Số đó chia hết cho cả 3 và 4.", "324", "chia hết cho cả 3 và 4."],
      ["13", "Cộng thêm 4 lần chữ số hàng đơn vị vào phần còn lại, kết quả chia hết cho 13.", "637", "63 + 7 × 4 = 91, 9 + 1 × 4 = 13."],
      ["14", "Số đó chia hết cho cả 2 và 7.", "224", "chia hết cho cả 2 và 7."],
      ["15", "Số đó chia hết cho cả 3 và 5.", "390", "chia hết cho cả 3 và 5."],
      ["16", "Bốn chữ số tận cùng phải chia hết cho 16.", "157.648", "7.648 = 478 × 16."],
      ["17", "Trừ 5 lần chữ số tận cùng vào phần còn lại, được số chia hết cho 17.", "221", "22 − 1 × 5 = 17."],
      ["18", "Số đó chia hết cho cả 2 và 9.", "342", "chia hết cho cả 2 và 9."],
      ["19", "Cộng thêm hai lần chữ số tận cùng vào phần còn lại.", "437", "43 + 7 × 2 = 57."],
      ["20", "Số đó chia hết cho 10, và chữ số hàng chục là chẵn.", "360", "chia hết cho 10, và 6 là chẵn."],
      ["21", "Số đó chia hết cho cả 3 và 7.", "231", "chia hết cho cả 3 và 7."],
      ["22", "Số đó chia hết cho cả 2 và 11.", "352", "chia hết cho cả 2 và 11."],
      ["23", "Cộng 7 lần chữ số cuối vào phần còn lại.", "3128", "312 + 8 × 7 = 368: 36 + 8 × 7 = 92."],
      ["24", "Số đó chia hết cho cả 3 và 8.", "552", "chia hết cho cả 3 và 8."],
      ["25", "Xét số tạo bởi hai chữ số cuối.", "134.250", "50 chia hết cho 25."],
      ["26", "Số đó chia hết cho cả 2 và 13.", "156", "chia hết cho cả 2 và 13."],
      ["27", "Tính tổng từng nhóm ba chữ số từ phải qua trái.", "2.644.272", "2 + 644 + 272 = 918 = 34 × 27."],
      ["28", "Số đó chia hết cho cả 4 và 7.", "140", "chia hết cho cả 4 và 7."],
      ["29", "Cộng thêm ba lần chữ số cuối cùng vào phần còn lại.", "348", "34 + 8 × 3 = 58."],
      ["30", "Số đó chia hết cho cả 3 và 10.", "270", "chia hết cho cả 3 và 10."]
    ]
  },
  en: {
    page_title: "Divisibility Rules Checker",
    heading: "Divisibility Rules Checker",
    lang_label: "Language",
    button_home: "Back to Home",
    placeholder_number: "Enter an integer",
    select_divisor_placeholder: "Select divisor",
    button_check: "OK",
    table_heading: "Divisibility Rules Table",
    table_headers: ["Divisor", "Divisibility condition", "Example number", "Example check"],
    error_invalid: "Please enter a valid integer.",
    result_header: "Check if {number} is divisible by {divisor}:\n\n",
    verdict_yes: "is divisible",
    verdict_no: "is not divisible",
    verdict_yes_by: "is divisible by {div}",
    verdict_no_by: "is not divisible by {div}",
    parity_even: "even",
    parity_odd: "odd",
    results: {
      case1: "Any number is divisible by 1.",
      case2: "Last digit is {lastDigit} ({parity}), so the number {verdictBy2}.",
      case3: "Sum of digits: {sum}, the number {verdictBy3}.",
      case4: "Last two digits: {lastTwo}, the number {verdictBy4}.",
      case5: "Last digit is {lastDigit}, so the number {verdictBy5}.",
      case6: "Number {number} has an {parity} last digit and its digit sum {verdictBy3}, so the number {verdictBy6}.",
      case7: "Remaining part: {rem}, last digit: {lastDigit}. 5 × {lastDigit} + {rem} = {sum}, so the number {verdictBy7}.",
      case8: "Last three digits: {lastThree}, the number {verdictBy8}.",
      case9: "Sum of digits: {sum}, the number {verdictBy9}.",
      case10: "Last digit is {lastDigit}, so the number {verdictBy10}.",
      case11: "Alternating signed sum: {altSum}, the number {verdictBy11}.",
      case12: "Number {number} {verdictBy3} and {verdictBy4}, so the number {verdictBy12}.",
      case13: "Remaining part: {rem}, last digit: {lastDigit}. 4 × {lastDigit} + {rem} = {sum}, so the number {verdictBy13}.",
      case14: "Number {number} {verdictBy2} and {verdictBy7}, so the number {verdictBy14}.",
      case15: "Number {number} {verdictBy3} and {verdictBy5}, so the number {verdictBy15}.",
      case16: "Last four digits: {lastFour}, the number {verdictBy16}.",
      case17: "Remaining part: {rem}, last digit: {lastDigit}. {rem} - 5 × {lastDigit} = {diff}, so the number {verdictBy17}.",
      case18: "Number {number} {verdictBy2} and {verdictBy9}, so the number {verdictBy18}.",
      case19: "Remaining part: {rem}, last digit: {lastDigit}. {rem} + 2 × {lastDigit} = {sum}, so the number {verdictBy19}.",
      case20: "Number {number} {verdictBy10} and the tens digit is {parity}, so the number {verdictBy20}.",
      case21: "Number {number} {verdictBy3} and {verdictBy7}, so the number {verdictBy21}.",
      case22: "Number {number} {verdictBy2} and {verdictBy11}, so the number {verdictBy22}.",
      case23: "Remaining part: {rem}, last digit: {lastDigit}. {rem} + 7 × {lastDigit} = {sum}, so the number {verdictBy23}.",
      case24: "Number {number} {verdictBy3} and {verdictBy8}, so the number {verdictBy24}.",
      case25: "Last two digits: {lastTwo}, the number {verdictBy25}.",
      case26: "Number {number} {verdictBy2} and {verdictBy13}, so the number {verdictBy26}.",
      case27: "Sum of three-digit groups from right to left: {sum}, the number {verdictBy27}.",
      case28: "Number {number} {verdictBy4} and {verdictBy7}, so the number {verdictBy28}.",
      case29: "Remaining part: {rem}, last digit: {lastDigit}. {rem} + 3 × {lastDigit} = {sum}, so the number {verdictBy29}.",
      case30: "Number {number} {verdictBy3} and {verdictBy10}, so the number {verdictBy30}."
    },
    divisibility_table: [
      ["1", "Any number", "2", "is divisible by 1."],
      ["2", "The last digit is even (0, 2, 4, 6, or 8).", "1294", "digit 4 is even, so divisible by 2."],
      ["3", "Add all digits; the sum must be divisible by 3.", "405.636", "405 → 4 + 0 + 5 = 9 and 636 → 6 + 3 + 6 = 15, both divisible by 3."],
      ["4", "The last two digits form a number divisible by 4.", "40.832", "32 is divisible by 4."],
      ["5", "The last digit is 0 or 5.", "495", "last digit is 5."],
      ["6", "The number is divisible by both 2 and 3.", "1458", "1 + 4 + 5 + 8 = 18 (divisible by 3) and last digit is even, so divisible by 6."],
      ["7", "Multiply the last digit by 5 and add to the rest; the result must be divisible by 7.", "483", "48 + (3 × 5) = 63 = 7 × 9."],
      ["8", "The last three digits form a number divisible by 8.", "34.152", "check 152 = 19 × 8."],
      ["9", "The sum of the digits must be divisible by 9.", "2880", "2 + 8 + 8 + 0 = 18, and 1 + 8 = 9."],
      ["10", "The units digit is 0.", "130", "units digit is 0."],
      ["11", "The alternating signed sum of the digits is divisible by 11.", "918.082", "9 − 1 + 8 − 0 + 8 − 2 = 22 = 2 × 11."],
      ["12", "The number is divisible by both 3 and 4.", "324", "divisible by both 3 and 4."],
      ["13", "Add four times the last digit to the rest; the result must be divisible by 13.", "637", "63 + 7 × 4 = 91, 9 + 1 × 4 = 13."],
      ["14", "The number is divisible by both 2 and 7.", "224", "divisible by both 2 and 7."],
      ["15", "The number is divisible by both 3 and 5.", "390", "divisible by both 3 and 5."],
      ["16", "The last four digits must be divisible by 16.", "157.648", "7.648 = 478 × 16."],
      ["17", "Subtract five times the last digit from the rest; the result must be divisible by 17.", "221", "22 − 1 × 5 = 17."],
      ["18", "The number is divisible by both 2 and 9.", "342", "divisible by both 2 and 9."],
      ["19", "Add twice the last digit to the rest.", "437", "43 + 7 × 2 = 57."],
      ["20", "The number is divisible by 10 and the tens digit is even.", "360", "divisible by 10, and 6 is even."],
      ["21", "The number is divisible by both 3 and 7.", "231", "divisible by both 3 and 7."],
      ["22", "The number is divisible by both 2 and 11.", "352", "divisible by both 2 and 11."],
      ["23", "Add seven times the last digit to the rest.", "3128", "312 + 8 × 7 = 368: 36 + 8 × 7 = 92."],
      ["24", "The number is divisible by both 3 and 8.", "552", "divisible by both 3 and 8."],
      ["25", "Check the number formed by the last two digits.", "134.250", "50 is divisible by 25."],
      ["26", "The number is divisible by both 2 and 13.", "156", "divisible by both 2 and 13."],
      ["27", "Sum the three-digit groups from right to left.", "2.644.272", "2 + 644 + 272 = 918 = 34 × 27."],
      ["28", "The number is divisible by both 4 and 7.", "140", "divisible by both 4 and 7."],
      ["29", "Add three times the last digit to the rest.", "348", "34 + 8 × 3 = 58."],
      ["30", "The number is divisible by both 3 and 10.", "270", "divisible by both 3 and 10."]
    ]
  },
  ja: {
    page_title: "割り切れるかの判定",
    heading: "割り切れるかの判定",
    lang_label: "言語",
    button_home: "ホームに戻る",
    placeholder_number: "整数を入力",
    select_divisor_placeholder: "除数を選択",
    button_check: "OK",
    table_heading: "割り切れるかの判定表",
    table_headers: ["除数", "条件", "例の数", "例での確認"],
    error_invalid: "有効な整数を入力してください。",
    result_header: "数{number}が{divisor}で割り切れるかを確認:\n\n",
    verdict_yes: "割り切れる",
    verdict_no: "割り切れない",
    verdict_yes_by: "{div}で割り切れる",
    verdict_no_by: "{div}で割り切れない",
    parity_even: "偶数",
    parity_odd: "奇数",
    results: {
      case1: "すべての数は1で割り切れる。",
      case2: "末尾の数字は{lastDigit}（{parity}）、したがって{verdictBy2}。",
      case3: "各桁の合計: {sum}、{verdictBy3}。",
      case4: "末尾2桁: {lastTwo}、{verdictBy4}。",
      case5: "末尾の数字は{lastDigit}、したがって{verdictBy5}。",
      case6: "数{number}は末尾の数字が{parity}で、各桁の合計は{verdictBy3}、したがって{verdictBy6}。",
      case7: "残りの部分: {rem}、末尾の数字: {lastDigit}。5 × {lastDigit} + {rem} = {sum}、したがって{verdictBy7}。",
      case8: "末尾3桁: {lastThree}、{verdictBy8}。",
      case9: "各桁の合計: {sum}、{verdictBy9}。",
      case10: "末尾の数字は{lastDigit}、したがって{verdictBy10}。",
      case11: "交互符号和: {altSum}、{verdictBy11}。",
      case12: "数{number}は{verdictBy3}、かつ{verdictBy4}、したがって{verdictBy12}。",
      case13: "残りの部分: {rem}、末尾の数字: {lastDigit}。4 × {lastDigit} + {rem} = {sum}、したがって{verdictBy13}。",
      case14: "数{number}は{verdictBy2}、かつ{verdictBy7}、したがって{verdictBy14}。",
      case15: "数{number}は{verdictBy3}、かつ{verdictBy5}、したがって{verdictBy15}。",
      case16: "末尾4桁: {lastFour}、{verdictBy16}。",
      case17: "残りの部分: {rem}、末尾の数字: {lastDigit}。{rem} - 5 × {lastDigit} = {diff}、したがって{verdictBy17}。",
      case18: "数{number}は{verdictBy2}、かつ{verdictBy9}、したがって{verdictBy18}。",
      case19: "残りの部分: {rem}、末尾の数字: {lastDigit}。{rem} + 2 × {lastDigit} = {sum}、したがって{verdictBy19}。",
      case20: "数{number}は{verdictBy10}、十の位は{parity}、したがって{verdictBy20}。",
      case21: "数{number}は{verdictBy3}、かつ{verdictBy7}、したがって{verdictBy21}。",
      case22: "数{number}は{verdictBy2}、かつ{verdictBy11}、したがって{verdictBy22}。",
      case23: "残りの部分: {rem}、末尾の数字: {lastDigit}。{rem} + 7 × {lastDigit} = {sum}、したがって{verdictBy23}。",
      case24: "数{number}は{verdictBy3}、かつ{verdictBy8}、したがって{verdictBy24}。",
      case25: "末尾2桁: {lastTwo}、{verdictBy25}。",
      case26: "数{number}は{verdictBy2}、かつ{verdictBy13}、したがって{verdictBy26}。",
      case27: "右から3桁ずつの合計: {sum}、{verdictBy27}。",
      case28: "数{number}は{verdictBy4}、かつ{verdictBy7}、したがって{verdictBy28}。",
      case29: "残りの部分: {rem}、末尾の数字: {lastDigit}。{rem} + 3 × {lastDigit} = {sum}、したがって{verdictBy29}。",
      case30: "数{number}は{verdictBy3}、かつ{verdictBy10}、したがって{verdictBy30}。"
    },
    divisibility_table: [
      ["1", "すべての数", "2", "1で割り切れる。"],
      ["2", "末尾の数字が偶数（0, 2, 4, 6, 8）。", "1294", "末尾が4で偶数なので2で割り切れる。"],
      ["3", "各桁の合計が3で割り切れる。", "405.636", "405 → 4+0+5=9、636 → 6+3+6=15、どちらも3で割り切れる。"],
      ["4", "末尾2桁が4で割り切れる。", "40.832", "32は4で割り切れる。"],
      ["5", "末尾の数字が0または5。", "495", "末尾が5。"],
      ["6", "2と3の両方で割り切れる。", "1458", "1+4+5+8=18で3で割り切れ、末尾も偶数なので6で割り切れる。"],
      ["7", "末尾の数字を5倍して残りに加えた数が7で割り切れる。", "483", "48 + (3×5) = 63 = 7×9。"],
      ["8", "末尾3桁が8で割り切れる。", "34.152", "152 = 19×8 を確認。"],
      ["9", "各桁の合計が9で割り切れる。", "2880", "2+8+8+0=18、1+8=9。"],
      ["10", "一の位が0。", "130", "一の位が0。"],
      ["11", "各桁を交互に加減した合計が11で割り切れる。", "918.082", "9−1+8−0+8−2=22=2×11。"],
      ["12", "3と4の両方で割り切れる。", "324", "3と4の両方で割り切れる。"],
      ["13", "末尾の数字を4倍して残りに加えた数が13で割り切れる。", "637", "63 + 7×4 = 91、9 + 1×4 = 13。"],
      ["14", "2と7の両方で割り切れる。", "224", "2と7の両方で割り切れる。"],
      ["15", "3と5の両方で割り切れる。", "390", "3と5の両方で割り切れる。"],
      ["16", "末尾4桁が16で割り切れる。", "157.648", "7.648 = 478×16。"],
      ["17", "末尾の数字を5倍して残りから引いた数が17で割り切れる。", "221", "22 − 1×5 = 17。"],
      ["18", "2と9の両方で割り切れる。", "342", "2と9の両方で割り切れる。"],
      ["19", "末尾の数字を2倍して残りに加える。", "437", "43 + 7×2 = 57。"],
      ["20", "10で割り切れ、十の位が偶数。", "360", "10で割り切れ、6は偶数。"],
      ["21", "3と7の両方で割り切れる。", "231", "3と7の両方で割り切れる。"],
      ["22", "2と11の両方で割り切れる。", "352", "2と11の両方で割り切れる。"],
      ["23", "末尾の数字を7倍して残りに加える。", "3128", "312 + 8×7 = 368：36 + 8×7 = 92。"],
      ["24", "3と8の両方で割り切れる。", "552", "3と8の両方で割り切れる。"],
      ["25", "末尾2桁で作られる数を確認。", "134.250", "50は25で割り切れる。"],
      ["26", "2と13の両方で割り切れる。", "156", "2と13の両方で割り切れる。"],
      ["27", "右から3桁ずつのグループに分けて合計する。", "2.644.272", "2 + 644 + 272 = 918 = 34×27。"],
      ["28", "4と7の両方で割り切れる。", "140", "4と7の両方で割り切れる。"],
      ["29", "末尾の数字を3倍して残りに加える。", "348", "34 + 8×3 = 58。"],
      ["30", "3と10の両方で割り切れる。", "270", "3と10の両方で割り切れる。"]
    ]
  }
};

/* ---------- STATE ---------- */
let translations = {};
let currentLang = localStorage.getItem('lang') || 'vi';
let lastResult = null;   // { number, divisor } — để re-render khi đổi ngôn ngữ

/* ====================== i18n ====================== */

function t(key, params = {}) {
    if (!translations[currentLang]) return key;
    const parts = key.split('.');
    let val = translations[currentLang];
    for (const p of parts) { if (val == null) return key; val = val[p]; }
    if (val == null || typeof val !== 'string') return key;
    return val.replace(/\{(\w+)\}/g, (_, k) => (params[k] != null ? params[k] : `{${k}}`));
}

function loadLang() {
    translations = JSON.parse(JSON.stringify(DEFAULT_TRANSLATIONS));
    if (!translations[currentLang]) currentLang = 'vi';
}

/* Helpers cho verdict / parity */
function verdict(cond) { return cond ? t('verdict_yes') : t('verdict_no'); }
function verdictBy(cond, div) { return t(cond ? 'verdict_yes_by' : 'verdict_no_by', { div }); }
function parity(cond) { return cond ? t('parity_even') : t('parity_odd'); }
function sumDigits(n) { return String(Math.abs(n)).split('').reduce((s, d) => s + parseInt(d), 0); }

/* ====================== LOGIC: 30 cases ====================== */

function computeResult(number, divisor) {
    const lines = [];
    let isDivisible = false;
    const n = Math.abs(number);

    switch (divisor) {
        case 1:
            isDivisible = true;
            lines.push(t('results.case1'));
            break;
        case 2: {
            isDivisible = number % 2 === 0;
            lines.push(t('results.case2', {
                lastDigit: n % 10, parity: parity(isDivisible), verdictBy2: verdictBy(isDivisible, 2)
            }));
            break;
        }
        case 3: {
            const sum = sumDigits(number);
            isDivisible = sum % 3 === 0;
            lines.push(t('results.case3', { sum, verdictBy3: verdictBy(isDivisible, 3) }));
            break;
        }
        case 4: {
            const lastTwo = n % 100;
            isDivisible = lastTwo % 4 === 0;
            lines.push(t('results.case4', { lastTwo, verdictBy4: verdictBy(isDivisible, 4) }));
            break;
        }
        case 5: {
            const lastDigit = n % 10;
            isDivisible = lastDigit === 0 || lastDigit === 5;
            lines.push(t('results.case5', { lastDigit, verdictBy5: verdictBy(isDivisible, 5) }));
            break;
        }
        case 6: {
            const even = number % 2 === 0;
            const sum = sumDigits(number);
            const divBy3 = sum % 3 === 0;
            isDivisible = even && divBy3;
            lines.push(t('results.case6', {
                number, parity: parity(even),
                verdictBy3: verdictBy(divBy3, 3), verdictBy6: verdictBy(isDivisible, 6)
            }));
            break;
        }
        case 7: {
            const lastDigit = n % 10;
            const rem = Math.floor(n / 10);
            const sum = rem + 5 * lastDigit;
            isDivisible = number % 7 === 0;
            lines.push(t('results.case7', { rem, lastDigit, sum, verdictBy7: verdictBy(isDivisible, 7) }));
            break;
        }
        case 8: {
            const lastThree = n % 1000;
            isDivisible = lastThree % 8 === 0;
            lines.push(t('results.case8', { lastThree, verdictBy8: verdictBy(isDivisible, 8) }));
            break;
        }
        case 9: {
            const sum = sumDigits(number);
            isDivisible = sum % 9 === 0;
            lines.push(t('results.case9', { sum, verdictBy9: verdictBy(isDivisible, 9) }));
            break;
        }
        case 10: {
            const lastDigit = n % 10;
            isDivisible = lastDigit === 0;
            lines.push(t('results.case10', { lastDigit, verdictBy10: verdictBy(isDivisible, 10) }));
            break;
        }
        case 11: {
            const digits = String(n).split('').map(Number);
            let altSum = 0;
            digits.forEach((d, i) => altSum += (i % 2 === 0 ? 1 : -1) * d);
            isDivisible = altSum % 11 === 0;
            lines.push(t('results.case11', { altSum, verdictBy11: verdictBy(isDivisible, 11) }));
            break;
        }
        case 12: {
            const sum = sumDigits(number);
            const divBy3 = sum % 3 === 0;
            const divBy4 = (n % 100) % 4 === 0;
            isDivisible = divBy3 && divBy4;
            lines.push(t('results.case12', {
                number, verdictBy3: verdictBy(divBy3, 3), verdictBy4: verdictBy(divBy4, 4),
                verdictBy12: verdictBy(isDivisible, 12)
            }));
            break;
        }
        case 13: {
            const lastDigit = n % 10;
            const rem = Math.floor(n / 10);
            const sum = rem + 4 * lastDigit;
            isDivisible = number % 13 === 0;
            lines.push(t('results.case13', { rem, lastDigit, sum, verdictBy13: verdictBy(isDivisible, 13) }));
            break;
        }
        case 14: {
            const d2 = number % 2 === 0;
            const d7 = number % 7 === 0;
            isDivisible = d2 && d7;
            lines.push(t('results.case14', {
                number, verdictBy2: verdictBy(d2, 2), verdictBy7: verdictBy(d7, 7),
                verdictBy14: verdictBy(isDivisible, 14)
            }));
            break;
        }
        case 15: {
            const d3 = sumDigits(number) % 3 === 0;
            const last = n % 10;
            const d5 = last === 0 || last === 5;
            isDivisible = d3 && d5;
            lines.push(t('results.case15', {
                number, verdictBy3: verdictBy(d3, 3), verdictBy5: verdictBy(d5, 5),
                verdictBy15: verdictBy(isDivisible, 15)
            }));
            break;
        }
        case 16: {
            const lastFour = n % 10000;
            isDivisible = lastFour % 16 === 0;
            lines.push(t('results.case16', { lastFour, verdictBy16: verdictBy(isDivisible, 16) }));
            break;
        }
        case 17: {
            const lastDigit = n % 10;
            const rem = Math.floor(n / 10);
            const diff = rem - 5 * lastDigit;
            isDivisible = number % 17 === 0;
            lines.push(t('results.case17', { rem, lastDigit, diff, verdictBy17: verdictBy(isDivisible, 17) }));
            break;
        }
        case 18: {
            const d2 = number % 2 === 0;
            const d9 = sumDigits(number) % 9 === 0;
            isDivisible = d2 && d9;
            lines.push(t('results.case18', {
                number, verdictBy2: verdictBy(d2, 2), verdictBy9: verdictBy(d9, 9),
                verdictBy18: verdictBy(isDivisible, 18)
            }));
            break;
        }
        case 19: {
            const lastDigit = n % 10;
            const rem = Math.floor(n / 10);
            const sum = rem + 2 * lastDigit;
            isDivisible = number % 19 === 0;
            lines.push(t('results.case19', { rem, lastDigit, sum, verdictBy19: verdictBy(isDivisible, 19) }));
            break;
        }
        case 20: {
            const d10 = n % 10 === 0;
            const tensEven = Math.floor(n / 10) % 10 % 2 === 0;
            isDivisible = d10 && tensEven;
            lines.push(t('results.case20', {
                number, verdictBy10: verdictBy(d10, 10), parity: parity(tensEven),
                verdictBy20: verdictBy(isDivisible, 20)
            }));
            break;
        }
        case 21: {
            const d3 = sumDigits(number) % 3 === 0;
            const d7 = number % 7 === 0;
            isDivisible = d3 && d7;
            lines.push(t('results.case21', {
                number, verdictBy3: verdictBy(d3, 3), verdictBy7: verdictBy(d7, 7),
                verdictBy21: verdictBy(isDivisible, 21)
            }));
            break;
        }
        case 22: {
            const d2 = number % 2 === 0;
            const digits = String(n).split('').map(Number);
            let alt = 0;
            digits.forEach((d, i) => alt += (i % 2 === 0 ? 1 : -1) * d);
            const d11 = alt % 11 === 0;
            isDivisible = d2 && d11;
            lines.push(t('results.case22', {
                number, verdictBy2: verdictBy(d2, 2), verdictBy11: verdictBy(d11, 11),
                verdictBy22: verdictBy(isDivisible, 22)
            }));
            break;
        }
        case 23: {
            const lastDigit = n % 10;
            const rem = Math.floor(n / 10);
            const sum = rem + 7 * lastDigit;
            isDivisible = number % 23 === 0;
            lines.push(t('results.case23', { rem, lastDigit, sum, verdictBy23: verdictBy(isDivisible, 23) }));
            break;
        }
        case 24: {
            const d3 = sumDigits(number) % 3 === 0;
            const d8 = (n % 1000) % 8 === 0;
            isDivisible = d3 && d8;
            lines.push(t('results.case24', {
                number, verdictBy3: verdictBy(d3, 3), verdictBy8: verdictBy(d8, 8),
                verdictBy24: verdictBy(isDivisible, 24)
            }));
            break;
        }
        case 25: {
            const lastTwo = n % 100;
            isDivisible = lastTwo % 25 === 0;
            lines.push(t('results.case25', { lastTwo, verdictBy25: verdictBy(isDivisible, 25) }));
            break;
        }
        case 26: {
            const d2 = number % 2 === 0;
            const d13 = number % 13 === 0;
            isDivisible = d2 && d13;
            lines.push(t('results.case26', {
                number, verdictBy2: verdictBy(d2, 2), verdictBy13: verdictBy(d13, 13),
                verdictBy26: verdictBy(isDivisible, 26)
            }));
            break;
        }
        case 27: {
            const rev = String(n).split('').reverse().join('');
            let sum = 0;
            for (let i = 0; i < rev.length; i += 3) {
                sum += parseInt(rev.slice(i, i + 3).split('').reverse().join('') || '0');
            }
            isDivisible = sum % 27 === 0;
            lines.push(t('results.case27', { sum, verdictBy27: verdictBy(isDivisible, 27) }));
            break;
        }
        case 28: {
            const d4 = (n % 100) % 4 === 0;
            const d7 = number % 7 === 0;
            isDivisible = d4 && d7;
            lines.push(t('results.case28', {
                number, verdictBy4: verdictBy(d4, 4), verdictBy7: verdictBy(d7, 7),
                verdictBy28: verdictBy(isDivisible, 28)
            }));
            break;
        }
        case 29: {
            const lastDigit = n % 10;
            const rem = Math.floor(n / 10);
            const sum = rem + 3 * lastDigit;
            isDivisible = number % 29 === 0;
            lines.push(t('results.case29', { rem, lastDigit, sum, verdictBy29: verdictBy(isDivisible, 29) }));
            break;
        }
        case 30: {
            const d3 = sumDigits(number) % 3 === 0;
            const d10 = n % 10 === 0;
            isDivisible = d3 && d10;
            lines.push(t('results.case30', {
                number, verdictBy3: verdictBy(d3, 3), verdictBy10: verdictBy(d10, 10),
                verdictBy30: verdictBy(isDivisible, 30)
            }));
            break;
        }
    }

    return lines;
}

function renderResult(number, divisor, lines) {
    const header = t('result_header', { number, divisor });
    document.getElementById('resultArea').value = header + lines.join('\n\n');
}

/* ====================== TABLE RENDER ====================== */

function renderTable() {
    const head = document.getElementById('tableHead');
    const body = document.getElementById('tableBody');
    head.innerHTML = '';
    body.innerHTML = '';

    const headers = (translations[currentLang] && translations[currentLang].table_headers) || [];
    headers.forEach(h => {
        const th = document.createElement('th');
        th.textContent = h;
        head.appendChild(th);
    });

    const rows = (translations[currentLang] && translations[currentLang].divisibility_table) || [];
    rows.forEach(r => {
        const tr = document.createElement('tr');
        r.forEach((cell, idx) => {
            const td = document.createElement('td');
            td.textContent = cell;
            if (idx === 0) td.className = 'col-divisor';
            if (idx === 2) td.className = 'col-example';
            tr.appendChild(td);
        });
        body.appendChild(tr);
    });
}

/* ====================== APPLY LANGUAGE ====================== */

function applyLanguage(lang) {
    if (!translations[lang]) lang = 'vi';
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;

    document.title = t('page_title');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    const sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;

    renderTable();

    // Re-render kết quả cũ (nếu có) bằng ngôn ngữ mới
    if (lastResult) {
        const lines = computeResult(lastResult.number, lastResult.divisor);
        renderResult(lastResult.number, lastResult.divisor, lines);
    }
}

/* ====================== CHECK ====================== */

function checkDivisibility() {
    const number = parseInt(document.getElementById('numberInput').value, 10);
    const divisor = parseInt(document.getElementById('divisorSelect').value, 10);
    const resultArea = document.getElementById('resultArea');

    if (!Number.isFinite(number)) {
        resultArea.value = t('error_invalid');
        lastResult = null;
        return;
    }

    const lines = computeResult(number, divisor);
    lastResult = { number, divisor };
    renderResult(number, divisor, lines);
}

/* ====================== INIT ====================== */

function init() {
    loadLang(); // đồng bộ

    const numberInput = document.getElementById('numberInput');
    const checkBtn = document.getElementById('checkBtn');

    checkBtn.addEventListener('click', checkDivisibility);

    // Enter trong ô input cũng kiểm tra
    numberInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); checkDivisibility(); }
    });

    document.getElementById('langSelect')
        .addEventListener('change', e => applyLanguage(e.target.value));

    applyLanguage(currentLang);
}

init();