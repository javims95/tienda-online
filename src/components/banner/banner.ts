import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement } from "lit/decorators.js";

import styles from "./banner.scss";
import personWalking from "../../assets/videos/persona-caminando.mp4"

@customElement("app-banner")
export class Banner extends LitElement {
  render() {
    return html`
      <div class="home">
        <video muted loop autoplay>
          <source
            src="${personWalking}"
            type="video/mp4"
          />
        </video>
        <div class="home-content">
          <h1>MODA</h1>
          <p>TENDENCIAS</p>

          <button>EXPLORAR</button>
        </div>
      </div>
    `;
  }
  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
