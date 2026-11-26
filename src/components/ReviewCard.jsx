export default function ReviewCard({
  name,
  category,
  location,
  score,
  maxScore,
  date,
  tags,
  description,
  videoUrl,
}) {
  const videoId = videoUrl?.match(
    /(?:\/video\/|\/player\/v1\/)(\d+)/
  )?.[1];

  const embedUrl = videoId
  ? `https://www.tiktok.com/player/v1/${videoId}?autoplay=0&controls=1&force_muted=1&volume_control=0&description=0&music_info=0`
  : null;

  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/40">

      {/* Restaurant information */}
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-teal-400">
            {category}
          </p>

          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {name}
          </h2>

          {location && (
            <p className="mt-1 text-sm text-slate-400">
              {location}
            </p>
          )}

          {date && (
            <p className="mt-1 text-sm text-slate-500">
              Reviewed: {date}
            </p>
          )}
        </div>

        {score && maxScore && (
          <div className="shrink-0 rounded-full border border-teal-400/40 bg-slate-950 px-4 py-2 text-lg font-bold text-teal-300">
            {score}/{maxScore}
          </div>
        )}
      </div>

      {/* TikTok video */}
      {embedUrl ? (
        <div className="mb-6 flex justify-center">
          <div className="w-full max-w-[325px] overflow-hidden rounded-xl bg-black">
        <iframe
          src={embedUrl}
          title={`${name} TikTok review`}
          className="block aspect-[9/16] h-auto w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
        </div>
      ) : videoUrl ? (
        <p className="mb-5 text-sm text-slate-400">
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-400 hover:underline"
          >
            Watch this review on TikTok
          </a>
        </p>
      ) : null}

      
      <p className="leading-8 text-slate-300">
        {description}
      </p>

      {/* Tags */}
      {tags?.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}