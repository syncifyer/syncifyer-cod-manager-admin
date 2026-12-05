import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import MaterialIcon from "src/components/MaterialIcon";

interface InfoTooltipProps {
  text: string;
}

interface TooltipPosition {
  top: number;
  left: number;
  /** Arrow position from the tooltip's left edge, so it always points at the icon. */
  arrowLeft: number;
  placement: "top" | "bottom";
}

/** Space kept between the tooltip and the screen edges / the icon. */
const EDGE_GAP = 8;
const ICON_GAP = 8;

/** Height of anything stuck to the top of the screen (wp-admin bar + our sticky nav bar). */
const stickyTopOffset = () => {
  const adminBar = document.getElementById("wpadminbar")?.offsetHeight ?? 0;
  const nav = document.querySelector<HTMLElement>("#syncod-admin-root header")?.offsetHeight ?? 0;
  return adminBar + nav;
};

/**
 * ⓘ icon next to a label. On hover or keyboard focus it shows the text in a tooltip that is
 * never cut off: fixed position (not clipped by cards), kept inside the screen, shown above the
 * icon or below it when there is no room above, with an arrow pointing at the icon.
 */
const InfoTooltip = ({ text }: InfoTooltipProps) => {
  const tooltipId = useId();
  const iconRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<TooltipPosition | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    setPosition(null);
  }, []);

  // Measure after the tooltip is rendered (hidden) so its real size is known.
  useLayoutEffect(() => {
    if (!open) return;
    const icon = iconRef.current?.getBoundingClientRect();
    const tip = tooltipRef.current?.getBoundingClientRect();
    if (!icon || !tip) return;

    const iconCenter = icon.left + icon.width / 2;
    const maxLeft = window.innerWidth - tip.width - EDGE_GAP;
    const left = Math.min(Math.max(iconCenter - tip.width / 2, EDGE_GAP), Math.max(maxLeft, EDGE_GAP));

    const roomAbove = icon.top - stickyTopOffset();
    const placement = roomAbove >= tip.height + ICON_GAP + EDGE_GAP ? "top" : "bottom";
    const top =
      placement === "top" ? icon.top - tip.height - ICON_GAP : icon.bottom + ICON_GAP;

    const arrowLeft = Math.min(Math.max(iconCenter - left, 12), tip.width - 12);
    setPosition({ top, left, arrowLeft, placement });
  }, [open, text]);

  // Close on scroll / resize (the icon moves) and on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event?.key === "Escape") close();
    };
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  if (!text) return null;

  return (
    <span className="ms-2 inline-flex align-middle">
      <span
        ref={iconRef}
        tabIndex={0}
        aria-describedby={open ? tooltipId : undefined}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={close}
        onFocus={() => setOpen(true)}
        onBlur={close}
        className="inline-flex cursor-help rounded-full text-content focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <MaterialIcon name="info" size={16} />
      </span>
      {open && (
        <span
          ref={tooltipRef}
          id={tooltipId}
          role="tooltip"
          style={{
            top: position?.top ?? 0,
            left: position?.left ?? 0,
            visibility: position ? "visible" : "hidden",
          }}
          className="pointer-events-none fixed z-tooltip w-max max-w-[min(18rem,calc(100vw-16px))] rounded-md bg-content px-3 py-2 text-[13px] font-normal leading-5 text-white shadow-tooltip"
        >
          {text}
          <span
            aria-hidden="true"
            style={{ left: (position?.arrowLeft ?? 0) - 5 }}
            className={`absolute h-2.5 w-2.5 rotate-45 bg-content ${
              position?.placement === "bottom" ? "-top-[5px]" : "-bottom-[5px]"
            }`}
          />
        </span>
      )}
    </span>
  );
};

export default InfoTooltip;
