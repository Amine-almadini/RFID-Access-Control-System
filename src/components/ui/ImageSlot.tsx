import { ImageIcon } from 'lucide-react';
import { useState } from 'react';
import { getImageSrc, imageRegistry, type ImageId } from '../../data/images';
import { useI18n } from '../../i18n';

interface ImageSlotProps {
  imageId: ImageId;
  className?: string;
  priority?: boolean;
}

export function ImageSlot({
  imageId,
  className = '',
  priority = false,
}: ImageSlotProps) {
  const { t } = useI18n();
  const image = imageRegistry[imageId];
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(
    'loading',
  );
  const title = t.images[imageId].title;
  const isLoaded = status === 'loaded';

  return (
    <div
      className={`image-slot ${className}${
        imageId === 'proteus' ? ' image-slot--proteus' : ''
      }${isLoaded ? ' image-slot--loaded' : ''}`.trim()}
      style={{ aspectRatio: image.ratio }}
    >
      {!isLoaded ? (
        <div className="image-slot__placeholder">
          <span className="image-slot__pending">{t.common.imagePending}</span>
          <span className="image-slot__icon" aria-hidden="true">
            <ImageIcon size={22} strokeWidth={1.7} />
          </span>
          <span className="image-slot__file">[ {image.file} ]</span>
          <span className="image-slot__title">{title}</span>
          <span className="image-slot__expected">
            {t.common.expectedFile} ·{' '}
            <bdi dir="ltr">
              {image.width} × {image.height} px
            </bdi>
          </span>
        </div>
      ) : null}
      <img
        src={getImageSrc(imageId)}
        alt={isLoaded ? title : ''}
        aria-hidden={isLoaded ? undefined : true}
        className={`image-slot__img${isLoaded ? ' is-loaded' : ''}`}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
      />
    </div>
  );
}
