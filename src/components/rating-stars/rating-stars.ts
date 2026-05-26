import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import styles from "./rating-stars.scss";

@customElement("app-rating-stars")
export class RatingStars extends LitElement {
	@property({ type: String }) stars: string;

  render() {
    return html`
      <div class="rating">
        <span class="rating__stars" style="--rating: ${this.stars};"></span>
        <div class="rating__number">
          <span class="rating__score">${this.stars}</span>
          <span class="rating__reviews">(1346)</span>
        </div>
      </div>
    `;
  }
  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
