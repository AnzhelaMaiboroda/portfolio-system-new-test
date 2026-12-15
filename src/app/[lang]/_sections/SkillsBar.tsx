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
        className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-2 page-px py-4 font-display text-caption text-ink tablet:flex tablet:flex-wrap tablet:justify-between desktop:text-skill"
      >
        {skills.map((skill) => (
          <li key={skill} className="tablet:whitespace-nowrap">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
