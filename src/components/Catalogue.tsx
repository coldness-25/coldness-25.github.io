import { useState, type CSSProperties } from "react";
import { catalogue } from "../data/profile";
import { Section } from "./Marks";

const cardCount = catalogue.reduce((sum, d) => sum + d.cards.length, 0);

export function Catalogue() {
  const [openId, setOpenId] = useState(catalogue[0].id);
  const drawer = catalogue.find((d) => d.id === openId) ?? catalogue[0];

  return (
    <Section
      id="catalogue"
      number="06"
      label="Catalogue"
      title="Skills"
      intro="One card per skill, filed by drawer. Every card says where the skill was used."
    >
      <div className="cabinet" role="group" aria-label="Skill drawers">
        {catalogue.map((d) => (
          <button
            key={d.id}
            type="button"
            className="cab-drawer"
            aria-expanded={openId === d.id}
            aria-controls="catalogue-cards"
            onClick={() => setOpenId(d.id)}
          >
            <span className="cab-label">{d.label}</span>
            <span className="font-mono text-[0.66rem] text-meta">{d.cards.length} cards</span>
            <span className="cab-pull" aria-hidden="true" />
          </button>
        ))}
        <div className="cab-plate">
          <span className="mono-label">Catalogue</span>
          <span className="font-mono text-[0.7rem] text-meta">
            {catalogue.length} drawers · {cardCount} cards
          </span>
        </div>
      </div>

      <div id="catalogue-cards" className="card-tray" aria-live="polite">
        <h3 className="mono-label mb-5">Drawer: {drawer.label}</h3>
        <ul key={drawer.id} className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {drawer.cards.map((card, i) => (
            <li key={card.skill} className="index-card" style={{ "--i": i } as CSSProperties}>
              <p className="index-card-skill">{card.skill}</p>
              <p className="index-card-used">
                <span className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-meta">Used in:</span>{" "}
                {card.usedIn}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
