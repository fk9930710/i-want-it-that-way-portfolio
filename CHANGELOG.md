# Changelog

## 2026-12-23 — Corrections

- Updated the *shēng dàn jìng mò chou* recognition to Vision Get Wild second-round selection.
- Removed the dead Google Drive player from `Editing Selection`; the end credits stay on the page.

## 2026-07-20 — Project films

- Added the complete *Clair de Lune* film and its VFX breakdown as two separate embedded YouTube sections.
- Added the *shēng dàn jìng mò chou* music video to its project page.

## 2026-07-20 — Homepage interface and readability

- Confirmed that the deployable website lives in the standalone `i-want-it-that-way-portfolio` subproject rather than the outer portfolio-data workspace.
- Rebuilt the homepage category area as a restrained portfolio interface with a view rail, status bar, six clear category panels, and a monochrome timeline.
- Changed the AI Concept Design listing thumbnail to the Kurosawa-style scene.
- Aligned the three costume / prop design images to the top of their gallery frames so the silhouettes and upper-body designs remain visible.
- Increased navigation, metadata, captions, project notes, interface labels, and other small supporting text to a readable size of roughly 10pt or larger.
- Fixed the homepage interface grid by pinning the header, tool rail, category canvas, and timeline to explicit rows and columns.

本檔案記錄作品集網站的重要內容、設計與功能變更。

## 2026-07-20

### 新增

- About 頁加入出生日期與地點、東國大學影像大學院學歷、Grass Jelly／Moonshine Studio 實習經歷，以及 TOEIC Gold Certificate／TOPIK Level 4 資訊；三種語言同步更新。
- Graphic Studies 新增簡潔的時間軸式封面與分類縮圖，以三段作品畫格呈現 2023—2025 的平面研究。
- 新增 `BEST SELECTION` 分類，依序收錄 OpenCanvas、MARK、BITE BACK 與 M Mission。
- 新增繁體中文正式語言選項，與 English、한국어 共用可保存的語言切換機制。
- `AI Post Production` 加入 `Mark_vfx.mp4` 自架播放器，並以影片畫格更新封面與縮圖。
- 新增 `Graphic Studies` 正式專案頁與完整圖片畫廊。
- 新增 `Editing Selection` 正式專案頁、Google Drive 影片播放器與片尾名單圖片。
- `AI Concept Design` 加入服裝／美術道具設計、color mood board、材質與場景研究，所有圖片皆可開啟放大視窗。
- About 頁加入個人照片。
- 將 `MARK` 整理為正式專案頁，加入一張主劇照、兩張 supporting still、影展公開限制與 AI-assisted production 說明。
- 在 `Blinking Bullet` 頁面加入可直接瀏覽的 NND News 網站視窗與外部開啟連結。
- `Rolls-Royce AI Brand Film` 加入 YouTube 成片、JSON prompt、精簡影片 prompt、生成關鍵圖與 prompt-to-coverage 流程版面。
- `Premiere Pro Production Tools` 改為正式專案內容，加入 JSX Runner、Shot Log Metadata Importer 與 Sequence Turnover Packager。
- Premiere 工具頁加入實際 JSX Runner、CSV 場記表與 Premiere Pro Log Note 結果截圖。
- Sequence Turnover Packager 加入 nested sequence 追蹤、used media 收集、Resolve XML、Premiere 參考 XML、報告與 preflight 說明。

### 調整

