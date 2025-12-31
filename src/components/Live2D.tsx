import { useEffect } from "react";

declare global {
  interface Window {
    L2Dwidget: any;
  }
}

const Live2D = () => {
  useEffect(() => {
    // Prevent multiple injections
    if (window.L2Dwidget) return;

    const script = document.createElement("script");
    script.src =
      "https://cdn.jsdelivr.net/npm/live2d-widget@3.1.4/lib/L2Dwidget.min.js";
    script.async = true;

    script.onload = () => {
      window.L2Dwidget.init({
        model: {
          jsonPath:
            "https://cdn.jsdelivr.net/gh/evrstr/live2d-widget-models/live2d_evrstr/mai/model.json"
        },
        display: {
          position: "right",
          width: 85,
          height: 200,
          hOffset: 60,
          vOffset: 40
        },
        mobile: {
          show: true,
          scale: 0.3,
          motion: true
        }
      });
    };

    document.body.appendChild(script);
  }, []);

  return null; // Live2D renders itself
};

export default Live2D;
