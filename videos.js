// ============================================================
//  影片連結（由 site_writeback.py 自動回寫，也可以手動改）
//  youtube ：影片 ID 或網址      short  ：直式重點版（Shorts）ID
//  duration：片長 "6:35"          sections：各小節開始秒數（數量＝小節數），null 用 content.js 預估
//  noVoice ：無旁白版 ID          mp4    ：自架 MP4（沒有 YouTube 時才用）
// ============================================================

window.SERIES_PLAYLIST = "https://www.youtube.com/playlist?list=PLOFxFJGKE9zU"; // 系列播放清單網址（公開或不公開後才填）
window.SERIES_TRAILER = "";  // 系列前導片 ID（延續型系列）

window.VIDEO_LINKS = {
  u01: { youtube: "dbjUl3GvX44", mp4: "", duration: "15:23", sections: [0, 150.1, 304.6, 432.3, 548, 711.6], noVoice: "", short: "" },
  u02: { youtube: "Jsq9X5NicsM", mp4: "", duration: "14:38", sections: [0, 112.1, 245.3, 394.9, 487.9, 700.1], noVoice: "", short: "" },
  u03: { youtube: "nz9v8S0TOD8", mp4: "", duration: "14:32", sections: [0, 165.9, 295.5, 435.4, 583.9, 727.5], noVoice: "", short: "" },
  u04: { youtube: "pBL3COKCQuU", mp4: "", duration: "14:39", sections: [0, 147.9, 263.9, 388.3, 512.9, 661.9], noVoice: "", short: "" },
  u05: { youtube: "c-L5E8Uh154", mp4: "", duration: "14:42", sections: [0, 143.8, 251.8, 371.1, 492.1, 629.7], noVoice: "", short: "" },
  u06: { youtube: "Mh8OtwPRJJ0", mp4: "", duration: "14:34", sections: [0, 146.3, 264, 391.1, 515.3, 647.9], noVoice: "", short: "" },
  u07: { youtube: "XgXAuCwBKgs", mp4: "", duration: "14:50", sections: [0, 133.7, 240.4, 338, 499.9, 628.6], noVoice: "", short: "" },
  u08: { youtube: "kldJRlUXgNw", mp4: "", duration: "14:30", sections: [0, 146.5, 267, 402.6, 535, 662.3], noVoice: "", short: "" },
  u09: { youtube: "eMqoXR0EIXk", mp4: "", duration: "14:31", sections: [0, 162.7, 311.5, 440, 562.8, 685.9], noVoice: "", short: "" },
  u10: { youtube: "36V7HvNnEgA", mp4: "", duration: "15:09", sections: [0, 102.6, 239.8, 384, 512.9, 617.7], noVoice: "", short: "" }
};
