import { LitElement, html, css } from "lit";
import { customElement, state } from "lit/decorators.js";

import "../pages/home/home";

@customElement("app-root")
export class AppRoot extends LitElement {
  @state()
  route = "home";

  connectedCallback() {
    super.connectedCallback();
    this.route = window.location.pathname.replace("/", "") || "home";
  }

  render() {
    return html`
      ${this.route === "home"
        ? html`<home-page></home-page>`
        : html`<h1>404</h1>`}
    `;
  }
}
