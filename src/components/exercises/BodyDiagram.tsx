import { useCallback, useEffect, useRef, useState } from "react";

export interface BodyPartId {
  id: string;
  label: string;
  labelEs: string;
}

export const BODY_PARTS: BodyPartId[] = [
  { id: "head", label: "Head", labelEs: "la cabeza" },
  { id: "brain", label: "Brain", labelEs: "el cerebro" },
  { id: "neck", label: "Neck", labelEs: "el cuello" },
  { id: "chest", label: "Chest", labelEs: "el pecho" },
  { id: "heart", label: "Heart", labelEs: "el corazón" },
  { id: "lung", label: "Lung", labelEs: "el pulmón" },
  { id: "stomach", label: "Stomach", labelEs: "el estómago" },
  { id: "liver", label: "Liver", labelEs: "el hígado" },
  { id: "kidney", label: "Kidney", labelEs: "el riñón" },
  { id: "shoulder", label: "Shoulder", labelEs: "el hombro" },
  { id: "arm", label: "Arm", labelEs: "el brazo" },
  { id: "hand", label: "Hand", labelEs: "la mano" },
  { id: "back", label: "Back", labelEs: "la espalda" },
  { id: "leg", label: "Leg", labelEs: "la pierna" },
  { id: "foot", label: "Foot", labelEs: "el pie" },
];

interface BodyDiagramProps {
  targetPart?: string;
  selectedPart?: string | null;
  feedback?: "correct" | "wrong" | null;
  onSelect: (partId: string) => void;
  disabled?: boolean;
  highlightPart?: string;
}

const PART_SHAPES: Record<
  string,
  { element: "ellipse" | "rect" | "path"; props: Record<string, string | number> }
> = {
  head: { element: "ellipse", props: { cx: 150, cy: 45, rx: 35, ry: 40 } },
  brain: { element: "ellipse", props: { cx: 150, cy: 38, rx: 22, ry: 18 } },
  neck: { element: "rect", props: { x: 138, y: 82, width: 24, height: 20, rx: 4 } },
  chest: { element: "ellipse", props: { cx: 150, cy: 145, rx: 50, ry: 45 } },
  heart: { element: "ellipse", props: { cx: 135, cy: 135, rx: 14, ry: 16 } },
  lung: { element: "ellipse", props: { cx: 168, cy: 130, rx: 18, ry: 28 } },
  stomach: { element: "ellipse", props: { cx: 150, cy: 185, rx: 30, ry: 22 } },
  liver: { element: "ellipse", props: { cx: 125, cy: 175, rx: 18, ry: 14 } },
  kidney: { element: "ellipse", props: { cx: 175, cy: 180, rx: 12, ry: 18 } },
  shoulder: { element: "ellipse", props: { cx: 95, cy: 110, rx: 22, ry: 16 } },
  arm: { element: "rect", props: { x: 55, y: 115, width: 28, height: 80, rx: 14 } },
  hand: { element: "ellipse", props: { cx: 68, cy: 210, rx: 16, ry: 14 } },
  back: { element: "ellipse", props: { cx: 150, cy: 155, rx: 38, ry: 55 } },
  leg: { element: "rect", props: { x: 128, y: 230, width: 28, height: 100, rx: 14 } },
  foot: { element: "ellipse", props: { cx: 142, cy: 345, rx: 22, ry: 12 } },
};

function partClass(
  id: string,
  targetPart?: string,
  selectedPart?: string | null,
  feedback?: "correct" | "wrong" | null,
  highlightPart?: string
): string {
  let cls = "body-hotspot";
  if (feedback && selectedPart === id) {
    cls += feedback === "correct" ? " body-hotspot--correct" : " body-hotspot--wrong";
  }
  if (highlightPart === id) cls += " body-hotspot--highlight";
  if (targetPart === id && !feedback) cls += " body-hotspot--highlight";
  return cls;
}

export function BodyDiagram({
  targetPart,
  selectedPart,
  feedback,
  onSelect,
  disabled,
  highlightPart,
}: BodyDiagramProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const visibleParts = BODY_PARTS.filter((p) => PART_SHAPES[p.id]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (disabled) return;
      const len = visibleParts.length;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        setFocusedIndex((i) => (i + 1) % len);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        setFocusedIndex((i) => (i - 1 + len) % len);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelect(visibleParts[focusedIndex].id);
      }
    },
    [disabled, focusedIndex, onSelect, visibleParts]
  );

  useEffect(() => {
    const el = svgRef.current?.querySelector(`[data-part="${visibleParts[focusedIndex]?.id}"]`);
    if (el instanceof SVGElement) (el as unknown as HTMLElement).focus?.();
  }, [focusedIndex, visibleParts]);

  return (
    <div className="body-diagram">
      <svg
        ref={svgRef}
        className="body-diagram__svg"
        viewBox="0 0 300 380"
        role="img"
        aria-label="Human body diagram with clickable body parts"
        onKeyDown={handleKeyDown}
      >
        {/* Body silhouette */}
        <ellipse cx="150" cy="200" rx="70" ry="120" fill="#e8e8e8" aria-hidden="true" />
        <ellipse cx="150" cy="45" rx="38" ry="42" fill="#e8e8e8" aria-hidden="true" />
        <rect x="55" y="115" width="30" height="85" rx="15" fill="#e8e8e8" aria-hidden="true" />
        <rect x="215" y="115" width="30" height="85" rx="15" fill="#e8e8e8" aria-hidden="true" />
        <rect x="120" y="230" width="30" height="105" rx="15" fill="#e8e8e8" aria-hidden="true" />
        <rect x="150" y="230" width="30" height="105" rx="15" fill="#e8e8e8" aria-hidden="true" />

        {/* Right arm mirror */}
        <ellipse
          cx="230"
          cy="110"
          rx="22"
          ry="16"
          fill="transparent"
          aria-hidden="true"
        />

        {visibleParts.map((part, idx) => {
          const shape = PART_SHAPES[part.id];
          if (!shape) return null;
          const cls = partClass(part.id, targetPart, selectedPart, feedback, highlightPart);
          const common = {
            "data-part": part.id,
            className: cls,
            fill: "rgba(28, 176, 246, 0.25)",
            tabIndex: disabled ? -1 : idx === focusedIndex ? 0 : -1,
            role: "button" as const,
            "aria-label": `${part.label}, ${part.labelEs}`,
            onClick: () => !disabled && onSelect(part.id),
            onFocus: () => setFocusedIndex(idx),
            onKeyDown: (e: React.KeyboardEvent) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                !disabled && onSelect(part.id);
              }
            },
          };

          if (shape.element === "ellipse") {
            return <ellipse key={part.id} {...common} {...shape.props} />;
          }
          if (shape.element === "rect") {
            return <rect key={part.id} {...common} {...shape.props} />;
          }
          return null;
        })}
      </svg>
    </div>
  );
}
