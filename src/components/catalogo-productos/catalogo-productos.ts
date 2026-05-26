import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import styles from "./catalogo-productos.scss";

type Product = {
  id: number;
  image: string;
  category: string;
  title: string;
  price: string;
  oldPrice: string | null;
};

@customElement("app-catalogo-productos")
export class CatalogoProductos extends LitElement {
  @property({ type: Array }) products: Product[] = [];

  render() {
    return html`
      <div class="card-deck-top">
        <div class="card-deck">
          ${this.products.map(
            (p) => html`
			<a href="/producto/${p.id}" class="card-link">
              <div class="card">
                <img class="card-img-top" src="${p.image}" />
				<p class"text-mutted">${p.category}</p>
                <h5>${p.title}</h5>
                <span>${p.price}</span>
              </div>
			</a>
            `,
          )}
        </div>
      </div>
    `;
  }

  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
