export default function ShowroomVideo() {
  return (
    <div className="mx-auto max-w-xs overflow-hidden rounded-xl border border-gold/25 bg-panel">
      <video
        controls
        playsInline
        preload="none"
        poster="/video/showroom-poster.jpg"
        aria-label="A walk through the Nyarumba Outfitters shop at Uhuru Market"
        className="aspect-9/16 w-full bg-black"
      >
        <source src="/video/showroom.mp4" type="video/mp4" />
        Your browser does not support video.
      </video>
    </div>
  );
}
