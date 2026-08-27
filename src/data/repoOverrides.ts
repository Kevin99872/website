export interface RepoOverride {
  title: { zh: string; en: string }
  description: { zh: string; en: string }
  tag: { zh: string; en: string }
  featured?: boolean
}

// Manual bilingual copy for repos whose GitHub description is empty/terse,
// keyed by repo name. Everything else (stars, language, links, thumbnail)
// still comes live from the GitHub API.
export const repoOverrides: Record<string, RepoOverride> = {
  'Information-related-license-exam-practice-system': {
    title: { zh: '資訊相關證照題庫練習系統', en: 'IT Certification Exam Practice System' },
    description: {
      zh: '一套資訊相關證照的題庫練習系統，可依題型出題、作答並即時對答案，協助準備國家技術士證照考試。',
      en: 'A question-bank practice system for IT certification exams — generates questions by category, lets users answer, and grades instantly to help prep for national technician exams.',
    },
    tag: { zh: '題庫系統', en: 'Exam Question Bank' },
    featured: true,
  },
  KTISV: {
    title: { zh: 'KTISV', en: 'KTISV' },
    description: {
      zh: '以 C# 開發的系統專案，聚焦於資料處理與流程自動化。',
      en: 'A C# system project focused on data processing and workflow automation.',
    },
    tag: { zh: 'C# 系統', en: 'C# System' },
  },
  'Go-to-your-job-opening-wishing-well': {
    title: { zh: '許願池求職小工具', en: 'Job-Opening Wishing Well' },
    description: {
      zh: '以 Python 撰寫的趣味小工具，靈感來自「向許願池許願找工作」。',
      en: 'A playful Python utility inspired by wishing for a job opening at a wishing well.',
    },
    tag: { zh: 'Python 小工具', en: 'Python Utility' },
  },
  'class-AI-Programming-Design': {
    title: { zh: 'AI 程式設計課程作業', en: 'AI Programming Design Coursework' },
    description: {
      zh: '大學課程「人工智慧程式設計」的作業與練習，使用 Jupyter Notebook 紀錄模型實作過程。',
      en: 'Coursework and exercises for the "AI Programming Design" university class, documented in Jupyter Notebooks.',
    },
    tag: { zh: '課程作業', en: 'Coursework' },
  },
  'History-program-training': {
    title: { zh: '歷程程式訓練', en: 'Programming History & Training' },
    description: {
      zh: 'C# 程式設計練習與訓練歷程紀錄。',
      en: 'A record of C# programming exercises and training practice.',
    },
    tag: { zh: 'C# 練習', en: 'C# Practice' },
  },
  TQC_python_test: {
    title: { zh: 'TQC Python 練習程式', en: 'TQC Python Practice' },
    description: {
      zh: '為 TQC Python3 證照考試準備的練習程式集合。',
      en: 'A collection of practice programs prepared for the TQC Python3 certification exam.',
    },
    tag: { zh: '證照練習', en: 'Certification Practice' },
  },
  'Training-CPE-problem': {
    title: { zh: '競程訓練題解', en: 'Competitive Programming Training' },
    description: {
      zh: '以 C++ 撰寫的競賽型程式設計（CPE）練習題解。',
      en: 'C++ solutions for competitive programming exercises (CPE) training.',
    },
    tag: { zh: '演算法練習', en: 'Algorithm Practice' },
  },
  'Basic-DataBase-System-Project': {
    title: { zh: '簡易資料庫管理系統', en: 'Basic Database Management System' },
    description: {
      zh: '一個簡易的資料庫管理系統，練習資料表設計與 SQL 操作。',
      en: 'A simple database management system built to practice schema design and SQL operations.',
    },
    tag: { zh: '資料庫專案', en: 'Database Project' },
  },
  kevinwebsite: {
    title: { zh: '個人網站 v1（日系舊版）', en: 'Personal Website v1 (Legacy)' },
    description: {
      zh: '我的第一版個人網站，使用 HTML／SCSS／JavaScript 打造，也是這個新版網站的內容與靈感來源。',
      en: 'My first personal website, built with HTML / SCSS / JavaScript — the content and inspiration source for this new site.',
    },
    tag: { zh: '個人網站', en: 'Personal Website' },
    featured: true,
  },
  'programming-langledge-Note': {
    title: { zh: '程式語言學習筆記', en: 'Programming Language Notes' },
    description: {
      zh: '學習各種程式語言過程中整理的筆記與心得。',
      en: 'Notes and takeaways collected while learning various programming languages.',
    },
    tag: { zh: '學習筆記', en: 'Study Notes' },
  },
}

// Repos to hide from the auto-filled portfolio (profile README repo, etc.)
export const excludedRepoNames = ['kevin99872']
