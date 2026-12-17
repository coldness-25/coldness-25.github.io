import type { ReactNode } from "react";

// Text that rolls up to a second copy on hover, used for links and buttons.
export function RollText({ children }: { children: string }) {
  return (
    <span className="roll" data-text={children}>
      <span>{children}</span>
    </span>
  );
}

function Arrow({ external }: { external?: boolean }) {
  return (
    <svg className="btn-arrow" viewBox="0 0 16 16" aria-hidden="true">
      {external ? <path d="M5 11 L11 5 M6 5 H11 V10" /> : <path d="M3 8 H12 M8.5 4.5 L12 8 L8.5 11.5" />}
    </svg>
  );
}

// One clear button per action: ink-filled (primary) or outlined (secondary),
// with a hard offset shadow like a letterpress block.
export function Button({
  label,
  href,
  onClick,
  external,
  variant = "primary",
  icon,
}: {
  label: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  variant?: "primary" | "secondary";
  icon?: ReactNode;
}) {
  const inner = (
    <>
      {icon && <span className="btn-icon">{icon}</span>}
      <RollText>{label}</RollText>
      <Arrow external={external} />
    </>
  );
  const cls = `btn btn-${variant}`;
  if (href)
    return (
      <a className={cls} href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        {inner}
      </a>
    );
  return (
    <button type="button" className={cls} onClick={onClick}>
      {inner}
    </button>
  );
}

export function SectionBar({ label }: { label: string }) {
  return (
    <div className="section-bar">
      <span className="wordmark" aria-hidden="true">
        Phaneendra
        <br />
        Yeminedi
      </span>
      <span className="mono-tag">{label}</span>
    </div>
  );
}
