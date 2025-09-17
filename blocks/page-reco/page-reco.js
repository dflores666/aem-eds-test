// import Counter from "../../libs/react-componants/counter.js";
// import { loadReact, loadReactDOM } from "../../libs/utils.js";

export default async function decorate(block) {
  // Charger React et ReactDOM via CDN si pas déjà chargés
  // await loadReact();
  // await loadReactDOM();

  // // Créer le conteneur pour React
  // const container = document.createElement("div");
  // container.className = "hello-container";
  // block.appendChild(container);

  // // Rendre le composant React
  // const root = ReactDOM.createRoot(container);
  // root.render(React.createElement(Counter));

  block.innerHTML = `
    <div class="reco-react-container">
    <div>
          <wc-checkout></wc-checkout>

    </div>
    </div>
  `;
}
