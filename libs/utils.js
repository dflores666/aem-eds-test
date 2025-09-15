// Fonction utilitaire pour charger des scripts
export const loadScript = function (src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
};

export const loadReact = async function () {
  if (!window.React) {
    await loadScript("https://unpkg.com/react@18/umd/react.development.js");
  }
};

export const loadReactDOM = async function () {
  if (!window.ReactDOM) {
    await loadScript(
      "https://unpkg.com/react-dom@18/umd/react-dom.development.js"
    );
  }
};
