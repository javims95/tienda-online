import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement, state } from "lit/decorators.js";

import styles from "./quantity-input.scss";

@customElement("app-quantity-input")
export class QuantityInput extends LitElement {
  @state()
  quantity = 1;

  min = 1;
  max = 10;

  increase = () => {
    if (this.quantity < this.max) {
      this.quantity++;
    }
  };

  decrease = () => {
    if (this.quantity > this.min) {
      this.quantity--;
    }
  };

  onInput = (e: Event) => {
    const target = e.target as HTMLInputElement;
    const value = Number(target.value);

    if (value >= this.min && value <= this.max) {
      this.quantity = value;
    }
  };

  render() {
    return html`
	<p>Cantidad</p>
      <div class="quantity">
        <button class="minus" aria-label="Decrease" @click=${this.decrease}>
          &minus;
        </button>

        <input
          type="number"
          class="input-box"
          .value=${String(this.quantity)}
          min="${this.min}"
          max="${this.max}"
          @input=${this.onInput}
        />

        <button class="plus" aria-label="Increase" @click=${this.increase}>
          &plus;
        </button>
      </div>
    `;
  }

  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
