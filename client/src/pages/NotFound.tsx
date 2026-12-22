import { useEffect } from "react";
import { useLocation } from "wouter";

// Hosting answers this path with HTTP 404 while still serving the app.
const NOT_FOUND_PATH = "/404";

export default function NotFound() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);

    if (window.location.pathname.replace(/\/$/, "") !== NOT_FOUND_PATH) {
      window.location.replace(NOT_FOUND_PATH);
    }

    return () => robots.remove();
  }, []);

  return (
    <main className="kin-notfound">
      <section className="kin-notfound__card" aria-labelledby="notfound-title">
        <p className="kin-notfound__code" aria-hidden="true">
          404
        </p>
        <h1 className="kin-modal__title" id="notfound-title">
          Nothing lives at this address
        </h1>
        <p className="kin-modal__sub">
          Return to Kin OS to explore the point-cloud stage, on-device memory,
          and live agents.
        </p>
        <button
          type="button"
          className="kin-btn kin-btn--primary"
          onClick={() => setLocation("/")}
        >
          Back to Kin OS
        </button>
      </section>
    </main>
  );
}
