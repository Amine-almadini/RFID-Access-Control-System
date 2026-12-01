import { useI18n } from '../../i18n';
import { DiagramFrame } from '../ui/DiagramFrame';

const BOX_X = 270;
const BOX_Y = 250;
const BOX_WIDTH = 560;
const BOX_HEIGHT = 200;

export function SadtDiagram() {
  const { t, direction } = useI18n();

  const inputs = t.sadt.inputs.map((label, index) => ({
    label,
    y: 270 + index * 110,
  }));
  const controls = t.sadt.controls.map((label, index) => ({
    label,
    x: 280 + index * 190,
  }));
  const outputs = t.sadt.outputs.map((label, index) => ({
    label,
    y: 240 + index * 90,
  }));
  const mechanisms = t.sadt.mechanisms.map((label, index) => ({
    label,
    x: 270 + index * 145,
  }));

  return (
    <DiagramFrame
      title={t.sadt.title}
      description={t.sadt.lead}
      hint={t.common.diagramHint}
      legend={
        <>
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
        </>
      }
    >
      <svg
        className="diagram-svg diagram-svg--sadt"
        viewBox="0 0 1100 720"
        role="img"
        aria-labelledby="sadt-title"
      >
        <title id="sadt-title">{t.sadt.title}</title>
        <desc>{t.sadt.lead}</desc>
        <defs>
          <marker
            id="sadt-arrow"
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

        <text x="20" y="238" className="diagram-category">
          {t.sadt.inputsLabel}
        </text>
        <text x="280" y="34" className="diagram-category">
          {t.sadt.controlsLabel}
        </text>
        <text x="880" y="208" className="diagram-category">
          {t.sadt.outputsLabel}
        </text>
        <text x="270" y="562" className="diagram-category">
          {t.sadt.mechanismsLabel}
        </text>

        {inputs.map((input) => (
          <g key={input.label}>
            <line
              x1="230"
              y1={input.y + 32}
              x2={BOX_X}
              y2={input.y + 32}
              className="diagram-line"
              markerEnd="url(#sadt-arrow)"
            />
            <foreignObject x="20" y={input.y} width="210" height="64">
              <div
                className="diagram-node diagram-node--input"
                dir={direction}
              >
                <span className="diagram-node__label">{input.label}</span>
              </div>
            </foreignObject>
          </g>
        ))}

        {controls.map((control) => (
          <g key={control.label}>
            <line
              x1={control.x + 80}
              y1="114"
              x2={control.x + 80}
              y2={BOX_Y}
              className="diagram-line"
              markerEnd="url(#sadt-arrow)"
            />
            <foreignObject x={control.x} y="50" width="160" height="64">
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
              y1={output.y + 32}
              x2="880"
              y2={output.y + 32}
              className="diagram-line"
              markerEnd="url(#sadt-arrow)"
            />
            <foreignObject x="880" y={output.y} width="200" height="64">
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
              x1={mechanism.x + 75}
              y1="580"
              x2={mechanism.x + 75}
              y2={BOX_Y + BOX_HEIGHT}
              className="diagram-line diagram-line--muted"
              markerEnd="url(#sadt-arrow)"
            />
            <foreignObject x={mechanism.x} y="580" width="150" height="64">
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
          <div
            className="diagram-sadt-content"
            dir={direction}
          >
            <span className="diagram-sadt-content__ref">A0</span>
            <span className="diagram-sadt-content__label">
              {t.sadt.functionLabel}
            </span>
          </div>
        </foreignObject>
      </svg>
    </DiagramFrame>
  );
}
