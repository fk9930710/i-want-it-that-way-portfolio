import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { applyLocale, localeLabels, localeNames } from "./i18n";
import "./styles.css?v=20260720-8";

const sections = [
  { slug: "best", label: "BEST SELECTION", no: "00", text: "先看最能代表我的四個核心專案。", visual: "blue" },
  { slug: "cg", label: "CG", no: "01", verb: "I BUILD", line: "IMAGES & WORLDS", text: "3D、Look Development、Shader、Geometry Nodes 與合成。", visual: "orb" },
  { slug: "tools", label: "APPS / TOOLS", no: "02", verb: "I MAKE", line: "TOOLS THAT WORK", text: "我為實際製作問題開發可以使用的工具與介面。", visual: "shards" },
  { slug: "game", label: "GAME", no: "03", verb: "I CREATE", line: "REAL-TIME SPACE", text: "Unreal Engine、互動體驗、即時場景與遊戲實驗。", visual: "beam" },
  { slug: "visual", label: "VISUAL", no: "04", verb: "I DIRECT", line: "IMAGES IN MOTION", text: "短片、剪輯、Motion Design 與平面視覺。", visual: "blue" },
  { slug: "ai", label: "AI", no: "05", verb: "I CONTROL", line: "NEW WORKFLOWS", text: "把 AI 整合進前期、製作與後期，而不是只接受生成結果。", visual: "door" },
];

const projects = [
  { id: "mark", order: 1, bestOrder: 2, no: "01", title: "MARK", note: "I directed a short film and built a production system around it.", description: "《MARK》是一部目前進入影展投遞階段的短片。這個專案也成為我測試 AI 分鏡、製作流程工具與後期方法的核心案例。", year: "2026", tags: ["visual", "ai", "best"], roles: ["Direction", "Editing", "CG"], status: "Festival Circuit", thumbnail: "/images/mark/frame-01.png" },
  { id: "opengrade", order: 2, no: "02", title: "OpenGrade", note: "I let AI build an editable grading workflow with me.", description: "OpenGrade 是一個讓 AI 參與影像調色流程的創作工具原型。", year: "2026", tags: ["tools", "ai", "visual"], roles: ["Development", "Design"], status: "R&D", visual: "grade" },
  { id: "opencanvas", order: 3, bestOrder: 1, no: "03", title: "OpenCanvas", note: "I let AI draw, layer, and animate on a pixel canvas.", description: "OpenCanvas 是一個讓 AI 直接操作畫布、分圖層並製作像素動畫的創作工具。", year: "2026", tags: ["tools", "ai", "best"], roles: ["Development", "Design"], status: "R&D", visual: "canvas" },
  { id: "storyboard", order: 4, no: "04", title: "Storyboard Viewer", note: "A structured storyboard workflow from JSON generation to on-set review.", description: "我把 AI 分鏡生成、JSON 鏡頭資料與現場瀏覽工具整理成同一套 workflow，減少找圖、對鏡號與版本更新的時間。", year: "2026", tags: ["tools", "ai"], roles: ["Development", "Design"], status: "Released", visual: "shards" },
  { id: "premiere-plugin", order: 5, no: "05", title: "Premiere Pro Production Tools", note: "I build small tools that remove friction from production and post workflows.", description: "以 JSX Runner 為基礎，開發場記 metadata 匯入、sequence turnover 與其他 Premiere Pro 製片流程工具。", year: "2026", tags: ["tools", "visual"], roles: ["Development", "Design"], status: "In Development" },
  { id: "ai-concept-design", order: 6, no: "06", title: "AI Concept Design", note: "I find the look, then refine and control it.", description: "以 Midjourney 建立美學方向，再透過 ComfyUI 做後續控制與調整的概念設計研究。", year: "2025—26", tags: ["ai", "visual"], roles: ["Design", "Direction"], status: "R&D", thumbnail: "/images/ai-concept-design/場景1.jpg" },
  { id: "dune-recreation", order: 3, no: "03", title: "Dune: Part Two VFX Recreation", note: "I recreated the film's explosive scale through compositing and CG character work.", description: "以《Dune: Part Two》的爆炸場景為目標進行 VFX recreation，主要在 After Effects 建立爆炸、沙塵、光線與畫面整合，人物則在 Blender 中製作。", year: "2024", tags: ["cg"], roles: ["CG", "Compositing"], status: "R&D", thumbnail: "/images/dune-recreation/poster.jpg" },
  { id: "m-mission", order: 1, bestOrder: 4, no: "01", title: "M Mission", note: "I directed and built a broadcast title sequence from concept to final delivery.", description: "在 Moonshine Studio 實習期間完成的 TV series title sequence。我提出的概念經內部審查後獲選，並由我擔任 Director 與 Visual Lead，參與從概念到實際製作的完整流程；片中的主要 shader 也由我製作。", year: "2023", tags: ["cg", "best"], roles: ["Direction", "CG", "Design", "Shader Design"], status: "Released", thumbnail: "/images/m-mission/thumbnail.png" },
  { id: "blinking-bullet", order: 1, no: "01", title: "Blinking Bullet", note: "A VR war correspondent game where the camera replaces the gun.", description: "玩家以戰地記者的身分進入戰場，用相機記錄事件；拍攝內容會進入虛構新聞平台，並影響後續敘事與結局。", year: "2024", tags: ["game"], roles: ["Direction", "CG", "Development", "Design"], status: "Released", visual: "beam" },
  { id: "ai-video-generation", order: 7, no: "07", title: "Rolls-Royce AI Brand Film", note: "I build enough AI-generated coverage to edit a coherent brand film.", description: "以 JSON prompt 規劃鏡頭，先用 GPT Image 2 建立影像，再透過 Veo 3、Kling、Seedance 與 Runway 生成 multishot 和單鏡頭素材，確保剪輯時有足夠 coverage。", year: "2025", tags: ["ai", "visual"], roles: ["Direction", "Editing", "Design"], status: "R&D", thumbnail: "/images/ai-video-generation/frame-01.png" },
  { id: "ai-post-production", order: 8, no: "08", title: "AI Post Production", note: "I test AI-assisted roto, depth, and alpha workflows for post-production.", description: "使用 Beeple AI、After Effects 與 Blender 測試人物 roto、depth map、alpha extraction 與後續合成流程。", year: "2025", tags: ["ai", "visual"], roles: ["CG", "Development"], status: "R&D", thumbnail: "/images/ai-post-production/poster.jpg" },
  { id: "sheng-dan-jing-mo-chou", order: 7, no: "07", title: "shēng dàn jìng mò chou", note: "I created the motion imagery for a satirical Taiwanese folk-culture MV.", description: "結合台灣民俗、政治諷刺、戲曲角色與選舉視覺的 MV side project。我負責整體動態影像，團隊共同完成音樂、聲音與平面設計。", year: "2024", tags: ["visual", "cg"], roles: ["CG", "Editing", "Design"], status: "Released", thumbnail: "/images/sheng-dan-jing-mo-chou/mv-01.png" },
  { id: "clair-de-lune", order: 2, no: "02", title: "Clair de Lune", note: "A personal CG short film made entirely by me, apart from the cast.", description: "2023 年完成的個人 CG short film。除了演員之外，導演、攝影、CG、合成、剪輯與整體製作皆由我獨立完成。", year: "2023", tags: ["cg", "visual"], roles: ["Direction", "Cinematography", "CG", "Editing", "Design"], status: "Released", thumbnail: "/images/clair-de-lune/thumbnail.png" },
  { id: "bite-back", order: 9, bestOrder: 3, no: "09", title: "BITE BACK", note: "I joined a major MV production as a directing-department intern.", description: "在 Grass Jelly 擔任導演組實習，跨越傳統攝影棚與虛擬製作環境參與現場流程，接觸專業器材、crew workflow 與大型影像製作。", year: "2023", tags: ["visual", "best"], roles: ["Direction Department Intern"], status: "Internship", thumbnail: "/images/bite-back/presentation.png" },
  { id: "cg-compositing", order: 3, no: "03", title: "CG Compositing Practice", note: "I combine live footage, energy effects, and atmospheric depth in one shot.", description: "以實拍素材為基礎的 CG / VFX compositing study，聚焦發光能量效果、空間層次、色彩整合與最後畫面的可信度。", year: "2024", tags: ["cg"], roles: ["CG"], status: "R&D", thumbnail: "/images/cg-compositing/final.png" },
  { id: "concepts-0035", order: 4, no: "04", title: "Concept Art Studies", note: "I collect concept art and environment studies developed from 2023 to now.", description: "整合 2023 至今的 concept art 與 environment studies，包含城市巷道、植被覆蓋結構、屋頂空間、燈光與 look development。", year: "2023—Now", tags: ["cg", "visual"], roles: ["CG", "Design"], status: "Ongoing", thumbnail: "/images/environment-studies/foliage.png" },
  { id: "editing", order: 5, no: "05", title: "Editing Selection", note: "I shape rhythm, performance, and visual continuity.", description: "剪輯作品選集，聚焦節奏、表演與畫面連續性的建立，並包含少量 VFX 處理。", year: "2024—26", tags: ["visual"], roles: ["Editing", "VFX"], status: "Released", thumbnail: "/images/editing-selection/cover.jpg" },
  { id: "graphics", order: 6, no: "06", title: "Graphic Studies", note: "I turn ideas into graphic systems and still images.", description: "平面設計與視覺研究，包含版式、海報與圖像系統。", year: "2023—25", tags: ["visual"], roles: ["Design"], status: "Released" },
];

