const pairs = {
  "3D、Look Development、Shader、Geometry Nodes 與合成。": ["3D, look development, shaders, Geometry Nodes, and compositing.", "3D, 룩 디벨롭먼트, 셰이더, Geometry Nodes 및 합성."],
  "我為實際製作問題開發可以使用的工具與介面。": ["I develop practical tools and interfaces for real production problems.", "실제 제작 과정의 문제를 해결하는 도구와 인터페이스를 개발합니다."],
  "Unreal Engine、互動體驗、即時場景與遊戲實驗。": ["Unreal Engine, interactive experiences, real-time environments, and game experiments.", "Unreal Engine, 인터랙티브 경험, 실시간 환경 및 게임 실험."],
  "短片、剪輯、Motion Design 與平面視覺。": ["Short films, editing, motion design, and graphic visuals.", "단편영화, 편집, 모션 디자인 및 그래픽 비주얼."],
  "把 AI 整合進前期、製作與後期，而不是只接受生成結果。": ["I integrate AI into pre-production, production, and post—not just the final generation.", "AI를 결과 생성에만 쓰지 않고 프리프로덕션, 제작, 후반작업 전반에 통합합니다."],
  "每個專案都有獨立頁面，記錄我的角色、過程與成果。": ["Each project has its own page documenting my role, process, and outcome.", "각 프로젝트 페이지에서 제 역할, 과정, 결과를 확인할 수 있습니다."],
  "我跨越 CG、即時引擎、影像與 AI-assisted workflow，把想法做成畫面、動態與真正能使用的工具。": ["I work across CG, real-time engines, film, and AI-assisted workflows to turn ideas into images, motion, and usable tools.", "CG, 실시간 엔진, 영상, AI 보조 워크플로를 넘나들며 아이디어를 이미지, 움직임, 실제 사용 가능한 도구로 구현합니다."],
  "CG Generalist。不把媒材當作限制，而是依照作品需要選擇方法：建立場景、製作影像、剪輯節奏，或者開發一個新的工具。": ["CG Generalist. The medium is not a constraint; each project determines the method: building environments, making images, shaping an edit, or developing a new tool.", "CG Generalist. 매체를 한계로 두지 않고 작품에 필요한 방식에 따라 공간을 만들고, 이미지를 제작하고, 편집의 리듬을 설계하거나 새로운 도구를 개발합니다."],
  "出生": ["BORN", "출생"],
  "2001.12.03 · 台灣": ["2001.12.03 · Taiwan", "2001.12.03 · 대만"],
  "學歷": ["EDUCATION", "학력"],
  "即將從東國大學影像大學院畢業": ["Graduating soon · Dongguk University Graduate School of Digital Image and Contents", "동국대학교 영상대학원 졸업 예정"],
  "實習": ["INTERNSHIPS", "인턴십"],
  "語言資格": ["LANGUAGE CERTIFICATES", "어학 자격"],
  "TOEIC Gold Certificate · TOPIK Level 4": ["TOEIC Gold Certificate · TOPIK Level 4", "TOEIC Gold Certificate · TOPIK 4급"],
  "我是一名 CG Generalist。我不把媒材當作限制，而是依照作品需要選擇方法：建立場景、製作影像、剪輯節奏，或者開發一個新的工具。": ["I am a CG Generalist. I choose the method each project needs: building environments, making images, shaping edits, or developing a new tool.", "저는 CG Generalist입니다. 매체에 스스로를 가두지 않고 프로젝트에 맞춰 공간을 만들고, 이미지를 제작하고, 편집의 리듬을 설계하거나 새로운 도구를 개발합니다."],
  "如果你有一個需要被做成畫面、動態、即時世界或工具的想法，直接寫信給我。": ["If you have an idea that needs to become an image, motion piece, real-time world, or tool, send me an email.", "이미지, 모션, 실시간 세계 또는 도구로 구현하고 싶은 아이디어가 있다면 이메일로 연락해 주세요."],

  "《MARK》是一部目前進入影展投遞階段的短片。這個專案也成為我測試 AI 分鏡、製作流程工具與後期方法的核心案例。": ["MARK is a short film currently on the festival circuit. It also became the central case study for my AI storyboard, production-tool, and post-production experiments.", "MARK는 현재 영화제 출품 중인 단편영화입니다. AI 스토리보드, 제작 도구, 후반작업 방식을 실제로 시험한 핵심 사례이기도 합니다."],
  "《MARK》是一部關於一名男子臉前突然出現蘋果的短片，目前處於影展投遞階段。因首映權限制，網站僅公開劇照與製作資訊，不公開完整影片。": ["MARK is a short film about an apple that suddenly appears in front of a man's face. It is currently on the festival circuit, so only stills and production information are public here.", "MARK는 한 남자의 얼굴 앞에 갑자기 사과가 나타나는 단편영화입니다. 현재 영화제 출품 중이므로 이 사이트에는 스틸과 제작 정보만 공개합니다."],
  "製作過程中，我在前期開發、拍攝準備與後期工作導入 AI，也以這部短片作為分鏡生成、Storyboard Viewer、Premiere 製片工具與 AI 後期方法的實際測試案例。": ["I integrated AI into development, shoot preparation, and post. The film became a real production test for storyboard generation, Storyboard Viewer, Premiere tools, and AI-assisted post workflows.", "기획, 촬영 준비, 후반작업에 AI를 도입했으며, 이 작품을 스토리보드 생성, Storyboard Viewer, Premiere 제작 도구, AI 후반작업 워크플로의 실제 테스트 사례로 활용했습니다."],
  "完整短片暫不公開；目前僅展示不影響影展首映資格的劇照與製作流程。": ["The full film is not public while festival premiere eligibility is being protected.", "영화제 프리미어 규정을 보호하기 위해 전체 영상은 현재 공개하지 않습니다."],

  "OpenGrade 是一個讓 AI 參與影像調色流程的創作工具原型。": ["OpenGrade is a creative-tool prototype that brings AI into the image-grading workflow.", "OpenGrade는 AI가 이미지 그레이딩 과정에 참여하는 창작 도구 프로토타입입니다."],
  "我讓 AI 參與影像調色流程，並把它做的每一步保留成可以理解、修改與回溯的操作。": ["I bring AI into the grading workflow while keeping every action understandable, editable, and reversible.", "AI를 그레이딩 워크플로에 참여시키되, 모든 작업을 이해하고 수정하며 되돌릴 수 있도록 유지합니다."],
  "一般 AI 修圖工具通常只交付一張結果圖。OpenGrade 的核心概念，是讓 AI 像調色助理一樣進入創作介面：建立效果、調整參數、套用遮罩，並把每個決定留在效果堆疊與 Assistant log 中。": ["Most AI image tools return only a finished result. OpenGrade lets AI work inside the creative interface like a grading assistant—adding effects, adjusting parameters, applying masks, and recording each decision in the effect stack and Assistant log.", "대부분의 AI 이미지 도구는 완성 결과만 제공합니다. OpenGrade는 AI가 그레이딩 어시스턴트처럼 인터페이스 안에서 효과를 추가하고, 파라미터와 마스크를 조정하며, 모든 결정을 effect stack과 Assistant log에 남기도록 합니다."],
  "匯入影像後，我用自然語言描述希望接近的情緒與美學方向。AI 不只交付右邊的結果，而是在 OpenGrade 裡建立曝光、色彩、曲線與飽和度等可編輯步驟。": ["After importing an image, I describe the intended mood and visual direction in natural language. AI builds editable exposure, color, curve, and saturation steps instead of returning only a result.", "이미지를 가져온 뒤 원하는 분위기와 미학적 방향을 자연어로 설명합니다. AI는 결과 이미지만 내놓지 않고 노출, 색, 커브, 채도 등의 편집 가능한 단계를 구성합니다."],
  "使用自然語言描述色調、情緒或參考風格。": ["Describe a tone, mood, or reference direction in natural language.", "자연어로 톤, 분위기 또는 레퍼런스 방향을 설명합니다."],
  "AI 把意圖拆成曝光、曲線、Hue Range、LUT 與遮罩等步驟。": ["AI translates the intent into exposure, curves, Hue Range, LUT, and mask operations.", "AI가 의도를 노출, 커브, Hue Range, LUT, 마스크 작업으로 변환합니다."],
  "使用 scopes、效果堆疊與 log 查看它做了什麼。": ["Inspect its work through scopes, the effect stack, and the log.", "scopes, effect stack, log를 통해 AI의 작업을 확인합니다."],
  "手動修改參數、關閉效果或回到先前狀態。": ["Adjust parameters, disable effects, or return to an earlier state.", "파라미터를 수정하고 효과를 끄거나 이전 상태로 돌아갑니다."],
  "AI 建立的每個操作都以可編輯效果保存，而不是合併成單一結果。": ["Every AI operation remains an editable effect instead of being flattened into one result.", "AI의 모든 작업을 하나의 결과로 합치지 않고 편집 가능한 효과로 보존합니다."],
  "透過 mask applicator 控制局部區域，保留更精準的人工介入。": ["Use mask applicators for precise local control and human intervention.", "mask applicator로 국소 영역을 정밀하게 제어하고 사람이 직접 개입할 수 있습니다."],
  "用亮度與色彩分佈判斷調整，而不只依賴主觀觀看。": ["Evaluate adjustments through luminance and color distribution, not only by eye.", "주관적 시각 판단뿐 아니라 밝기와 색 분포를 통해 조정을 평가합니다."],
  "記錄 AI 的指令、步驟與結果，讓工作流程可以被理解與回溯。": ["Record AI instructions, operations, and results so the workflow stays legible and traceable.", "AI의 지시, 단계, 결과를 기록해 워크플로를 이해하고 추적할 수 있습니다."],
  "目前重點是驗證「AI 作為創作軟體第一使用者」的互動模式。這是一個 prototype，而不是完整商業調色系統。": ["The current goal is to test AI as the first user of creative software. This is a prototype, not a finished commercial grading system.", "현재 목표는 ‘창작 소프트웨어의 첫 번째 사용자로서의 AI’라는 상호작용 방식을 검증하는 것입니다. 완성된 상용 그레이딩 시스템이 아닌 프로토타입입니다."],
  "下一步可以延伸到自動參考圖匹配、筆刷遮罩、影片調色、更完整的色彩分析與專業色彩管理。": ["Future work could include automatic reference matching, brush masks, video grading, deeper color analysis, and professional color management.", "향후 자동 레퍼런스 매칭, 브러시 마스크, 영상 그레이딩, 고도화된 색 분석 및 전문 색 관리로 확장할 수 있습니다."],

  "OpenCanvas 是一個讓 AI 直接操作畫布、分圖層並製作像素動畫的創作工具。": ["OpenCanvas lets AI operate a canvas, work in layers, and create pixel animation.", "OpenCanvas는 AI가 캔버스를 직접 조작하고 레이어와 프레임을 사용해 픽셀 애니메이션을 만드는 도구입니다."],
  "AI 不只產生一張圖片，而是像創作者一樣使用畫布工具：一筆一筆畫、建立圖層、加入影格，讓過程可以被看見、修改和重播。": ["AI uses the canvas like a creator—drawing stroke by stroke, creating layers, and adding frames—so the process can be viewed, edited, and replayed.", "AI가 한 번에 이미지를 생성하는 대신 창작자처럼 캔버스를 사용해 한 픽셀씩 그리고, 레이어와 프레임을 만들며, 과정을 확인·수정·재생할 수 있습니다."],
  "一般 AI 生圖只交付完成圖。OpenCanvas 讓 AI 透過明確的繪圖指令操作像素畫布，例如畫線、填色、建立圖層與製作動畫影格。使用者因此可以保留創作過程，也能回頭修改每一層與每一格。": ["Typical image generators return only a finished image. OpenCanvas gives AI explicit drawing operations—lines, fills, layers, and animation frames—so users can retain and revise the process.", "일반 이미지 생성 AI는 완성 이미지만 제공합니다. OpenCanvas는 선 그리기, 채우기, 레이어 생성, 애니메이션 프레임 제작과 같은 명확한 작업을 AI가 수행하게 해 과정을 보존하고 수정할 수 있습니다."],
  "AI 先在不同圖層建立角色與陰影，再複製影格、移動腳部像素並調整姿勢。使用者可以播放結果，也能停在任何一格修改，而不是重新生成整段動畫。": ["AI builds the character and shadow on separate layers, duplicates a frame, moves leg pixels, and adjusts the pose. Users can stop and edit any frame instead of regenerating the full animation.", "AI가 캐릭터와 그림자를 별도 레이어에 만든 뒤 프레임을 복제하고 다리 픽셀과 포즈를 조정합니다. 전체 애니메이션을 다시 생성하지 않고 원하는 프레임에서 수정할 수 있습니다."],
  "用自然語言說明角色、動作、配色或需要修改的位置。": ["Describe the character, action, palette, or area to revise in natural language.", "자연어로 캐릭터, 동작, 색상 또는 수정할 영역을 설명합니다."],
  "AI 執行畫線、填色與選取等明確畫布操作，而不是直接替換結果。": ["AI performs explicit canvas operations such as drawing, filling, and selecting instead of replacing the result.", "AI가 결과를 통째로 바꾸는 대신 그리기, 채우기, 선택과 같은 명확한 캔버스 작업을 수행합니다."],
  "建立新影格、複製姿勢並逐格調整，形成可編輯的動畫。": ["Create frames, duplicate poses, and adjust them frame by frame to build editable animation.", "새 프레임과 포즈를 만들고 프레임별로 조정해 편집 가능한 애니메이션을 구성합니다."],
  "查看 Assistant log、重播步驟，或由使用者接手修改。": ["Review the Assistant log, replay operations, or take over manually.", "Assistant log를 확인하고 단계를 재생하거나 사용자가 직접 이어서 수정합니다."],
  "把 AI 的意圖拆成可追蹤的 draw、fill、erase 與 selection 操作。": ["Translate AI intent into traceable draw, fill, erase, and selection operations.", "AI의 의도를 추적 가능한 draw, fill, erase, selection 작업으로 나눕니다."],
  "角色、陰影與高光分層保存，讓局部修改不會破壞整張圖。": ["Keep characters, shadows, and highlights on separate layers so local edits do not damage the full image.", "캐릭터, 그림자, 하이라이트를 레이어로 분리해 부분 수정이 전체 이미지를 손상시키지 않도록 합니다."],
  "保留逐格動畫的節奏與差異，而不是只輸出一段黑盒影片。": ["Preserve frame-by-frame timing and variation instead of outputting a black-box video.", "블랙박스 영상만 출력하지 않고 프레임별 타이밍과 차이를 보존합니다."],
  "輸出 PNG / GIF，同時保留可回看與修改的創作步驟。": ["Export PNG or GIF while retaining reviewable, editable creation steps.", "PNG/GIF를 출력하면서 확인하고 수정할 수 있는 제작 단계를 함께 보존합니다."],
  "OpenCanvas 是 AI 互動設計與動畫編輯體驗的實驗原型，重點在驗證 AI 能否成為創作工具的使用者。": ["OpenCanvas is an interaction and animation-editing prototype testing whether AI can become a user of creative tools.", "OpenCanvas는 AI가 창작 도구의 사용자가 될 수 있는지 검증하는 인터랙션 및 애니메이션 편집 프로토타입입니다."],
  "後續可以延伸更完整的筆刷系統、選取與變形、洋蔥皮、影格補間、多人協作與更細緻的 agent planning。": ["Future work could add richer brushes, selection and transform tools, onion skinning, in-betweens, collaboration, and more detailed agent planning.", "향후 브러시, 선택과 변형, 어니언 스키닝, 인비트윈, 협업 및 더 정교한 agent planning으로 확장할 수 있습니다."],
  "Veo 3 提供較高的畫面完成度；Kling 更準確執行具體構想；Seedance 在視覺品質與可控性之間較平衡。": ["Veo 3 offers the strongest image finish; Kling follows specific ideas more precisely; Seedance balances visual quality and control.", "Veo 3는 화면 완성도가 가장 높고, Kling은 구체적인 아이디어를 더 정확하게 구현하며, Seedance는 비주얼 품질과 제어 가능성의 균형이 좋습니다."],

  "我把 AI 分鏡生成、JSON 鏡頭資料與現場瀏覽工具整理成同一套 workflow，減少找圖、對鏡號與版本更新的時間。": ["I combined AI storyboard generation, JSON shot data, and on-set review into one workflow.", "AI 스토리보드 생성, JSON 샷 데이터, 현장 확인 도구를 하나의 워크플로로 통합했습니다."],
  "我把 AI 分鏡生成、JSON 鏡頭資料和現場瀏覽工具接成一套 workflow，讓圖片、鏡號與拍攝資訊保持同步。": ["I connect AI storyboard generation, JSON shot data, and an on-set viewer so images, shot numbers, and production information stay synchronized.", "AI 스토리보드 생성, JSON 샷 데이터, 현장 Viewer를 연결해 이미지, 샷 번호, 촬영 정보를 동기화합니다."],
  "分鏡數量增加後，圖片檔名、鏡號與拍攝資訊容易分散在不同檔案裡。現場需要反覆翻資料，也很難一次更新所有版本。": ["As storyboard volume grows, filenames, shot numbers, and camera notes become scattered. On set, finding and updating the right version becomes slow.", "스토리보드가 늘어나면 파일명, 샷 번호, 촬영 정보가 흩어집니다. 현장에서는 자료를 반복해서 찾아야 하고 버전을 일괄 업데이트하기도 어렵습니다."],
  "Storyboard Viewer 將每張圖與結構化 shot data 綁定，讓團隊能用平板或瀏覽器快速查看鏡號、景別、時長與攝影資訊。": ["Storyboard Viewer binds each image to structured shot data so the team can quickly review shot number, size, duration, and camera information.", "Storyboard Viewer는 각 이미지를 구조화된 shot data와 연결해 팀이 태블릿이나 브라우저에서 샷 번호, 사이즈, 길이, 촬영 정보를 빠르게 확인할 수 있게 합니다."],
  "我先把鏡號、景別、鏡頭位置、構圖、人物、動作、背景、光線與影像質感整理成統一 JSON。生成圖片時不只輸入一句 prompt，而是讓每個鏡頭使用相同資料格式。": ["I structure shot number, shot size, camera, composition, characters, action, background, lighting, and texture in one JSON format before generation.", "생성 전에 샷 번호, 사이즈, 카메라 위치, 구도, 인물, 동작, 배경, 조명, 질감을 통일된 JSON 형식으로 정리합니다."],
  "把鏡頭需求拆成可檢查的 JSON 欄位。": ["Break shot requirements into inspectable JSON fields.", "샷 요구사항을 확인 가능한 JSON 필드로 나눕니다."],
  "用統一格式建立或更新分鏡圖片。": ["Create or update storyboard images with one consistent format.", "통일된 형식으로 스토리보드 이미지를 생성하거나 업데이트합니다."],
  "將圖片、鏡號與拍攝資訊匯入 Viewer。": ["Connect images, shot numbers, and production data in the Viewer.", "이미지, 샷 번호, 촬영 정보를 Viewer에 연결합니다."],
  "團隊在平板與瀏覽器查看同一版本。": ["The team reviews one shared version on tablets and browsers.", "팀이 태블릿과 브라우저에서 동일한 버전을 확인합니다."],
  "每張分鏡保留 Shot Type、Duration、Camera 與鏡號。Viewer 同時提供 all-shots overview 和單鏡詳細頁，減少在資料夾與表格之間切換。": ["Each storyboard retains Shot Type, Duration, Camera, and shot number. The Viewer provides both an all-shots overview and shot detail pages.", "각 스토리보드에 Shot Type, Duration, Camera, 샷 번호를 보존하며, 전체 샷 보기와 개별 상세 페이지를 함께 제공합니다."],

  "在 Moonshine Studio 實習期間完成的 TV series title sequence。我提出的概念經內部審查後獲選，並由我擔任 Director 與 Visual Lead，參與從概念到實際製作的完整流程。": ["A TV-series title sequence completed during my internship at Moonshine Studio. My proposal was selected, and I worked as Director and Visual Lead through production.", "Moonshine Studio 인턴십 중 제작한 TV 시리즈 타이틀 시퀀스입니다. 제안한 콘셉트가 선정되어 Director와 Visual Lead로 전체 제작 과정에 참여했습니다."],
  "在 Moonshine Studio 實習期間完成的 TV series title sequence。我提出的概念經內部審查後獲選，並由我擔任 Director 與 Visual Lead，參與從概念到實際製作的完整流程；片中的主要 shader 也由我製作。": ["A TV-series title sequence completed during my internship at Moonshine Studio. My proposal was selected, and I worked as Director and Visual Lead through production, including the sequence's principal shaders.", "Moonshine Studio 인턴십 중 제작한 TV 시리즈 타이틀 시퀀스입니다. 제안한 콘셉트가 선정되어 Director와 Visual Lead로 전체 제작 과정에 참여했으며, 주요 셰이더도 직접 제작했습니다."],
  "這個專案完成於我在 Moonshine Studio 實習期間。初期由實習生各自提出概念，經製作方與工作室內部審查後，我的提案被選為正式製作方向。": ["This project was completed during my internship at Moonshine Studio. After each intern proposed a direction, my concept was selected for production through internal review.", "Moonshine Studio 인턴십 중 진행한 프로젝트입니다. 인턴들이 각자 콘셉트를 제안했고, 제작사와 스튜디오의 내부 검토를 거쳐 제 제안이 최종 제작 방향으로 선정되었습니다."],
  "我擔任 Director 與 Visual Lead，從概念發展、畫面風格、CG 製作到最後交付都深度參與。完成的 sequence 實際使用於 iQIYI 平台與 GTV 頻道播出的系列。": ["As Director and Visual Lead, I worked across concept development, visual direction, CG production, and delivery. The finished sequence aired on iQIYI and GTV.", "Director와 Visual Lead로 콘셉트 개발, 비주얼 방향, CG 제작, 최종 납품까지 깊이 참여했습니다. 완성된 시퀀스는 iQIYI와 GTV에서 실제 방영되었습니다."],
  "作品以網點、強烈色塊、graphic typography 與 3D 角色建立 action-comedy 的節奏。撕紙效果只存在於這份作品集封面的排版，不是 title sequence 本身的視覺風格。": ["Halftones, bold color blocks, graphic typography, and 3D characters create an action-comedy rhythm. The torn-paper treatment belongs only to this portfolio cover, not the title sequence itself.", "망점, 강한 색면, graphic typography, 3D 캐릭터로 액션 코미디의 리듬을 만들었습니다. 찢어진 종이 효과는 포트폴리오 표지에만 사용했으며 타이틀 시퀀스 자체의 스타일은 아닙니다."],
  "提出拼貼、漫畫與 CG 結合的整體視覺方向。": ["Proposed the overall direction combining collage, comics, and CG.", "콜라주, 코믹, CG를 결합한 전체 비주얼 방향을 제안했습니다."],
  "定義色彩、節奏、鏡頭與 parody 元素的使用方式。": ["Defined color, rhythm, shots, and the use of parody elements.", "색, 리듬, 샷, 패러디 요소의 사용 방식을 정의했습니다."],
  "以 Blender、After Effects 與 Premiere Pro 完成製作與交付。": ["Produced and delivered the sequence with Blender, After Effects, and Premiere Pro.", "Blender, After Effects, Premiere Pro로 제작과 납품을 완료했습니다."],
  "我擔任 Director 與 Visual Lead，從概念發展、畫面風格、CG 製作到最後交付都深度參與；片中主要使用的 shader 也由我設計與製作。完成的 sequence 實際使用於 iQIYI 平台與 GTV 頻道播出的系列。": ["As Director and Visual Lead, I worked across concept development, visual direction, CG production, and final delivery. I also designed and built the sequence's principal shaders. The finished sequence was broadcast on iQIYI and GTV.", "Director와 Visual Lead로서 콘셉트 개발, 비주얼 방향, CG 제작, 최종 납품까지 깊이 참여했습니다. 시퀀스의 주요 셰이더도 직접 설계하고 제작했으며, 완성본은 iQIYI와 GTV에서 방영되었습니다."],
  "製作片中主要 shader，並以 Blender、After Effects 與 Premiere Pro 完成製作與交付。": ["Built the principal shaders and completed production and delivery with Blender, After Effects, and Premiere Pro.", "주요 셰이더를 제작하고 Blender, After Effects, Premiere Pro로 제작과 납품을 완료했습니다."],
  "因合約限制，完整影片不能上傳或公開；此頁僅展示可公開的播出畫面與製作說明。": ["The full sequence cannot be uploaded publicly due to contract restrictions. This page shows approved broadcast frames and production notes only.", "계약상 전체 영상은 공개할 수 없어, 이 페이지에는 공개 가능한 방송 화면과 제작 설명만 제공합니다."],

  "玩家以戰地記者的身分進入戰場，用相機記錄事件；拍攝內容會進入虛構新聞平台，並影響後續敘事與結局。": ["Players enter a battlefield as a war correspondent. Their photographs enter a fictional news platform and affect the narrative.", "플레이어는 종군기자가 되어 카메라로 사건을 기록합니다. 촬영한 사진은 가상의 뉴스 플랫폼에 반영되어 이후 서사와 결말에 영향을 줍니다."],
  "玩家成為戰地記者，以相機而不是武器記錄戰場。每一次按下快門，都是一次觀看、選擇與報導。": ["The player becomes a war correspondent, documenting the battlefield with a camera instead of a weapon. Every shutter press is an act of seeing, choosing, and reporting.", "플레이어는 무기 대신 카메라로 전장을 기록하는 종군기자가 됩니다. 셔터를 누르는 매 순간은 관찰, 선택, 보도의 행위입니다."],
  "Blinking Bullet 是一個以戰地攝影為核心的 VR 互動作品。玩家不是士兵，而是進入戰場的新聞攝影記者；主要行動不是射擊，而是觀察與拍攝。": ["Blinking Bullet is a VR experience centered on conflict photography. The player is a photojournalist, not a soldier; the primary action is observing and photographing rather than firing a weapon.", "Blinking Bullet은 전쟁 사진을 중심으로 한 VR 인터랙티브 작품입니다. 플레이어는 군인이 아니라 전장에 들어간 사진기자이며, 주요 행동은 사격이 아닌 관찰과 촬영입니다."],
  "專案受到 Susan Sontag《論攝影》的啟發，將「記錄」變成遊戲機制，讓玩家直接面對戰爭報導的倫理，以及觀察者如何選擇畫面。": ["Inspired by Susan Sontag's On Photography, the project turns documentation into a game mechanic and confronts the ethics of conflict reporting.", "Susan Sontag의 『사진에 관하여』에서 영감을 받아 ‘기록’을 게임 메커니즘으로 만들고 전쟁 보도의 윤리와 관찰자의 선택을 직접 마주하게 합니다."],
  "玩家透過相機取景、判斷事件並按下快門。被拍下的對象與情境會形成不同紀錄，並影響後續敘事。": ["Players frame events through the camera and decide when to press the shutter. What they record affects the resulting account and later narrative.", "플레이어는 카메라로 사건을 프레이밍하고 셔터를 누를 순간을 선택합니다. 기록한 대상과 상황은 서로 다른 보도가 되어 이후 서사에 영향을 줍니다."],
  "相機 HUD 將構圖、曝光與選擇直接變成互動資訊。": ["The camera HUD turns framing, exposure, and choice into interactive information.", "카메라 HUD가 구도, 노출, 선택을 직접적인 인터랙션 정보로 바꿉니다."],
  "不同事件同時發生，玩家必須決定要把鏡頭對準哪裡。": ["Multiple events happen at once, forcing the player to choose where to point the camera.", "여러 사건이 동시에 발생하며, 플레이어는 카메라를 어디에 향할지 결정해야 합니다."],
  "我另外設計並開發虛構新聞網站。玩家上傳的照片會被整理成報導內容，讓 VR 裡的拍攝選擇延伸到一個可閱讀的媒體介面。": ["I also designed and developed a fictional news site where uploaded photographs become articles, extending decisions made in VR into a readable media interface.", "플레이어가 업로드한 사진이 기사로 구성되는 가상의 뉴스 사이트도 직접 설계하고 개발했습니다."],
  "這個結構把遊戲、敘事與數位新聞模擬連接在一起，讓玩家看到「如何記錄」也會改變「如何被理解」。": ["The system connects game, narrative, and simulated digital news to show that how an event is recorded changes how it is understood.", "게임, 서사, 디지털 뉴스 시뮬레이션을 연결해 ‘어떻게 기록하는가’가 ‘어떻게 이해되는가’를 바꾼다는 점을 보여줍니다."],
  "下面直接嵌入實際網站；如果瀏覽器阻擋嵌入，可以使用外部連結開啟完整版本。": ["The live site is embedded below. If the browser blocks it, use the external link to open the full version.", "실제 사이트를 아래에 삽입했습니다. 브라우저가 임베드를 차단하면 외부 링크로 전체 버전을 열 수 있습니다."],

  "2023 年完成的個人 CG short film。除了演員之外，導演、攝影、CG、合成、剪輯與整體製作皆由我獨立完成。": ["A personal CG short film completed in 2023. Apart from the cast, I handled direction, cinematography, CG, compositing, editing, and production.", "2023년에 완성한 개인 CG 단편영화입니다. 배우를 제외한 연출, 촬영, CG, 합성, 편집, 전체 제작을 혼자 담당했습니다."],
  "Clair de Lune 是我在 2023 年完成的個人 CG short film。除了演員之外，導演、攝影、場景與視覺設計、CG、合成、剪輯及整體製作皆由我獨立完成。": ["Clair de Lune is a personal CG short film completed in 2023. Apart from the cast, I handled direction, cinematography, environment and visual design, CG, compositing, editing, and production.", "Clair de Lune는 2023년에 완성한 개인 CG 단편영화입니다. 배우를 제외한 연출, 촬영, 공간 및 비주얼 디자인, CG, 합성, 편집, 전체 제작을 혼자 담당했습니다."],
  "其中一個場景以腳架拍攝，再於 Blender 補入 handheld camera motion；角色與攝影機透過 empty objects 組成電梯運動，讓實拍與 3D 空間共享同一組動態。": ["One scene was shot on a tripod, then given handheld motion in Blender. Empty objects connect the character and camera into an elevator movement shared by the live-action and 3D space.", "한 장면은 삼각대로 촬영한 뒤 Blender에서 핸드헬드 카메라 움직임을 추가했습니다. empty object로 인물과 카메라를 엘리베이터 움직임에 연결해 실사와 3D 공간이 같은 동작을 공유하도록 했습니다."],
  "除演員演出外，所有製作工作皆由我完成；作品也促成 Grass Jelly 與 Moonshine Studio 的實習邀請。": ["I completed every part of production apart from the performances. The film also led to internship offers from Grass Jelly and Moonshine Studio.", "배우의 연기를 제외한 모든 제작을 직접 담당했으며, 이 작품을 계기로 Grass Jelly와 Moonshine Studio에서 인턴십 제안을 받았습니다."],

  "以 Midjourney 建立美學方向，再透過 ComfyUI 做後續控制與調整的概念設計研究。": ["Concept-design studies that establish an aesthetic direction in Midjourney and refine it through ComfyUI.", "Midjourney로 미학적 방향을 설정하고 ComfyUI로 제어와 후속 수정을 진행한 콘셉트 디자인 연구입니다."],
  "我先用 Midjourney 快速探索世界觀與美學方向，再以 ComfyUI 控制構圖、細節、一致性與後續調整。": ["I use Midjourney to explore the world and aesthetic direction, then ComfyUI to control composition, detail, consistency, and revision.", "Midjourney로 세계관과 미학적 방향을 빠르게 탐색한 뒤 ComfyUI로 구도, 디테일, 일관성, 후속 수정을 제어합니다."],
  "用 Midjourney 建立視覺語彙、材質、色彩與世界觀的可能方向。": ["Use Midjourney to explore visual language, materials, color, and world-building directions.", "Midjourney로 시각 언어, 재질, 색, 세계관의 가능성을 탐색합니다."],
  "選擇真正符合敘事與設計目的的元素，而不是把第一張生成結果當作完成品。": ["Select elements that support the narrative and design instead of treating the first generation as final.", "첫 생성 결과를 완성품으로 취급하지 않고 서사와 디자인 목적에 맞는 요소를 선택합니다."],
  "透過 ComfyUI 做局部修改、構圖控制、風格一致化與後續版本發展。": ["Use ComfyUI for local revision, composition control, consistency, and version development.", "ComfyUI로 부분 수정, 구도 제어, 스타일 일관성, 후속 버전을 발전시킵니다."],
  "Midjourney 負責把方向打開；ComfyUI 讓我把選定的方向繼續控制、修正與發展。重點不是生成本身，而是如何做選擇並把視覺推到可以使用的狀態。": ["Midjourney opens the search space; ComfyUI lets me control and develop the selected direction. The focus is not generation itself, but selection and refinement into usable visuals.", "Midjourney가 방향을 넓히고 ComfyUI가 선택한 방향을 제어·수정·발전시킵니다. 핵심은 생성 자체가 아니라 선택과 정제를 통해 실제로 사용할 수 있는 비주얼을 만드는 것입니다."],

  "以 JSX Runner 為基礎，開發場記 metadata 匯入、sequence turnover 與其他 Premiere Pro 製片流程工具。": ["A set of Premiere Pro production tools built around JSX Runner, including shot-log metadata import and sequence turnover.", "JSX Runner를 기반으로 shot log metadata 가져오기, sequence turnover 등 Premiere Pro 제작 도구를 개발했습니다."],
  "這是一組從實際製片、剪輯與後期交接需求出發的 Premiere Pro 工具。我先建立通用 JSX Runner，再把場記匯入與 turnover 工作拆成可以重複執行、檢查和交接的腳本。": ["A set of Premiere Pro tools built from real production, editing, and turnover needs. I first created a general JSX Runner, then turned shot-log import and turnover tasks into repeatable, verifiable scripts.", "실제 제작, 편집, 후반 인계 과정의 요구에서 출발한 Premiere Pro 도구 모음입니다. 범용 JSX Runner를 먼저 만든 뒤 shot log 가져오기와 turnover 작업을 반복 실행하고 검증할 수 있는 스크립트로 구성했습니다."],
  "不用開發工具，也不用把腳本塞進難找的系統資料夾。使用者可以從一般檔案視窗選擇可信任的": ["Without opening development tools or placing scripts in obscure system folders, users can choose a trusted", "개발 도구를 열거나 찾기 어려운 시스템 폴더에 스크립트를 넣지 않고, 일반 파일 창에서 신뢰할 수 있는"],
  "，再直接從 Premiere Pro 面板執行。": [", then run it directly from the Premiere Pro panel.", "를 선택해 Premiere Pro 패널에서 바로 실행할 수 있습니다."],
  "記住上一次選擇的腳本位置": ["Remember the last selected script path", "마지막으로 선택한 스크립트 경로 기억"],
  "顯示執行階段、百分比與目前處理項目": ["Show stage, percentage, and current item", "실행 단계, 진행률, 현재 처리 항목 표시"],
  "執行失敗時回報清楚的錯誤訊息": ["Report clear errors when execution fails", "실행 실패 시 명확한 오류 메시지 표시"],
  "附測試腳本，安裝後即可確認環境": ["Include a test script for immediate installation checks", "설치 직후 환경을 확인할 수 있는 테스트 스크립트 포함"],
  "把 Excel 或 Google Sheets 場記表另存為 CSV 後，工具以「卷號＋攝影編號」配對 Premiere Pro 內的素材，再把場、鏡、次、聲音編號與 OK／KEEP 結果寫入 Log Note。": ["After a shot log is saved as CSV, the tool matches Premiere media by reel plus camera number and writes scene, shot, take, sound, and OK/KEEP data into Log Note.", "Excel 또는 Google Sheets의 shot log를 CSV로 저장하면 reel 번호와 camera 번호로 Premiere Pro 미디어를 매칭하고 scene, shot, take, sound, OK/KEEP 정보를 Log Note에 기록합니다."],
  "同時接受中英文欄位，以卷號＋攝影編號配對，避免不同卷的相同 clip 編號互相衝突。": ["Accept Chinese and English columns and match by reel plus camera number to avoid clip-number collisions.", "중문과 영문 컬럼을 모두 지원하며 reel 번호와 camera 번호로 매칭해 동일 clip 번호 충돌을 방지합니다."],
  "寫入前先統計安全更新、找不到、多重匹配與格式錯誤的數量。": ["Preview safe updates, missing items, multiple matches, and format errors before writing.", "기록 전에 안전한 업데이트, 미발견, 다중 매칭, 형식 오류 수를 미리 확인합니다."],
  "寫入後再次驗證；相同內容不重複更新，覆蓋舊內容時留下紀錄。": ["Verify after writing, skip identical values, and log overwritten content.", "기록 후 다시 검증하고 동일 내용은 건너뛰며 기존 내용을 덮어쓸 때 로그를 남깁니다."],
  "輸出未匹配、重複資料、格式問題與寫入失敗的文字報告。": ["Output reports for unmatched media, duplicates, format problems, and write failures.", "미매칭, 중복 데이터, 형식 문제, 기록 실패를 텍스트 보고서로 출력합니다."],
  "指定或開啟一個 sequence 後，工具會向下追蹤 nested sequences，複製實際使用的媒體，並建立可匯入 DaVinci Resolve 的攤平 XML。可以只交付影像，也可以包含影像與聲音。": ["Starting from a selected or open sequence, the tool traces nested sequences, copies only used media, and creates a flattened XML for DaVinci Resolve. Turnovers can include video only or video and audio.", "선택하거나 열린 sequence에서 시작해 nested sequences를 추적하고 실제 사용 미디어만 복사하며 DaVinci Resolve용 flattened XML을 생성합니다. 영상만 또는 영상과 오디오를 함께 인계할 수 있습니다."],
  "從 Project panel 所選或目前開啟的 sequence 開始。": ["Start from the sequence selected in the Project panel or currently open.", "Project panel에서 선택했거나 현재 열린 sequence에서 시작합니다."],
  "向下追蹤多層場次與 sync nested sequences，保留來源層級紀錄。": ["Trace multi-level scene and sync nests while recording their source hierarchy.", "다층 scene 및 sync nested sequences를 추적하고 원본 계층 정보를 기록합니다."],
  "只複製實際使用的媒體與 XMP sidecar，並以檔案大小驗證。": ["Copy only used media and XMP sidecars, verifying each by file size.", "실제 사용한 미디어와 XMP sidecar만 복사하고 파일 크기로 검증합니다."],
  "輸出 Resolve XML、Premiere 參考 XML、專案快照、媒體清單與報告。": ["Output Resolve XML, Premiere reference XML, project snapshots, media lists, and reports.", "Resolve XML, Premiere reference XML, 프로젝트 스냅샷, 미디어 목록, 보고서를 출력합니다."],
  "剪輯點 · 圖片長度 · 多軌影像 · 上下疊軌 · clip instance 來源": ["Edit points · still duration · video tracks · overlays · clip-instance source", "편집점 · 스틸 길이 · 영상 트랙 · 오버레이 · clip instance 원본"],
  "攤平 XML 保留 conform 所需的時間線結構，但不假裝能重建所有 Premiere 專屬效果。Motion、Opacity、Lumetri、transition、graphic、adjustment layer 與變速效果，仍需依 preflight 報告和原生參考 XML 核對。": ["The flattened XML preserves the timeline structure needed for conform, but does not pretend to recreate every Premiere-specific effect. Motion, Opacity, Lumetri, transitions, graphics, adjustment layers, and speed effects must still be checked against the preflight report and native reference XML.", "flattened XML은 conform에 필요한 타임라인 구조를 보존하지만 Premiere 전용 효과를 모두 재현하지는 않습니다. Motion, Opacity, Lumetri, transition, graphic, adjustment layer, speed effect는 preflight 보고서와 native reference XML로 확인해야 합니다."],

  "以 JSON prompt 規劃鏡頭，先用 GPT Image 2 建立影像，再透過 Veo 3、Kling、Seedance 與 Runway 生成 multishot 和單鏡頭素材，確保剪輯時有足夠 coverage。": ["I plan shots with structured JSON prompts, create key images with GPT Image 2, then generate multishot and single-shot coverage with Veo 3, Kling, Seedance, and Runway.", "구조화된 JSON prompt로 샷을 설계하고 GPT Image 2로 키 이미지를 만든 뒤 Veo 3, Kling, Seedance, Runway로 multishot과 single-shot coverage를 생성합니다."],
  "我先用 JSON prompt 規劃場景、角色、構圖與鏡頭需求，再透過 GPT Image 2 建立關鍵圖片，作為後續 image-to-video 的視覺基礎。": ["I use JSON prompts to plan scenes, characters, composition, and shot requirements, then establish key images in GPT Image 2 as the basis for image-to-video generation.", "JSON prompt로 장면, 인물, 구도, 샷 요구사항을 계획하고 GPT Image 2로 key image를 만들어 image-to-video 생성의 시각적 기준으로 사용합니다."],
  "Veo 3 的畫面完成度最好；Kling 對明確動作與構想的執行較準確；Seedance 介於兩者之間、整體較平衡。我同時使用 Runway 生成大量 multishot 與單顆鏡頭版本，確保剪輯時有足夠 coverage，而不是依賴唯一一次生成。": ["Veo 3 produces the strongest finished image, Kling follows specific actions and ideas most accurately, and Seedance offers the best balance. I also use Runway to generate multishot and single-shot options so the edit has enough coverage.", "Veo 3는 화면 완성도가 가장 높고, Kling은 구체적인 동작과 아이디어를 가장 정확히 구현하며, Seedance는 두 요소의 균형이 좋습니다. Runway로 multishot과 single-shot 버전을 충분히 생성해 편집 coverage를 확보합니다."],
  "長版 JSON 保留場景、角色、攝影、動作與整體氣氛；精簡 prompt 用於模型執行。關鍵圖建立視覺基準，再延伸成 multishot 與單鏡頭版本。": ["Long-form JSON preserves scene, character, camera, action, and atmosphere; concise prompts drive model execution. Key images establish the visual baseline before expanding into multishot and single-shot options.", "장문의 JSON은 장면, 인물, 카메라, 동작, 분위기를 보존하고 간결한 prompt는 모델 실행에 사용합니다. key image로 기준을 만든 뒤 multishot과 single-shot으로 확장합니다."],

  "使用 Beeple AI、After Effects 與 Blender 測試人物 roto、depth map、alpha extraction 與後續合成流程。": ["Tests of character roto, depth maps, alpha extraction, and compositing with Beeple AI, After Effects, and Blender.", "Beeple AI, After Effects, Blender를 활용한 인물 roto, depth map, alpha extraction 및 합성 테스트입니다."],
  "這組測試把 AI 放進後期流程，而不是只用來生成完成畫面。使用 Beeple AI 建立 roto、depth 與 alpha 等中間素材，再帶入 After Effects 與 Blender 繼續合成和空間處理。": ["These tests place AI inside the post-production pipeline rather than using it only to generate finished images. Beeple AI creates roto, depth, and alpha intermediates for further compositing in After Effects and Blender.", "AI를 완성 이미지 생성에만 쓰지 않고 후반작업 파이프라인 안에 배치한 테스트입니다. Beeple AI로 roto, depth, alpha 중간 소스를 만든 뒤 After Effects와 Blender에서 합성과 공간 처리를 이어갑니다."],
  "我比較 source、mask 與 processed result，判斷哪些步驟能節省時間、哪些邊緣與細節仍需要人工修正。": ["I compare the source, mask, and processed result to identify time savings and the edges or details that still require manual correction.", "source, mask, processed result를 비교해 시간을 절약할 수 있는 단계와 수작업 보정이 필요한 경계 및 디테일을 판단합니다."],

  "結合台灣民俗、政治諷刺、戲曲角色與選舉視覺的 MV side project。我負責整體動態影像，團隊共同完成音樂、聲音與平面設計。": ["An MV side project combining Taiwanese folk culture, political satire, opera characters, and election imagery. I created the motion imagery while the team developed music, sound, and graphic design.", "대만 민속문화, 정치 풍자, 전통극 캐릭터, 선거 이미지를 결합한 MV 사이드 프로젝트입니다. 저는 전체 모션 이미지를 담당했고 팀이 음악, 사운드, 그래픽 디자인을 함께 완성했습니다."],
  "這個 side project 把 hip-hop、rap、台灣民俗文化與政治諷刺結合成 MV 與整合宣傳企劃。我負責整體 motion imagery，其他成員分別負責音樂、演唱與 graphic design。": ["This side project combines hip-hop, rap, Taiwanese folk culture, and political satire in an MV and integrated campaign. I handled the motion imagery; other members produced the music, performance, and graphic design.", "힙합, 랩, 대만 민속문화, 정치 풍자를 MV와 통합 캠페인으로 결합한 사이드 프로젝트입니다. 저는 motion imagery를 담당했고 다른 멤버들이 음악, 보컬, graphic design을 맡았습니다."],
  "視覺以傳統戲曲角色、選票、冥紙、競選旗幟與新聞版面建立人間／陰間交錯的世界，並在一個月內完成。": ["Opera characters, ballots, joss paper, campaign flags, and newspaper layouts build a world between the living and the dead. The project was completed in one month.", "전통극 캐릭터, 투표용지, 지전, 선거 깃발, 신문 레이아웃으로 이승과 저승이 교차하는 세계를 만들었으며 한 달 안에 완성했습니다."],

  "以《Dune: Part Two》的爆炸場景為目標進行 VFX recreation，主要在 After Effects 建立爆炸、沙塵、光線與畫面整合，人物則在 Blender 中製作。": ["A VFX recreation of a Dune: Part Two explosion, with the blast, dust, lighting, and integration built mainly in After Effects and the character created in Blender.", "《Dune: Part Two》의 폭발 장면을 재현한 VFX 작업입니다. 폭발, 모래 먼지, 조명, 화면 통합은 주로 After Effects에서, 인물은 Blender에서 제작했습니다."],
  "這是一段以《Dune: Part Two》爆炸場景為目標的短篇 VFX recreation。我把重點放在爆炸亮度、沙塵層次、衝擊波與環境光線如何共同建立巨大尺度。": ["This short VFX recreation studies an explosion from Dune: Part Two, focusing on how blast luminance, layered dust, shockwave, and environmental light create a monumental sense of scale.", "《Dune: Part Two》의 폭발 장면을 목표로 한 짧은 VFX 재현 작업입니다. 폭발의 밝기, 모래 먼지의 층, 충격파, 환경광이 거대한 스케일을 만드는 방식에 집중했습니다."],
  "主要合成與效果在 After Effects 完成；畫面中的人物則在 Blender 製作，再帶回合成中整合比例、動態、邊緣與光線。": ["The main compositing and effects were completed in After Effects. The character was built in Blender, then integrated through scale, motion, edges, and lighting.", "주요 합성과 효과는 After Effects에서 완성했습니다. 인물은 Blender에서 제작한 뒤 스케일, 움직임, 경계, 조명을 조정해 합성에 통합했습니다."],
  "整合 2023 至今的 concept art 與 environment studies，包含城市巷道、植被覆蓋結構、屋頂空間、燈光與 look development。": ["Concept art and environment studies from 2023 to the present, including urban alleys, overgrown structures, rooftops, lighting, and look development.", "2023년부터 현재까지 진행한 concept art와 environment studies로, 도시 골목, 식생 구조물, 옥상 공간, 조명, look development를 포함합니다."],
  "這個專案整合我從 2023 年至今持續進行的 concept art 與 environment studies。作品不限定單一故事，而是用來測試空間、建築比例、植被、燈光、材質和視覺氣氛。": ["This project brings together concept art and environment studies developed since 2023. Rather than one story, the images test space, architectural scale, vegetation, light, material, and atmosphere.", "2023년부터 이어온 concept art와 environment studies를 모은 프로젝트입니다. 하나의 서사에 한정하지 않고 공간, 건축 비례, 식생, 조명, 재질, 분위기를 시험합니다."],
  "部分畫面先在 Blender 建立場景與光線，再以 Photoshop 完成後期；環境作品則聚焦自然生長與硬表面的關係、電影式景深、暖色光源及空間尺度。": ["Some images begin with environments and lighting in Blender and are finished in Photoshop. The studies focus on natural growth against hard surfaces, cinematic depth, warm light, and spatial scale.", "일부 이미지는 Blender에서 공간과 조명을 만든 뒤 Photoshop으로 마무리했습니다. 자연의 성장과 단단한 표면의 관계, 영화적 심도, 따뜻한 광원, 공간 스케일에 집중합니다."],
  "以實拍素材為基礎的 CG / VFX compositing study，聚焦發光能量效果、空間層次、色彩整合與最後畫面的可信度。": ["A CG/VFX compositing study based on live-action footage, focused on luminous energy, spatial depth, color integration, and believability.", "실사 소스를 기반으로 발광 에너지, 공간 깊이, 색 통합, 최종 화면의 설득력을 연구한 CG/VFX 합성 작업입니다."],
  "這是一個以單一鏡頭完成的 CG compositing practice，將實拍 plate、發光能量效果、煙霧與空間層次整合在同一畫面中。": ["A single-shot compositing study combining a live-action plate, luminous energy, smoke, and atmospheric depth.", "실사 plate, 발광 에너지, 연기, 공간 깊이를 하나의 샷에 통합한 CG compositing 연습입니다."],
  "製作重點是亮度、邊緣、反射、顏色污染與 atmospheric depth，讓高強度的視覺效果仍能留在原場景裡。": ["The work focuses on luminance, edges, reflections, color spill, and atmospheric depth so an intense effect still belongs in the original shot.", "밝기, 경계, 반사, color spill, atmospheric depth를 조정해 강한 효과가 원본 장면 안에 자연스럽게 존재하도록 했습니다."],
  "在 Grass Jelly 擔任導演組實習，跨越傳統攝影棚與虛擬製作環境參與現場流程，接觸專業器材、crew workflow 與大型影像製作。": ["A directing-department internship at Grass Jelly across traditional sets and virtual production, working with professional equipment, crew workflows, and large-scale production.", "Grass Jelly 연출부 인턴으로 전통 세트와 virtual production 현장을 경험하며 전문 장비, crew workflow, 대규모 영상 제작에 참여했습니다."],
  "2023 年於 Grass Jelly 擔任導演組實習，在傳統 set 與 virtual production 環境之間協助導演組與現場拍攝流程。": ["In 2023, I interned with the directing department at Grass Jelly, supporting on-set work across traditional sets and virtual production.", "2023년 Grass Jelly 연출부 인턴으로 전통 set와 virtual production 환경에서 연출부와 현장 촬영을 지원했습니다."],
  "這段經驗讓我直接理解大型製作如何分工、傳遞資訊、管理現場節奏，以及創意決策如何被轉化成可以執行的拍攝工作。": ["The experience taught me how large productions divide work, communicate information, manage on-set rhythm, and turn creative decisions into executable shooting plans.", "대규모 제작에서 업무를 나누고 정보를 전달하며 현장 리듬을 관리하고 창의적 결정을 실행 가능한 촬영으로 전환하는 과정을 직접 이해했습니다."],
  "完整影片目前不公開，頁面保留片尾名單供確認製作分工。": ["The full film is not public at this time. The end credits are included to confirm production roles.", "본편은 현재 공개하지 않으며, 제작 역할을 확인할 수 있도록 엔딩 크레딧을 실었습니다."],
  "剪輯作品選集，聚焦節奏、表演與畫面連續性的建立。": ["An editing selection focused on rhythm, performance, and visual continuity.", "리듬, 연기, 화면의 연속성에 집중한 편집 작업 모음입니다."],
  "平面設計與視覺研究，包含版式、海報與圖像系統。": ["Graphic design and visual studies including layouts, posters, and image systems.", "레이아웃, 포스터, 이미지 시스템을 포함한 그래픽 디자인 및 비주얼 연구입니다."],

  "這個頁面以圖像為主。你放入正式作品後，下面的六個框會依圖片比例重新排成完整畫廊。": ["This page is image-led. Final artwork will be arranged into a gallery based on its native proportions.", "이미지를 중심으로 구성한 페이지입니다. 최종 작품은 원본 비율에 맞춰 갤러리로 배치됩니다."],
};

