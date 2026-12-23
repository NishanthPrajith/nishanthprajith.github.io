import './image-content.scss';

import { ImageProps } from '../../../../../../../data/types';

export default function Image({
  image,
  images,
  height,
  backgroundColor,
  caption,
  credits,
  showPadding,
  cssProperties,
}: ImageProps) {
  let allImages = [...(images ?? [])];
  if (image) {
    allImages.push(image);
  }

  return (
    <div className="project-dynamic-content">
      <div
        className="image-container"
        style={{
          ...(backgroundColor ? { backgroundColor: backgroundColor } : {}),
          height: height ?? '50vh',
          borderRadius:
            backgroundColor === 'transparent' ? 0 : 'var(--border-radius)',
          backgroundRepeat: 'no-repeat',
          padding: showPadding ? '2rem 0' : '0',
          ...(cssProperties ?? {}),
        }}
      >
        {allImages.map((img, index) => (
          <img src={img} key={index} alt="" decoding="async" />
        ))}
      </div>

      {caption && (
        <p className="caption short-display">
          {caption}
          {credits && (
            <span className="caption-credits"> Source: {credits}</span>
          )}
        </p>
      )}
    </div>
  );
}
