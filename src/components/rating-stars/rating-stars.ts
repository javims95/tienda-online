import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import styles from "./rating-stars.scss";

@customElement("app-rating-stars")
export class RatingStars extends LitElement {
  @property({ type: Number }) stars = 0;
  @property({ type: Boolean }) canSelect = false;
  @property({ type: Boolean }) showCount = false;

  @state() hoverRating = 0;

  setRating(value: number) {
    if (!this.canSelect) return;

    this.stars = value;

    this.dispatchEvent(
      new CustomEvent("rating-change", {
        detail: value,
        bubbles: true,
        composed: true,
      }),
    );
  }

  renderStar(index: number) {
    const active = index <= (this.hoverRating || this.stars);

    return html`
      <span
        class="star ${active ? "active" : ""} ${this.canSelect
          ? "selectable"
          : ""}"
        @mouseenter=${() => this.canSelect && (this.hoverRating = index)}
        @mouseleave=${() => this.canSelect && (this.hoverRating = 0)}
        @click=${() => this.setRating(index)}
      >
        ★
      </span>
    `;
  }

  render() {
    return html`
      <div class="rating">
        <div class="rating__stars">
          ${[1, 2, 3, 4, 5].map((star) => this.renderStar(star))}
        </div>

        ${this.canSelect
          ? ""
          : !this.showCount
            ? ""
            : html`
                <div class="rating__number">
                  <span class="rating__score">${this.stars}</span>
                  <span class="rating__reviews">(1346)</span>
                </div>
              `}
      </div>
    `;
  }

  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