const ui = {
  WORKS: ["WORKS", "작업"], ABOUT: ["ABOUT", "소개"], CONTACT: ["CONTACT", "연락"],
  "Primary navigation": ["Primary navigation", "주요 탐색"], "Change language": ["Change language", "언어 변경"], Language: ["Language", "언어"],
  "或": ["or", "또는"],
  ROLE: ["ROLE", "역할"], ROLES: ["ROLES", "역할"], FIELDS: ["FIELDS", "분야"], FIELD: ["FIELD", "분야"], STATUS: ["STATUS", "상태"], TOOLS: ["TOOLS", "도구"],
  "TOOLS / FOCUS": ["TOOLS / FOCUS", "도구 / 초점"], PLATFORM: ["PLATFORM", "플랫폼"], OUTPUT: ["OUTPUT", "출력"], TYPE: ["TYPE", "유형"], STUDIO: ["STUDIO", "스튜디오"], STACK: ["STACK", "스택"],
  "EMAIL ME": ["EMAIL ME", "이메일"], INSTAGRAM: ["INSTAGRAM", "인스타그램"], GITHUB: ["GITHUB", "깃허브"], "BASED IN": ["BASED IN", "거주지"], "AVAILABLE FOR": ["AVAILABLE FOR", "협업 가능 분야"],
  "LET'S MAKE SOMETHING ↗": ["LET'S MAKE SOMETHING ↗", "함께 만들어 봅시다 ↗"], "/ PROFILE": ["/ PROFILE", "/ 프로필"],
  "A short self-hosted study—no external video platform required.": ["A short self-hosted study—no external video platform required.", "외부 영상 플랫폼 없이 포트폴리오에서 직접 재생하는 짧은 VFX 작업입니다."],
  "/ FULL FILM": ["/ FULL FILM", "/ 전체 영화"], "/ VFX BREAKDOWN": ["/ VFX BREAKDOWN", "/ VFX 브레이크다운"], "/ MUSIC VIDEO": ["/ MUSIC VIDEO", "/ 뮤직비디오"],
  "FULL FILM.": ["FULL FILM.", "전체 영화를."], "SEE HOW IT": ["SEE HOW IT", "제작 과정을"], "WAS BUILT.": ["WAS BUILT.", "확인하세요."], "MUSIC VIDEO.": ["MUSIC VIDEO.", "뮤직비디오를."],
  "4-second VFX study · Self-hosted directly in this portfolio.": ["4-second VFX study · Self-hosted directly in this portfolio.", "4초 VFX 스터디 · 포트폴리오에서 직접 재생"],
  "I directed a short film and built a production system around it.": ["I directed a short film and built a production system around it.", "단편영화를 연출하고 그 작품을 중심으로 제작 시스템을 구축했습니다."],
  "I let AI build an editable grading workflow with me.": ["I let AI build an editable grading workflow with me.", "AI와 함께 수정 가능한 그레이딩 워크플로를 만들었습니다."],
  "I let AI draw, layer, and animate on a pixel canvas.": ["I let AI draw, layer, and animate on a pixel canvas.", "AI가 픽셀 캔버스에서 그리고, 레이어를 나누고, 애니메이션을 만들게 했습니다."],
  "A structured storyboard workflow from JSON generation to on-set review.": ["A structured storyboard workflow from JSON generation to on-set review.", "JSON 생성부터 현장 검토까지 연결한 구조화된 스토리보드 워크플로입니다."],
  "I build small tools that remove friction from production and post workflows.": ["I build small tools that remove friction from production and post workflows.", "제작과 후반작업의 불편을 줄이는 작은 도구들을 개발합니다."],
  "I find the look, then refine and control it.": ["I find the look, then refine and control it.", "시각적 방향을 찾은 뒤 정교하게 다듬고 제어합니다."],
  "I recreated the film's explosive scale through compositing and CG character work.": ["I recreated the film's explosive scale through compositing and CG character work.", "합성과 CG 캐릭터 작업으로 영화 속 폭발의 거대한 스케일을 재현했습니다."],
  "I directed and built a broadcast title sequence from concept to final delivery.": ["I directed and built a broadcast title sequence from concept to final delivery.", "콘셉트부터 최종 납품까지 방송 타이틀 시퀀스를 연출하고 제작했습니다."],
  "A VR war correspondent game where the camera replaces the gun.": ["A VR war correspondent game where the camera replaces the gun.", "총 대신 카메라를 드는 VR 종군기자 게임입니다."],
  "I build enough AI-generated coverage to edit a coherent brand film.": ["I build enough AI-generated coverage to edit a coherent brand film.", "일관된 브랜드 필름을 편집할 수 있도록 충분한 AI 생성 coverage를 확보했습니다."],
  "I test AI-assisted roto, depth, and alpha workflows for post-production.": ["I test AI-assisted roto, depth, and alpha workflows for post-production.", "후반작업을 위한 AI 보조 roto, depth, alpha 워크플로를 테스트했습니다."],
  "I created the motion imagery for a satirical Taiwanese folk-culture MV.": ["I created the motion imagery for a satirical Taiwanese folk-culture MV.", "대만 민속문화를 풍자적으로 다룬 MV의 모션 이미지를 제작했습니다."],
  "A personal CG short film made entirely by me, apart from the cast.": ["A personal CG short film made entirely by me, apart from the cast.", "배우를 제외한 모든 과정을 혼자 완성한 개인 CG 단편영화입니다."],
  "I joined a major MV production as a directing-department intern.": ["I joined a major MV production as a directing-department intern.", "대형 MV 제작 현장에 연출부 인턴으로 참여했습니다."],
  "I combine live footage, energy effects, and atmospheric depth in one shot.": ["I combine live footage, energy effects, and atmospheric depth in one shot.", "실사 영상, 에너지 효과, 대기 원근을 하나의 샷에 결합했습니다."],
  "I collect concept art and environment studies developed from 2023 to now.": ["I collect concept art and environment studies developed from 2023 to now.", "2023년부터 현재까지 진행한 콘셉트 아트와 환경 연구를 모았습니다."],
  "I shape rhythm, performance, and visual continuity.": ["I shape rhythm, performance, and visual continuity.", "리듬, 연기, 화면의 연속성을 편집으로 설계합니다."],
  "I turn ideas into graphic systems and still images.": ["I turn ideas into graphic systems and still images.", "아이디어를 그래픽 시스템과 스틸 이미지로 구현합니다."],
};

