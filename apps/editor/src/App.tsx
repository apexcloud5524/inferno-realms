import { useState } from "react";
import { Activity, Box, ChevronDown, ChevronRight, Cloud, Code2, Cuboid, Folder, Gamepad2, Grid2X2, Image, Layers3, LayoutDashboard, Lightbulb, Maximize2, MoreHorizontal, Play, Plus, Search, Settings2, Shapes, SlidersHorizontal, Volume2, Zap } from "lucide-react";

type View = "Scene" | "Game" | "Assets";
const nodes = ["Player", "Environment", "Directional Light"];

export default function App() {
  const [view, setView] = useState<View>("Scene");
  const [selected, setSelected] = useState("Player");
  const [project, setProject] = useState("Untitled World");
  const [draft, setDraft] = useState(project);
  const [dialog, setDialog] = useState(false);
  const [dock, setDock] = useState("Assets");

  return <div className="shell">
    <aside className="rail">
      <div className="brand">I<span>R</span></div>
      <button className="rail-btn active" aria-label="Workspace"><LayoutDashboard/></button>
      <button className="rail-btn" aria-label="Projects"><Folder/></button>
      <button className="rail-btn" aria-label="Assets"><Grid2X2/></button>
      <div className="rail-fill"/>
      <button className="rail-btn" aria-label="Settings"><Settings2/></button>
      <div className="avatar">IR</div>
    </aside>
    <main className="main">
      <header className="topbar">
        <div className="crumb"><span>INFERNO</span><b>/ REALMS</b><small>EARLY ACCESS</small></div>
        <div className="top-actions"><button className="quiet"><Cloud size={16}/> Cloud</button><button className="quiet"><Settings2 size={16}/> Settings</button><button className="primary" onClick={() => alert("Build pipeline is not connected yet.")}><Zap size={15}/> Build</button></div>
      </header>
      <section className="intro">
        <div><div className="eyebrow"><i/> CREATOR WORKSPACE</div><h1>Make something <em>legendary.</em></h1><p>Your next world starts with an idea.</p></div>
        <button className="primary new" onClick={() => {setDraft(project);setDialog(true)}}><Plus size={17}/> New project</button>
      </section>
      <section className="project-card">
        <div className="project-icon"><Gamepad2/></div>
        <div className="project-info"><small>CURRENT PROJECT</small><b>{project}</b><span>2D / 3D · Local workspace preview</span></div>
        <div className="grow"/><span className="saved"><i/> UI preview only</span><button className="dots" aria-label="More project actions"><MoreHorizontal/></button>
      </section>
      <section className="workspace">
        <aside className="panel scene">
          <div className="panel-head">SCENE HIERARCHY <button className="mini" onClick={() => setSelected("New Node")} aria-label="Add node"><Plus size={15}/></button></div>
          <div className="scene-tools"><span className="chip selected"><Layers3 size={13}/> Nodes</span><button className="chip"><Search size={13}/></button></div>
          <div className="tree-root"><ChevronDown size={14}/><Box size={14}/> Main Scene</div>
          {nodes.map((node, i) => <button key={node} className={selected === node ? "tree-item chosen" : "tree-item"} onClick={() => setSelected(node)}><span className="indent"/>{i === 0 ? <Gamepad2 size={14}/> : i === 1 ? <Shapes size={14}/> : <Lightbulb size={14}/>} {node}</button>)}
          <div className="panel-foot">3 NODES <span>SCENE 01</span></div>
        </aside>
        <section className="center">
          <div className="tabs">{(["Scene","Game","Assets"] as View[]).map(v => <button key={v} className={view === v ? "tab active" : "tab"} onClick={() => setView(v)}>{v === "Scene" ? <Cuboid size={14}/> : v === "Game" ? <Play size={13}/> : <Image size={14}/>} {v}</button>)}<div className="grow"/><span className="perspective">PERSPECTIVE</span><button className="mini" aria-label="Maximize viewport"><Maximize2 size={14}/></button></div>
          <div className="viewport">
            <div className="grid-bg"/>
            {view === "Scene" ? <div className="scene-art"><div className="platform"/><div className="cube"><i/><b/></div><small>3D VIEWPORT · RUNTIME NOT CONNECTED</small></div> : <div className="empty"><Gamepad2 size={30}/><b>{view === "Game" ? "Game preview" : "Asset library"}</b><span>{view === "Game" ? "Connect a runtime to play your project." : "Your imported models, textures and sounds will appear here."}</span></div>}
            <div className="viewport-foot">3D　·　GRID 1.0　·　EDITOR PREVIEW</div>
          </div>
          <div className="dock">
            <div className="dock-tabs">{["Assets","Console","Audio","Script"].map((d,i) => <button key={d} className={dock === d ? "dock-tab active" : "dock-tab"} onClick={() => setDock(d)}>{i===0?<Folder size={13}/>:i===1?<Activity size={13}/>:i===2?<Volume2 size={13}/>:<Code2 size={13}/>} {d}</button>)}</div>
            <div className="dock-content"><Folder size={16}/><span>{dock === "Assets" ? "Project assets will appear here." : dock === "Console" ? "Build and runtime messages will appear here." : dock === "Audio" ? "Audio tracks and controls will appear here." : "Script editor is planned for a future milestone."}</span></div>
          </div>
        </section>
        <aside className="panel inspector">
          <div className="panel-head">INSPECTOR <SlidersHorizontal size={14}/></div>
          <div className="selected-object"><div className="object-icon"><Box size={17}/></div><div><b>{selected}</b><small>Scene node · Preview</small></div><MoreHorizontal size={16}/></div>
          <div className="inspect-section"><h3><ChevronDown size={13}/> Transform</h3>{["Position","Rotation","Scale"].map((label,i)=><div className="prop" key={label}><label>{label}</label><div className="values"><span>{i===2?"1.0":"0.0"}</span><span>{i===1?"0°":i===2?"1.0":"0.0"}</span><span>{i===2?"1.0":"0.0"}</span></div></div>)}</div>
          <div className="inspect-section"><h3><ChevronDown size={13}/> Components</h3><p>No components attached.</p><button className="add-component"><Plus size={13}/> Add component</button></div>
          <div className="inspect-section"><h3><ChevronRight size={13}/> Rendering</h3></div>
          <div className="inspect-section"><h3><ChevronRight size={13}/> Physics</h3></div>
          <div className="inspect-section"><h3><ChevronRight size={13}/> Metadata</h3></div>
        </aside>
      </section>
      <footer className="status"><span><i/> REALMS EDITOR</span><span>EDITOR SHELL · v0.1.0</span><span>ENGINE RUNTIME: NOT CONNECTED</span><span className="grow"/> DOCUMENTATION <ChevronDown size={12}/></footer>
    </main>
    {dialog && <div className="backdrop" onClick={() => setDialog(false)}><div className="modal" onClick={e => e.stopPropagation()}><div className="modal-mark"><Gamepad2/></div><h2>Create a project</h2><p>Name your next world.</p><label htmlFor="project-name">PROJECT NAME</label><input id="project-name" value={draft} onChange={e => setDraft(e.target.value)} autoFocus/><div className="modal-actions"><button className="quiet" onClick={() => setDialog(false)}>Cancel</button><button className="primary" disabled={!draft.trim()} onClick={() => {setProject(draft.trim());setDialog(false)}}>Create project <Plus size={14}/></button></div><small>Preview only — project saving is not implemented yet.</small></div></div>}
  </div>;
}
