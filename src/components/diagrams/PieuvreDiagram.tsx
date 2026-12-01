import { useI18n } from '../../i18n';
import { pieuvreNodes } from '../../data/pieuvre';
import { DiagramFrame } from '../ui/DiagramFrame';

const CENTER_X = 550;
const CENTER_Y = 390;
const RADIUS_X = 430;
const RADIUS_Y = 300;
const NODE_WIDTH = 170;
const NODE_HEIGHT = 68;

export function PieuvreDiagram() {
  const { t, direction } = useI18n();

  const labels = [
    ...t.external.fp.map((item) => ({ ref: item.ref, label: item.title })),
    ...t.external.fc.map((item) => ({ ref: item.ref, label: item.title })),
  ];

  const nodes = pieuvreNodes.map((node, index) => {
    const angle = ((-90 + index * 45) * Math.PI) / 180;
    const x = CENTER_X + RADIUS_X * Math.cos(angle);
    const y = CENTER_Y + RADIUS_Y * Math.sin(angle);

    return {
      ...node,
      label: labels[index]?.label ?? node.ref,
      x,
      y,
    };
  });

  return (
    <DiagramFrame
      title={t.external.environmentTitle}
      description={t.external.environmentText}
      hint={t.common.diagramHint}
      legend={
        <>
          <span className="legend-item">
            <span className="legend-line legend-line--solid" aria-hidden="true" />
            {t.external.legendFp}
          </span>
          <span className="legend-item">
            <span className="legend-line legend-line--dashed" aria-hidden="true" />
            {t.external.legendFc}
          </span>
        </>
      }
    >
      <svg
        className="diagram-svg diagram-svg--pieuvre"
        viewBox="0 0 1100 780"
        role="img"
        aria-labelledby="pieuvre-title"
      >
        <title id="pieuvre-title">{t.external.environmentTitle}</title>
        <desc>{t.external.environmentText}</desc>
        <defs>
          <marker
            id="pieuvre-arrow-fp"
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
            id="pieuvre-arrow-fc"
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

        {nodes.map((node) => (
          <line
            key={`line-${node.id}`}
            x1={CENTER_X}
            y1={CENTER_Y}
            x2={node.x}
            y2={node.y}
            className={
              node.kind === 'fp'
                ? 'diagram-line diagram-line--fp'
                : 'diagram-line diagram-line--fc'
            }
            markerEnd={
              node.kind === 'fp'
                ? 'url(#pieuvre-arrow-fp)'
                : 'url(#pieuvre-arrow-fc)'
            }
          />
        ))}

        <rect
          x={CENTER_X - 160}
          y={CENTER_Y - 62}
          width="320"
          height="124"
          rx="12"
          className="diagram-center-box"
        />
        <foreignObject
          x={CENTER_X - 150}
          y={CENTER_Y - 52}
          width="300"
          height="104"
        >
          <div
            className="diagram-center-content"
            dir={direction}
          >
            <span className="diagram-center-content__ref">A0</span>
            <span className="diagram-center-content__title">
              {t.external.systemLabel}
            </span>
            <span className="diagram-center-content__sub">
              {t.external.systemSub}
            </span>
          </div>
        </foreignObject>

        {nodes.map((node) => (
          <foreignObject
            key={node.id}
            x={node.x - NODE_WIDTH / 2}
            y={node.y - NODE_HEIGHT / 2}
            width={NODE_WIDTH}
            height={NODE_HEIGHT}
          >
            <div
              className={`diagram-pieuvre-node diagram-pieuvre-node--${node.kind}`}
              dir={direction}
            >
              <span className="diagram-pieuvre-node__ref">{node.ref}</span>
              <span className="diagram-pieuvre-node__label">{node.label}</span>
            </div>
          </foreignObject>
        ))}
      </svg>
    </DiagramFrame>
  );
}
