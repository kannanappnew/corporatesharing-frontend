import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom/client";
import App from "./app/App";
import "./styles.css";

function PwaUpdateNotice() {
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);
  const [available, setAvailable] = useState(false);
  const [updating, setUpdating] = useState(false);
  const updatingRef = useRef(false);
  useEffect(() => {
    if (!("serviceWorker" in navigator) || !import.meta.env.PROD) return;
    let current: ServiceWorkerRegistration | null = null;
    const inspect = (reg: ServiceWorkerRegistration) => {
      current = reg;
      if (reg.waiting && navigator.serviceWorker.controller) {
        setRegistration(reg);
        setAvailable(true);
      }
    };
    void navigator.serviceWorker.register("/sw.js").then(reg => {
      inspect(reg);
      reg.addEventListener("updatefound", () => {
        const worker = reg.installing;
        if (!worker) return;
        worker.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller) inspect(reg);
        });
      });
    }).catch(() => undefined);
    const controllerChanged = () => {
      if (current && updatingRef.current) window.location.reload();
    };
    navigator.serviceWorker.addEventListener("controllerchange", controllerChanged);
    return () => navigator.serviceWorker.removeEventListener("controllerchange", controllerChanged);
  }, []);
  if (!available) return null;
  return <aside className="pwa-update-banner" role="status"><span>A new Corporate Sharing version is ready.</span><button disabled={updating} onClick={() => { updatingRef.current = true; setUpdating(true); registration?.waiting?.postMessage({ type: "SKIP_WAITING" }); }}>{updating ? "Updating…" : "Update now"}</button><button className="pwa-dismiss" onClick={() => setAvailable(false)} aria-label="Dismiss update">×</button></aside>;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode><App /><PwaUpdateNotice /></React.StrictMode>
);
