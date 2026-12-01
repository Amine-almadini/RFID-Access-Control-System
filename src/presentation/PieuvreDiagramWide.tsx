import { pieuvreNodes } from '../data/pieuvre';
import { useI18n } from '../i18n';

const VIEW_WIDTH = 1200;
const VIEW_HEIGHT = 520;
const CENTER_X = 600;
const CENTER_Y = 270;
const RADIUS_X = 430;
const RADIUS_Y = 175;
const NODE_WIDTH = 190;
const NODE_HEIGHT = 62;

/**
 * Diagramme pieuvre adapté à la scène 16:9 : même contenu que la version
 * du site, mais étalé horizontalement pour rester lisible en projection.
 */
export function PieuvreDiagramWide() {
  const { t, direction } = useI18n();

  const labels = [
    ...t.external.fp.map((item) => ({ ref: item.ref, label: item.title })),
    ...t.external.fc.map((item) => ({ ref: item.ref, label: item.title })),
  ];

  const nodes = pieuvreNodes.map((node, index) => {
    const angle = ((-90 + index * 45) * Math.PI) / 180;

    return {
      ...node,
      label: labels[index]?.label ?? node.ref,
      x: CENTER_X + RADIUS_X * Math.cos(angle),
      y: CENTER_Y + RADIUS_Y * Math.sin(angle),
    };
  });

  return (
    <div className="deck-diagram">
      <svg
        className="pieuvre-wide"
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        role="img"
        aria-labelledby="deck-pieuvre-title"
      >
        <title id="deck-pieuvre-title">{t.external.environmentTitle}</title>
        <desc>{t.external.environmentText}</desc>
        <defs>
          <marker
            id="deck-pieuvre-arrow-fp"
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
            id="deck-pieuvre-arrow-fc"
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
                ? 'url(#deck-pieuvre-arrow-fp)'
                : 'url(#deck-pieuvre-arrow-fc)'
            }
          />
        ))}

        <rect
          x={CENTER_X - 150}
          y={CENTER_Y - 55}
          width="300"
          height="110"
          rx="14"
          className="diagram-center-box"
        />
        <foreignObject
          x={CENTER_X - 140}
          y={CENTER_Y - 45}
          width="280"
          height="90"
        >
          <div className="diagram-center-content" dir={direction}>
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

      <div className="deck-legend">
        <span className="legend-item">
          <span className="legend-line legend-line--solid" aria-hidden="true" />
          {t.external.legendFp}
        </span>
        <span className="legend-item">
          <span className="legend-line legend-line--dashed" aria-hidden="true" />
          {t.external.legendFc}
        </span>
      </div>
    </div>
  );
}
