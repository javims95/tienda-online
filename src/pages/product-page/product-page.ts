import { LitElement, css, html, unsafeCSS } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import styles from "./product-page.scss";

import { PRODUCTS } from "../../data/products";
import "../../components/rating-stars/rating-stars";
import "../../components/select/select";
import "../../components/quantity-input/quantity-input"
import "../../components/button/button"
import "../../components/tabs/tabs"

type Product = {
  id: number;
  image: string;
  category: string;
  title: string;
  description: string;
  price: string;
  oldPrice?: string | null;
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
          <div class="image"><img src="${this.product.image}" /></div>
          <div class="main-content padding">
            <h3>${this.product.title}</h3>
            <app-rating-stars stars="4"></app-rating-stars>

            <div class="price-container">
              <p class="price">${this.product.price}</p>
              <p class="old-price">${this.product.oldPrice}</p>
            </div>
            <p class="description">${this.product.description}</p>
            <div class="select-container">
              <app-select
                labelText="Seleccione una talla"
                .elements=${["XS", "S", "M", "L", "XL", "XXL"]}
              >
              </app-select>
              <app-select
                labelText="Seleccione un color"
                .elements=${[
                  "Rojo",
                  "Verde",
                  "Negro",
                  "Azul",
                  "Camuflaje",
                  "Leopardo",
                ]}
              >
              </app-select>
            </div>
			<app-quantity-input></app-quantity-input>
			<app-button text="Añadir al carrito" type="cart"></app-button>
          </div>
        </div>
		<app-tabs></app-tabs>
      </div>
    `;
  }

  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
