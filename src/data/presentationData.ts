export type MethodId = 'gemini-canvas' | 'google-ai-studio' | 'chatgpt-codex' | 'claude-code';

export type WorkPhase =
  | '課前準備'
  | '匯入與需求'
  | '建置與迭代'
  | '驗證與安全'
  | '分享與部署';

export interface SpeakerProfile {
  name: string;
  title: string;
  department: string;
  date: string;
  presentationTitle: string;
  presentationSubtitle: string;
  totalSlides: number;
  pdfPath: string;
  education: string[];
  expertise: string[];
  experiences: string[];
  awards: string[];
}

export interface AiToolLink {
  name: string;
  url: string;
  category: '核心 AI 平台' | 'Chrome 外掛' | '桌面版應用' | '學習資源';
  note: string;
}

export interface CoreApplication {
  index: number;
  zhName: string;
  enName: string;
  coreValue: '看得懂' | '做得出' | '整得好' | '跑得動' | '查得真';
  summary: string;
  scenarios: string;
}

export interface MethodDetail {
  id: MethodId;
  orderLabel: string;
  name: string;
  tagline: string;
  slideRange: string;
  slideCount: number;
  targetAudience: string;
  keyFeature: string;
  suitableUseCases: string;
  deploymentOptions: string[];
  difficultyLevel: 1 | 2 | 3 | 4;
  customizationScore: number; // 1-5 scale for visual comparison
  speedScore: number; // 1-5 scale for visual comparison
  steps: {
    stepNumber: number;
    title: string;
    description: string;
  }[];
  caseStudy: {
    title: string;
    scenario: string;
    inputData: string;
    expectedOutcome: string;
    learningPoints: string[];
    promptPrimary: string;
    followUpPrompts: { label: string; text: string }[];
    verificationNote: string;
  };
  extendedProjects: {
    title: string;
    description: string;
    url?: string;
    highlightStat?: string;
  }[];
}

export interface CommonWorkflowStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  description: string;
  keyDeliverable: string;
  slideRef: string;
}

export interface PrePublishCheck {
  id: string;
  number: number;
  title: string;
  description: string;
  actionRule: string;
}

export interface RecommendedAccount {
  name: string;
  url: string;
  purpose: string;
  features: string;
  preRegisterRequired: boolean;
}

export interface WorkItem {
  id: string;
  code: string;
  phase: WorkPhase;
  methodScope: MethodId | 'all';
  methodLabel: string;
  title: string;
  description: string;
  deliverable: string;
  priority: '必要' | '建議' | '進階';
  slideRef: string;
}

export interface PresentationChapter {
  id: string;
  order: string;
  title: string;
  slideStart: number;
  slideEnd: number;
  summary: string;
  keyTopics: string[];
}

export const SPEAKER_PROFILE: SpeakerProfile = {
  name: '楊朝棟',
  title: '終身特聘教授兼教務長',
  department: '東海大學 資訊工程學系',
  date: '2026年12月18日',
  presentationTitle: '生成式 AI 賦能：資料分析與互動式網站建置',
  presentationSubtitle: '四大工具應用與實務 — 從自然語言到可分享的互動網站',
  totalSlides: 76,
  pdfPath: '/assets/aistudio/___AI______________1218_8a212a8e.pdf',
  education: [
    '東海大學資訊科學系學士 (1990)',
    '交通大學資訊科學所碩士 (1992)',
    '交通大學資訊科學所博士 (1996)',
  ],
  expertise: ['雲端計算', '大數據', '平行處理'],
  experiences: [
    '特聘教授、教授、副教授',
    '圖書暨資訊處圖資長、圖書館館長',
    '電子計算機中心主任、研發處產學合作組組長',
    '國家太空中心副研究員',
    '台北捷運助理工程師 (83高考一級)',
  ],
  awards: [
    '史丹佛全球前 Top 2% 頂尖科學家',
    '2025年 李國鼎會士獎',
    '2025年 機械公會產學貢獻獎',
    '2024年 IT Matters Awards 教師獎',
    '2023年 IEET 教學傑出獎',
    '2022年 資訊榮譽獎章 / 傑出電機工程教授獎 / 東海大學傑出校友',
    '2021年 李國鼎穿石獎 / 傑出工程教授獎 / 交大資工系傑出系友',
    '2018年 傑出資訊人才獎',
  ],
};

