/* Payment-page translations only. Loaded by pay.html, not by the homepage.
 * Payee name and FPS ID are not stored here; they appear only in pay.html.
 */
(function (global) {
  'use strict';
  var extra = {
    "zh-Hant": {
      "pay.meta.title": "付款 — Stayledger 租務記錄套件",
      "pay.meta.description": "以轉數快（FPS）支付 HK$48，購買 Stayledger 租務記錄套件。",
      "pay.back": "返回產品頁",
      "pay.title": "如何付款（轉數快 FPS）",
      "pay.lead": "請以轉數快（FPS）支付 HK$48。",
      "pay.amountLabel": "應付金額",
      "pay.payeeNameLabel": "收款姓名",
      "pay.payeeNote": "銀行／電子錢包 App 轉數快確認畫面顯示嘅收款人英文姓名，通常都會用星號遮蓋部分字母（例如 L**** H** T*, J*****）。上面嘅「x」代表被遮蓋嘅字母。請核對開頭字母同每部分長度；如果唔肯定，可以先用 WhatsApp +852 6272 3739 或電郵查詢，確認後先付款。",
      "pay.fpsLabel": "FPS 識別碼",
      "pay.remarkLead": "付款時請在轉數快備註或隨後電郵中留下：",
      "pay.remark1": "你的電郵地址（用作接收檔案）",
      "pay.remark2": "簡單註明「Stayledger 租務記錄套件」",
      "pay.caution": "請只使用本頁顯示的收款資料。請勿把完整帳戶或識別碼寫進租務記錄檔案內。",
      "pay.after": "核對已收到付款後，會把 Excel 及 PDF 檔案傳送到你留下的電郵地址。請同時檢查垃圾郵件資料夾。",
      "pay.copy": "複製",
      "pay.copied": "已複製",
      "pay.copyName": "複製收款姓名",
      "pay.copyFps": "複製 FPS 識別碼"
    },
    "zh-Hans": {
      "pay.meta.title": "付款 — Stayledger 租务记录套件",
      "pay.meta.description": "以转数快（FPS）支付 HK$48，购买 Stayledger 租务记录套件。",
      "pay.back": "返回产品页",
      "pay.title": "如何付款（转数快 FPS）",
      "pay.lead": "请以转数快（FPS）支付 HK$48。",
      "pay.amountLabel": "应付金额",
      "pay.payeeNameLabel": "收款姓名",
      "pay.payeeNote": "银行／电子钱包 App 转数快确认画面显示的收款人英文姓名，通常都会用星号遮盖部分字母（例如 L**** H** T*, J*****）。上面的「x」代表被遮盖的字母。请核对开头字母和每部分长度；如果不确定，可以先用 WhatsApp +852 6272 3739 或电邮查询，确认后再付款。",
      "pay.fpsLabel": "FPS 识别码",
      "pay.remarkLead": "付款时请在转数快备注或随后电邮中留下：",
      "pay.remark1": "你的电邮地址（用作接收文件）",
      "pay.remark2": "简单注明「Stayledger 租务记录套件」",
      "pay.caution": "请只使用本页显示的收款资料。请勿把完整账户或识别码写进租务记录文件内。",
      "pay.after": "核对已收到付款后，会把 Excel 及 PDF 文件传送到你留下的电邮地址。请同时检查垃圾邮件文件夹。",
      "pay.copy": "复制",
      "pay.copied": "已复制",
      "pay.copyName": "复制收款姓名",
      "pay.copyFps": "复制 FPS 识别码"
    },
    "en": {
      "pay.meta.title": "Payment — Stayledger Tenancy Record Kit",
      "pay.meta.description": "Pay HK$48 by Faster Payment System (FPS) for the Stayledger Tenancy Record Kit.",
      "pay.back": "Back to the product page",
      "pay.title": "How to pay (FPS)",
      "pay.lead": "Please pay HK$48 by Faster Payment System (FPS).",
      "pay.amountLabel": "Amount due",
      "pay.payeeNameLabel": "Payee name",
      "pay.payeeNote": "On the FPS confirmation screen, your bank or e-wallet app usually masks part of the payee's English name with asterisks (for example L**** H** T*, J***** ). The “x” letters above stand for those masked letters. Check the first letter and the length of each part. If you are unsure, ask us first on WhatsApp +852 6272 3739 or by email before paying.",
      "pay.fpsLabel": "FPS identifier",
      "pay.remarkLead": "When you pay, leave the following in the FPS remark or in a follow-up email:",
      "pay.remark1": "Your email address (so the files can be sent to you)",
      "pay.remark2": "A short note: “Stayledger Tenancy Record Kit”",
      "pay.caution": "Please use only the payment details shown on this page. Do not write a full account number or FPS identifier into the tenancy record files.",
      "pay.after": "Once payment has been confirmed, the Excel and PDF files will be emailed to the address you left. Please also check your junk or spam folder.",
      "pay.copy": "Copy",
      "pay.copied": "Copied",
      "pay.copyName": "Copy payee name",
      "pay.copyFps": "Copy FPS identifier"
    }
  };

  var base = global.STAYLEDGER_I18N || (global.STAYLEDGER_I18N = {});
  Object.keys(extra).forEach(function (lang) {
    var merged = Object.assign({}, base[lang], extra[lang]);
    if (merged["pay.meta.title"]) merged["meta.title"] = merged["pay.meta.title"];
    if (merged["pay.meta.description"]) merged["meta.description"] = merged["pay.meta.description"];
    base[lang] = merged;
  });
})(window);
