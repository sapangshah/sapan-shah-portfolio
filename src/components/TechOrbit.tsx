import type { CSSProperties, ReactNode } from "react";
import { profile } from "@/data/portfolio";
import { AngularMark, MarkupMark, NextMark, ReactMark } from "./Icons";

type OrbitNode = {
  name: string;
  color: string;
  glyph: ReactNode;
};

const nodes: OrbitNode[] = [
  { name: "Angular", color: "#f43f5e", glyph: <AngularMark size={26} /> },
  { name: "React", color: "#22d3ee", glyph: <ReactMark size={28} /> },
  { name: "Next.js", color: "#e8eaf6", glyph: <NextMark size={26} /> },
  { name: "TypeScript", color: "#60a5fa", glyph: <span className="orbit__text">TS</span> },
  { name: "JavaScript", color: "#facc15", glyph: <span className="orbit__text">JS</span> },
  { name: "HTML / CSS", color: "#fb923c", glyph: <MarkupMark size={26} /> },
];

const particles = [0, 72, 144, 216, 288];

export function TechOrbit() {
  const label = `Illustration: ${profile.initials} monogram surrounded by ${nodes.map((n) => n.name).join(", ")}`;

  return (
    <div className="orbit" role="img" aria-label={label}>
      <div className="orbit__glow" aria-hidden="true" />
      <div className="orbit__grid" aria-hidden="true" />

      <div className="orbit__track" aria-hidden="true" />
      <div className="orbit__track orbit__track--inner" aria-hidden="true" />

      <div className="orbit__ring orbit__ring--inner" aria-hidden="true">
        {particles.map((angle) => (
          <span key={angle} className="orbit__particle" style={{ "--a": `${angle}deg` } as CSSProperties} />
        ))}
      </div>

      <div className="orbit__ring orbit__ring--outer" aria-hidden="true">
        {nodes.map((node, index) => {
          const style = { "--a": `${index * 60 - 90}deg`, "--c": node.color, "--d": index } as CSSProperties;
          return (
            <div key={node.name}>
              <span className="orbit__spoke" style={style} />
              <div className="orbit__node" style={style}>
                <div className="orbit__node-inner">
                  <span className="orbit__icon">{node.glyph}</span>
                  <span className="orbit__label">{node.name}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="orbit__core" aria-hidden="true">
        <span className="orbit__core-pulse" />
        <span className="orbit__core-text">{profile.initials}</span>
      </div>

      <div className="orbit__chip" aria-hidden="true">
        <span className="orbit__chip-dot" />
        UI/UX · Responsive · Accessible
      </div>

      <div className="orbit__ui" aria-hidden="true">
        <div className="orbit__ui-head">
          <span className="orbit__ui-title">UI/UX</span>
          <span className="orbit__ui-tags">
            <b>HTML</b>
            <b>CSS</b>
          </span>
        </div>
        <div className="orbit__ui-wire">
          <i className="w-hero" />
          <i className="w-a" />
          <i className="w-b" />
          <i className="w-btn" />
        </div>
        <div className="orbit__ui-swatches">
          <i style={{ background: "#7c5cff" }} />
          <i style={{ background: "#22d3ee" }} />
          <i style={{ background: "#fb923c" }} />
          <i style={{ background: "#86efac" }} />
        </div>
      </div>

      <div className="orbit__code" aria-hidden="true">
        <div className="orbit__code-bar">
          <i />
          <i />
          <i />
          <span>developer.ts</span>
        </div>
        <pre>
          <span className="tok-k">const</span> <span className="tok-v">sapan</span> = {"{"}
          {"\n  "}
          <span className="tok-p">years</span>: <span className="tok-s">&quot;13+&quot;</span>,{"\n  "}
          <span className="tok-p">stack</span>: [<span className="tok-s">&quot;Angular&quot;</span>,{" "}
          <span className="tok-s">&quot;React&quot;</span>],{"\n"}
          {"}"};
        </pre>
      </div>
    </div>
  );
}