export const AI_TOOLS_ECOSYSTEM: AiToolLink[] = [
  { name: 'Gemini', url: 'https://gemini.google.com/', category: '核心 AI 平台', note: '含 Canvas 互動網頁與桌面版 (macOS / Windows)' },
  { name: 'Google AI Studio', url: 'https://ai.studio', category: '核心 AI 平台', note: 'Build 應用程式建置、3D 視覺化與 API 整合' },
  { name: 'ChatGPT', url: 'https://chatgpt.com/', category: '核心 AI 平台', note: '含 Codex 專案協作與 ChatGPT Sites 部署' },
  { name: 'Claude', url: 'https://claude.ai/', category: '核心 AI 平台', note: '文件彙整、Claude Code 與 MCP 工作流' },
  { name: 'Gemini Notebook (NotebookLM)', url: 'https://notebook.google.com/', category: '核心 AI 平台', note: '多文件筆記整理與知識庫問答' },
  { name: 'Copilot / M365', url: 'https://office.com/', category: '核心 AI 平台', note: 'Office 與企業文書協作 (m365.cloud.microsoft/chat)' },
  { name: 'Perplexity', url: 'https://perplexity.ai/', category: '核心 AI 平台', note: '即時搜尋查證與引用來源比對' },
  { name: 'Manus', url: 'https://manus.im/', category: '核心 AI 平台', note: '自主代理執行複雜任務流程' },
  { name: 'Muse', url: 'https://muse.ai/', category: '核心 AI 平台', note: '影音與多媒體輔助工具' },
  { name: 'Grok', url: 'https://grok.com/', category: '核心 AI 平台', note: '即時資訊對話分析' },
  { name: 'ChatGPT Chrome 外掛', url: 'https://chromewebstore.google.com/detail/chatgpt/hehggadaopoacecdllhhajmbjkdcmajg', category: 'Chrome 外掛', note: '瀏覽器端快速呼叫 ChatGPT' },
  { name: 'Claude Chrome 外掛', url: 'https://chromewebstore.google.com/detail/fcoeoabgfenejglbffodgkkbkcdhcgfn', category: 'Chrome 外掛', note: '瀏覽器端快速整合 Claude' },
  { name: 'Youtube2Notebook 外掛', url: 'https://chromewebstore.google.com/detail/youtube-to-notebooklm-you/kobncfkmjelbefaoohoblamnbackjggk', category: 'Chrome 外掛', note: '一鍵將 YouTube 影片匯入 NotebookLM' },
  { name: 'Gemini 提示語秘笈', url: 'https://ithu.tw/genai', category: '學習資源', note: '通用提示語範本（免費版每日生圖約 3–5 張）' },
  { name: 'Vibe 詞典 (東海大學)', url: 'https://vibe.service.thu.edu.tw/', category: '學習資源', note: '337 個網站與 AI 術語、7 章節、11 門實作課' },
];

export const TEN_CORE_APPLICATIONS: CoreApplication[] = [
  { index: 1, zhName: '換圖', enName: 'Image Editing', coreValue: '做得出', summary: '修改、替換、移除圖片中的人物、物件、背景與風格。', scenarios: '商品圖優化、照片修復、社群貼文美化' },
  { index: 2, zhName: '生圖', enName: 'Image Generation', coreValue: '做得出', summary: '透過文字描述生成圖片、海報、資訊圖表與簡報視覺。', scenarios: '行銷素材、簡報設計、概念草圖' },
  { index: 3, zhName: '解析', enName: 'Analysis', coreValue: '看得懂', summary: '解析文件、圖片、表格、研究資料與數據，找出重點與洞察。', scenarios: '財報分析、市場研究、論文解析、數據洞察' },
  { index: 4, zhName: '錄音', enName: 'Recording', coreValue: '看得懂', summary: '將會議、演講、訪談與課程錄音轉成逐字稿與重點內容。', scenarios: '會議紀錄、課程筆記、訪談整理' },
  { index: 5, zhName: '過濾', enName: 'Filtering', coreValue: '看得懂', summary: '從大量資訊中去除雜訊、篩選重要內容與辨識關鍵資訊。', scenarios: '郵件分類、輿情監控、合規審查' },
  { index: 6, zhName: '彙整', enName: 'Synthesis', coreValue: '整得好', summary: '整合多份文件與不同來源資訊，進行比較、摘要與結構化整理。', scenarios: '專案報告、競品分析、跨部門資訊整合' },
  { index: 7, zhName: '創作', enName: 'Creation', coreValue: '做得出', summary: '協助撰寫文章、企劃、教材、簡報、程式、文案與多媒體內容。', scenarios: '內容行銷、教案教材、程式開發' },
  { index: 8, zhName: '代理', enName: 'Agent', coreValue: '跑得動', summary: '讓 AI 主動使用工具、查資料、操作系統，完成多步驟工作任務。', scenarios: '研究助理、報表產生、客戶服務' },
  { index: 9, zhName: '自動', enName: 'Automation', coreValue: '跑得動', summary: '將重複性工作自動化，例如定期整理、通知、追蹤與工作流程執行。', scenarios: '定期報告、庫存監控、進度追蹤' },
  { index: 10, zhName: '查證', enName: 'Verification', coreValue: '查得真', summary: '搜尋可靠來源、交叉比對資訊、確認數據與事實，提高可信度。', scenarios: '事實查核、資料驗證、決策支持' },
];