const zhUi = {
  WORKS: "作品", ABOUT: "關於", CONTACT: "聯絡",
  "Primary navigation": "主要導覽", "Change language": "切換語言", Language: "語言",
  ROLE: "角色", ROLES: "角色", FIELDS: "領域", FIELD: "領域", STATUS: "狀態", TOOLS: "工具",
  "TOOLS / FOCUS": "工具 / 重點", PLATFORM: "平台", OUTPUT: "輸出", TYPE: "類型", STUDIO: "工作室", STACK: "技術",
  "EMAIL ME": "寫信給我", INSTAGRAM: "Instagram", GITHUB: "GitHub", "BASED IN": "所在地", "AVAILABLE FOR": "可合作項目",
  "LET'S MAKE SOMETHING ↗": "一起做點什麼 ↗", "ABOUT ME": "關於我", "CHOOSE A FIELD": "選擇領域", "/ PROFILE": "/ 基本資料",
  "/ SELECTED DIRECTIONS": "/ 作品分類", "/ SELECTED WORKS": "/ 精選作品", "/ OVERVIEW": "/ 專案概覽",
  "I directed a short film and built a production system around it.": "我導演了一部短片，並圍繞它建立一套製作系統。",
  "I let AI build an editable grading workflow with me.": "我讓 AI 與我一起建立可編輯的調色流程。",
  "I let AI draw, layer, and animate on a pixel canvas.": "我讓 AI 在像素畫布上繪圖、分層並製作動畫。",
  "A structured storyboard workflow from JSON generation to on-set review.": "一套從 JSON 生成到拍攝現場檢視的結構化分鏡流程。",
  "I build small tools that remove friction from production and post workflows.": "我開發小型工具，減少製作與後期流程中的摩擦。",
  "I find the look, then refine and control it.": "我先找到視覺方向，再進一步調整與控制。",
  "I recreated the film's explosive scale through compositing and CG character work.": "我透過合成與 CG 角色製作，重現電影中爆炸場面的巨大尺度。",
  "I directed and built a broadcast title sequence from concept to final delivery.": "我從概念到最終交付，導演並製作了一支正式播出的片頭。",
  "A VR war correspondent game where the camera replaces the gun.": "一款以相機取代槍械的 VR 戰地記者遊戲。",
  "I build enough AI-generated coverage to edit a coherent brand film.": "我生成足夠的 AI coverage，讓素材能被剪成完整一致的品牌影片。",
  "I test AI-assisted roto, depth, and alpha workflows for post-production.": "我測試用於後期製作的 AI 輔助 roto、depth 與 alpha 流程。",
  "I created the motion imagery for a satirical Taiwanese folk-culture MV.": "我為一支諷刺台灣民俗文化的 MV 製作動態影像。",
  "A personal CG short film made entirely by me, apart from the cast.": "一部除了演員之外，全部由我獨立完成的個人 CG 短片。",
  "I joined a major MV production as a directing-department intern.": "我以導演組實習身分參與大型 MV 製作。",
  "I combine live footage, energy effects, and atmospheric depth in one shot.": "我在同一個鏡頭中結合實拍、能量特效與空間景深。",
  "I collect concept art and environment studies developed from 2023 to now.": "收錄我從 2023 年至今持續發展的概念設計與環境研究。",
  "I shape rhythm, performance, and visual continuity.": "我透過剪輯建立節奏、表演與畫面連續性。",
  "I turn ideas into graphic systems and still images.": "我把想法轉化成平面系統與靜態影像。",
};

