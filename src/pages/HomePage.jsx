import { useEffect, useRef, useState } from "react";
import { Footer } from "../components/SiteChrome";
import { sections } from "../data/navigation";
import { projects } from "../data/projects";
import "../styles/home.css";

const featuredByCategory = [
  { category: "best", projectId: "opencanvas", eyebrow: "BEST SELECTION · CREATIVE TOOL", image: "/images/opencanvas/macbook-mockup.jpg" },
  { category: "cg", projectId: "m-mission", eyebrow: "CG · TITLE SEQUENCE", image: "/images/m-mission/thumbnail.png" },
  { category: "tools", projectId: "opengrade", eyebrow: "APPS / TOOLS · AI GRADING", image: "/images/opengrade/opengrade-laptop-mockup.jpg" },
  { category: "game", projectId: "blinking-bullet", eyebrow: "GAME · VR EXPERIENCE", image: "/images/blinking-bullet/gameplay-camera.png" },
  { category: "visual", projectId: "mark", eyebrow: "VISUAL · SHORT FILM", image: "/images/mark/frame-01.png" },
  { category: "ai", projectId: "ai-video-generation", eyebrow: "AI · BRAND FILM", image: "/images/ai-video-generation/frame-01.png" },
].map(item => ({ ...item, project: projects.find(project => project.id === item.projectId) }));

const bestProjects = projects
  .filter(project => project.tags.includes("best"))
  .sort((a, b) => a.bestOrder - b.bestOrder);

function routeClick(go, path) {
  return event => {
    event.preventDefault();
    go(path);
  };
}

function CategoryShowcase({ go }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const renderedRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => setCurrent(index => (index + 1) % featuredByCategory.length), 4800);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame;

    const handlePointerMove = event => {
      if (reducedMotion.matches) return;
      const bounds = stage.getBoundingClientRect();
      pointerRef.current = {
        x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
        y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
      };
    };
    const resetPointer = () => { pointerRef.current = { x: 0, y: 0 }; };
    const render = () => {
      const rendered = renderedRef.current;
      const pointer = pointerRef.current;
      rendered.x += (pointer.x - rendered.x) * 0.075;
      rendered.y += (pointer.y - rendered.y) * 0.075;
      stage.style.setProperty("--home-image-x", `${rendered.x * -12}px`);
      stage.style.setProperty("--home-image-y", `${rendered.y * -10}px`);
      stage.style.setProperty("--home-caption-x", `${rendered.x * 7}px`);
      stage.style.setProperty("--home-caption-y", `${rendered.y * 5}px`);
      animationFrame = window.requestAnimationFrame(render);
    };

    stage.addEventListener("pointermove", handlePointerMove);
    stage.addEventListener("pointerleave", resetPointer);
    animationFrame = window.requestAnimationFrame(render);
    return () => {
      stage.removeEventListener("pointermove", handlePointerMove);
      stage.removeEventListener("pointerleave", resetPointer);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <div className="home-category-showcase" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
    <div className="home-showcase-stage" ref={stageRef}>
      {featuredByCategory.map((item, index) => <article className={`home-showcase-slide ${index === current ? "active" : ""}`} key={item.category} aria-hidden={index !== current}>
        <img src={item.image} alt={`${item.project.title} project preview`} />
        <div className="home-showcase-caption"><div><small>{item.eyebrow}</small><h2>{item.project.title}</h2></div><a href={`/project/${item.projectId}`} onClick={routeClick(go, `/project/${item.projectId}`)} aria-label={`Open ${item.project.title} project`}>↗</a></div>
      </article>)}
    </div>
    <nav className="home-category-rail" aria-label="Portfolio categories">
      {sections.map((section, index) => <a className={index === current ? "active" : ""} href={`/works/${section.slug}`} key={section.slug} onMouseEnter={() => setCurrent(index)} onFocus={() => setCurrent(index)} onClick={routeClick(go, `/works/${section.slug}`)}><span>{section.no}</span><strong>{section.slug === "tools" ? "TOOLS" : section.slug === "best" ? "BEST" : section.label}</strong></a>)}
    </nav>
  </div>;
}

export function HomePage({ go }) {
  const titleRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame;
    const updateTitleDepth = () => {
      if (!reducedMotion.matches && titleRef.current) {
        const shift = Math.min(window.scrollY, window.innerHeight) * 0.12;
        titleRef.current.style.setProperty("--home-title-y", `${shift}px`);
      }
      animationFrame = window.requestAnimationFrame(updateTitleDepth);
    };
    animationFrame = window.requestAnimationFrame(updateTitleDepth);
    return () => window.cancelAnimationFrame(animationFrame);
  }, []);

  return <main className="editorial-home">
    <section className="editorial-home-hero">
      <div className="editorial-home-copy">
        <div>
          <div className="editorial-home-topline"><span>CG GENERALIST</span><span>SEOUL · 2026</span></div>
          <h1 ref={titleRef}>I WANT<br /><em>IT THAT</em><br />WAY.</h1>
        </div>
        <div>
          <p>我跨越 CG、即時引擎、影像與 AI-assisted workflow，把想法做成畫面、動態與真正能使用的工具。</p>
          <div className="editorial-home-meta"><div>FOCUS<strong>CG · FILM · REAL-TIME</strong></div><div>AVAILABLE FOR<strong>CREATIVE COLLABORATION</strong></div></div>
        </div>
      </div>
      <CategoryShowcase go={go} />
    </section>

    <section className="editorial-home-index">
      <header><span>/ PORTFOLIO INDEX</span><h2>CHOOSE A FIELD</h2></header>
      {sections.map(section => <a href={`/works/${section.slug}`} onClick={routeClick(go, `/works/${section.slug}`)} key={section.slug}><span>{section.no}</span><h3>{section.label}</h3><p>{section.text}</p><b>↗</b></a>)}
    </section>

    <section className="editorial-home-selected">
      <header><h2>SELECTED<br />WORKS.</h2><span>2023—2026 · FOUR PROJECTS</span></header>
      <div>{bestProjects.map(project => <a href={`/project/${project.id}`} onClick={routeClick(go, `/project/${project.id}`)} key={project.id}><figure><img src={project.thumbnail || (project.id === "opencanvas" ? "/images/opencanvas/macbook-mockup.jpg" : "")} alt={`${project.title} project thumbnail`} /></figure><aside><h3>{project.title}</h3><span>{project.roles.slice(0, 2).join(" · ")}</span></aside></a>)}</div>
    </section>
    <Footer />
  </main>;
}