export const FOUR_METHODS: MethodDetail[] = [
  {
    id: 'gemini-canvas',
    orderLabel: '方法一',
    name: 'Gemini Canvas',
    tagline: '快速建立互動式網頁',
    slideRange: 'P.15 – P.35',
    slideCount: 21,
    targetAudience: '初學者與課堂快速實作',
    keyFeature: '操作簡單、生成速度快，可直接對話修改',
    suitableUseCases: '課堂教學、資料分析、互動式圖表',
    deploymentOptions: ['Gemini 分享連結', 'Google Sites 嵌入', 'Netlify Drop 拖曳部署'],
    difficultyLevel: 1,
    customizationScore: 3,
    speedScore: 5,
    steps: [
      {
        stepNumber: 1,
        title: '開啟 Gemini，選擇 Canvas',
        description: '登入 Gemini (gemini.google.com/app)，點擊輸入框工具列的「Canvas」模式啟動即時預覽與程式碼生成環境。',
      },
      {
        stepNumber: 2,
        title: '匯入資料並說明分析與圖表需求',
        description: '上傳 PDF 或表格資料，用自然語言描述分析重點（如四大構面、執行單位）、圖表類型與互動功能。',
      },
      {
        stepNumber: 3,
        title: '對話修改並透過分享或託管發布',
        description: '依序追問新增篩選、關鍵字搜尋與匯出 CSV；完成後透過雲端硬碟連結分享、嵌入 Google Sites 或拖曳至 Netlify 上線。',
      },
    ],
    caseStudy: {
      title: '案例一：把 PDF 校務發展計畫書變成互動儀表板',
      scenario: '手上有一份以表格為主的「東海大學 116–120 學年度校務發展計畫（PDF）」，想快速掌握整體架構與各單位分工。',
      inputData: '東海大學 116–120 學年度校務發展計畫 PDF（4大構面、12策略方向、30分項計畫、77具體工作項目、5校評鑑改善案）',
      expectedOutcome: '單頁互動網頁，包含統計卡片、構面占比環圈圖、各單位承辦項目長條圖與工作項目清單。',
      learningPoints: [
        '不寫程式，用一句話完成第一版',
        '以多輪對話追問逐步擴充篩選、搜尋與匯出功能',
        '用分享連結、Google Sites 整頁嵌入或 Netlify Drop 快速發布',
      ],
      promptPrimary: '建立一個響應式 HTML App，讓使用者能以友善、易用的方式顯示東海大學 116–120 學年度校務發展計畫，加上一些統計：四大構面、執行單位與工作項目。',
      followUpPrompts: [
        { label: '追問一', text: '增加依構面與執行單位篩選的功能。' },
        { label: '追問二', text: '加入工作項目的關鍵字搜尋。' },
        { label: '追問三', text: '提供匯出 CSV 的按鈕。' },
      ],
      verificationNote: '抽查卡片與圖表上的數字（4 構面 / 12 策略 / 30 計畫 / 77 工作項目），確認是否與 PDF 原表一致。',
    },
    extendedProjects: [
      {
        title: '太白詩萃 — 李白詩選與英譯鑑賞',
        description: '具備並排對照、逐句互譯、背景賞析、拼音標註與語音朗讀的響應式網頁，示範如何從 Gemini 分享並透過 HTML 嵌入發佈至 Google Sites。',
        url: 'https://sites.google.com/view/libai1016',
        highlightStat: '共 10 首詩篇 · Google Sites 實戰發布',
      },
      {
        title: 'Gemini 分享對話原始範例',
        description: '透過 Gemini Canvas 雲端硬碟連結公開分享互動式應用成果。',
        url: 'https://share.gemini.google/XCZJj1st90OI',
        highlightStat: '一鍵連結分享',
      },
    ],
  },
  {
    id: 'google-ai-studio',
    orderLabel: '方法二',
    name: 'Google AI Studio',
    tagline: '進階視覺化網站與 AI 應用',
    slideRange: 'P.36 – P.54',
    slideCount: 19,
    targetAudience: '需要較豐富視覺效果及功能的專題',
    keyFeature: '可開發較複雜的網站，整合 AI 功能與 3D 視覺化',
    suitableUseCases: '進階數據分析、互動式儀表板、AI 應用',
    deploymentOptions: ['AI Studio 雲端發布', 'GitHub 程式碼同步', 'Vercel 自動部署'],
    difficultyLevel: 2,
    customizationScore: 4,
    speedScore: 4,
    steps: [
      {
        stepNumber: 1,
        title: '開啟 Google AI Studio 使用 Build 功能',
        description: '進入 ai.studio 的應用程式建置（Build）介面，上傳校務計畫 PDF 等原始文件並描述網頁架構。',
      },
      {
        stepNumber: 2,
        title: '要求進階統計模組與 3D 視覺化',
        description: '結合 Three.js 3D 場景、深色主題、構面代表色、處室職責矩陣與 AI 賦能統計分析，並透過追問優化手機版面。',
      },
      {
        stepNumber: 3,
        title: '測試驗證並同步至 GitHub 與 Vercel',
        description: '檢視預覽結果並核對數據；透過 GitHub sync 推送儲存庫，再於 Vercel 連結 GitHub 自動部署取得正式網址。',
      },
    ],
    caseStudy: {
      title: '案例二：同一份資料，升級為 3D 視覺化校務藍圖網站',
      scenario: '想把同一份校務發展計畫做成可對外展示、具備 Three.js 3D 校園地標（路思義教堂）與完整篩選匯出的正式網站。',
      inputData: '與案例一相同的校務發展計畫 PDF（核定版 1150903）',
      expectedOutcome: '包含 3D 策略星圖（Three.js）、四大構面切換、關鍵字搜尋、主責單位執掌矩陣與 CSV 匯出的正式網站。',
      learningPoints: [
        '同一份資料換工具能做出更豐富的互動與 3D 成果',
        '善用追問設定深色主題與手機版響應式檢查',
        '建立「AI Studio → GitHub → Vercel」正式開發與託管管線',
      ],
      promptPrimary: '請根據我上傳的校務發展計畫 PDF，建立一個互動式網站：以 3D 場景呈現四大構面與各項策略的關係，提供構面切換、關鍵字搜尋與工作項目清單，並可匯出 CSV。',
      followUpPrompts: [
        { label: '追問一', text: '加入各構面的統計摘要卡片。' },
        { label: '追問二', text: '改為深色主題，並強調各構面的代表色。' },
        { label: '追問三', text: '檢查手機上的版面與操作。' },
      ],
      verificationNote: '比對兩種工具（Gemini Canvas 與 AI Studio）整理出的統計數字，不一致就回原文件核對；若含 AI 對話功能，務必將 Gemini API Key 置於伺服器端。',
    },
    extendedProjects: [
      {
        title: '東海大學 116-120 校務發展藍圖 (Vercel 正式版)',
        description: '整合 Three.js 3D 路思義教堂與四大構面星圖、處室職責矩陣與 PDF 原件對照。',
        url: 'https://116-120-pmqo.vercel.app/',
        highlightStat: '4 構面 · 12 策略 · 30 計畫 · 77 指標',
      },
      {
        title: '校務發展計畫導覽系統 (AI Studio 發布)',
        description: '透過 Google AI Studio 一鍵發布的雲端應用程式網址。',
        url: 'https://service-116-120.ai.studio/',
        highlightStat: 'AI Studio 託管',
      },
      {
        title: '教務處 116-120 校務發展計畫審查與追蹤儀表板',
        description: '針對教務處 23 項計畫、24 筆進度與 22 則主管註解進行未完成與待修正稽核診斷。',
        url: 'https://service-116-120-oaa.ai.studio/',
        highlightStat: '23 項計畫 · 22 則註解追蹤',
      },
      {
        title: '案例二延伸：計算機組織 AI 助教',
        description: '透過伺服器端呼叫 Gemini API（嚴禁前端暴露 API Key），以蘇格拉底式提問引導學生思考，並提供「下載問答紀錄」功能。',
        highlightStat: 'Server-side API · 蘇格拉底式引導',
      },
    ],
  },
  {
    id: 'chatgpt-codex',
    orderLabel: '方法三',
    name: 'ChatGPT Codex',
    tagline: 'AI 協作網站開發與持續維護',
    slideRange: 'P.55 – P.58',
    slideCount: 4,
    targetAudience: '需要長期維護及持續擴充的網站',
    keyFeature: 'AI 協助撰寫程式、修改專案，整合開發流程',
    suitableUseCases: '網站開發、資料分析系統、持續維護',
    deploymentOptions: ['ChatGPT Sites 直接部署（含訪客統計）'],
    difficultyLevel: 3,
    customizationScore: 4,
    speedScore: 4,
    steps: [
      {
        stepNumber: 1,
        title: '透過 Codex 建立或修改網站專案',
        description: '在 ChatGPT Desktop / Codex 環境中指定使用對象、場合與分析資料，建立專案結構。',
      },
      {
        stepNumber: 2,
        title: '讓 AI 協助分析資料、撰寫程式及測試',
        description: '附上去識別化的問卷 CSV，在預覽環境檢視各題平均數與趨勢比較圖表，並以對話修正細節。',
      },
      {
        stepNumber: 3,
        title: '透過 Sites 直接部署並追蹤訪客數據',
        description: '確認無個人敏感資料後由 Sites 直接代管上線，不必額外設定主機，並可查看存取與瀏覽次數。',
      },
    ],
    caseStudy: {
      title: '案例三：課程學習回饋問卷互動分析網站',
      scenario: '想把跨學期的課程學習回饋問卷 CSV，做成可以分享給授課教師與助教使用的互動趨勢分析網站。',
      inputData: '去識別化的各學期課程問卷 CSV（嚴格排除學生姓名與學號）',
      expectedOutcome: '由 ChatGPT Sites 代管、可直接分享網址並呈現各題平均數與學期趨勢比較的繁體中文網站。',
      learningPoints: [
        '用「對象、內容、資料」三要素取代手寫程式',
        '在預覽中核對統計平均數後再上線',
        '利用 Sites 分析頁掌握訪客數與瀏覽次數',
      ],
      promptPrimary: '@Sites 請為 [課程名稱] 建立學習回饋分析網站，給授課教師與助教使用。讀取我上傳的各學期問卷 CSV，呈現各題的平均與分布圖，可切換學期並比較趨勢，介面使用繁體中文。',
      followUpPrompts: [
        { label: '對象說明', text: '明確定義給誰使用、在什麼教學場合使用。' },
        { label: '內容說明', text: '進到網站第一眼要看到什麼指標、能做哪些比較操作。' },
        { label: '資料與隱私', text: '指定使用哪些欄位，並宣告哪些欄位絕對不能公開。' },
      ],
      verificationNote: '部署即上線，發布前務必抽樣核對平均數與原始 CSV，並確認資料不含學生姓名與學號。',
    },
    extendedProjects: [
      {
        title: 'ChatGPT Desktop 三軌協作架構',
        description: '結合 Chat（問答/思考）、Work（AI Agent 操作 Files/Browser/Apps）與 Codex（Coding Agent 操作 Repository）真正執行工作。',
        url: 'https://chatgpt.com/zh-Hant/download/',
        highlightStat: 'Chat · Work · Codex',
      },
    ],
  },
  {
    id: 'claude-code',
    orderLabel: '方法四',
    name: 'Claude Code',
    tagline: '對話式客製化開發與資料管線',
    slideRange: 'P.59 – P.68',
    slideCount: 10,
    targetAudience: '進階專題、客製化功能與完整網站系統',
    keyFeature: '擅長程式開發、需求反覆修正及專案架構規劃',
    suitableUseCases: '客製化網站、複雜互動功能、完整系統',
    deploymentOptions: ['GitHub Pages', 'Vercel 等專業託管'],
    difficultyLevel: 4,
    customizationScore: 5,
    speedScore: 3,
    steps: [
      {
        stepNumber: 1,
        title: '使用 Claude Code 規劃系統與資料管線',
        description: '提供原始資料規範（原始檔不進入公開專案）、網站功能與設計需求，建立「資料 → 腳本 → 網頁」自動化管線。',
      },
      {
        stepNumber: 2,
        title: '透過多輪對話調整架構與自動化檢查',
        description: '撰寫 parse.py、analyze.py 與 build.py，加入去識別化門檻（少於 3 人不列出）與異常停止建置驗證。',
      },
      {
        stepNumber: 3,
        title: '推送程式碼至 GitHub 並正式發布',
        description: '將乾淨的公開產出與靜態網頁推送至 GitHub，透過 GitHub Pages 或 Vercel 發布為正式服務。',
      },
    ],
    caseStudy: {
      title: '案例四：東海大學 111–115 高中生源分析儀表板',
      scenario: '國教署精進支持計畫需要掌握五個學年（111–115）新生的來源高中、入學管道、學院學系與縣市地區分布。',
      inputData: '招生分析 Excel 報告（原始檔不放進公開儲存庫，僅透過 Python 管線輸出聚合資料）',
      expectedOutcome: '涵蓋 441 個來源高中、14,910 人次，支援依地區、學年與管道篩選的公開互動儀表板。',
      learningPoints: [
        '建立可重複執行的「parse.py → analyze.py → build.py」資料處理流程',
        '實作公開版去識別化：少於 3 人的類別不列出、來源過少縣市僅給學年總數',
        '腳本自動檢查無法回推個別學校、缺少校名對照即停止建置',
      ],
      promptPrimary: '建立可重複的資料分析與網頁建置流程（parse.py 統一學院學系名稱並做一致性檢查、analyze.py 產生描述統計與檢定、build.py 嵌入地圖與資料產生公開版），確保少於 3 人的類別自動隱匿以免識別個人。',
      followUpPrompts: [
        { label: 'parse.py', text: '讀取 Excel，統一學院與學系名稱，並做一致性檢查。' },
        { label: 'analyze.py', text: '產生描述統計、年均成長率與檢定結果。' },
        { label: 'build.py', text: '把去識別化後的資料與地圖嵌入單一網頁，產生公開版。' },
      ],
      verificationNote: '腳本自動列出資料問題；缺少校名對照或可能回推個人時停止建置。',
    },
    extendedProjects: [
      {
        title: '東海生源高中查詢系統',
        description: '111–115 學年度 441 個來源高中、14,910 人次之入學管道與學院分布互動查詢。',
        url: 'https://ithu.tw/source',
        highlightStat: '441 所高中 · 14,910 人次',
      },
      {
        title: '台灣高鐵動態系統',
        description: '依官方時刻表推算南港—左營 12 站間每一班列車位置，支援即時顯示與 60x 加速模擬。',
        url: 'https://ctyangthu.github.io/thsr-live',
        highlightStat: '12 站 · 逐班時刻核對',
      },
      {
        title: '台鐵環島動態系統',
        description: '每天約 900 班列車沿環島鐵路與支線移動，涵蓋未來 60 天每日時刻表並依車種上色篩選。',
        url: 'https://ctyangthu.github.io/tra-live',
        highlightStat: '約 900 班/日 · 60 天時刻表',
      },
      {
        title: '台灣捷運動態系統',
        description: '整合五個捷運系統與三條輕軌於同一地圖，可跨高鐵、臺鐵查詢轉乘（並驗證 TDX 開放資料勘誤）。',
        url: 'https://ctyangthu.github.io/metro-live',
        highlightStat: '5 捷運 + 3 輕軌',
      },
      {
        title: '東海大學 3D 校園導覽',
        description: '結合 OpenStreetMap 圖資與正射影像屋頂顏色，可旋轉縮放選取 92 處地標（含 14 處鳥瞰實景比對）。',
        url: 'https://ctyangthu.github.io/tunghai-campus-3d',
        highlightStat: '92 處地標 · 中英雙語',
      },
      {
        title: '台灣交通 / 三大航空 / HPC Lab 資源網站',
        description: '延伸整合航空鐵路捷運地圖 (ithu.tw/twlive)、長榮華行星宇航班世界地圖 (ithu.tw/airline) 與實驗室 GPU 叢集彙整 (ithu.tw/hpcgpu)。',
        url: 'https://ithu.tw/twlive',
        highlightStat: '跨領域即時系統集群',
      },
    ],
  },
];

