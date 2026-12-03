/**
 * PKJ Studio Demo Portal 資料設定檔
 * 您可以直接修改此檔案中的 url、tag、description 等欄位，即可更新網站內容。
 */

window.PORTAL_DATA = {
  profile: {
    brandName: "PKJ Studio",
    ownerName: "PKJ Studio",
    role: "Full-Stack & AI Application Studio",
    tagline: "匯聚 IPTV 應用、AI 範例展示、YouTube 資源與 APK 下載的跨裝置科技入口。",
    bio: "專注於影音串流架構、跨平台 Android TV 應用整合、YouTube 精選頻道策展，以及生成式 AI（Game、MV、Voice、webLLM、SLM）實驗性開發。支援桌機與手機跨裝置順暢瀏覽。",
    stats: [
      { label: "AI 範例", value: "05", unit: "DEMOS" },
      { label: "YouTube", value: "06", unit: "FEEDS" },
      { label: "IPTV 應用", value: "06", unit: "APPS" },
      { label: "APK 下載", value: "06", unit: "APKS" }
    ],
    skills: [
      "HTML5 / Modern JS",
      "GSAP Motion UI",
      "IPTV / M3U8 Streaming",
      "YouTube Live & Karaoke",
      "Android TV / APK",
      "webLLM & Edge SLM",
      "AI Voice & MV",
      "AI Interactive Game"
    ],
    contacts: [
      { label: "GitHub", value: "github.com/pkj99", url: "https://github.com/pkj99", icon: "code" },
      { label: "Email", value: "james.peng.pkj@gmail.com", url: "mailto:james.peng.pkj@gmail.com", icon: "mail" },
      { label: "Portal", value: "pkj99.github.io/portal", url: "https://pkj99.github.io/portal", icon: "globe" }
    ]
  },

  categories: [
    {
      id: "ai",
      title: "AI 範例展示",
      subtitle: "02 // GENERATIVE AI & EDGE MODEL LABS",
      icon: "cpu",
      accent: "violet",
      description: "涵蓋互動遊戲、AI MV、語音對話、瀏覽器端 webLLM 與輕量邊緣模型 SLM 的五大 AI 實驗展示。",
      items: [
        {
          id: "ai-game",
          name: "Game",
          tag: "AI 互動遊戲",
          platform: "WebGL / Mobile",
          status: "PLAYABLE",
          statusType: "live",
          icon: "gamepad",
          directOpen: true,
          summary: "由 AI 驅動的即時互動遊戲展示，具備動態角色對話、關卡生成與手機觸控操作支援。",
          highlights: [
            "AI 即時演算 NPC 回應與分支劇情",
            "手機直覺觸控與虛擬按鍵相容",
            "結合前端動畫引擎實現流暢視覺回饋"
          ],
          actionText: "啟動 AI Game",
          url: "https://pkj99.github.io/portal/ai/aigame"
        },
        {
          id: "ai-mv",
          name: "MV",
          tag: "AI 生成音樂影像",
          platform: "HTML5 Video / Mobile",
          status: "SHOWCASE",
          statusType: "live",
          icon: "film",
          directOpen: true,
          summary: "結合 AI 詞曲創作、人聲演唱與視覺分鏡生成的概念音樂錄影帶（MV）展示專區。",
          highlights: [
            "AI 編曲與同步動態歌詞時間軸展示",
            "高畫質自適應串流播放，支援全螢幕沉浸模式",
            "附帶 Prompt 創作參數與分鏡生成流程說明"
          ],
          actionText: "觀看 AI MV",
          url: "https://pkj99.github.io/portal/ai/aimv"
        },
        {
          id: "ai-voice",
          name: "Voice",
          tag: "AI 語音合成與對話",
          platform: "Web Audio / Mobile",
          status: "VOICE LAB",
          statusType: "live",
          icon: "waveform",
          directOpen: true,
          summary: "整合神經網路語音合成（TTS）與即時語音互動技術，支援多語系聲線切換與波形視覺化。",
          highlights: [
            "即時音訊串流播放與語速／語氣微調",
            "多種自然人聲風格切換（播報、對話、旁白）",
            "支援手機麥克風語音輸入與即時回覆"
          ],
          actionText: "體驗 AI Voice",
          url: "https://pkj99.github.io/portal/ai/aivoice"
        },
        {
          id: "ai-webllm",
          name: "webLLM",
          tag: "瀏覽器端推論引擎",
          platform: "Browser",
          status: "LOCAL GPU",
          statusType: "live",
          icon: "cpu",
          directOpen: true,
          summary: "透過瀏覽器在本機裝置運行的開源大型語言模型推論展示。",
          highlights: [
            "資料完全留存本機Local LLM，零隱私外洩風險",
            "Ngrok支援遠端連線"
          ],
          actionText: "啟動 webLLM",
          url: "https://reload-headband-affront.ngrok-free.dev/"
        },
        {
          id: "ai-slm",
          name: "SLM",
          tag: "輕量小型語言模型",
          platform: "WebGPU Edge / Mobile AI",
          status: "EDGE AI",
          statusType: "live",
          icon: "sparkles",
          directOpen: true,
          summary: "專為邊緣運算與行動裝置最佳化的 Small Language Model（SLM）展示，主打低功耗與極速首字回應。 (not available for iPhone)",
          highlights: [
            "針對 Phi / Gemma / Qwen 小參數模型進行量化部署",
            "適用於摘要、翻譯、結構化指令與特定領域問答",
            "兼具低記憶體佔用與流暢手機端推論體驗"           
          ],
          actionText: "開啟 SLM 展示",
          url: "https://pkj99.github.io/portal/ai/slm"
        },
        {
          id: "ai-cyber",
          name: "Cyber",
          tag: "點播影片服務",
          platform: "Web / Mobile",
          status: "STREAMING",
          statusType: "live",
          icon: "clapperboard",
          directOpen: true,
          summary: "彙整經典電影、懷舊影片播放清單。(VOD need enabling CORS proxy)",
          highlights: [
            "免額外設定源，直接連線官方高穩定直播流",
            "支援多頻道快速切換與即時新聞掌握",
            "手機、平板與智慧電視瀏覽器皆可順暢觀看"           
          ],
          actionText: "開啟 Cyber 服務",
          url: "https://pkj99.github.io/cyber"
        }
      ]
    },
    {
      id: "youtube",
      title: "YouTube 資源",
      subtitle: "03 // CURATED VIDEO, LIVE & KARAOKE STREAMS",
      icon: "youtube",
      accent: "rose",
      description: "整理 YouTube 精選電影、戲劇、音樂、24H 直播電視、線上電台與伴唱卡拉 OK 資源入口。",
      items: [
        {
          id: "yt-movie",
          name: "Movie",
          tag: "精選電影頻道",
          platform: "YouTube / 跨裝置",
          status: "CURATED",
          statusType: "live",
          icon: "clapperboard",
          directOpen: true,
          summary: "彙整官方授權免費電影、經典懷舊影片與高畫質預告／影評播放清單。",
          highlights: [
            "依類型分類：動作、科幻、紀錄片與經典院線",
            "支援 CC 字幕與手機全螢幕橫向觀看",
            "定期更新高評分片單與推薦列表"
          ],
          actionText: "探索 Movie 資源",
          url: "https://pkj99.github.io/yt/ytmovie.html"
        },
        {
          id: "yt-drama",
          name: "Drama",
          tag: "戲劇與影集專區",
          platform: "YouTube / 跨裝置",
          status: "SERIES",
          statusType: "live",
          icon: "tv",
          directOpen: true,
          summary: "精選官方頻道釋出的完整劇集、華語／日韓戲劇與熱播短劇追劇清單。",
          highlights: [
            "自動整理分集播放順序，追劇不漏集",
            "涵蓋官方台劇、古裝劇與精選網路短劇",
            "支援手機背景緩衝與高畫質播放"
          ],
          actionText: "開啟 Drama 片單",
          url: "https://pkj99.github.io/yt/ytdrama.html"
        },
        {
          id: "yt-music",
          name: "Music",
          tag: "音樂 MV 與現場演出",
          platform: "YouTube Music / Web",
          status: "PLAYLIST",
          statusType: "live",
          icon: "music",
          directOpen: true,
          summary: "收錄熱門華語、西洋、日韓流行音樂 MV、不插電 Live Session 與高音質歌單。",
          highlights: [
            "精選演唱會現場與 Hi-Res 音樂合輯",
            "支援連續循環播放與情境歌單分類",
            "適合工作專注、通勤與家庭音響播放"
          ],
          actionText: "聆聽 Music 歌單",
          url: "https://pkj99.github.io/yt/ytmusic.html"
        },
        {
          id: "yt-livetv",
          name: "Live TV",
          tag: "24H 直播新聞與電視",
          platform: "YouTube Live / TV",
          status: "24H LIVE",
          statusType: "live",
          icon: "antenna",
          directOpen: true,
          summary: "匯集各大新聞台、財經頻道、氣象實況與國際 24 小時 YouTube 官方直播訊號。",
          highlights: [
            "免額外設定源，直接連線官方高穩定直播流",
            "支援多頻道快速切換與即時新聞掌握",
            "手機、平板與智慧電視瀏覽器皆可順暢觀看"
          ],
          actionText: "觀看 Live TV",
          url: "https://pkj99.github.io/yt/ytiptv.html"
        },
        {
          id: "yt-radio",
          name: "Radio",
          tag: "線上廣播與音樂電台",
          platform: "YouTube Live / Audio",
          status: "24H RADIO",
          statusType: "live",
          icon: "radio",
          directOpen: true,
          summary: "24 小時不間斷 Lo-Fi Beats、爵士樂、輕音樂與線上廣播電台直播專區。",
          highlights: [
            "適合寫程式、閱讀與放鬆的零干擾背景音流",
            "涵蓋 Lo-Fi Hip Hop、Synthwave、經典老歌電台",
            "低頻寬耗用，行動網路環境亦能穩定收聽"
          ],
          actionText: "收聽 Radio 電台",
          url: "https://pkj99.github.io/yt/radio.html"
        },
        {
          id: "yt-karaoke",
          name: "Karaoke",
          tag: "伴唱與歡唱 KTV",
          platform: "YouTube / TV 大螢幕",
          status: "SING ALONG",
          statusType: "live",
          icon: "mic",
          directOpen: true,
          summary: "精選華語、台語、日韓與西洋伴唱帶／去人聲 KTV 歌詞頻道，客廳電視與手機隨時開唱。",
          highlights: [
            "收錄動態跑馬歌詞與原聲／伴唱切換歌單",
            "支援電視大螢幕投放與藍牙麥克風歡唱",
            "依年代金曲、男女對唱與熱門新歌分類"
          ],
          actionText: "進入 Karaoke 歡唱",
          url: "https://pkj99.github.io/yt/ytktv.html"
        }
      ]
    },
    {
      id: "iptv",
      title: "IPTV 應用",
      subtitle: "01 // STREAMING & TV APPLICATIONS",
      icon: "tv",
      accent: "cyan",
      description: "精選六款高相容性電視直播與影視聚合應用，涵蓋電視盒、遙控器優化、行動端與免安裝網頁串流。",
      items: [
        {
          id: "tvbox",
          name: "TVBox",
          tag: "開源影視殼",
          platform: "Android TV / 手機",
          status: "APK + 設定源",
          statusType: "apk",
          icon: "tv",
          summary: "高自由度開源影視聚合平台，支援自訂介面配置（JSON 倉庫源）、多線路切換與遙控器操作。",
          highlights: [
            "支援點播資源與直播 M3U/TXT 播放清單",
            "提供極簡介面與歷史觀看紀錄同步",
            "相容 Android 5.0+ 電視盒與手機觸控",
            "https://pkj99.github.io/demo/media/tvbox.json"
          ],
          actionText: "查看設定與資源",
          url: "#apk|https://pkj99.github.io/demo/media/tvbox.json"
        },
        {
          id: "freedtv",
          name: "FreeDTV",
          tag: "數位電視直播",
          platform: "Android / TV",
          status: "LIVE / APK",
          statusType: "live",
          icon: "antenna",
          summary: "專注於免費數位電視與公開頻道聚合的輕量串流工具，啟動快速、頻道切換流暢。",
          highlights: [
            "內建 EPG 電子節目表單與頻道分類",
            "低延遲 HLS/DASH 串流解碼優化",
            "支援畫面比例調整與硬體解碼切換",
            "https://pkj99.github.io/demo/tv/"
          ],
          actionText: "開啟應用資訊",
          url: "#apk|https://pkj99.github.io/demo/tv/"
        },
        {
          id: "mytv",
          name: "myTV",
          tag: "專屬串流端點",
          platform: "Android / 跨裝置",
          status: "DEMO",
          statusType: "live",
          icon: "play",
          summary: "簡潔直覺的個人化電視直播應用，主打穩定低卡頓播放體驗與收藏頻道快速叫出。",
          highlights: [
            "一鍵收藏常用頻道與開機自動啟動選項",
            "支援雙解碼引擎與自動斷線重連",
            "深色護眼介面設計，適合客廳大螢幕",
            "http://epg.51zmt.top:8000/e.xml"
          ],
          actionText: "檢視應用詳情",
          url: "#apk|http://epg.51zmt.top:8000/e.xml"
        },
        {
          id: "webtv",
          name: "webTV",
          tag: "免安裝網頁播放",
          platform: "Browser / Mobile",
          status: "ONLINE",
          statusType: "live",
          icon: "globe",
          summary: "基於 HTML5 與 HLS.js 的免安裝網頁版 IPTV 播放器，打開手機或電腦瀏覽器即可即時觀看。",
          highlights: [
            "支援 M3U / M3U8 線上匯入與即時搜尋頻道",
            "響應式自適應設計，手機直橫屏無縫切換",
            "無須安裝 APK，iOS Safari 亦可順暢播放",
            "https://pkj99.github.io/demo/media/webtv.json"
          ],
          actionText: "進入 webTV 展示",
          url: "#apk|https://pkj99.github.io/demo/media/webtv.json"
        },
        {
          id: "tivimate",
          name: "Tivimate",
          tag: "專業電視播放器",
          platform: "Android TV / Google TV",
          status: "TV PRO",
          statusType: "apk",
          icon: "tv",
          summary: "專為大螢幕電視與遙控器打造的旗艦級 IPTV 播放器，提供現代化 EPG 節目牆與多畫面預覽。",
          highlights: [
            "支援多組 M3U / Xtream Codes 訂閱管理",
            "流暢的電視節目表（EPG）與回看時間軸",
            "支援子母畫面（PiP）、多分割視窗與排程錄影",
            "https://pkj99.github.io/demo/media/iptv.m3u"
          ],
          actionText: "檢視 Tivimate 資源",
          url: "#apk|https://pkj99.github.io/demo/media/iptv.m3u"
        },
        {
          id: "diyp",
          name: "DIYP",
          tag: "經典影音直播殼",
          platform: "Android TV / 電視盒",
          status: "CLASSIC APK",
          statusType: "apk",
          icon: "play",
          summary: "極致輕巧、啟動迅速的經典電視直播殼，廣泛支援各類傳統 TXT/M3U 節目源與百川影音協議。",
          highlights: [
            "佔用記憶體極低，老舊電視盒也能流暢運行",
            "支援自訂節目源連結與本地快取清單",
            "換台零延遲體驗與簡潔遙控器上下鍵選台",
            "https://pkj99.github.io/demo/media/iptv.txt"
          ],
          actionText: "檢視 DIYP 資源",
          url: "#apk|https://pkj99.github.io/demo/media/iptv.txt"
        }
      ]
    },
    {
      id: "apk",
      title: "APK 下載",
      subtitle: "04 // ANDROID & TV APK DOWNLOADS",
      icon: "android",
      accent: "amber",
      description: "提供 Android 手機、平板與智慧電視盒專用 APK 下載連結，標註版本號與架構相容說明。",
      items: [
        {
          id: "apk-tvbox",
          name: "TVBox APK",
          tag: "v1.0 · arm64/v7a",
          platform: "Android 5.0+ / TV",
          status: "APK 22.3 MB",
          statusType: "apk",
          icon: "android",
          directOpen: true,
          summary: "通用型雙架構安裝包，相容絕大多數智慧電視、小米盒子、Google TV 與 Android 手機。",
          highlights: [
            "包含內建多線播放器核心（EXO / IJK）",
            "支援區域網路推送配置介面",
            "建議於系統設定開啟「允許未知來源安裝」"
          ],
          actionText: "下載 TVBox APK",
          url: "../apk/tvbox.pkj.v1.0.apk"
        },
        {
          id: "apk-freedtv",
          name: "FreeDTV APK",
          tag: "v1.2.3 · Universal",
          platform: "Android TV / 手機",
          status: "APK 14.2 MB",
          statusType: "apk",
          icon: "antenna",
          directOpen: true,
          summary: "輕量化數位直播 APK，針對低記憶體電視盒進行記憶體釋放優化。",
          highlights: [
            "支援遙控器數字鍵快速選台",
            "啟動速度快，低功耗背景快取",
            "支援繁體中文介面與時間軸回看"
          ],
          actionText: "下載 FreeDTV APK",
          url: "../apk/FreeDTV_1.2.3.apk"
        },
        {
          id: "apk-mytv",
          name: "myTV APK",
          tag: "v2.0 · arm64-v8a",
          platform: "Android 7.0+ / TV",
          status: "APK 14.2 MB",
          statusType: "apk",
          icon: "play",
          directOpen: true,
          summary: "乾淨無廣告的純淨串流播放器套件，專為穩定收看直播清單打造。",
          highlights: [
            "極簡 UI，長輩也能輕鬆上手",
            "內建 User-Agent 與 Header 自訂支援",
            "支援遠端訂閱連結自動更新"
          ],
          actionText: "下載 myTV APK",
          url: "../apk/mytv.pkj.v2.0.apk"
        },
        {
          id: "apk-tivimate",
          name: "Tivimate APK",
          tag: "v2.8.0 · Android TV",
          platform: "Android TV 8.0+",
          status: "APK 18.6 MB",
          statusType: "apk",
          icon: "tv",
          directOpen: true,
          summary: "旗艦級電視大螢幕 IPTV 播放器安裝包，提供流暢 EPG 與遙控器完美支援。",
          highlights: [
            "專為電視橫屏設計的專業節目表單介面",
            "支援多清單切換與頻道分組排序",
            "支援硬體解碼與幀率自動切換"
          ],
          actionText: "下載 Tivimate APK",
          url: "../apk/TiviMate_IPTV_v2.8.0_Premium.apk"
        },
        {
          id: "apk-diyp",
          name: "DIYP APK",
          tag: "v5.2.1 · 輕量相容版",
          platform: "Android 4.4+ / TV",
          status: "APK 14.2 MB",
          statusType: "apk",
          icon: "play",  
          directOpen: true,
            summary: "高相容性經典直播殼 APK，低配電視盒與舊款 Android 裝置皆可穩定安裝運行。",
          highlights: [
            "極小安裝體積，秒開不卡頓",
            "完整支援 TXT 與 M3U 播放源網址",
            "支援回看與自訂 EPG 節目單介面"
          ],
          actionText: "下載 DIYP APK",
          url: "../apk/DIYP.apk"
        },
        {
          id: "apk-webtv",
          name: "webTV APK",
          tag: "v1.0 Android TV",
          platform: "Android / TV",
          status: "APK 1 MB",
          statusType: "apk",
          icon: "wrench",
          directOpen: true,
          summary: "基於 HTML5 與 HLS.js 的免安裝網頁版 IPTV 播放器，打開手機或電腦瀏覽器即可即時觀看。",
          highlights: [
            "支援 M3U / M3U8 線上匯入與即時搜尋頻道",
            "響應式自適應設計，手機直橫屏無縫切換",
            "無須安裝 APK，iOS Safari 亦可順暢播放"
          ],
          actionText: "下載 webTV APK",
          url: "../apk/webtv.pkj.v1.0.apk"
        }
      ]
    }
  ]
};