const archiveProjectDetails = {
  "mark": { accent: "#ff654f", type: "SHORT FILM / FESTIVAL CIRCUIT", hero: "/images/mark/frame-01.png", headline: "I DIRECTED THE FILM AND BUILT THE WORKFLOW AROUND IT.", overview: ["《MARK》是一部關於一名男子臉前突然出現蘋果的短片，目前處於影展投遞階段。因首映權限制，網站僅公開劇照與製作資訊，不公開完整影片。", "製作過程中，我在前期開發、拍攝準備與後期工作導入 AI，也以這部短片作為分鏡生成、Storyboard Viewer、Premiere 製片工具與 AI 後期方法的實際測試案例。"], tools: "Direction · Editing · CG · AI-assisted Production", images: ["/images/mark/frame-02.png","/images/mark/frame-03.png"], labels: ["PRODUCTION STILL · 01","PRODUCTION STILL · 02"], note: "完整短片暫不公開；目前僅展示不影響影展首映資格的劇照與製作流程。" },
  "ai-video-generation": { accent: "#caa5ff", type: "ROLLS-ROYCE AI BRAND FILM", hero: "/images/ai-video-generation/frame-01.png", headline: "I GENERATE FOR COVERAGE, THEN EDIT THE FILM.", overview: ["我先用 JSON prompt 規劃場景、角色、構圖與鏡頭需求，再透過 GPT Image 2 建立關鍵圖片，作為後續 image-to-video 的視覺基礎。", "Veo 3 的畫面完成度最好；Kling 對明確動作與構想的執行較準確；Seedance 介於兩者之間、整體較平衡。我同時使用 Runway 生成大量 multishot 與單顆鏡頭版本，確保剪輯時有足夠 coverage，而不是依賴唯一一次生成。"], tools: "JSON Prompt · GPT Image 2 · Veo 3 · Kling · Seedance · Runway", videoId: "9wxmm5SV_DI", processImages: [{ src: "/images/ai-video-generation/workflow/children-json.png", label: "01 · STRUCTURED JSON / CHILDREN" },{ src: "/images/ai-video-generation/workflow/children-prompt.png", label: "02 · VIDEO PROMPT / CHILDREN" },{ src: "/images/ai-video-generation/workflow/children-frame.jpg", label: "03 · GENERATED KEYFRAME / CHILDREN" },{ src: "/images/ai-video-generation/workflow/valet-json.png", label: "04 · STRUCTURED JSON / VALET" },{ src: "/images/ai-video-generation/workflow/valet-prompt.png", label: "05 · VIDEO PROMPT / VALET" },{ src: "/images/ai-video-generation/workflow/hotel-frame.png", label: "06 · GENERATED KEYFRAME / VALET" }], images: ["/images/ai-video-generation/frame-01.png","/images/ai-video-generation/frame-02.png","/images/ai-video-generation/frame-03.png"], note: "Veo 3 提供較高的畫面完成度；Kling 更準確執行具體構想；Seedance 在視覺品質與可控性之間較平衡。" },
  "ai-post-production": { accent: "#83d7ff", type: "AI / VFX / POST-PRODUCTION", hero: "/images/ai-post-production/poster.jpg", headline: "I TEST AI INSIDE THE POST PIPELINE.", overview: ["這組測試把 AI 放進後期流程，而不是只用來生成完成畫面。使用 Beeple AI 建立 roto、depth 與 alpha 等中間素材，再帶入 After Effects 與 Blender 繼續合成和空間處理。", "我比較 source、mask 與 processed result，判斷哪些步驟能節省時間、哪些邊緣與細節仍需要人工修正。"], tools: "Beeple AI · After Effects · Blender", localVideo: "/images/ai-post-production/mark-vfx.mp4", videoEyebrow: "/ FINAL COMPOSITE", videoTitle: "WATCH THE VFX RESULT.", videoDescription: "MARK 的最終 VFX 合成片段，直接由作品集網站播放。", images: ["/images/ai-post-production/source.png","/images/ai-post-production/alpha.png","/images/ai-post-production/result.png"], labels: ["SOURCE","ALPHA / MASK","PROCESSED RESULT"] },
  "sheng-dan-jing-mo-chou": { accent: "#ff5fa2", type: "MV SIDE PROJECT / INTEGRATED CAMPAIGN", hero: "/images/sheng-dan-jing-mo-chou/mv-01.png", headline: "I BUILT THE MOTION LANGUAGE FOR A POLITICAL SATIRE.", overview: ["這個 side project 把 hip-hop、rap、台灣民俗文化與政治諷刺結合成 MV 與整合宣傳企劃。我負責整體 motion imagery，其他成員分別負責音樂、演唱與 graphic design。", "視覺以傳統戲曲角色、選票、冥紙、競選旗幟與新聞版面建立人間／陰間交錯的世界，並在一個月內完成。"], tools: "Premiere Pro · After Effects · Blender", videos: [{ id: "_r-coSxdVnA", eyebrow: "/ MUSIC VIDEO", title: "WATCH THE", emphasis: "MUSIC VIDEO." }], images: ["/images/sheng-dan-jing-mo-chou/mv-01.png","/images/sheng-dan-jing-mo-chou/mv-02.png","/images/sheng-dan-jing-mo-chou/mv-03.png","/images/sheng-dan-jing-mo-chou/mv-04.png","/images/sheng-dan-jing-mo-chou/ballot.png","/images/sheng-dan-jing-mo-chou/poster.png","/images/sheng-dan-jing-mo-chou/newspaper.png"], note: "Vision Get Wild Award · Silver Award" },
  "clair-de-lune": { accent: "#d9a27d", type: "PERSONAL CG SHORT FILM", hero: "/images/clair-de-lune/cover.png", headline: "I MADE THE FILM FROM CAMERA TO COMPOSITE.", overview: ["Clair de Lune 是我在 2023 年完成的個人 CG short film。除了演員之外，導演、攝影、場景與視覺設計、CG、合成、剪輯及整體製作皆由我獨立完成。", "其中一個場景以腳架拍攝，再於 Blender 補入 handheld camera motion；角色與攝影機透過 empty objects 組成電梯運動，讓實拍與 3D 空間共享同一組動態。"], tools: "Sony A6400 · Blender · After Effects", videos: [{ id: "BpkTedsFD5k", eyebrow: "/ FULL FILM", title: "WATCH THE", emphasis: "FULL FILM." }, { id: "sVH2HZzwW5o", eyebrow: "/ VFX BREAKDOWN", title: "SEE HOW IT", emphasis: "WAS BUILT." }], images: ["/images/clair-de-lune/frame-01.png","/images/clair-de-lune/frame-02.png","/images/clair-de-lune/frame-03.png","/images/clair-de-lune/frame-04.png"], note: "除演員演出外，所有製作工作皆由我完成；作品也促成 Grass Jelly 與 Moonshine Studio 的實習邀請。" },
  "bite-back": { accent: "#ff4c9b", type: "DIRECTION DEPARTMENT INTERNSHIP", hero: "/images/bite-back/presentation.png", headline: "I LEARNED HOW A LARGE MV SET ACTUALLY RUNS.", overview: ["2023 年於 Grass Jelly 擔任導演組實習，在傳統 set 與 virtual production 環境之間協助導演組與現場拍攝流程。", "這段經驗讓我直接理解大型製作如何分工、傳遞資訊、管理現場節奏，以及創意決策如何被轉化成可以執行的拍攝工作。"], tools: "Direction Department · On-set Production · Virtual Production", images: [] },
  "cg-compositing": { accent: "#ffbf69", type: "CG / VFX COMPOSITING STUDY", hero: "/images/cg-compositing/final.png", headline: "I BUILD THE EFFECT, THEN MAKE IT BELONG IN THE SHOT.", overview: ["這是一個以單一鏡頭完成的 CG compositing practice，將實拍 plate、發光能量效果、煙霧與空間層次整合在同一畫面中。", "製作重點是亮度、邊緣、反射、顏色污染與 atmospheric depth，讓高強度的視覺效果仍能留在原場景裡。"], tools: "Sony A6400 · After Effects", images: [] },
  "concepts-0035": { accent: "#5e8eff", type: "CONCEPT ART / ENVIRONMENT STUDIES", hero: "/images/environment-studies/foliage.png", headline: "I KEEP BUILDING WORLDS TO TEST THE IMAGE.", overview: ["這個專案整合我從 2023 年至今持續進行的 concept art 與 environment studies。作品不限定單一故事，而是用來測試空間、建築比例、植被、燈光、材質和視覺氣氛。", "部分畫面先在 Blender 建立場景與光線，再以 Photoshop 完成後期；環境作品則聚焦自然生長與硬表面的關係、電影式景深、暖色光源及空間尺度。"], tools: "Blender · Photoshop · Lighting · Look Development", images: ["/images/concepts-0035/frame-01.png","/images/concepts-0035/frame-02.png","/images/concepts-0035/frame-03.png?crop=top","/images/concepts-0035/frame-03.png?crop=bottom","/images/environment-studies/foliage.png","/images/environment-studies/rooftop.png"], labels: ["SELECTED IMAGE · 01","SELECTED IMAGE · 02","SELECTED IMAGE · 03A","SELECTED IMAGE · 03B","SELECTED IMAGE · 04","SELECTED IMAGE · 05"] },
  "dune-recreation": { accent: "#d8a45f", type: "VFX RECREATION / COMPOSITING STUDY", hero: "/images/dune-recreation/poster.jpg", headline: "I REBUILT THE BLAST FOR SCALE, LIGHT, AND IMPACT.", overview: ["這是一段以《Dune: Part Two》爆炸場景為目標的短篇 VFX recreation。我把重點放在爆炸亮度、沙塵層次、衝擊波與環境光線如何共同建立巨大尺度。", "主要合成與效果在 After Effects 完成；畫面中的人物則在 Blender 製作，再帶回合成中整合比例、動態、邊緣與光線。"], tools: "After Effects · Blender · VFX Compositing", localVideo: "/images/dune-recreation/dune-vfx.mp4", images: [], note: "4-second VFX study · Self-hosted directly in this portfolio." },
  "editing": { accent: "#7ba7ff", type: "EDITING / VFX SELECTION", hero: "/images/editing-selection/cover.jpg", headline: "I SHAPE THE CUT AROUND PERFORMANCE AND RHYTHM.", overview: ["這份選集以剪輯為主，從表演、節奏與視線關係建立畫面連續性，並在需要時加入少量 VFX 修整。", "網站不直接託管近 16 分鐘的高畫質檔案；影片透過 Google Drive 提供觀看，片尾名單則保留在頁面中供快速確認。"], tools: "Premiere Pro · After Effects · Editing · VFX", driveFileId: "1uzgY7xhxDXqwSnsBPO4DfI1w3em4Md_q", driveUrl: "https://drive.google.com/file/d/1uzgY7xhxDXqwSnsBPO4DfI1w3em4Md_q/view?usp=sharing", images: ["/images/editing-selection/credits.jpg"], labels: ["END CREDITS"] },
  "graphics": { accent: "#ef8b58", type: "GRAPHIC DESIGN / VISUAL STUDIES", hero: "/images/graphic-studies/FREE POSTER MOCK UP.jpg", headline: "I TURN EACH IDEA INTO ITS OWN GRAPHIC SYSTEM.", overview: ["這個專案整合海報、封面、包裝 mockup 與版式研究，保留每一組作品不同的視覺語言。", "我會依內容選擇字體、圖像密度、材質與印刷感，而不是把所有作品套進同一個固定風格。"], tools: "Photoshop · Illustrator · Layout · Art Direction", images: ["/images/graphic-studies/0715.jpg","/images/graphic-studies/MASSIVE-CD-MOCKUP.jpg","/images/graphic-studies/plastic_02.jpg","/images/graphic-studies/side stone v1.jpg","/images/graphic-studies/Layer 4.jpg","/images/graphic-studies/Free Plastic Wrapped Magazine Mockup.psd.jpg"], labels: ["POSTER STUDY","CD / OBJECT MOCKUP","PLASTIC STUDY","STONE / TYPE STUDY","LAYOUT STUDY","EDITORIAL MOCKUP"] }
};