export const COMMON_WORKFLOW_STEPS: CommonWorkflowStep[] = [
  {
    stepNumber: 1,
    title: '匯入資料',
    subtitle: '準備結構或非結構化原始素材',
    description: '準備 Excel、CSV、PDF 或純文字資料；上傳前先確認欄位意義與敏感個資處理方式。',
    keyDeliverable: '已清理/去識別化的資料來源檔',
    slideRef: 'P.69',
  },
  {
    stepNumber: 2,
    title: '描述需求',
    subtitle: '說清楚四件事：資料、重點、互動、呈現',
    description: '選擇適合的 AI 工具，用自然語言具體說明欄位意義、想回答的問題、圖表類型與繁體中文響應式版面。',
    keyDeliverable: '結構化第一句提示詞與追問清單',
    slideRef: 'P.69–P.70',
  },
  {
    stepNumber: 3,
    title: '生成網站',
    subtitle: 'AI 完成統計分析與互動介面',
    description: '由 AI 自動產出統計摘要卡片、視覺化圖表、篩選器、關鍵字搜尋、CSV 匯出或 3D 互動場景。',
    keyDeliverable: '可操作的網頁原型與即時預覽',
    slideRef: 'P.69',
  },
  {
    stepNumber: 4,
    title: '驗證修正',
    subtitle: '數據查核、資安把關與多輪優化',
    description: '回到原始資料核對統計數字，執行交叉查證（問 A 也問 B），檢查個資保護、API 金鑰安全與手機版面。',
    keyDeliverable: '通過四項檢查的穩定版本',
    slideRef: 'P.69, P.74–P.75',
  },
  {
    stepNumber: 5,
    title: '分享部署',
    subtitle: '直接分享或正式上線發布',
    description: '依需求選擇「直接分享」（Gemini 分享連結 / Google Sites）或「正式部署」（GitHub + Vercel / Netlify / GitHub Pages）。',
    keyDeliverable: '可公開存取與說明的正式網址',
    slideRef: 'P.69, P.71',
  },
];

