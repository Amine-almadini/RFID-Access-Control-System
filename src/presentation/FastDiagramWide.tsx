import { useI18n } from '../i18n';

const VIEW_WIDTH = 1120;
const VIEW_HEIGHT = 420;
const MAIN_X = 18;
const MAIN_WIDTH = 206;
const MAIN_HEIGHT = 168;
const SPINE_X = 292;
const FUNCTION_X = 332;
const FUNCTION_WIDTH = 300;
const SOLUTION_X = 704;
const SOLUTION_WIDTH = 336;
const BOX_HEIGHT = 54;
const START_Y = 70;
const GAP = 72;

/**
 * Version « large » du diagramme FAST, dessinée pour la scène 16:9.
 * Les libellés sont volontairement plus grands que dans le site explorable.
 */
export function FastDiagramWide() {
  const { t, direction } = useI18n();

  const rows = t.fast.functions.map((item, index) => ({
    ...item,
    y: START_Y + index * GAP,
  }));

  const spineTop = START_Y + BOX_HEIGHT / 2;
  const spineBottom = START_Y + (rows.length - 1) * GAP + BOX_HEIGHT / 2;
  const mainY = (spineTop + spineBottom) / 2 - MAIN_HEIGHT / 2;

  return (
    <svg
      className="fast-wide"
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      role="img"
      aria-labelledby="deck-fast-title"
    >
      <title id="deck-fast-title">{t.fast.title}</title>
      <desc>{t.fast.lead}</desc>
      <defs>
        <marker
          id="deck-fast-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#155EEF" />
        </marker>
        <marker
          id="deck-fast-arrow-muted"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#667085" />
        </marker>
      </defs>

      <text x={FUNCTION_X} y="24" className="fast-wide__axis">
        ← {t.fast.why}
      </text>
      <text
        x={SOLUTION_X + SOLUTION_WIDTH}
        y="24"
        textAnchor="end"
        className="fast-wide__axis"
      >
        {t.fast.how} →
      </text>

      <text x={MAIN_X} y="50" className="fast-wide__column">
        {t.fast.mainLabel}
      </text>
      <text x={FUNCTION_X} y="50" className="fast-wide__column">
        {t.fast.functionsLabel}
      </text>
      <text x={SOLUTION_X} y="50" className="fast-wide__column">
        {t.fast.solutionsLabel}
      </text>

      <line
        x1={MAIN_X + MAIN_WIDTH}
        y1={mainY + MAIN_HEIGHT / 2}
        x2={SPINE_X}
        y2={mainY + MAIN_HEIGHT / 2}
        className="diagram-line"
        markerEnd="url(#deck-fast-arrow)"
      />
      <line
        x1={SPINE_X}
        y1={spineTop}
        x2={SPINE_X}
        y2={spineBottom}
        className="diagram-line"
      />

      {rows.map((row) => {
        const centerY = row.y + BOX_HEIGHT / 2;

        return (
          <g key={row.ref}>
            <line
              x1={SPINE_X}
              y1={centerY}
              x2={FUNCTION_X}
              y2={centerY}
              className="diagram-line"
              markerEnd="url(#deck-fast-arrow)"
            />
            <line
              x1={FUNCTION_X + FUNCTION_WIDTH}
              y1={centerY}
              x2={SOLUTION_X}
              y2={centerY}
              className="diagram-line diagram-line--muted"
              markerEnd="url(#deck-fast-arrow-muted)"
            />

            <foreignObject
              x={FUNCTION_X}
              y={row.y}
              width={FUNCTION_WIDTH}
              height={BOX_HEIGHT}
            >
              <div
                className="diagram-node diagram-node--function fast-wide__node"
                dir={direction}
              >
                <span className="diagram-node__ref">{row.ref}</span>
                <span className="diagram-node__label">{row.label}</span>
              </div>
            </foreignObject>

            <foreignObject
              x={SOLUTION_X}
              y={row.y}
              width={SOLUTION_WIDTH}
              height={BOX_HEIGHT}
            >
              <div
                className="diagram-node diagram-node--solution fast-wide__node"
                dir={direction}
              >
                <span className="diagram-node__label">{row.solution}</span>
              </div>
            </foreignObject>
          </g>
        );
      })}

      <rect
        x={MAIN_X}
        y={mainY}
        width={MAIN_WIDTH}
        height={MAIN_HEIGHT}
        rx="12"
        className="diagram-main-box"
      />
      <foreignObject
        x={MAIN_X + 12}
        y={mainY + 12}
        width={MAIN_WIDTH - 24}
        height={MAIN_HEIGHT - 24}
      >
        <div className="diagram-main-content" dir={direction}>
          <span className="diagram-main-content__ref">FP</span>
          <span className="diagram-main-content__label">
            {t.fast.mainFunction}
          </span>
        </div>
      </foreignObject>
    </svg>
  );
}
