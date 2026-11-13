"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { experiences } from "@/data/portfolio";
import { CheckIcon, ChevronDownIcon, MapPinIcon } from "../Icons";
import { SectionHeading } from "../SectionHeading";

export function Experience() {
  const [openId, setOpenId] = useState<string | null>(experiences[0].id);
  const listRef = useRef<HTMLOListElement>(null);

  const handleSelect = (id: string) => {
    // On small screens the list behaves as an accordion (items can collapse);
    // on desktop one entry always stays open in the detail panel.
    const isAccordion = window.matchMedia("(max-width: 899px)").matches;
    setOpenId((current) => (isAccordion && current === id ? null : id));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(event.key)) return;
    const buttons = Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>(".xp__item") ?? []);
    const index = buttons.indexOf(event.currentTarget);
    let next = index;
    if (event.key === "ArrowDown") next = (index + 1) % buttons.length;
    if (event.key === "ArrowUp") next = (index - 1 + buttons.length) % buttons.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = buttons.length - 1;
    event.preventDefault();
    buttons[next]?.focus();
  };

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          id="experience"
          eyebrow="Career"
          title="Professional"
          accent="Experience"
          intro="Seven roles across six companies, from hand-crafted responsive websites to enterprise Angular, React and Next.js platforms."
        />

        <ol className="xp reveal" ref={listRef}>
          {experiences.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `xp-panel-${item.id}`;
            const buttonId = `xp-button-${item.id}`;
            return (
              <li key={item.id} className={`xp__entry${isOpen ? " is-open" : ""}`}>
                <button
                  id={buttonId}
                  type="button"
                  className="xp__item"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleSelect(item.id)}
                  onKeyDown={handleKeyDown}
                >
                  <span className="xp__marker" aria-hidden="true" />
                  <span className="xp__item-body">
                    <span className="xp__dates">
                      {item.start} — {item.end}
                    </span>
                    <span className="xp__company">{item.company}</span>
                    <span className="xp__role">{item.role}</span>
                  </span>
                  <span className="xp__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <ChevronDownIcon size={18} className="xp__chevron" />
                </button>

                <div id={panelId} role="region" aria-labelledby={buttonId} className="xp__panel">
                  <div className="xp__panel-inner">
                    <div className="xp__card">
                      <div className="xp__card-head">
                        <div>
                          <h3 className="xp__card-role">{item.role}</h3>
                          <p className="xp__card-company">
                            {item.company}
                            {item.domain ? <span className="xp__domain"> ({item.domain})</span> : null}
                          </p>
                        </div>
                        {item.current ? (
                          <span className="badge badge--sm">
                            <span className="badge__dot" aria-hidden="true" />
                            Current
                          </span>
                        ) : null}
                      </div>

                      <p className="xp__meta">
                        <span>
                          {item.start} — {item.end}
                        </span>
                        <span className="xp__meta-loc">
                          <MapPinIcon size={14} />
                          {item.location}
                        </span>
                      </p>

                      <p className="xp__highlight">{item.highlight}</p>

                      <ul className="xp__list">
                        {item.responsibilities.map((line) => (
                          <li key={line}>
                            <CheckIcon size={16} />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>

                      <ul className="tags" aria-label="Technologies">
                        {item.tech.map((tech) => (
                          <li key={tech} className="tag">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