export const PROMPT_FOUR_PILLARS = [
  { key: '資料', detail: '提供什麼資料、每個欄位分別代表什麼意義' },
  { key: '分析重點', detail: '想回答的核心問題與需要比較分析的對象' },
  { key: '圖表與互動', detail: '指定圖表類型（長條/折線/環圈）、篩選條件與互動方式' },
  { key: '呈現方式', detail: '版面配置、繁體中文介面語言與手機/桌機適用裝置' },
];

export const PRE_PUBLISH_CHECKS: PrePublishCheck[] = [
  {
    id: 'check-data',
    number: 1,
    title: '資料驗證',
    description: 'AI 產生的圖表不代表數據一定正確，必須回到原始 PDF / CSV 核對所有統計數字與加總。',
    actionRule: '採用「交叉查證」：問 A 模型也問 B 模型，相互檢查誤差與更正方式。',
  },
  {
    id: 'check-privacy',
    number: 2,
    title: '個資保護',
    description: '上傳資料至公開模型或發布網站前，確認完全不含學生姓名、學號或可辨識個人之小數值。',
    actionRule: '少於 3 人的類別不列出，原始 Excel / CSV 檔案不放進公開 GitHub 儲存庫。',
  },
  {
    id: 'check-apikey',
    number: 3,
    title: 'API 金鑰安全',
    description: '任何 Gemini 或第三方 API 金鑰絕對不可暴露在前端 HTML/JS 程式碼或公開的儲存庫中。',
    actionRule: '一律透過伺服器端路由（如 Express /api/*）或環境變數呼叫 API。',
  },
  {
    id: 'check-qa',
    number: 4,
    title: '功能測試',
    description: 'AI 產生的網站不代表可以直接上線，須實際點擊所有篩選、搜尋、匯出與連結按鈕。',
    actionRule: '在桌機（1440px）與手機（390px）雙重檢視版面是否溢位或遮擋。',
  },
];