export const localeLabels = { en: "EN", ko: "KR", zh: "ZH" };
export const localeNames = { en: "English", ko: "한국어", zh: "繁體中文" };
const dictionary = { ...pairs, ...ui };
const originalText = new WeakMap();
const originalAttrs = new WeakMap();

const translated = (source, language) => {
  const value = dictionary[source];
  if (language === "zh") return zhUi[source] || source;
  if (value) return language === "ko" ? value[1] : value[0];
  if (source === "或") return language === "ko" ? "또는" : "or";
  return source;
};

export function applyLocale(root, language) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest("[data-i18n-skip]")) continue;
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const sourceValue = originalText.get(node);
    const match = sourceValue.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const source = match[2];
    node.nodeValue = `${match[1]}${translated(source, language)}${match[3]}`;
  }
  root.querySelectorAll("[alt],[aria-label],[title]").forEach(element => {
    if (element.closest("[data-i18n-skip]")) return;
    if (!originalAttrs.has(element)) originalAttrs.set(element, {});
    const saved = originalAttrs.get(element);
    ["alt", "aria-label", "title"].forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;
      if (!(attribute in saved)) saved[attribute] = element.getAttribute(attribute);
      element.setAttribute(attribute, translated(saved[attribute], language));
    });
  });
  document.documentElement.lang = language === "ko" ? "ko" : language === "zh" ? "zh-Hant" : "en";
}
