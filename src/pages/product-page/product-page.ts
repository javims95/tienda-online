import { LitElement, css, html, unsafeCSS } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import styles from "./product-page.scss";

import { PRODUCTS } from "../../data/products";
import "../../components/rating-stars/rating-stars"

type Product = {
  id: number;
  image: string;
  category: string;
  title: string;
  price: string;
};

@customElement("product-page")
export class ProductPagePage extends LitElement {
  @property({ type: String }) id!: string;
  @state() product: Product = null;

  firstUpdated() {
    if (!this.product && !this.id) {
      const parts = window.location.pathname.split("/");
      this.id = parts[2]; // /producto/:id
      this.loadProduct();
    }
  }

  locationChanged(location: any) {
    this.id = location.params.id;
    this.loadProduct();
  }

  loadProduct() {
    this.product = PRODUCTS.find((p) => p.id === Number(this.id)) ?? null;
  }

  onBeforeEnter(location: any) {
    this.id = location.params.id;

    this.product = PRODUCTS.find((p) => p.id === Number(this.id));
  }

  render() {
    if (!this.product) {
      return html`<p>Producto no encontrado</p>`;
    }
    return html`
      <div>
        <div class="title">Detalles del producto</div>
        <div class="main-container">
          <div class="padding"><img src="${this.product.image}" /></div>
          <div class="main-content padding">
		 	<h3>${this.product.title}</h3>
			<app-rating-stars></app-rating-stars>
		  </div>
        </div>
      </div>
    `;
  }

  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