export const RECOMMENDED_ACCOUNTS: RecommendedAccount[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/',
    purpose: '管理網站原始碼與版本控制',
    features: '支援與 AI Studio 同步，亦可使用 GitHub Pages 發布靜態網站',
    preRegisterRequired: true,
  },
  {
    name: 'Vercel',
    url: 'https://vercel.com/',
    purpose: '自動化網站部署與全球 CDN 託管',
    features: '連接 GitHub 即自動部署、提供正式網址與網站訪客分析功能',
    preRegisterRequired: true,
  },
  {
    name: 'Netlify',
    url: 'https://netlify.com/',
    purpose: '拖曳上傳即時發布靜態網頁',
    features: '將 Gemini Canvas 產生的 index.html 資料夾拖曳至 app.netlify.com/drop 即可上線',
    preRegisterRequired: false,
  },
  {
    name: 'Google Sites',
    url: 'https://sites.google.com/',
    purpose: '整合教學資源與課程成果頁面',
    features: '支援「整頁嵌入 HTML 程式碼」，可快速建立專屬分享網址',
    preRegisterRequired: false,
  },
];

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'wi-01',
    code: 'PREP-01',
    phase: '課前準備',
    methodScope: 'all',
    methodLabel: '共同規範',
    title: '使用 Gmail 預先註冊 GitHub 與 Vercel 帳號',
    description: '確保後續能進行原始碼版控同步與正式網站自動化部署。',
    deliverable: '已啟用的 GitHub 與 Vercel 帳號',
    priority: '必要',
    slideRef: 'P.14, P.46',
  },
  {
    id: 'wi-02',
    code: 'PREP-02',
    phase: '課前準備',
    methodScope: 'all',
    methodLabel: '共同規範',
    title: '準備 Netlify Drop 與 Google Sites 發布空間',
    description: '熟悉免指令拖曳部署 (app.netlify.com/drop) 與 Google Sites 整頁嵌入功能。',
    deliverable: '可用的教學成果展示空間',
    priority: '建議',
    slideRef: 'P.14, P.23–P.35',
  },
  {
    id: 'wi-03',
    code: 'PREP-03',
    phase: '課前準備',
    methodScope: 'all',
    methodLabel: '共同規範',
    title: '安裝建議 AI 桌面版與瀏覽器外掛',
    description: '依作業系統安裝 Gemini / ChatGPT / Claude Desktop（認明官方網址），並視需要加入 Chrome 外掛。',
    deliverable: '完成設定的 AI 工作環境',
    priority: '建議',
    slideRef: 'P.3–P.6',
  },
  {
    id: 'wi-04',
    code: 'DATA-01',
    phase: '匯入與需求',
    methodScope: 'all',
    methodLabel: '共同規範',
    title: '盤點原始資料並執行去識別化處理',
    description: '整理 Excel、CSV 或 PDF 檔案，移除姓名、學號及小於 3 人的可回推欄位；原始檔不放入公開專案。',
    deliverable: '安全合規的乾淨資料集',
    priority: '必要',
    slideRef: 'P.58, P.61, P.75',
  },
  {
    id: 'wi-05',
    code: 'DATA-02',
    phase: '匯入與需求',
    methodScope: 'all',
    methodLabel: '共同規範',
    title: '撰寫包含「四件事」的第一句提示詞',
    description: '明確寫出資料欄位定義、分析比較重點、圖表與篩選互動需求，以及繁體中文響應式呈現方式。',
    deliverable: '高品質結構化 Prompt',
    priority: '必要',
    slideRef: 'P.33, P.57, P.70',
  },
  {
    id: 'wi-06',
    code: 'M1-01',
    phase: '建置與迭代',
    methodScope: 'gemini-canvas',
    methodLabel: '方法一 · Gemini Canvas',
    title: '於 Gemini 開啟 Canvas 生成第一版互動儀表板',
    description: '上傳 PDF 或數據表，以一句話完成統計卡片、環圈圖與長條圖原型，並透過三輪追問補齊篩選、搜尋與 CSV 匯出。',
    deliverable: '單頁響應式 HTML App 程式碼',
    priority: '必要',
    slideRef: 'P.15–P.34',
  },
  {
    id: 'wi-07',
    code: 'M2-01',
    phase: '建置與迭代',
    methodScope: 'google-ai-studio',
    methodLabel: '方法二 · Google AI Studio',
    title: '使用 AI Studio Build 開發進階視覺化與 3D 網站',
    description: '整合 Three.js 3D 場景、深色主題、各構面代表色與執掌矩陣，並確保 AI 助教類專案之 API Key 僅存於伺服器端。',
    deliverable: '多模組 React + 3D 互動系統',
    priority: '必要',
    slideRef: 'P.36–P.54',
  },
  {
    id: 'wi-08',
    code: 'M3-01',
    phase: '建置與迭代',
    methodScope: 'chatgpt-codex',
    methodLabel: '方法三 · ChatGPT Codex',
    title: '以 Codex 開發長期維護型問卷趨勢分析網站',
    description: '設定 @Sites 與目標使用對象（教師與助教），匯入跨學期問卷 CSV 建置各題平均與趨勢比較圖表。',
    deliverable: '可持續擴充的課程分析專案',
    priority: '進階',
    slideRef: 'P.55–P.58',
  },
  {
    id: 'wi-09',
    code: 'M4-01',
    phase: '建置與迭代',
    methodScope: 'claude-code',
    methodLabel: '方法四 · Claude Code',
    title: '建立可重複執行的 Python 資料處理與建置管線',
    description: '拆分為 parse.py（統一名稱與一致性檢查）、analyze.py（描述統計）與 build.py（嵌入地圖產出公開版）。',
    deliverable: '自動化資料管線腳本與公開網頁',
    priority: '進階',
    slideRef: 'P.59–P.62',
  },
  {
    id: 'wi-10',
    code: 'VER-01',
    phase: '驗證與安全',
    methodScope: 'all',
    methodLabel: '共同規範',
    title: '回到原始文件逐項核對統計數字並交叉查證',
    description: '抽查儀表板 KPI、平均數與總人次是否與 PDF/CSV 一致，必要時問 A 模型也問 B 模型交叉驗證。',
    deliverable: '數據核對紀錄（零誤差確認）',
    priority: '必要',
    slideRef: 'P.34, P.53, P.75',
  },
  {
    id: 'wi-11',
    code: 'VER-02',
    phase: '驗證與安全',
    methodScope: 'all',
    methodLabel: '共同規範',
    title: '檢查個資隱私防護與 API 金鑰安全',
    description: '確認公開版程式碼與靜態資料無個人敏感資訊、無外洩 API Key，且自動腳本已阻斷可回推少數個案之輸出。',
    deliverable: '資安與隱私合規檢核完成',
    priority: '必要',
    slideRef: 'P.54, P.61, P.75',
  },
  {
    id: 'wi-12',
    code: 'VER-03',
    phase: '驗證與安全',
    methodScope: 'all',
    methodLabel: '共同規範',
    title: '執行跨裝置響應式與互動功能測試',
    description: '實測所有下拉篩選、關鍵字搜尋、圖表連動、CSV 匯出與手機版（390px）顯示是否正常無裁切。',
    deliverable: '桌機與手機測試通過紀錄',
    priority: '必要',
    slideRef: 'P.52, P.75',
  },
  {
    id: 'wi-13',
    code: 'DEP-01',
    phase: '分享與部署',
    methodScope: 'gemini-canvas',
    methodLabel: '方法一 · Gemini Canvas',
    title: '將 HTML 成果嵌入 Google Sites 或拖曳至 Netlify',
    description: '於 Google Sites 插入「整頁嵌入程式碼」並設為首頁刪除空白頁，或將 index.html 資料夾拖曳至 Netlify Drop。',
    deliverable: '可公開瀏覽的正式網頁連結',
    priority: '必要',
    slideRef: 'P.23–P.31, P.35',
  },
  {
    id: 'wi-14',
    code: 'DEP-02',
    phase: '分享與部署',
    methodScope: 'google-ai-studio',
    methodLabel: '方法二 · Google AI Studio',
    title: '將專案同步至 GitHub 並連結 Vercel 自動部署',
    description: '於 AI Studio 建立公開/私有 GitHub repository 並推送程式碼，再到 Vercel Import 專案完成正式上線。',
    deliverable: 'Vercel 正式網址 (*.vercel.app)',
    priority: '必要',
    slideRef: 'P.45–P.50',
  },
  {
    id: 'wi-15',
    code: 'DEP-03',
    phase: '分享與部署',
    methodScope: 'chatgpt-codex',
    methodLabel: '方法三 · ChatGPT Codex',
    title: '使用 ChatGPT Sites 發布並啟用訪客統計分析',
    description: '完成預覽確認後直接請 Codex 部署，並透過 Sites 分析頁追蹤訪客數與瀏覽次數。',
    deliverable: 'ChatGPT Sites 分享網址與流量追蹤',
    priority: '建議',
    slideRef: 'P.55, P.58',
  },
  {
    id: 'wi-16',
    code: 'DEP-04',
    phase: '分享與部署',
    methodScope: 'claude-code',
    methodLabel: '方法四 · Claude Code',
    title: '透過 GitHub Pages 發布靜態公開儀表板',
    description: '僅提交去識別化後的靜態產出至 GitHub 並啟用 GitHub Pages，對外提供穩定長效的公開網址。',
    deliverable: 'GitHub Pages 公開服務網址',
    priority: '進階',
    slideRef: 'P.59–P.67',
  },
];

