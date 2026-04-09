"use client";

const STYLES = [
  {
    value: "natural_segue",
    label: "Natural Segue",
    preview: "AI naturally weaves your topic into conversation",
  },
  {
    value: "direct",
    label: "Direct Discussion",
    preview: "Straightforward conversation about your topic",
  },
  {
    value: "coach",
    label: "Coach / Interviewer",
    preview: "Guided discussion with thoughtful questions",
  },
  {
    value: "brainstorm",
    label: "Brainstorm Partner",
    preview: "Collaborative idea exploration",
  },
  {
    value: "challenger",
    label: "Challenger / Debate",
    preview: "Push back and sharpen your thinking",
  },
] as const;

export type ConversationStyle = (typeof STYLES)[number]["value"];

interface StyleSelectorProps {
  value: ConversationStyle;
  onChange: (value: ConversationStyle) => void;
}

export default function StyleSelector({ value, onChange }: StyleSelectorProps) {
  return (
    <fieldset>
      <legend className="font-heading text-[length:var(--text-lg)] text-[color:var(--color-text-primary)] mb-[var(--space-4)]">
        Conversation Style
      </legend>
      <div className="grid gap-[var(--space-3)]">
        {STYLES.map((style) => {
          const selected = value === style.value;
          return (
            <label
              key={style.value}
              className={`
                block cursor-pointer rounded-[var(--radius-lg)] p-[var(--space-4)]
                border-2 transition-all
                ${
                  selected
                    ? "border-[color:var(--color-accent)] bg-[var(--color-accent-muted)]"
                    : "border-[color:var(--color-border)] bg-[var(--color-bg-surface)] hover:border-[color:var(--color-bg-hover)] hover:bg-[var(--color-bg-elevated)]"
                }
              `}
              style={{
                transitionDuration: "var(--duration-normal)",
                transitionTimingFunction: "var(--easing-default)",
              }}
            >
              <input
                type="radio"
                name="conversation_style"
                value={style.value}
                checked={selected}
                onChange={() => onChange(style.value)}
                className="sr-only"
              />
              <span className="block font-heading text-[length:var(--text-base)] text-[color:var(--color-text-primary)]">
                {style.label}
              </span>
              <span className="block mt-[var(--space-1)] text-[length:var(--text-sm)] text-[color:var(--color-text-secondary)]">
                {style.preview}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
