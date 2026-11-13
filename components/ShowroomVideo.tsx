type Props = {
  src?: string;
  poster?: string;
  label?: string;
};

export default function ShowroomVideo({
  src = "/video/showroom.mp4",
  poster = "/video/showroom-poster.jpg",
  label = "A walk through the Nyarumba Outfitters shop at Uhuru Market",
}: Props) {
  return (
    <div className="mx-auto max-w-xs overflow-hidden rounded-xl border border-gold/25 bg-panel">
      <video
        controls
        playsInline
        preload="none"
        poster={poster}
        aria-label={label}
        className="aspect-9/16 w-full bg-black"
      >
        <source src={src} type="video/mp4" />
        Your browser does not support video.
      </video>
    </div>
  );
}