export const PRESENTATION_CHAPTERS: PresentationChapter[] = [
  {
    id: 'ch-intro',
    order: '01',
    title: '講者簡歷與 AI 工具生態系',
    slideStart: 1,
    slideEnd: 11,
    summary: '介紹講者資歷與獲獎、10 種 AI 工具與 3 個外掛、桌面版應用、生成式 AI 十大核心應用、提示語秘笈及今日三大主軸。',
    keyTopics: ['講者簡歷與 12 項重要獎項', '10 種 AI 工具與 3 個 Chrome 外掛', '三大 AI 桌面版特色', '生成式 AI 十大核心應用與五大價值'],
  },
  {
    id: 'ch-overview',
    order: '02',
    title: '四大工具總覽與課前帳號準備',
    slideStart: 12,
    slideEnd: 14,
    summary: '全景對照 Gemini Canvas、Google AI Studio、ChatGPT Codex 與 Claude Code 的特色與用途，並說明預先申請四個帳號。',
    keyTopics: ['四種 AI 網站建置工具比較表', 'GitHub / Vercel / Netlify / Google Sites 帳號', '共同流程與教學核心概念預告'],
  },
  {
    id: 'ch-m1',
    order: '03',
    title: '方法一：Gemini Canvas 與快速實作',
    slideStart: 15,
    slideEnd: 35,
    summary: '從 Gemini Canvas 操作介面、Vibe 詞典、太白詩萃發布至 Google Sites 完整圖解，到案例一（校務發展計畫 PDF 轉互動儀表板）與 Netlify 拖曳上線。',
    keyTopics: ['Canvas 三步驟實作流程', 'Google Sites 整頁嵌入 7 步驟教學', '案例一第一句提示詞與三輪追問', 'Netlify Drop 拖曳部署'],
  },
  {
    id: 'ch-m2',
    order: '04',
    title: '方法二：Google AI Studio 與 3D 視覺化',
    slideStart: 36,
    slideEnd: 54,
    summary: '運用 AI Studio Build 打造含 Three.js 3D 路思義教堂的校務藍圖網站，完整演練 GitHub sync 與 Vercel 部署，並延伸至計算機組織 AI 助教。',
    keyTopics: ['Build 功能與 3D 策略星圖', 'GitHub 託管 + Vercel 自動部署流程', '案例二與教務處稽核追蹤儀表板', 'AI 助教伺服器端金鑰安全與蘇格拉底提問'],
  },
  {
    id: 'ch-m3',
    order: '05',
    title: '方法三：ChatGPT Codex 協作開發',
    slideStart: 55,
    slideEnd: 58,
    summary: '針對長期維護型網站，示範以對象、內容、資料三要素撰寫提示詞，將去識別化問卷 CSV 製成分析網站並以 Sites 部署追蹤流量。',
    keyTopics: ['Codex 三步協作開發與維護', '案例三：學習回饋問卷互動分析', '排除學生姓名學號與抽樣核對'],
  },
  {
    id: 'ch-m4',
    order: '06',
    title: '方法四：Claude Code 與進階專案集群',
    slideStart: 59,
    slideEnd: 68,
    summary: '建立可重複執行的 Python 資料管線（parse / analyze / build）與嚴格去識別化，產出高中生源儀表板，並展示高鐵、台鐵、捷運與 3D 校園等延伸成果。',
    keyTopics: ['資料 → 腳本 → 網頁可重複架構', '少於 3 人隱匿與自動防呆建置', '111–115 高中生源儀表板 (441 校 / 14,910 人次)', '交通動態與東海 3D 校園等 7 項延伸案例'],
  },
  {
    id: 'ch-synthesis',
    order: '07',
    title: '共同五步流程、教學觀念與發布前檢查',
    slideStart: 69,
    slideEnd: 76,
    summary: '歸納五步共通流程、好提示詞的四件事、直接分享與正式部署雙路徑、循序漸進教學法與正式發布前四項檢查。',
    keyTopics: ['不論哪種工具都是五步流程', '好的需求描述四件事', 'AI 時代學生應學會的五件事', '正式發布前四項檢查與交叉查證'],
  },
];
