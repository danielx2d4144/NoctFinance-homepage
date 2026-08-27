import { SOCIAL_LINKS } from "./social-links";

/**
 * Community dock — individual glass pills pinned to the bottom-right corner, so
 * X, Discord, and LinkedIn stay one click away without the visitor having to
 * reach the footer.
 *
 * Each button is its own `.glass` surface (matching the footer pattern), rather
 * than one shared glass container. This avoids nested backdrop-filter issues and
 * gives each button its own frosted effect.
 *
 * The container sits at z-index 45 — deliberately *below* the sticky nav (50)
 * and its mobile dropdown (60), so an open menu always wins the corner.
 *
 * Mounted from `page.tsx` rather than the layout, alongside `Interactions` and
 * `GlassPointer`, which keeps it off `/waitlist/confirm`.
 */
export function SocialDock() {
  return (
    <aside className="social-dock" aria-label="Community links">
      {SOCIAL_LINKS.map(({ href, label, Icon }) => (
        <a
          key={href}
          className="dock-btn glass glass-clear"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
        >
          <Icon />
        </a>
      ))}
    </aside>
  );
}
