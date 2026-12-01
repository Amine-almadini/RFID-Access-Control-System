import { useI18n } from '../i18n';

const VIEW_WIDTH = 1200;
const VIEW_HEIGHT = 520;
const BOX_X = 390;
const BOX_Y = 195;
const BOX_WIDTH = 420;
const BOX_HEIGHT = 150;

/**
 * Diagramme SADT A-0 adapté à la scène 16:9.
 * La convention reste identique : entrées à gauche, contrôles en haut,
 * sorties à droite, moyens en bas.
 */
export function SadtDiagramWide() {
  const { t, direction } = useI18n();

  const inputs = t.sadt.inputs.map((label, index) => ({
    label,
    y: 180 + index * 110,
  }));
  const controls = t.sadt.controls.map((label, index) => ({
    label,
    x: 360 + index * 180,
  }));
  const outputs = t.sadt.outputs.map((label, index) => ({
    label,
    y: 145 + index * 85,
  }));
  const mechanisms = t.sadt.mechanisms.map((label, index) => ({
    label,
    x: 150 + index * 190,
  }));

  return (
    <div className="deck-diagram">
      <svg
        className="sadt-wide"
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        role="img"
        aria-labelledby="deck-sadt-title"
      >
        <title id="deck-sadt-title">{t.sadt.title}</title>
        <desc>{t.sadt.lead}</desc>
        <defs>
          <marker
            id="deck-sadt-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#102A56" />
          </marker>
        </defs>

        <text x="20" y="170" className="diagram-category">
          {t.sadt.inputsLabel}
        </text>
        <text x="360" y="34" className="diagram-category">
          {t.sadt.controlsLabel}
        </text>
        <text x="950" y="135" className="diagram-category">
          {t.sadt.outputsLabel}
        </text>
        <text x="150" y="410" className="diagram-category">
          {t.sadt.mechanismsLabel}
        </text>

        {inputs.map((input) => (
          <g key={input.label}>
            <line
              x1="250"
              y1={input.y + 29}
              x2={BOX_X}
              y2={input.y + 29}
              className="diagram-line"
              markerEnd="url(#deck-sadt-arrow)"
            />
            <foreignObject x="20" y={input.y} width="230" height="58">
              <div className="diagram-node diagram-node--input" dir={direction}>
                <span className="diagram-node__label">{input.label}</span>
              </div>
            </foreignObject>
          </g>
        ))}

        {controls.map((control) => (
          <g key={control.label}>
            <line
              x1={control.x + 85}
              y1="108"
              x2={control.x + 85}
              y2={BOX_Y}
              className="diagram-line"
              markerEnd="url(#deck-sadt-arrow)"
            />
            <foreignObject x={control.x} y="44" width="170" height="62">
              <div
                className="diagram-node diagram-node--control"
                dir={direction}
              >
                <span className="diagram-node__label">{control.label}</span>
              </div>
            </foreignObject>
          </g>
        ))}

        {outputs.map((output) => (
          <g key={output.label}>
            <line
              x1={BOX_X + BOX_WIDTH}
              y1={output.y + 29}
              x2="950"
              y2={output.y + 29}
              className="diagram-line"
              markerEnd="url(#deck-sadt-arrow)"
            />
            <foreignObject x="950" y={output.y} width="230" height="58">
              <div
                className="diagram-node diagram-node--output"
                dir={direction}
              >
                <span className="diagram-node__label">{output.label}</span>
              </div>
            </foreignObject>
          </g>
        ))}

        {mechanisms.map((mechanism) => (
          <g key={mechanism.label}>
            <line
              x1={mechanism.x + 87}
              y1="420"
              x2={mechanism.x + 87}
              y2={BOX_Y + BOX_HEIGHT}
              className="diagram-line diagram-line--muted"
              markerEnd="url(#deck-sadt-arrow)"
            />
            <foreignObject x={mechanism.x} y="420" width="175" height="62">
              <div
                className="diagram-node diagram-node--mechanism"
                dir={direction}
              >
                <span className="diagram-node__label">{mechanism.label}</span>
              </div>
            </foreignObject>
          </g>
        ))}

        <rect
          x={BOX_X}
          y={BOX_Y}
          width={BOX_WIDTH}
          height={BOX_HEIGHT}
          rx="14"
          className="diagram-sadt-box"
        />
        <foreignObject
          x={BOX_X + 20}
          y={BOX_Y + 20}
          width={BOX_WIDTH - 40}
          height={BOX_HEIGHT - 40}
        >
          <div className="diagram-sadt-content" dir={direction}>
            <span className="diagram-sadt-content__ref">A0</span>
            <span className="diagram-sadt-content__label">
              {t.sadt.functionLabel}
            </span>
          </div>
        </foreignObject>
      </svg>

      <div className="deck-legend">
        <span className="legend-item">
          <span className="legend-swatch legend-swatch--input" aria-hidden="true" />
          {t.sadt.inputsLabel}
        </span>
        <span className="legend-item">
          <span className="legend-swatch legend-swatch--control" aria-hidden="true" />
          {t.sadt.controlsLabel}
        </span>
        <span className="legend-item">
          <span className="legend-swatch legend-swatch--output" aria-hidden="true" />
          {t.sadt.outputsLabel}
        </span>
        <span className="legend-item">
          <span className="legend-swatch legend-swatch--mechanism" aria-hidden="true" />
          {t.sadt.mechanismsLabel}
        </span>
      </div>
    </div>
  );
}
