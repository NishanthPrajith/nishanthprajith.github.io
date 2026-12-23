import './video-content.scss';

import { VideoProps } from '../../../../../../../data/types';

export default function VideoContent({
  video,
  caption,
  credits,
  boxShadow,
}: VideoProps) {
  return (
    <div className="project-dynamic-content">
      <div
        className="video-container"
        style={{
          borderRadius: 'var(--border-radius)',
          ...(boxShadow
            ? { boxShadow: boxShadow, '-webkit-box-shadow': boxShadow }
            : {}),
        }}
      >
        <video src={video} autoPlay muted loop />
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
