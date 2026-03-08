"use client";

const SECTIONS = ["home", "about", "menu", "location"] as const;
type SectionId = (typeof SECTIONS)[number];

function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  el?.scrollIntoView({ behavior: "smooth" });
}

export function ScrollToLink({
  sectionId,
  children,
  className = "",
  onClick,
}: {
  sectionId: SectionId;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection(sectionId);
    onClick?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={className}
      style={{ background: "none", border: "none", cursor: "pointer", padding: 0, font: "inherit" }}
    >
      {children}
    </button>
  );
}
