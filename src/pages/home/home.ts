import { LitElement, css, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";

import styles from "../home/home.scss";
import "../../components/nav/nav";
import "../../components/banner/banner";
import "../../components/product-catalog/product-catalog";
import { FEATURE_PRODUCTS } from "../../data/products";
import "../../components/card-services/card-services"

@customElement("home-page")
export class HomePage extends LitElement {
  render() {
    return html`
      <app-nav></app-nav>
      <app-banner></app-banner>

      <main>
        <app-product-catalog .products=${FEATURE_PRODUCTS}></app-product-catalog>
		<app-card-services></app-card-services>
      </main>
    `;
  }

  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