const parseRoute = () => {
  const parts = window.location.pathname.split("/").filter(Boolean);
  if (!parts.length) return { page: "home" };
  if (parts[0] === "about") return { page: "about" };
  if (parts[0] === "contact") return { page: "contact" };
  if (parts[0] === "project") return { page: "project", id: parts[1] };
  if (parts[0] === "works") return { page: "works", section: parts[1] || "best" };
  return { page: "home" };
};

function useRoute() {
  const [route, setRoute] = useState(parseRoute);
  useEffect(() => { const fn = () => setRoute(parseRoute()); window.addEventListener("popstate", fn); return () => window.removeEventListener("popstate", fn); }, []);
  const go = path => { window.history.pushState({}, "", path); setRoute(parseRoute()); window.scrollTo(0, 0); };
  return [route, go];
}

function Header({ route, go, language, setLanguage }) {
  const [languageOpen, setLanguageOpen] = useState(false);
  useEffect(() => setLanguageOpen(false), [route.page, route.section, route.id]);
  useEffect(() => {
    const closeOnEscape = event => event.key === "Escape" && setLanguageOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  return <header className="site-header">
    <button className="brand" onClick={() => go("/")}>I WANT IT THAT WAY</button>
    <nav aria-label="Primary navigation">
      <button className={["works","project"].includes(route.page) ? "current" : ""} onClick={() => go("/works/best")}>WORKS</button>
      <button className={route.page === "about" ? "current" : ""} onClick={() => go("/about")}>ABOUT</button>
      <button className={route.page === "contact" ? "current" : ""} onClick={() => go("/contact")}>CONTACT</button>
      <div className="language-picker" data-i18n-skip>
        <button className="language" aria-label="Change language" aria-haspopup="menu" aria-expanded={languageOpen} onClick={() => setLanguageOpen(open => !open)}>{localeLabels[language]} <span>{languageOpen ? "⌃" : "⌄"}</span></button>
        {languageOpen && <div className="language-popover" role="menu" aria-label="Language">
          {Object.keys(localeNames).map(code => <button key={code} data-lang={code} className={language === code ? "active" : ""} role="menuitemradio" aria-checked={language === code} onClick={() => { setLanguage(code); setLanguageOpen(false); }}><span>{localeLabels[code]}</span><strong>{localeNames[code]}</strong><b>{language === code ? "●" : "○"}</b></button>)}
        </div>}
      </div>
    </nav>
  </header>;
}

function VectorScene({ type = "beam" }) { return <div className={`vector-scene scene-${type}`} aria-hidden="true"><span className="scene-shape one" /><span className="scene-shape two" /><span className="scene-shape three" /></div>; }

function OpenGradeVisual({ compact = false }) { return <div className={`grade-ui ${compact ? "grade-ui-compact" : ""}`} aria-label="OpenGrade interface placeholder">
  <div className="grade-top"><strong>OPENGRADE</strong><span>IMAGE_01.JPG</span><b>AI ASSISTED</b></div>
  <div className="grade-canvas"><div className="grade-image"><span>BEFORE</span><span>AFTER</span><i /></div><div className="grade-scopes"><i /><i /><i /></div></div>
  <div className="grade-stack"><span>EFFECT STACK</span><b>01 · EXPOSURE</b><b>02 · CURVES</b><b>03 · HUE RANGE</b><b>04 · MASK</b><em>+ ADD EFFECT</em></div>
  <div className="grade-assistant"><span>ASSISTANT</span><p>“Build a warm, controlled cinematic grade.”</p><b>4 STEPS APPLIED ↗</b></div>
</div>; }

const canvasSprite = ["..BBBB..", ".BPPPPB.", "BPPYYPPB", "BPPPPPPB", ".BPPPPB.", "..BPPB..", "..B..B..", ".BB..BB."];
function OpenCanvasVisual({ compact = false }) { return <div className={`canvas-ui ${compact ? "canvas-ui-compact" : ""}`} aria-label="OpenCanvas interface placeholder">
  <div className="canvas-top"><strong>OPENCANVAS</strong><span>SPRITE_01 · 8 FPS</span><b>AI DRAWING</b></div>
  <div className="canvas-tools"><span>TOOLS</span><b>✎</b><b>□</b><b>◩</b><b>⌁</b><b>＋</b></div>
  <div className="canvas-stage"><div className="pixel-board"><div className="pixel-sprite">{canvasSprite.flatMap((row,y) => [...row].map((pixel,x) => <i className={`pixel-${pixel}`} key={`${x}-${y}`} />))}</div></div></div>
  <div className="canvas-layers"><span>LAYERS</span><b>03 · HIGHLIGHT</b><b>02 · CHARACTER</b><b>01 · SHADOW</b><em>+ NEW LAYER</em></div>
  <div className="canvas-timeline"><span>FRAMES</span>{[1,2,3,4,5,6].map(frame => <i className={frame === 4 ? "active" : ""} key={frame}>{frame}</i>)}<b>▶</b></div>
  <div className="canvas-agent"><span>ASSISTANT LOG</span><p>draw → fill → new_layer → add_frame</p><b>REPLAY ↗</b></div>
</div>; }

function OpenCanvasMedia({ variant = "mockup" }) {
  if (variant === "animation") return <div className="opencanvas-result-media"><img src="/images/opencanvas/minion-jump.gif" alt="OpenCanvas 製作的小小兵逐格跳躍像素動畫" /><img src="/images/opencanvas/minion.png" alt="OpenCanvas 製作的小小兵像素角色" /></div>;
  return <div className="opencanvas-mockup-media"><img src="/images/opencanvas/macbook-mockup.jpg" alt="OpenCanvas 像素動畫編輯器顯示於 MacBook 上" /></div>;
}

function PremierePluginVisual({ compact = false }) { return <div className={`premiere-ui ${compact ? "premiere-ui-compact" : ""}`} aria-label="Premiere plugin interface placeholder">
  <div className="premiere-top"><strong>PREMIERE PRO</strong><span>WORKFLOW PANEL</span><b>PLUGIN</b></div>
  <div className="premiere-panel"><span>ACTIONS</span><b>01 · SELECT</b><b>02 · PROCESS</b><b>03 · APPLY</b><em>RUN WORKFLOW ↗</em></div>
  <div className="premiere-monitor"><i>PROGRAM MONITOR</i><div><img src="/images/premiere-tools/jsx-runner.png" alt="Premiere JSX Runner panel" /></div></div>
  <div className="premiere-timeline"><span>V2</span><i /><i /><i /><span>V1</span><i /><i /><i /><span>A1</span><i /><i /></div>
  <div className="premiere-log"><span>STATUS</span><p>READY INSIDE THE EDIT</p><b>00:00:12:18</b></div>
</div>; }

function GraphicTimelineVisual({ compact = false }) { return <div className={`graphic-timeline ${compact ? "graphic-timeline-compact" : ""}`} aria-label="Graphic Studies timeline preview">
  <div className="graphic-timeline-head"><strong>GRAPHIC STUDIES</strong><span>2023—25</span></div>
  <div className="graphic-timeline-track"><i>00:00</i><i>00:08</i><i>00:16</i><i>00:24</i></div>
  <div className="graphic-timeline-images"><img src="/images/graphic-studies/0715.jpg" alt="Graphic poster study" /><img src="/images/graphic-studies/MASSIVE-CD-MOCKUP.jpg" alt="Graphic object mockup" /><img src="/images/graphic-studies/plastic_02.jpg" alt="Graphic material study" /></div>
  <div className="graphic-timeline-foot"><span>V1</span><b /><b /><b /><em>POSTERS · OBJECTS · LAYOUT</em></div>
</div>; }

function ConceptVisual({ compact = false }) { return <div className={`concept-visual ${compact ? "concept-visual-compact" : ""}`} aria-label="AI concept design image placeholders"><div className="concept-frame one"><span>01</span></div><div className="concept-frame two"><span>02</span></div><div className="concept-frame three"><span>03</span></div><p>MIDJOURNEY → COMFYUI → FINAL FRAME</p></div>; }

function Footer() { return <footer id="contact"><span>© 2026 I WANT IT THAT WAY</span><a className="footer-cta" href="mailto:tellmewhy1203@gmail.com">LET'S MAKE SOMETHING ↗</a><div className="social-links"><a href="https://www.instagram.com/i_need_gods_blessing/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href="https://github.com/fk9930710" target="_blank" rel="noreferrer">GITHUB ↗</a></div></footer>; }

function Home({ go }) {
  return <main className="home-shell"><section className="home-stage home-sections">
    <div className="statement-panel home-identity">
      <div className="home-name">I WANT IT THAT WAY</div>
      <div className="micro-label">CG GENERALIST · BASED IN SEOUL</div>
      <p className="home-summary">我跨越 CG、即時引擎、影像與 AI-assisted workflow，把想法做成畫面、動態與真正能使用的工具。</p>
      <button className="text-link" onClick={() => go("/about")}>ABOUT ME <span>→</span></button><VectorScene type="beam" />
    </div>
    <div className="section-dashboard">
      <div className="portfolio-interface">
        <div className="interface-top"><strong>PORTFOLIO INDEX</strong><span>6 DIRECTIONS</span><b>ONLINE</b></div>
        <div className="interface-rail"><span>VIEW</span><b>GRID</b><b>INDEX</b><b>ABOUT</b><i>2026</i></div>
        <div className="interface-main">
          <div className="dashboard-head"><span>/ SELECTED DIRECTIONS</span><span>CHOOSE A FIELD</span></div>
          <div className="section-grid">{sections.map(section => <button className={`section-entry section-${section.slug}`} key={section.slug} onClick={() => go(`/works/${section.slug}`)}>
            <div className="section-copy"><small>{section.no}</small><h2>{section.label}</h2><p>{section.text}</p><b>ENTER ↗</b></div><VectorScene type={section.visual} />
          </button>)}</div>
        </div>
        <div className="interface-timeline"><span>INDEX</span><i /><i /><i /><i /><i /><i /><b>00:06</b></div>
      </div>
    </div>
  </section><Footer /></main>;
}

function SectionNav({ active, go }) { return <nav className="section-nav" aria-label="Work sections">{sections.map(s => <button className={s.slug === active ? "active" : ""} key={s.slug} onClick={() => go(`/works/${s.slug}`)}><span>{s.no}</span>{s.label}</button>)}</nav>; }

function ProjectCard({ project, go }) { return <button className="work-card" onClick={() => go(`/project/${project.id}`)}>{project.id === "graphics" ? <GraphicTimelineVisual compact /> : project.thumbnail ? <div className="project-card-media archive-card-media"><img src={project.thumbnail} alt={`${project.title} project thumbnail`} /></div> : project.id === "storyboard" ? <div className="project-card-media storyboard-card-media"><img src="/images/storyboard-viewer/desktop-mockup.png" alt="Storyboard Viewer shown on a desktop display" /></div> : project.id === "m-mission" ? <div className="project-card-media mission-card-media"><img src="/images/m-mission/key-visual.jpg" alt="M Mission title sequence key visual" /></div> : project.id === "blinking-bullet" ? <div className="project-card-media blinking-card-media"><img src="/images/blinking-bullet/gameplay-camera.png" alt="Blinking Bullet gameplay with a camera overlooking a battlefield trench" /></div> : project.id === "opengrade" ? <div className="project-card-media project-card-media-mockup"><img src="/images/opengrade/opengrade-laptop-mockup.jpg" alt="OpenGrade interface presented on a laptop" /></div> : project.id === "opencanvas" ? <OpenCanvasMedia /> : project.id === "premiere-plugin" ? <PremierePluginVisual compact /> : project.id === "ai-concept-design" ? <ConceptVisual compact /> : <VectorScene type={project.visual} />}<div className="work-card-copy"><span>{project.no}</span><h2>{project.title}</h2><p>{project.note}</p><aside>{project.status} · {project.year} ↗</aside></div></button>; }

function Works({ sectionSlug, go }) {
  const section = sections.find(s => s.slug === sectionSlug) || sections[0];
  const shown = useMemo(() => projects.filter(p => p.tags.includes(section.slug)).sort((a,b) => section.slug === "best" ? a.bestOrder-b.bestOrder : a.order-b.order), [section.slug]);
  return <main className="page-shell compact-works"><section className="works-heading"><div><span>/ SELECTED WORKS</span><h1>{section.label}</h1></div><p>{section.text}<br />每個專案都有獨立頁面，記錄我的角色、過程與成果。</p></section><SectionNav active={section.slug} go={go} /><section className="works-page"><div className={`work-list ${shown.length % 2 ? "has-odd" : ""}`}>{shown.map(p => <ProjectCard project={p} go={go} key={p.id} />)}</div></section><Footer /></main>;
}

function ProjectPage({ id, go }) {
  const resolvedId = id === "environment-studies" ? "concepts-0035" : id === "procedural" ? "dune-recreation" : id;
  const project = projects.find(p => p.id === resolvedId) || projects[0];
  if (project.id === "opengrade") return <OpenGradePage go={go} />;
  if (project.id === "opencanvas") return <OpenCanvasPage go={go} />;
  if (project.id === "premiere-plugin") return <PremierePluginPage go={go} />;
  if (project.id === "ai-concept-design") return <AIConceptDesignPage go={go} />;
  if (project.id === "blinking-bullet") return <BlinkingBulletPage go={go} />;
  if (project.id === "storyboard") return <StoryboardViewerPage go={go} />;
  if (project.id === "m-mission") return <MMissionPage go={go} />;
  if (archiveProjectDetails[project.id]) return <ArchiveProjectPage project={project} detail={archiveProjectDetails[project.id]} go={go} />;
  return <main className="project-page"><section className="project-hero"><div className="project-heading"><button className="back-link" onClick={() => go(`/works/${project.tags[0]}`)}>← BACK TO {project.tags[0].toUpperCase()}</button><span>{project.status} · {project.year}</span><h1>{project.title}</h1><p>{project.note}</p></div><VectorScene type={project.visual} /></section><section className="project-body"><div className="project-facts"><div><span>ROLE</span><p>{project.roles.join(" · ")}</p></div><div><span>FIELDS</span><p>{project.tags.filter(t => t !== "best").map(t => sections.find(s => s.slug === t)?.label || t).join(" · ")}</p></div><div><span>STATUS</span><p>{project.status}</p></div></div><div className="project-story"><span>/ OVERVIEW</span><p>{project.description}</p><div className="media-placeholder">PROJECT IMAGE / VIDEO / PROCESS</div></div></section><Footer /></main>;
}

function ArchiveProjectPage({ project, detail, go }) {
  const [lightboxImage, setLightboxImage] = useState(null);
  const primaryField = project.tags[0];
  const fieldLabel = sections.find(section => section.slug === primaryField)?.label || primaryField.toUpperCase();
  const labels = detail.labels || detail.images.map((_, index) => `SELECTED IMAGE · ${String(index + 1).padStart(2, "0")}`);
  return <main className={`project-page archive-project archive-${project.id}`} style={{ "--archive-accent": detail.accent }}>
    <section className="archive-hero"><div className="archive-heading"><button className="back-link" onClick={() => go(`/works/${primaryField}`)}>← BACK TO {fieldLabel}</button><span>{detail.type} · {project.year}</span><h1>{project.title}</h1><p>{project.note}</p></div><div className="archive-hero-media">{project.id === "graphics" ? <GraphicTimelineVisual /> : <img src={detail.hero} alt={`${project.title} key visual`} />}</div></section>
    <section className="archive-facts"><div><span>ROLE</span><p>{project.roles.join(" · ")}</p></div><div><span>FIELDS</span><p>{project.tags.filter(tag => tag !== "best").map(tag => sections.find(section => section.slug === tag)?.label || tag).join(" · ")}</p></div><div><span>STATUS</span><p>{project.status}</p></div><div><span>TOOLS / FOCUS</span><p>{detail.tools}</p></div></section>
    <section className="archive-overview"><div><span>/ OVERVIEW</span><h2>{detail.headline}</h2></div><div>{detail.overview.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div></section>
    {detail.videoId && <section className="archive-video"><header><span>/ FINAL FILM</span><h2>WATCH THE<br /><em>BRAND FILM.</em></h2><a href={`https://youtu.be/${detail.videoId}`} target="_blank" rel="noreferrer">OPEN IN YOUTUBE <b>↗</b></a></header><div><iframe src={`https://www.youtube-nocookie.com/embed/${detail.videoId}?rel=0`} title={`${project.title} video`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div></section>}
    {detail.videos?.map((video, index) => <section className="archive-video" key={video.id}><header><span>{video.eyebrow}</span><h2>{video.title}<br /><em>{video.emphasis}</em></h2><a href={`https://youtu.be/${video.id}`} target="_blank" rel="noreferrer">OPEN IN YOUTUBE <b>↗</b></a></header><div><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`} title={`${project.title} ${video.eyebrow.replace("/ ", "")}`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div></section>)}
    {detail.localVideo && <section className="archive-video archive-local-video"><header><span>{detail.videoEyebrow || "/ VFX CLIP"}</span><h2>{detail.videoTitle ? detail.videoTitle : <>WATCH THE<br /><em>RECREATION.</em></>}</h2><p>{detail.videoDescription || "A short self-hosted study—no external video platform required."}</p></header><div><video src={detail.localVideo} poster={detail.hero} controls autoPlay muted loop playsInline preload="metadata" aria-label={`${project.title} VFX clip`} /></div></section>}
    {detail.driveFileId && <section className="archive-video archive-drive-video"><header><span>/ FULL EDIT</span><h2>WATCH THE<br /><em>EDIT.</em></h2><a href={detail.driveUrl} target="_blank" rel="noreferrer">OPEN IN GOOGLE DRIVE <b>↗</b></a></header><div><iframe src={`https://drive.google.com/file/d/${detail.driveFileId}/preview`} title={`${project.title} Google Drive video`} loading="lazy" allow="autoplay" /></div></section>}
    {detail.processImages && <section className="archive-process"><header><span>/ PROMPT TO COVERAGE</span><h2>STRUCTURE THE SHOT.<br /><em>GENERATE OPTIONS.</em></h2><p>長版 JSON 保留場景、角色、攝影、動作與整體氣氛；精簡 prompt 用於模型執行。關鍵圖建立視覺基準，再延伸成 multishot 與單鏡頭版本。</p></header><div>{detail.processImages.map(item => <figure className={item.src.includes("json") ? "process-json" : item.src.includes("prompt") ? "process-prompt" : "process-frame"} key={item.src}><button className="lightbox-trigger" onClick={() => setLightboxImage({ src: item.src, alt: item.label })}><img src={item.src} alt={item.label} /></button><figcaption><strong>{item.label}</strong><small>{item.src.includes("json") ? "Structured shot data keeps scene, character, camera and continuity decisions explicit." : item.src.includes("prompt") ? "A concise model-ready instruction derived from the selected shot plan." : "The generated keyframe becomes the visual anchor for image-to-video coverage."}</small></figcaption></figure>)}</div></section>}
    {detail.images.length > 0 && <section className={`archive-gallery archive-gallery-${detail.images.length}`}>{detail.images.map((src, index) => <figure key={`${src}-${index}`}><button className="lightbox-trigger" onClick={() => setLightboxImage({ src, alt: `${project.title} ${labels[index] || `image ${index + 1}`}` })} aria-label={`Open ${labels[index] || `image ${index + 1}`} larger`}><img src={src} alt={`${project.title} ${labels[index] || `image ${index + 1}`}`} /></button><figcaption>{labels[index] || `SELECTED IMAGE · ${String(index + 1).padStart(2, "0")}`}</figcaption></figure>)}</section>}
    {detail.note && <section className="archive-note"><span>/ NOTE</span><h2>{detail.note}</h2></section>}
    {lightboxImage && <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />}
    <Footer />
  </main>;
}

function ImageLightbox({ image, onClose }) {
  useEffect(() => {
    const close = event => event.key === "Escape" && onClose();
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [onClose]);
  return <div className="image-lightbox" role="dialog" aria-modal="true" aria-label="Image preview" onClick={onClose}><button className="lightbox-close" onClick={onClose} aria-label="Close image preview">CLOSE ×</button><img src={image.src} alt={image.alt} onClick={event => event.stopPropagation()} /></div>;
}

function StoryboardViewerPage({ go }) { return <main className="project-page storyboard-page">
  <section className="sv-hero"><div className="sv-heading"><button className="back-link" onClick={() => go("/works/tools")}>← BACK TO APPS / TOOLS</button><span>AI-ASSISTED PRODUCTION TOOL · 2026</span><h1>Storyboard<br />Viewer</h1><h2>FROM STRUCTURED DATA<br />TO <em>ON-SET REVIEW.</em></h2><p>我把 AI 分鏡生成、JSON 鏡頭資料和現場瀏覽工具接成一套 workflow，讓圖片、鏡號與拍攝資訊保持同步。</p><a href="https://storyboardviewer.pages.dev/" target="_blank" rel="noreferrer">OPEN STORYBOARD VIEWER <b>↗</b></a></div><div className="sv-hero-media"><img src="/images/storyboard-viewer/desktop-mockup.png" alt="Storyboard Viewer desktop overview showing all shots" /></div></section>

  <section className="sv-facts"><div><span>ROLE</span><p>Development · Design</p></div><div><span>FIELDS</span><p>Apps / Tools · AI</p></div><div><span>STATUS</span><p>Released · 2026</p></div><div><span>OUTPUT</span><p>JSON · Generated Frames · Web Viewer</p></div></section>

  <section className="sv-overview"><div><span>/ THE PROBLEM</span><h2>FILES WERE EASY<br />TO MAKE.<br /><em>HARD TO FIND.</em></h2></div><div><p>分鏡數量增加後，圖片檔名、鏡號與拍攝資訊容易分散在不同檔案裡。現場需要反覆翻資料，也很難一次更新所有版本。</p><p>Storyboard Viewer 將每張圖與結構化 shot data 綁定，讓團隊能用平板或瀏覽器快速查看鏡號、景別、時長與攝影資訊。</p></div></section>

  <section className="sv-data"><div className="sv-source"><img src="/images/storyboard-viewer/source-frame.jpg" alt="Reference frame used for structured storyboard generation" /><span>SOURCE / REFERENCE FRAME</span></div><div className="sv-json"><img src="/images/storyboard-viewer/json-structure.png" alt="Structured JSON describing storyboard shot, camera, composition and characters" /></div><div className="sv-data-copy"><span>/ STRUCTURED GENERATION</span><h2>I DEFINE THE SHOT<br /><em>BEFORE GENERATING.</em></h2><p>我先把鏡號、景別、鏡頭位置、構圖、人物、動作、背景、光線與影像質感整理成統一 JSON。生成圖片時不只輸入一句 prompt，而是讓每個鏡頭使用相同資料格式。</p></div></section>

  <section className="sv-workflow"><header><span>/ WORKFLOW</span><h2>ONE STRUCTURE.<br /><em>FOUR USES.</em></h2></header><div><article><span>01</span><h3>DESCRIBE</h3><p>把鏡頭需求拆成可檢查的 JSON 欄位。</p></article><article><span>02</span><h3>GENERATE</h3><p>用統一格式建立或更新分鏡圖片。</p></article><article><span>03</span><h3>CONNECT</h3><p>將圖片、鏡號與拍攝資訊匯入 Viewer。</p></article><article><span>04</span><h3>REVIEW</h3><p>團隊在平板與瀏覽器查看同一版本。</p></article></div></section>

  <section className="sv-device"><div><img src="/images/storyboard-viewer/tablet-mockup.png" alt="Storyboard Viewer shot detail displayed on a tablet" /></div><div><span>/ ON SET</span><h2>THE SHOT DATA<br /><em>STAYS WITH THE IMAGE.</em></h2><p>每張分鏡保留 Shot Type、Duration、Camera 與鏡號。Viewer 同時提供 all-shots overview 和單鏡詳細頁，減少在資料夾與表格之間切換。</p><a href="https://storyboardviewer.pages.dev/" target="_blank" rel="noreferrer">TRY THE VIEWER <b>↗</b></a></div></section>
  <Footer />
</main>; }

const missionFrames = ["still-01","still-02","still-03"];
function MMissionPage({ go }) { return <main className="project-page mission-page">
  <section className="mm-hero"><img src="/images/m-mission/cover.png" alt="M Mission portfolio cover artwork" /><div><button className="back-link" onClick={() => go("/works/cg")}>← BACK TO CG</button><div className="mm-hero-copy"><span>TV SERIES TITLE SEQUENCE · 2023</span><h1>M Mission</h1><p>Director / Visual Lead<br />Blender · After Effects · Premiere Pro</p></div></div></section>

  <section className="mm-facts"><div><span>ROLE</span><p>Director · Visual Lead · Shader Design</p></div><div><span>STUDIO</span><p>Moonshine Studio</p></div><div><span>TOOLS</span><p>Blender · After Effects · Premiere Pro</p></div><div><span>STATUS</span><p>Broadcast · 2023</p></div></section>

  <section className="mm-overview"><div><span>/ PROJECT</span><h2>THE CONCEPT WAS SELECTED.<br /><em>THEN I DIRECTED THE BUILD.</em></h2></div><div><p>這個專案完成於我在 Moonshine Studio 實習期間。初期由實習生各自提出概念，經製作方與工作室內部審查後，我的提案被選為正式製作方向。</p><p>我擔任 Director 與 Visual Lead，從概念發展、畫面風格、CG 製作到最後交付都深度參與；片中主要使用的 shader 也由我設計與製作。完成的 sequence 實際使用於 iQIYI 平台與 GTV 頻道播出的系列。</p></div></section>

  <section className="mm-gallery-head"><span>/ SELECTED FRAMES</span><h2>CG, GRAPHIC SHAPES,<br /><em>COMIC TIMING.</em></h2><p>作品以網點、強烈色塊、graphic typography 與 3D 角色建立 action-comedy 的節奏。撕紙效果只存在於這份作品集封面的排版，不是 title sequence 本身的視覺風格。</p></section>
  <section className="mm-gallery">{missionFrames.map((frame,index) => <figure className={`mm-frame mm-frame-${index+1}`} key={frame}><img src={`/images/m-mission/${frame}.png`} alt={`M Mission broadcast frame ${index+1}`} /><figcaption>{String(index+1).padStart(2,"0")} · BROADCAST FRAME</figcaption></figure>)}</section>

  <section className="mm-process"><div><span>/ MY ROLE</span><h2>I LED THE VISUAL<br /><em>FROM PITCH TO AIR.</em></h2></div><div><article><span>01</span><h3>CONCEPT</h3><p>提出拼貼、漫畫與 CG 結合的整體視覺方向。</p></article><article><span>02</span><h3>DIRECTION</h3><p>定義色彩、節奏、鏡頭與 parody 元素的使用方式。</p></article><article><span>03</span><h3>CG / SHADERS</h3><p>製作片中主要 shader，並以 Blender、After Effects 與 Premiere Pro 完成製作與交付。</p></article></div></section>

  <section className="mm-restriction"><span>/ VIEWING NOTE</span><h2>SELECTED FRAMES ONLY.</h2><p>因合約限制，完整影片不能上傳或公開；此頁僅展示可公開的播出畫面與製作說明。</p></section>
  <Footer />
</main>; }

function BlinkingBulletPage({ go }) { return <main className="project-page blinking-page">
  <section className="bb-hero"><div className="bb-heading"><button className="back-link" onClick={() => go("/works/game")}>← BACK TO GAME</button><span>VR WAR CORRESPONDENT GAME · 2024</span><h1>Blinking<br />Bullet</h1><h2>A CAMERA<br /><em>REPLACES THE GUN.</em></h2><p>玩家成為戰地記者，以相機而不是武器記錄戰場。每一次按下快門，都是一次觀看、選擇與報導。</p><a href="https://nnd-news.web.app/" target="_blank" rel="noreferrer">OPEN PROJECT WEBSITE <b>↗</b></a></div><div className="bb-poster"><img src="/images/blinking-bullet/poster.png" alt="Blinking Bullet poster showing a camera held over a battlefield" /></div></section>

  <section className="bb-facts"><div><span>TYPE</span><p>VR Experimental Game</p></div><div><span>ROLE</span><p>Direction · CG · Development · Design</p></div><div><span>TOOLS</span><p>Unreal Engine 5 · Blender · After Effects</p></div><div><span>STATUS</span><p>Released · 2024</p></div></section>

  <section className="bb-overview"><div><span>/ OVERVIEW</span><h2>A VR WAR<br />CORRESPONDENT GAME.</h2></div><div><p>Blinking Bullet 是一個以戰地攝影為核心的 VR 互動作品。玩家不是士兵，而是進入戰場的新聞攝影記者；主要行動不是射擊，而是觀察與拍攝。</p><p>專案受到 Susan Sontag《論攝影》的啟發，將「記錄」變成遊戲機制，讓玩家直接面對戰爭報導的倫理，以及觀察者如何選擇畫面。</p><small>“EACH BLINK IS A BULLET AIMED AT THE TRUTH.”</small></div></section>

  <section className="bb-gameplay"><img src="/images/blinking-bullet/gameplay-camera.png" alt="Blinking Bullet camera gameplay in a battlefield trench" /><div><span>/ CORE INTERACTION</span><h2>I FRAME.<br />I SHOOT.<br /><em>THE STORY RESPONDS.</em></h2><p>玩家透過相機取景、判斷事件並按下快門。被拍下的對象與情境會形成不同紀錄，並影響後續敘事。</p></div></section>

  <section className="bb-trailer"><header><span>/ OFFICIAL TRAILER</span><h2>WATCH THE<br /><em>TRAILER.</em></h2><a href="https://youtu.be/tJAISxi5fcU" target="_blank" rel="noreferrer">OPEN IN YOUTUBE <b>↗</b></a></header><div><iframe src="https://www.youtube-nocookie.com/embed/tJAISxi5fcU?rel=0" title="Blinking Bullet official trailer" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div></section>

  <section className="bb-evidence"><figure><img src="/images/blinking-bullet/camera-hud.png" alt="Blinking Bullet camera targeting and exposure interface" /><figcaption><span>01</span><h3>FRAME THE EVENT</h3><p>相機 HUD 將構圖、曝光與選擇直接變成互動資訊。</p></figcaption></figure><figure><img src="/images/blinking-bullet/fire-scene.png" alt="A burning battlefield scene in Blinking Bullet" /><figcaption><span>02</span><h3>CHOOSE WHAT TO RECORD</h3><p>不同事件同時發生，玩家必須決定要把鏡頭對準哪裡。</p></figcaption></figure></section>

  <section className="bb-platform"><div><img src="/images/blinking-bullet/news-platform.png" alt="The fictional NND news website connected to Blinking Bullet" /></div><div><span>/ CONNECTED NEWS PLATFORM</span><h2>THE PHOTOS BECOME<br /><em>A NEWS RECORD.</em></h2><p>我另外設計並開發虛構新聞網站。玩家上傳的照片會被整理成報導內容，讓 VR 裡的拍攝選擇延伸到一個可閱讀的媒體介面。</p><p>這個結構把遊戲、敘事與數位新聞模擬連接在一起，讓玩家看到「如何記錄」也會改變「如何被理解」。</p><a href="https://nnd-news.web.app/" target="_blank" rel="noreferrer">VISIT NND NEWS <b>↗</b></a></div></section>

  <section className="bb-site-live"><header><span>/ LIVE NEWS PLATFORM</span><h2>READ THE<br /><em>FICTIONAL NEWS SITE.</em></h2><p>下面直接嵌入實際網站；如果瀏覽器阻擋嵌入，可以使用外部連結開啟完整版本。</p><a href="https://nnd-news.web.app/" target="_blank" rel="noreferrer">OPEN FULL WEBSITE <b>↗</b></a></header><div><iframe src="https://nnd-news.web.app/" title="NND News fictional platform for Blinking Bullet" loading="lazy" /></div></section>

  <section className="bb-awards"><span>/ RECOGNITION</span><h2>Young Pin Design Award<br /><em>Vision Get Wild · Silver Award</em></h2><p>Capstone Design · 2024</p></section>
  <Footer />
</main>; }

function OpenGradePage({ go }) { return <main className="project-page opengrade-page">
  <section className="og-hero"><div className="og-heading"><button className="back-link" onClick={() => go("/works/tools")}>← BACK TO APPS / TOOLS</button><span>AI-ASSISTED IMAGE GRADING PROTOTYPE · 2026</span><h1>OpenGrade</h1><h2>I LET AI <em>GRADE WITH ME.</em></h2><p>我讓 AI 參與影像調色流程，並把它做的每一步保留成可以理解、修改與回溯的操作。</p><a className="og-github-link" href="https://github.com/fk9930710/OpenGrade" target="_blank" rel="noreferrer">VIEW SOURCE ON GITHUB <b>↗</b></a></div><div className="og-hero-media"><img src="/images/opengrade/opengrade-ui.png" alt="OpenGrade interface showing viewer, masks, effect stack and AI assistant" /><div><span>INTERACTION PROTOTYPE</span><span>EDITABLE OPERATION STACK</span><span>AI ASSISTANT LOG</span></div></div></section>

  <section className="og-intro"><div className="og-facts"><div><span>ROLE</span><p>Development · Design</p></div><div><span>STATUS</span><p>R&D / Prototype</p></div><div><span>FIELDS</span><p>Apps / Tools · AI · Visual</p></div><div><span>FOCUS</span><p>Human–AI Creative Workflow</p></div></div><div className="og-lead"><span>/ THE IDEA</span><h2>I TURNED AI INTO<br />AN <em>OPERATOR.</em></h2><p>一般 AI 修圖工具通常只交付一張結果圖。OpenGrade 的核心概念，是讓 AI 像調色助理一樣進入創作介面：建立效果、調整參數、套用遮罩，並把每個決定留在效果堆疊與 Assistant log 中。</p></div></section>

  <section className="og-product-shot"><img src="/images/opengrade/opengrade-laptop-mockup.jpg" alt="OpenGrade displayed on a laptop" /><div><span>/ PRODUCT IN CONTEXT</span><p>UI PRESENTATION MOCKUP · THE ACTUAL INTERFACE IS SHOWN ABOVE.</p></div></section>

  <section className="og-grade-result"><div className="og-grade-images"><figure><img src="/images/opengrade/grade-before.jpg" alt="OpenGrade 調色前的影像" /><figcaption>BEFORE</figcaption></figure><figure><img src="/images/opengrade/grade-after.png" alt="OpenGrade 依照參考美學調色後的影像" /><figcaption>AFTER</figcaption></figure></div><div className="og-grade-copy"><span>/ DEMO RESULT</span><h2>I DESCRIBE THE LOOK.<br /><em>AI BUILDS THE GRADE.</em></h2><p>匯入影像後，我用自然語言描述希望接近的情緒與美學方向。AI 不只交付右邊的結果，而是在 OpenGrade 裡建立曝光、色彩、曲線與飽和度等可編輯步驟。</p><small>THE REFERENCE IS A CREATIVE DIRECTION, NOT A CLAIM OF EXACT STYLE REPLICATION.</small></div></section>

  <section className="og-workflow"><header><span>/ HOW IT WORKS</span><h2>I DESCRIBE.<br />AI BUILDS.<br /><em>I STAY IN CONTROL.</em></h2></header><div className="og-steps"><article><span>01</span><h3>DESCRIBE</h3><p>使用自然語言描述色調、情緒或參考風格。</p></article><article><span>02</span><h3>BUILD</h3><p>AI 把意圖拆成曝光、曲線、Hue Range、LUT 與遮罩等步驟。</p></article><article><span>03</span><h3>INSPECT</h3><p>使用 scopes、效果堆疊與 log 查看它做了什麼。</p></article><article><span>04</span><h3>REFINE</h3><p>手動修改參數、關閉效果或回到先前狀態。</p></article></div></section>

  <section className="og-capabilities"><div className="og-cap-title"><span>/ WHAT I TESTED</span><h2>I KEEP EVERY<br /><em>DECISION EDITABLE.</em></h2></div><div className="og-feature-grid"><article><span>01</span><h3>EFFECT STACK</h3><p>AI 建立的每個操作都以可編輯效果保存，而不是合併成單一結果。</p></article><article><span>02</span><h3>MASKS</h3><p>透過 mask applicator 控制局部區域，保留更精準的人工介入。</p></article><article><span>03</span><h3>SCOPES</h3><p>用亮度與色彩分佈判斷調整，而不只依賴主觀觀看。</p></article><article><span>04</span><h3>ASSISTANT LOG</h3><p>記錄 AI 的指令、步驟與結果，讓工作流程可以被理解與回溯。</p></article></div></section>

  <section className="og-status"><span>/ CURRENT STATUS</span><h2>I AM TESTING THE INTERACTION,<br /><em>NOT CLAIMING A FINISHED PRODUCT.</em></h2><div><p>目前重點是驗證「AI 作為創作軟體第一使用者」的互動模式。這是一個 prototype，而不是完整商業調色系統。</p><p>下一步可以延伸到自動參考圖匹配、筆刷遮罩、影片調色、更完整的色彩分析與專業色彩管理。</p></div></section>
  <Footer />
</main>; }

function OpenCanvasPage({ go }) { return <main className="project-page opencanvas-page">
  <section className="oc-hero"><div className="oc-heading"><button className="back-link" onClick={() => go("/works/tools")}>← BACK TO APPS / TOOLS</button><span>AI-ASSISTED PIXEL ANIMATION TOOL · 2026</span><h1>OpenCanvas</h1><h2>I LET AI <em>DRAW,<br />LAYER, AND ANIMATE.</em></h2><p>AI 不只產生一張圖片，而是像創作者一樣使用畫布工具：一筆一筆畫、建立圖層、加入影格，讓過程可以被看見、修改和重播。</p></div><OpenCanvasMedia /></section>

  <section className="og-intro"><div className="og-facts"><div><span>ROLE</span><p>Development · Design</p></div><div><span>STATUS</span><p>R&D / Prototype</p></div><div><span>FIELDS</span><p>Apps / Tools · AI</p></div><div><span>OUTPUT</span><p>PNG · GIF · Editable Frames</p></div></div><div className="og-lead"><span>/ THE IDEA</span><h2>I MADE THE PROCESS<br /><em>VISIBLE.</em></h2><p>一般 AI 生圖只交付完成圖。OpenCanvas 讓 AI 透過明確的繪圖指令操作像素畫布，例如畫線、填色、建立圖層與製作動畫影格。使用者因此可以保留創作過程，也能回頭修改每一層與每一格。</p></div></section>

  <section className="oc-demo"><div className="oc-demo-visual"><OpenCanvasMedia variant="animation" /></div><div><span>/ DEMO SCENARIO</span><h2>I ASK AI TO<br /><em>ANIMATE A STEP.</em></h2><p>AI 先在不同圖層建立角色與陰影，再複製影格、移動腳部像素並調整姿勢。使用者可以播放結果，也能停在任何一格修改，而不是重新生成整段動畫。</p></div></section>

  <section className="og-workflow"><header><span>/ HOW IT WORKS</span><h2>I ASK.<br />AI DRAWS.<br /><em>WE ITERATE.</em></h2></header><div className="og-steps"><article><span>01</span><h3>DIRECT</h3><p>用自然語言說明角色、動作、配色或需要修改的位置。</p></article><article><span>02</span><h3>DRAW</h3><p>AI 執行畫線、填色與選取等明確畫布操作，而不是直接替換結果。</p></article><article><span>03</span><h3>ANIMATE</h3><p>建立新影格、複製姿勢並逐格調整，形成可編輯的動畫。</p></article><article><span>04</span><h3>REPLAY</h3><p>查看 Assistant log、重播步驟，或由使用者接手修改。</p></article></div></section>

  <section className="og-capabilities"><div className="og-cap-title"><span>/ WHAT I DESIGNED</span><h2>I KEEP THE CANVAS<br /><em>IN HUMAN HANDS.</em></h2></div><div className="og-feature-grid"><article><span>01</span><h3>DRAWING COMMANDS</h3><p>把 AI 的意圖拆成可追蹤的 draw、fill、erase 與 selection 操作。</p></article><article><span>02</span><h3>LAYERS</h3><p>角色、陰影與高光分層保存，讓局部修改不會破壞整張圖。</p></article><article><span>03</span><h3>FRAME TIMELINE</h3><p>保留逐格動畫的節奏與差異，而不是只輸出一段黑盒影片。</p></article><article><span>04</span><h3>EXPORT & REPLAY</h3><p>輸出 PNG / GIF，同時保留可回看與修改的創作步驟。</p></article></div></section>

  <section className="og-status"><span>/ CURRENT STATUS</span><h2>I AM TESTING HOW AI CREATES,<br /><em>NOT HIDING HOW IT GOT THERE.</em></h2><div><p>OpenCanvas 是 AI 互動設計與動畫編輯體驗的實驗原型，重點在驗證 AI 能否成為創作工具的使用者。</p><p>後續可以延伸更完整的筆刷系統、選取與變形、洋蔥皮、影格補間、多人協作與更細緻的 agent planning。</p></div></section>
  <Footer />
</main>; }

function PremierePluginPage({ go }) { return <main className="project-page premiere-project-page">
  <section className="pt-hero"><div className="pt-heading"><button className="back-link" onClick={() => go("/works/tools")}>← BACK TO APPS / TOOLS</button><span>PREMIERE PRO PRODUCTION TOOLS · 2026</span><h1>Premiere Pro<br />Production Tools</h1><h2>I BUILD THE TOOL.<br /><em>THEN I RUN THE WORKFLOW.</em></h2><p>這是一組從實際製片、剪輯與後期交接需求出發的 Premiere Pro 工具。我先建立通用 JSX Runner，再把場記匯入與 turnover 工作拆成可以重複執行、檢查和交接的腳本。</p></div><div className="pt-hero-media"><PremierePluginVisual /></div></section>

  <section className="pt-facts"><div><span>ROLE</span><p>Development · Design</p></div><div><span>FIELD</span><p>Apps / Tools · Visual</p></div><div><span>PLATFORM</span><p>Adobe Premiere Pro</p></div><div><span>STACK</span><p>JSX · CEP Panel · CSV · XML</p></div></section>

  <section className="pt-runner"><div className="pt-copy"><span>/ 01 · JSX RUNNER</span><h2>CHOOSE A SCRIPT.<br /><em>RUN IT IN PREMIERE.</em></h2><p>不用開發工具，也不用把腳本塞進難找的系統資料夾。使用者可以從一般檔案視窗選擇可信任的 <code>.jsx</code> 或 <code>.jsxbin</code>，再直接從 Premiere Pro 面板執行。</p><ul><li>記住上一次選擇的腳本位置</li><li>顯示執行階段、百分比與目前處理項目</li><li>執行失敗時回報清楚的錯誤訊息</li><li>附測試腳本，安裝後即可確認環境</li></ul></div><figure><img src="/images/premiere-tools/jsx-runner.png" alt="JSX Runner interface with Choose JSX and Run Selected JSX controls" /><figcaption>JSX RUNNER FOR PREMIERE · ACTUAL PANEL</figcaption></figure></section>

  <section className="pt-shotlog"><header><span>/ 02 · SHOT LOG METADATA IMPORTER</span><h2>TURN THE SHOT LOG<br />INTO <em>SEARCHABLE METADATA.</em></h2><p>把 Excel 或 Google Sheets 場記表另存為 CSV 後，工具以「卷號＋攝影編號」配對 Premiere Pro 內的素材，再把場、鏡、次、聲音編號與 OK／KEEP 結果寫入 Log Note。</p></header><div className="pt-shotlog-media"><figure><img src="/images/premiere-tools/shotlog-csv.png" alt="Shot log CSV containing reel, camera and take information" /><figcaption>01 · SOURCE CSV</figcaption></figure><figure><img src="/images/premiere-tools/shotlog-result.png" alt="Premiere Pro project panel with imported searchable Log Note metadata" /><figcaption>02 · VERIFIED LOG NOTE RESULT</figcaption></figure></div><div className="pt-feature-grid"><article><span>PAIR</span><p>同時接受中英文欄位，以卷號＋攝影編號配對，避免不同卷的相同 clip 編號互相衝突。</p></article><article><span>PREVIEW</span><p>寫入前先統計安全更新、找不到、多重匹配與格式錯誤的數量。</p></article><article><span>VERIFY</span><p>寫入後再次驗證；相同內容不重複更新，覆蓋舊內容時留下紀錄。</p></article><article><span>REPORT</span><p>輸出未匹配、重複資料、格式問題與寫入失敗的文字報告。</p></article></div></section>

  <section className="pt-turnover"><header><span>/ 03 · SEQUENCE TURNOVER PACKAGER</span><h2>FOLLOW THE EDIT.<br />PACKAGE <em>ONLY WHAT IT USES.</em></h2><p>指定或開啟一個 sequence 後，工具會向下追蹤 nested sequences，複製實際使用的媒體，並建立可匯入 DaVinci Resolve 的攤平 XML。可以只交付影像，也可以包含影像與聲音。</p></header><div className="pt-pipeline"><article><span>01</span><h3>SELECT SEQUENCE</h3><p>從 Project panel 所選或目前開啟的 sequence 開始。</p></article><article><span>02</span><h3>TRACE NESTS</h3><p>向下追蹤多層場次與 sync nested sequences，保留來源層級紀錄。</p></article><article><span>03</span><h3>COLLECT MEDIA</h3><p>只複製實際使用的媒體與 XMP sidecar，並以檔案大小驗證。</p></article><article><span>04</span><h3>BUILD TURNOVER</h3><p>輸出 Resolve XML、Premiere 參考 XML、專案快照、媒體清單與報告。</p></article></div><div className="pt-deliverables"><div><span>WHAT STAYS</span><p>剪輯點 · 圖片長度 · 多軌影像 · 上下疊軌 · clip instance 來源</p></div><div><span>PREFLIGHT CHECKS</span><p>Transition · Adjustment Layer · Effects · Offline Media · Speed Change · Reverse</p></div></div></section>

  <section className="pt-note"><span>/ HANDOFF NOTE</span><h2>THE XML CARRIES THE CUT.<br /><em>THE REPORT CARRIES THE RISKS.</em></h2><p>攤平 XML 保留 conform 所需的時間線結構，但不假裝能重建所有 Premiere 專屬效果。Motion、Opacity、Lumetri、transition、graphic、adjustment layer 與變速效果，仍需依 preflight 報告和原生參考 XML 核對。</p></section>
  <Footer />
</main>; }

const conceptFrames = [
  ["/images/ai-concept-design/color mood board.jpg", "COLOR MOOD BOARD · 01"],
  ["/images/ai-concept-design/color mood board2.jpg", "COLOR MOOD BOARD · 02"],
  ["/images/ai-concept-design/服裝設計.jpg", "COSTUME / PROP DESIGN · 01"],
  ["/images/ai-concept-design/服裝設計2.jpg", "COSTUME / PROP DESIGN · 02"],
  ["/images/ai-concept-design/服裝設計3.jpg", "COSTUME / PROP DESIGN · 03"],
  ["/images/ai-concept-design/場景1.jpg", "KUROSAWA-STYLE SCENE"],
  ["/images/ai-concept-design/場景2.jpg", "DUNE-STYLE SCENE"],
  ["/images/ai-concept-design/texture.jpg", "TEXTURE STUDY · 01"],
  ["/images/ai-concept-design/texture2.jpg", "TEXTURE STUDY · 02"],
];
function AIConceptDesignPage({ go }) {
  const [lightboxImage, setLightboxImage] = useState(null);
  return <main className="project-page concept-project-page">
  <section className="concept-hero"><div className="concept-heading"><button className="back-link" onClick={() => go("/works/ai")}>← BACK TO AI</button><span>AI-ASSISTED CONCEPT DESIGN · 2025—2026</span><h1>AI Concept<br />Design</h1><h2>I FIND THE LOOK.<br /><em>THEN I PUSH IT.</em></h2><p>我先用 Midjourney 快速探索世界觀與美學方向，再以 ComfyUI 控制構圖、細節、一致性與後續調整。</p></div><ConceptVisual /></section>
  <section className="concept-method"><article><span>01 · FIND</span><h2>I EXPLORE.</h2><p>用 Midjourney 建立視覺語彙、材質、色彩與世界觀的可能方向。</p></article><article><span>02 · SELECT</span><h2>I DECIDE.</h2><p>選擇真正符合敘事與設計目的的元素，而不是把第一張生成結果當作完成品。</p></article><article><span>03 · CONTROL</span><h2>I REFINE.</h2><p>透過 ComfyUI 做局部修改、構圖控制、風格一致化與後續版本發展。</p></article></section>
  <section className="concept-gallery-head"><span>/ SELECTED CONCEPT FRAMES</span><h2>I USE AI TO <em>SEARCH, SELECT, AND REFINE.</em></h2><p>包含實際美術道具使用的服裝設計、color mood board、材質貼圖，以及 Dune 與黑澤明方向的場景探索。點擊圖片可查看完整尺寸。</p></section>
  <section className="concept-gallery concept-real-gallery">{conceptFrames.map(([src,label],index) => <figure className={`concept-placeholder concept-placeholder-${index+1}`} key={src}><button className="lightbox-trigger" onClick={() => setLightboxImage({src,alt:label})}><img src={src} alt={label} /></button><span>{label}</span></figure>)}</section>
  <section className="concept-ending"><span>/ PROCESS</span><h2>I DON'T STOP<br />AT THE <em>FIRST IMAGE.</em></h2><p>Midjourney 負責把方向打開；ComfyUI 讓我把選定的方向繼續控制、修正與發展。重點不是生成本身，而是如何做選擇並把視覺推到可以使用的狀態。</p></section>
  {lightboxImage && <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />}
  <Footer />
</main>; }

function About() { return <main className="page-shell"><section className="about-page"><div className="about-profile"><span>/ PROFILE</span><div className="about-portrait-frame"><img className="about-portrait" src="/images/profile/portrait.jpg" alt="Portrait of the artist" /></div><dl><div><dt>出生</dt><dd>2001.12.03 · 台灣</dd></div><div><dt>學歷</dt><dd>即將從東國大學影像大學院畢業</dd></div><div><dt>實習</dt><dd>Grass Jelly · Moonshine Studio</dd></div><div><dt>語言資格</dt><dd>TOEIC Gold Certificate · TOPIK Level 4</dd></div></dl></div><div className="about-copy"><p className="lead">CG Generalist。不把媒材當作限制，而是依照作品需要選擇方法：建立場景、製作影像、剪輯節奏，或者開發一個新的工具。</p><div className="about-columns"><div><h2>WHAT I DO</h2><p>CG & Look Development<br />Real-time / Unreal Engine<br />Film Direction & Editing<br />Creative Apps & Tools<br />AI-assisted Production</p></div><div><h2>TOOLS</h2><p>Blender<br />Unreal Engine<br />Premiere Pro / After Effects<br />ComfyUI<br />Vibe Coding</p></div></div><a className="text-link" href="mailto:tellmewhy1203@gmail.com">DOWNLOAD RESUME <span>↗</span></a></div></section><Footer /></main>; }

function Contact() { return <main className="page-shell contact-shell"><section className="contact-page">
  <div className="contact-title"><span>/ CONTACT</span><p className="contact-kicker">CG GENERALIST · DIRECTION · DEVELOPMENT</p><h1>TELL ME WHAT<br />YOU WANT TO<br /><em>MAKE.</em></h1><p className="contact-intro">如果你有一個需要被做成畫面、動態、即時世界或工具的想法，直接寫信給我。</p><VectorScene type="blue" /></div>
  <div className="contact-details">
    <div className="contact-status"><span>AVAILABLE FOR</span><p>CG · FILM · REAL-TIME<br />CREATIVE DEVELOPMENT</p></div>
    <a className="contact-email" href="mailto:tellmewhy1203@gmail.com"><span>EMAIL ME</span><strong>tellmewhy1203<br />@gmail.com</strong><b>↗</b></a>
    <div className="contact-links"><a href="https://www.instagram.com/i_need_gods_blessing/" target="_blank" rel="noreferrer"><span>INSTAGRAM</span><strong>@i_need_gods_blessing</strong><b>↗</b></a><a href="https://github.com/fk9930710" target="_blank" rel="noreferrer"><span>GITHUB</span><strong>@fk9930710</strong><b>↗</b></a></div>
    <div className="contact-location"><span>BASED IN</span><p>SEOUL · AVAILABLE REMOTELY</p></div>
  </div>
</section><Footer /></main>; }

function getInitialLanguage() {
  const saved = window.localStorage.getItem("portfolio-language");
  return ["en", "ko", "zh"].includes(saved) ? saved : "en";
}

function App() {
  const [route, go] = useRoute();
  const [language, setLanguage] = useState(getInitialLanguage);
  useEffect(() => window.localStorage.setItem("portfolio-language", language), [language]);
  useLayoutEffect(() => applyLocale(document.getElementById("root"), language), [language, route.page, route.section, route.id]);
  return <><Header route={route} go={go} language={language} setLanguage={setLanguage} />{route.page === "home" ? <Home go={go} /> : route.page === "about" ? <About /> : route.page === "contact" ? <Contact /> : route.page === "project" ? <ProjectPage id={route.id} go={go} /> : <Works sectionSlug={route.section} go={go} />}</>;
}
createRoot(document.getElementById("root")).render(<App />);
