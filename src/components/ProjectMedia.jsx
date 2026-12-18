export default function ProjectMedia({ media, className = "" }) {
  if (!media) return null;

  if (media.type === "video") {
    return (
      <video
        className={`project-media-video ${className}`.trim()}
        src={media.src}
        controls
        muted
        playsInline
        preload="metadata"
        aria-label={media.alt}
      />
    );
  }

  return <img className={`project-media-image ${className}`.trim()} src={media.src} alt={media.alt} loading="lazy" />;
}
