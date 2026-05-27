import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement, state } from "lit/decorators.js";

import styles from "./tabs.scss";
import "../rating-stars/rating-stars"

@customElement("app-tabs")
export class Tabs extends LitElement {
  @state()
  activeTab = "tab1";

  setTab(tab: string) {
    this.activeTab = tab;
  }

  render() {
    return html`
      <section class="tabs-section">
        <div class="tabs-container">
          <!-- NAV -->
          <ul class="tabs-nav">
            <li
              class="tab ${this.activeTab === "tab1" ? "active" : ""}"
              @click=${() => this.setTab("tab1")}
            >
              Descripción
            </li>

            <li
              class="tab ${this.activeTab === "tab2" ? "active" : ""}"
              @click=${() => this.setTab("tab2")}
            >
              Reseñas
            </li>
          </ul>

          <!-- CONTENT -->
          <div class="tabs-content">
            <div class="tab-pane ${this.activeTab === "tab1" ? "active" : ""}">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam.
              </p>
            </div>

            <div class="tab-pane ${this.activeTab === "tab2" ? "active" : ""}">
              <h2>Reseñas</h2>

              <p>No hay reseñas todavía</p>
              <p class="rating-text">Tu valoración</p>
			  <app-rating-stars canSelect=${true}></app-rating-stars>
			  <textarea id="rating-message" cols="5"></textarea>
              <p>
                Hover effects, scroll-triggered animations, glassmorphism cards,
                reusable buttons, and more.
              </p>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
