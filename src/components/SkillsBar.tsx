export interface SkillsBarProps {
  /** Навички, кожна окремим словом чи фразою. */
  skills: string[];
  /** Підпис списку для читача екрана. */
  label?: string;
}

/**
 * Рядок навичок внизу першого екрана. Зверху лінія `line`. На десктопі навички
 * розподілені рівномірно по ширині, на мобільному переносяться.
 */
export function SkillsBar({ skills, label }: SkillsBarProps) {
  return (
    <div className="relative z-10 border-t border-line tablet:bg-overlay">
      <ul
        aria-label={label}
        className="m-0 flex list-none flex-wrap justify-start gap-x-6 gap-y-2 px-4 py-4 font-display text-body font-normal text-ink tablet:flex-nowrap tablet:justify-between tablet:px-8 tablet:text-lead desktop:px-gutter"
      >
        {skills.map((skill) => (
          <li key={skill} className="whitespace-nowrap">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