- About 頁移除舊的幾何背景與 `I BUILD WHAT THE IMAGE NEEDS.`，改成照片和基本資訊並列；右側定位文字移除多餘主詞。
- 首頁移除 `I CREATE IMAGES, BUILD TOOLS, AND TELL STORIES.`，保留正常尺寸的核心介紹，並重新限制 `I WANT IT THAT WAY` 字級以避免被容器裁切。
- 重新同步 `portfolio-data/source-pdf/extracted-images` 的校色版本，更新網站中由 PDF 來源建立的專案圖片；TIFF 來源轉為 sRGB PNG，避免再次產生 CMYK 色差。
- `Premiere Pro Production Tools` 的分類縮圖與專案封面改為正面、置中的實際工具視窗，完整保留大部分介面；幾何元素退為低對比背景，不再旋轉或過度裁切主畫面。
- `Clair de Lune` 專案頁替換為 `圖片製作/Clair de Lune` 中最新的封面版本。
- 所有專案卡片的短說明補齊 English、한국어與繁體中文翻譯，切換語言時會與專案名稱區塊同步更新。
- `Concept Art Studies` 的封面與分類縮圖改為 `SELECTED IMAGE · 04`。
- Premiere Pro Production Tools 封面與縮圖改為實際 JSX Runner 視窗結合幾何介面裝飾。
- Rolls-Royce AI Brand Film 的 JSON、prompt 與 keyframe 改為可放大，並補充各階段在 coverage workflow 中的用途。
- 首頁 `I WANT IT THAT WAY` 放大為頁面最大識別文字。
- 同步替換 `portfolio-data` 中更新過色彩的網站圖片，並完成 80 個公開素材路徑稽核。
- `M Mission` 改用新縮圖、作品集封面與三張新劇照；封面文字直接疊在圖片右側黑色區域，並裁掉播放器截圖的上下黑邊。
- 修正 `M Mission` 文字說明：撕紙僅為作品集封面排版，不再描述為 title sequence 本身的視覺風格。
- `Clair de Lune` 改用新縮圖與封面，標題直接放入封面上方黑色區域。
- `Concept Art Studies` 與 `shēng dàn jìng mò chou` 分類縮圖統一為固定橫式比例；直式來源使用裁切，不再撐高整列。
- 移除作品卡圖片的飽和度／對比濾鏡，保留素材原始顏色。
- 全站專案介紹、流程、selected frames 與結尾說明區塊縮減不必要的上下留白。
- `Clair de Lune` 明確標示為個人作品；除演員外，導演、攝影、CG、合成、剪輯與整體製作皆由本人完成。
- `BITE BACK` 確認正式拼法，角色更新為 Grass Jelly 導演組實習。
- 將 `CONCEPTS 0035` 與 `Environment Studies` 合併為 `Concept Art Studies`，時間範圍更新為 2023 至今。
- `AI Post Production` 工具更新為 Beeple AI、After Effects 與 Blender。
- `AI Video Generation` 更新為 Rolls-Royce AI brand film，補充 JSON prompt、GPT Image 2、Veo 3、Kling、Seedance、Runway 與 coverage workflow。

### 修正

- 修正 Port 5176 被舊開發行程占用時，圖片網址錯誤回傳 HTML、導致素材顯示 offline 的問題。
- 新增 Vercel 部署忽略規則，避免上傳 `.git`、`node_modules`、本地 build 與維護腳本。
- 新增 Vercel SPA rewrite，讓分類頁與個別專案網址能直接開啟或重新整理，不會回傳 404。

## 2026-07-19

### 新增

- 完成資料庫中尚未建立的 8 個作品頁：`AI Video Generation`、`AI Post Production`、`shēng dàn jìng mò chou`、`Clair de Lune`、`BITE BACK`、`CG Compositing Practice`、`CONCEPTS 0035`、`Environment Studies`。
- 為上述專案加入分類縮圖、角色／狀態資訊、作品說明與完整比例圖片畫廊。
- 新增 `Storyboard Viewer` 完整專案頁，整合 JSON 分鏡資料、AI 圖片生成 workflow、裝置 mockup 與線上 Viewer。
- 新增 `M Mission` CG 專案頁，包含主視覺、六張實際播出畫面、製作角色與公開限制說明。
- 在 `Blinking Bullet` 專案頁加入可直接播放的 YouTube 官方預告片與外部觀看連結。
- 新增 `Blinking Bullet` VR 戰地攝影遊戲專案頁，包含遊戲機制、相機介面、戰場畫面、新聞平台與獲獎資訊。
- 從既有作品集 PDF 第 23、24 頁整理並複製 Blinking Bullet 網站用素材。
- 新增 OpenGrade 調色前／調色後對照區塊。
- 新增 OpenGrade 實際輸出圖片，並保留產品 mockup 與完整 UI 截圖。
- 新增 `CHANGELOG.md`，集中記錄網站更新。

### 調整

