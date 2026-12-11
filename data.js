// ============================================================
//  所有網站內容都在這個檔案。只要改這裡，首頁和 CV 頁都會一起更新。
//  標 TODO 的地方是公開前要補或確認的。
// ============================================================
window.SITE = {
  name: "魏瑜儀",
  nameEn: "Yu-Yi Wei",
  title: "成大工程科學系 · 人機互動與機器人",
  tagline: "我喜歡把程式、感測器與實體裝置接起來，做成可以親手試用的原型，再觀察人怎麼理解它、怎麼回應它。",
  location: "台灣 · 台南",
  email: "", // TODO：填入要公開的 Email
  avatar: "", // 例如 "assets/avatar.jpg"，留空就顯示名字縮寫
  links: [
    // TODO：補上真實連結，例如
    // { label: "GitHub", url: "https://github.com/your-username" },
  ],

  about: [
    "我是魏瑜儀，來自宜蘭蘇澳，目前就讀國立成功大學工程科學系，預計 2028 年 6 月畢業。我對人機互動（HCI）和機器人有興趣，尤其喜歡把程式、感測器與實體裝置接起來，做成可以親手試用的原型，再觀察人怎麼理解它、怎麼回應它。",
    "我做過 VR 遊戲、植物照護機器人、多感官互動裝置，也用 Unity ML-Agents 比較過不同感測方式對迷宮導航的影響。我最想繼續探索的是：當裝置有自己的動作、觸感或反應節奏時，人會怎麼理解它？我們又能怎麼透過原型與實驗看出這些差異？",
  ],
  aboutEn:
    "I'm Yu-Yi Wei, an Engineering Science student at National Cheng Kung University. I'm interested in human–computer interaction and robotics, especially how people respond to interactive systems that move, sense, or provide physical feedback. My projects span VR, embedded prototyping, and learning-based navigation.",

  interests: [
    { label: "研究", text: "以 HCI 為主，特別關注具身互動、穿戴式裝置、觸覺硬體，以及機器人的動作如何影響人的感受。" },
    { label: "實習", text: "互動技術研發、機器人、韌體與軟硬體整合。地點以台南優先，也考慮高雄與台灣遠端。" },
  ],

  // cv: true 的作品會出現在 CV 頁
  projects: [
    {
      title: "Pizzala｜VR 披薩遊戲",
      desc: "OpenHCI 團隊作品。在 VR 裡依距離與口味把披薩丟給顧客，加入等待情緒與失誤回饋；團隊透過訪談調整受眾定位，我曾整理 Unity 的 PlayerCardService 程式。",
      status: "完成遊戲原型，並於 TAICHI 展出",
      tags: ["Unity", "C#", "VR", "OpenHCI"],
      image: "",
      links: [], // TODO：實機片段
      cv: true,
    },
    {
      title: "PlantPet｜植物照護機器人",
      desc: "以植物照護為起點，結合光照與土壤濕度感測、移動與供水機構。嘗試讓機器人用緩慢、有點笨拙的動作表現需求，也構想用 LLM 從植物的視角回應。",
      status: "原型開發中：已測試 ESP32-S3 周邊與水泵，探索 FTM 測距、紅外線找方向與 V 型導軌對接",
      tags: ["ESP32-S3", "感測器", "機構", "LLM"],
      image: "",
      links: [],
      cv: true,
    },
    {
      title: "Unity ML-Agents｜迷宮導航",
      desc: "用 PPO 訓練代理導航，比較向量、射線、網格、相機與混合感測輸入，並觀察課程學習對訓練穩定性的影響，以成功率、路徑效率等指標評估。",
      status: "已完成多組實驗與分析；目前成功率仍低於 60%，正在整理比較結果與限制",
      tags: ["Unity", "ML-Agents", "PPO", "強化學習"],
      image: "",
      links: [],
      cv: true,
    },
    {
      title: "neXus｜多感官互動裝置",
      desc: "與工業設計團隊合作，以 ESP8266 串接風、霧、燈、聲與熱，探索多種感官回饋如何互相配合。",
      status: "新一代設計展相關作品",
      tags: ["ESP8266", "多感官", "跨域合作"],
      image: "",
      links: [],
      cv: true,
    },
    {
      title: "Spatial Whisper｜城市記憶的 AR 聲音探索",
      desc: "虛實共構課程團隊專題。以林百貨等城市空間為背景，用方位聲音、AR 辨識與聲音收集，引導參與者探索現地細節。",
      status: "互動流程與原型推進中，處理 GPS／方向漂移、室內外切換與影像追蹤",
      tags: ["AR", "空間音訊", "GPS"],
      image: "",
      links: [],
      cv: true,
    },
    {
      title: "Calm Yield｜低干擾的救護車禮讓提示",
      desc: "智慧人機互動課程構想，探索視覺、聲音與觸覺提示如何協助駕駛提早察覺救護車、理解來向並判斷路口行動。",
      status: "規劃以 VR 情境觀察提示效果",
      tags: ["HCI", "觸覺回饋", "VR"],
      image: "",
      links: [],
    },
    {
      title: "預見生活 LifeTwin｜居家照護數位孿生",
      desc: "AI 競賽團隊提案。將居家平面圖轉為可模擬的空間，依拐杖、助行器與輪椅等移動方式，找出日常動線可能受阻的位置；構想結合 Gemini 與幾何演算法檢查。",
      status: "競賽提案",
      tags: ["AI", "Gemini", "數位孿生"],
      image: "",
      links: [],
    },
    {
      title: "Little Universe｜低壓力的朋友互動",
      desc: "創業課團隊專題，從認識陌生人逐步聚焦到維繫既有關係，構想用電子明信片、Emoji 或音樂讓朋友輕量地表達想念。",
      status: "規劃使用者驗證中",
      tags: ["創業", "使用者研究"],
      image: "",
      links: [],
    },
  ],

  otherProjects: [
    { title: "Medievil", desc: "Pygame 2D 生存遊戲，包含日夜、飢餓、怪物與寵物系統，並探索 LLM 對話。" },
    { title: "Beatbox Loop Builder", desc: "以四軌聲音迴圈和錄音為核心的網頁互動原型。" },
    { title: "微型水下機器人", desc: "規劃 PVC 艙體、水平與垂直推進、微正浮力、深度感測和水面浮標中繼。" },
    { title: "8051 實作", desc: "矩陣鍵盤與七段顯示器、UART 中斷與環形緩衝區、Timer、ADC、LCD 與步進馬達。" },
  ],

  education: [
    {
      when: "2023.09 – 2028.06（預計）",
      what: "國立成功大學 · 工程科學系 學士",
      detail: "系排名 4／83（前 4.82%）· 歷年平均 92.77 · 2025 春、2025 秋學期 GPA 皆為 4.30／4.30",
    },
  ],

  experience: [
    { when: "", what: "工科系學會 · 副會長、公關部長", detail: "參與系學會運作與對外公關。" },
    { when: "", what: "工科營 · 副召", detail: "協助籌辦營隊。" },
    { when: "", what: "跨域團隊合作", detail: "與工業設計、建築及外文背景的同學合作專題，並在團隊中推動 GitHub 版本管理與分工共識。" },
  ],

  coursework: [
    { group: "程式與 AI", items: ["程式設計", "資料結構", "計算機組織與組合語言", "作業系統", "機率與統計", "數值方法", "AI 導論*", "Python 互動遊戲設計*"] },
    { group: "電子、控制與機器人", items: ["電路學", "邏輯設計", "電子學與實驗", "訊號與系統", "電磁場與波", "自動控制*", "微處理機與介面設計*", "機器人設計與製作*"] },
    { group: "互動與跨域設計", items: ["設計思考 I／II", "心理學", "藝術治療與情緒", "木工入門", "智慧人機互動*", "虛實共構（AR／VR）*", "創業課*"] },
    { group: "工程基礎", items: ["工程圖學與模擬", "工程數學", "線性代數", "材料力學", "工程動力學", "流體力學", "熱力學", "熱傳學", "近代物理"] },
  ],
  courseworkNote: "* 為 2026 秋季修習中",

  skills: [
    { group: "程式與原型", items: ["Python", "C", "C#", "Unity（VR、模擬實驗）", "Pygame", "API 串接"] },
    { group: "韌體與硬體", items: ["8051", "ESP8266", "ESP32-S3", "感測器讀值", "序列通訊"] },
    { group: "設計與實驗", items: ["使用者訪談", "互動流程設計", "原型迭代", "模擬實驗與量化比較"] },
  ],
};
