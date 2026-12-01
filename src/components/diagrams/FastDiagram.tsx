import { useI18n } from '../../i18n';
import { DiagramFrame } from '../ui/DiagramFrame';

const MAIN_X = 20;
const MAIN_Y = 340;
const MAIN_WIDTH = 220;
const MAIN_HEIGHT = 130;
const SPINE_X = 290;
const FUNCTION_X = 330;
const FUNCTION_WIDTH = 250;
const SOLUTION_X = 700;
const SOLUTION_WIDTH = 280;
const BOX_HEIGHT = 78;
const START_Y = 90;
const GAP = 125;

export function FastDiagram() {
  const { t, direction } = useI18n();

  const rows = t.fast.functions.map((item, index) => ({
    ...item,
    y: START_Y + index * GAP,
  }));

  const spineTop = START_Y + BOX_HEIGHT / 2;
  const spineBottom = START_Y + (rows.length - 1) * GAP + BOX_HEIGHT / 2;

  return (
    <DiagramFrame
      title={t.fast.title}
      description={t.fast.lead}
      hint={t.common.diagramHint}
      legend={
        <>
          <span className="legend-item">
            <span className="legend-line legend-line--solid" aria-hidden="true" />
            {t.fast.functionsLabel}
          </span>
          <span className="legend-item">
            <span className="legend-line legend-line--solution" aria-hidden="true" />
            {t.fast.solutionsLabel}
          </span>
        </>
      }
    >
      <svg
        className="diagram-svg diagram-svg--fast"
        viewBox="0 0 1100 740"
        role="img"
        aria-labelledby="fast-title"
      >
        <title id="fast-title">{t.fast.title}</title>
        <desc>{t.fast.lead}</desc>
        <defs>
          <marker
            id="fast-arrow"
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
            id="fast-arrow-muted"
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

        <text x={FUNCTION_X} y="22" className="diagram-axis-label">
          ← {t.fast.why}
        </text>
        <text x={SOLUTION_X + SOLUTION_WIDTH} y="22" textAnchor="end" className="diagram-axis-label">
          {t.fast.how} →
        </text>

        <text x={MAIN_X} y="58" className="diagram-column-label">
          {t.fast.mainLabel}
        </text>
        <text x={FUNCTION_X} y="58" className="diagram-column-label">
          {t.fast.functionsLabel}
        </text>
        <text x={SOLUTION_X} y="58" className="diagram-column-label">
          {t.fast.solutionsLabel}
        </text>

        <line
          x1={MAIN_X + MAIN_WIDTH}
          y1={MAIN_Y + MAIN_HEIGHT / 2}
          x2={SPINE_X}
          y2={MAIN_Y + MAIN_HEIGHT / 2}
          className="diagram-line"
          markerEnd="url(#fast-arrow)"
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
                markerEnd="url(#fast-arrow)"
              />
              <line
                x1={FUNCTION_X + FUNCTION_WIDTH}
                y1={centerY}
                x2={SOLUTION_X}
                y2={centerY}
                className="diagram-line diagram-line--muted"
                markerEnd="url(#fast-arrow-muted)"
              />

              <foreignObject
                x={FUNCTION_X}
                y={row.y}
                width={FUNCTION_WIDTH}
                height={BOX_HEIGHT}
              >
                <div
                  className="diagram-node diagram-node--function"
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
                  className="diagram-node diagram-node--solution"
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
          y={MAIN_Y}
          width={MAIN_WIDTH}
          height={MAIN_HEIGHT}
          rx="12"
          className="diagram-main-box"
        />
        <foreignObject
          x={MAIN_X + 14}
          y={MAIN_Y + 14}
          width={MAIN_WIDTH - 28}
          height={MAIN_HEIGHT - 28}
        >
          <div
            className="diagram-main-content"
            dir={direction}
          >
            <span className="diagram-main-content__ref">FP</span>
            <span className="diagram-main-content__label">
              {t.fast.mainFunction}
            </span>
          </div>
        </foreignObject>
      </svg>
    </DiagramFrame>
  );
}