- 將來源資料夾中的 `BILE BUCK` 依正式名稱修正為 `BITE BACK`。
- 對年份、工具或角色尚未確認的專案採用保守的 `Study / R&D` 描述，避免推測 credit。
- `Storyboard Viewer` 分類調整為 `AI` 與 `APPS / TOOLS`，不再加入 Visual。
- 網站素材來源切換至 `portfolio-pdf/data/portfolio-data`，並參考 `portfolio-pdf/data/image-usage.json` 的來源與裁切規則。
- 以 `Blinking Bullet` 取代 Game 分類原本的 `Real-time World` 暫定專案。
- OpenGrade 分類頁縮圖改用 MacBook 產品 mockup。
- OpenGrade 專案頁的產品 mockup 改為完整顯示，不再裁掉螢幕上緣。
- `Procedural Materials` 移出 `APPS / TOOLS`，僅保留於 `CG`。
- 奇數數量的作品列表不再以灰色底補滿第二欄，未使用區域保持乾淨背景。
- 將 OpenCanvas Demo 移到技術流程與功能細節之前，先展示成果再解釋方法。
- 將 OpenGrade Before / After 結果移到技術流程之前。
- 首頁五大領域改以 `CG`、`APPS / TOOLS`、`GAME`、`VISUAL`、`AI` 為最大標題。
- 移除首頁分類卡片的宣言式句子，例如 `I BUILD IMAGES & WORLDS.`。
- 分類頁改以領域名稱作為主標題，不再重複宣言式文案。

## 2026-07-18

### 新增

- 建立 OpenGrade 專案頁，包含定位、工作流程、功能、狀態與 GitHub 連結。
- 建立 OpenCanvas 專案頁，包含 AI 畫布操作、圖層、逐格動畫與輸出流程。
- 建立 Premiere Workflow Plugin 專案頁暫定版本。
- 建立 AI Concept Design 專案頁，說明 Midjourney 到 ComfyUI 的製作流程。
- 新增 Contact 頁面與頁尾聯絡資訊。
- 新增 Instagram、GitHub 與電子郵件連結。
- OpenGrade 與 OpenCanvas 同時加入 `APPS / TOOLS` 和 `AI` 分類。

### 調整

- 網站資訊架構改為五個獨立分類頁，而非單頁篩選器。
- 首頁改為自我介紹與五大領域入口，不直接堆放所有專案。
- 分類頁壓縮標題區與導覽列高度，讓作品更快進入首屏。
- 專案依指定順序排列，保留多領域標籤與獨立詳情頁。
- OpenGrade 縮圖改用實際 UI，專案內頁加入 MacBook mockup。
- OpenCanvas 縮圖改用 MacBook mockup，內頁加入角色圖片與動態 GIF。
- 頁尾重新排列為中央行動邀請，社群連結靠右。

### 修正

- 修正分類頁標題區過多空白與分類選項佔用空間過大的問題。
- 修正手機版專案頁的水平溢出。
- 固定開發預覽使用 Port `5176`。

## 2026-07-20 — 正式語言切換

### 新增

- 新增 English / 한국어 語言選單，涵蓋首頁、分類、About、Contact 與專案內頁。
- 語言選擇會儲存在瀏覽器中，換頁或重新整理後仍保留。
- 同步更新頁面 `lang`、導覽與圖片輔助文字，讓切換不只是視覺標籤。

## 2026-07-20 — CG 與圖片展示更新

### 新增

- 以自架 1080p MP4 建立 `Dune: Part Two VFX Recreation` 專案，不依賴 YouTube。
- 專案圖片新增可用滑鼠、觸控或 Escape 操作的大圖燈箱。

### 調整

- 以 Dune VFX recreation 取代 `Procedural Materials`，舊網址會導向新專案。
- M Mission 補充主要 shader 由本人設計與製作。
- Concept Art Studies 的直式作品拆成上下兩個橫向裁切。
- Premiere Pro CSV 圖片裁去多餘邊緣，媒體容器與其他淺灰底統一改為黑色系。

## 素材管理原則

- `圖片製作` 是原始素材整理區。
- 網站使用素材時，必須先複製到 `public/images/<project>/`，避免原始資料夾重新整理後造成網站路徑失效。
- 大型 PNG mockup 另輸出較小的網站用 JPEG，保留畫質並降低載入量。
