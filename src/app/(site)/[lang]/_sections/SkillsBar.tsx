import { Marquee } from "../_animations/Marquee";

export interface SkillsBarProps {
  /** Навички, кожна окремим словом чи фразою. */
  skills: string[];
  /** Підпис списку для читача екрана. */
  label?: string;
}

/**
 * Рядок навичок внизу першого екрана. Зверху лінія `line`. Навички в один рядок безперервно
 * рухаються по горизонталі (`Marquee`); зі «зменшити рух» стоять на місці й переносяться.
 */
export function SkillsBar({ skills, label }: SkillsBarProps) {
  return (
    <div data-intro="skills" className="relative z-10 border-t border-line tablet:bg-overlay">
      <Marquee>
        <ul
          aria-label={label}
          className="m-0 flex list-none flex-wrap justify-around gap-y-2 p-0 py-4 font-display text-caption text-ink desktop:text-skill motion-safe:flex-nowrap"
        >
          {skills.map((skill) => (
            <li key={skill} className="px-4 whitespace-nowrap tablet:px-8">
              {skill}
            </li>
          ))}
        </ul>
      </Marquee>
    </div>
  );
}
