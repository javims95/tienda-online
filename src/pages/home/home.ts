import { LitElement, css, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";

import styles from "../home/home.scss";
import "../../components/nav/nav";
import "../../components/banner/banner";
import "../../components/catalogo-productos/catalogo-productos";
import { FEATURE_PRODUCTS } from "../../data/products";
import "../../components/card-services/card-services"

@customElement("home-page")
export class HomePage extends LitElement {
  render() {
    return html`
      <app-nav></app-nav>
      <app-banner></app-banner>

      <main>
        <app-catalogo-productos .products=${FEATURE_PRODUCTS}></app-catalogo-productos>
		<app-servicios></app-servicios>
      </main>
    `;
  }

  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
