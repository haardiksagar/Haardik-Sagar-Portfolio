export default function BackgroundVideo() {
  const basePath =
    process.env.NODE_ENV === "production" ? "/Haardik-Sagar-Portfolio" : "";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover opacity-55"
      >
        <source src={`${basePath}/assets/bg.mp4`} type="video/mp4" />
      </video>
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "var(--color-ink)", opacity: 0.35 }}
      />
    </div>
  );
}
