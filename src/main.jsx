import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { applyLocale } from "./i18n";
import { Header, Footer } from "./components/SiteChrome";
import { useRoute } from "./hooks/useRoute";
import { sections } from "./data/navigation";
import { conceptFrames } from "./data/conceptFrames";
import { projects, archiveProjectDetails } from "./data/projects";
import { ConceptVisual, GraphicTimelineVisual, OpenCanvasMedia, PremierePluginVisual, VectorScene } from "./components/ProjectVisuals";
import "./styles.css?v=20260720-8";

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
