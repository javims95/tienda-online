import { LitElement, css, html, unsafeCSS } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import styles from "./product-page.scss";

import { PRODUCTS } from "../../data/products";
import "../../components/nav/nav"
import "../../components/rating-stars/rating-stars";
import "../../components/select/select";
import "../../components/quantity-input/quantity-input";
import "../../components/button/button";
import "../../components/tabs/tabs";
import "../../components/input/input";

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

  submitForm() {
    const inputs = this.renderRoot.querySelectorAll("app-input");
    const textareas = this.renderRoot.querySelectorAll("textarea");

    let valid = true;

    inputs.forEach((input: any) => {
      const isValid = input.validate();

      if (!isValid) {
        valid = false;
      }
    });
    textareas.forEach((textarea) => {
      textarea.value === "" ? textarea.classList.add("invalid") : null;
    });

    if (!valid) {
      return;
    }

    console.log("Formulario enviado 🚀");
    this.getDataForm();
  }

  validateTextarea() {
    const textarea = this.renderRoot.querySelector("textarea");
    textarea.value === ""
      ? textarea.classList.add("invalid")
      : textarea.classList.remove("invalid");
  }

  getDataForm() {
    const message = (
      this.renderRoot.querySelector("#rating-message") as HTMLTextAreaElement
    )?.value;
    const name = (
      this.renderRoot.querySelectorAll("app-input")[0] as any
    ).getValue();

    const email = (
      this.renderRoot.querySelectorAll("app-input")[1] as any
    ).getValue();
  }

  render() {
    if (!this.product) {
      return html`<p>Producto no encontrado</p>`;
    }
    return html`
	<app-nav></app-nav>
      <div>
        <div class="title">Detalles del producto</div>
        <div class="main-container">
          <div class="image"><img src="${this.product.image}" /></div>
          <div class="main-content padding">
            <h3>${this.product.title}</h3>
            <app-rating-stars showCount=${true} stars="4"></app-rating-stars>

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
        <app-tabs
          .tabs=${[
            { id: "description", label: "Descripción" },
            { id: "reviews", label: "Reseñas" },
          ]}
        >
          <!-- TAB 1 -->
          <div slot="description">
            <h2>Descripción</h2>

            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>

          <!-- TAB 2 -->
          <div slot="reviews">
            <h2>Reseñas</h2>

            <p>No hay reseñas todavía</p>
            <div class="reviews">
              <p>
                Juan Garcia
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 14"
                  aria-hidden="true"
                  class="ReviewVerifiedBadge__StyledVerifiedBadge-sc-daf97b11-0 eDFuyN es-verified-badge-icon"
                >
                  <path
                    fill="#197BFF"
                    d="M6.757.236a.35.35 0 0 1 .486 0l1.106 1.07a.35.35 0 0 0 .329.089l1.493-.375a.35.35 0 0 1 .422.244l.422 1.48a.35.35 0 0 0 .24.24l1.481.423a.35.35 0 0 1 .244.422l-.375 1.493a.35.35 0 0 0 .088.329l1.071 1.106a.35.35 0 0 1 0 .486l-1.07 1.106a.35.35 0 0 0-.089.329l.375 1.493a.35.35 0 0 1-.244.422l-1.48.422a.35.35 0 0 0-.24.24l-.423 1.481a.35.35 0 0 1-.422.244l-1.493-.375a.35.35 0 0 0-.329.088l-1.106 1.071a.35.35 0 0 1-.486 0l-1.106-1.07a.35.35 0 0 0-.329-.089l-1.493.375a.35.35 0 0 1-.422-.244l-.422-1.48a.35.35 0 0 0-.24-.24l-1.481-.423a.35.35 0 0 1-.244-.422l.375-1.493a.35.35 0 0 0-.088-.329L.236 7.243a.35.35 0 0 1 0-.486l1.07-1.106a.35.35 0 0 0 .089-.329L1.02 3.829a.35.35 0 0 1 .244-.422l1.48-.422a.35.35 0 0 0 .24-.24l.423-1.481a.35.35 0 0 1 .422-.244l1.493.375a.35.35 0 0 0 .329-.088L6.757.236Z"
                  ></path>
                  <path
                    fill="#fff"
                    fill-rule="evenodd"
                    d="M9.065 4.85a.644.644 0 0 1 .899 0 .615.615 0 0 1 .053.823l-.053.059L6.48 9.15a.645.645 0 0 1-.84.052l-.06-.052-1.66-1.527a.616.616 0 0 1 0-.882.645.645 0 0 1 .84-.052l.06.052 1.21 1.086 3.034-2.978Z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
              </p>
              <span>Hace 2 días</span>
              <app-rating-stars stars="4"></app-rating-stars>
              <p class="rating-message">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>

            <p class="rating-text">Tu valoración</p>

            <app-rating-stars canSelect></app-rating-stars>

            <p class="rating-text">Tu comentario</p>
            <textarea
              id="rating-message"
              @blur=${this.validateTextarea}
            ></textarea>
            <div class="input-container">
              <app-input
                id="name"
                type="text"
                placeholder="Nombre*"
              ></app-input>
              <app-input
                id="email"
                type="email"
                placeholder="Email*"
              ></app-input>
            </div>
            <app-button
              @click=${this.submitForm}
              text="Enviar reseña"
              type="cart"
            ></app-button>
          </div>
        </app-tabs>
      </div>
    `;
  }

  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
