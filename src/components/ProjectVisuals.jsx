export function VectorScene({ type = "beam" }) { return <div className={`vector-scene scene-${type}`} aria-hidden="true"><span className="scene-shape one" /><span className="scene-shape two" /><span className="scene-shape three" /></div>; }

export function OpenGradeVisual({ compact = false }) { return <div className={`grade-ui ${compact ? "grade-ui-compact" : ""}`} aria-label="OpenGrade interface placeholder">
  <div className="grade-top"><strong>OPENGRADE</strong><span>IMAGE_01.JPG</span><b>AI ASSISTED</b></div>
  <div className="grade-canvas"><div className="grade-image"><span>BEFORE</span><span>AFTER</span><i /></div><div className="grade-scopes"><i /><i /><i /></div></div>
  <div className="grade-stack"><span>EFFECT STACK</span><b>01 · EXPOSURE</b><b>02 · CURVES</b><b>03 · HUE RANGE</b><b>04 · MASK</b><em>+ ADD EFFECT</em></div>
  <div className="grade-assistant"><span>ASSISTANT</span><p>“Build a warm, controlled cinematic grade.”</p><b>4 STEPS APPLIED ↗</b></div>
</div>; }

const canvasSprite = ["..BBBB..", ".BPPPPB.", "BPPYYPPB", "BPPPPPPB", ".BPPPPB.", "..BPPB..", "..B..B..", ".BB..BB."];
export function OpenCanvasVisual({ compact = false }) { return <div className={`canvas-ui ${compact ? "canvas-ui-compact" : ""}`} aria-label="OpenCanvas interface placeholder">
  <div className="canvas-top"><strong>OPENCANVAS</strong><span>SPRITE_01 · 8 FPS</span><b>AI DRAWING</b></div>
  <div className="canvas-tools"><span>TOOLS</span><b>✎</b><b>□</b><b>◩</b><b>⌁</b><b>＋</b></div>
  <div className="canvas-stage"><div className="pixel-board"><div className="pixel-sprite">{canvasSprite.flatMap((row,y) => [...row].map((pixel,x) => <i className={`pixel-${pixel}`} key={`${x}-${y}`} />))}</div></div></div>
  <div className="canvas-layers"><span>LAYERS</span><b>03 · HIGHLIGHT</b><b>02 · CHARACTER</b><b>01 · SHADOW</b><em>+ NEW LAYER</em></div>
  <div className="canvas-timeline"><span>FRAMES</span>{[1,2,3,4,5,6].map(frame => <i className={frame === 4 ? "active" : ""} key={frame}>{frame}</i>)}<b>▶</b></div>
  <div className="canvas-agent"><span>ASSISTANT LOG</span><p>draw → fill → new_layer → add_frame</p><b>REPLAY ↗</b></div>
</div>; }

export function OpenCanvasMedia({ variant = "mockup" }) {
  if (variant === "animation") return <div className="opencanvas-result-media"><img src="/images/opencanvas/minion-jump.gif" alt="OpenCanvas 製作的小小兵逐格跳躍像素動畫" /><img src="/images/opencanvas/minion.png" alt="OpenCanvas 製作的小小兵像素角色" /></div>;
  return <div className="opencanvas-mockup-media"><img src="/images/opencanvas/macbook-mockup.jpg" alt="OpenCanvas 像素動畫編輯器顯示於 MacBook 上" /></div>;
}

export function PremierePluginVisual({ compact = false }) { return <div className={`premiere-ui ${compact ? "premiere-ui-compact" : ""}`} aria-label="Premiere plugin interface placeholder">
  <div className="premiere-top"><strong>PREMIERE PRO</strong><span>WORKFLOW PANEL</span><b>PLUGIN</b></div>
  <div className="premiere-panel"><span>ACTIONS</span><b>01 · SELECT</b><b>02 · PROCESS</b><b>03 · APPLY</b><em>RUN WORKFLOW ↗</em></div>
  <div className="premiere-monitor"><i>PROGRAM MONITOR</i><div><img src="/images/premiere-tools/jsx-runner.png" alt="Premiere JSX Runner panel" /></div></div>
  <div className="premiere-timeline"><span>V2</span><i /><i /><i /><span>V1</span><i /><i /><i /><span>A1</span><i /><i /></div>
  <div className="premiere-log"><span>STATUS</span><p>READY INSIDE THE EDIT</p><b>00:00:12:18</b></div>
</div>; }

export function GraphicTimelineVisual({ compact = false }) { return <div className={`graphic-timeline ${compact ? "graphic-timeline-compact" : ""}`} aria-label="Graphic Studies timeline preview">
  <div className="graphic-timeline-head"><strong>GRAPHIC STUDIES</strong><span>2023—25</span></div>
  <div className="graphic-timeline-track"><i>00:00</i><i>00:08</i><i>00:16</i><i>00:24</i></div>
  <div className="graphic-timeline-images"><img src="/images/graphic-studies/0715.jpg" alt="Graphic poster study" /><img src="/images/graphic-studies/MASSIVE-CD-MOCKUP.jpg" alt="Graphic object mockup" /><img src="/images/graphic-studies/plastic_02.jpg" alt="Graphic material study" /></div>
  <div className="graphic-timeline-foot"><span>V1</span><b /><b /><b /><em>POSTERS · OBJECTS · LAYOUT</em></div>
</div>; }

export function ConceptVisual({ compact = false }) { return <div className={`concept-visual ${compact ? "concept-visual-compact" : ""}`} aria-label="AI concept design image placeholders"><div className="concept-frame one"><span>01</span></div><div className="concept-frame two"><span>02</span></div><div className="concept-frame three"><span>03</span></div><p>MIDJOURNEY → COMFYUI → FINAL FRAME</p></div>; }

