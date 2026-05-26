import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement } from "lit/decorators.js";
import styles from "./rating-stars.scss";

@customElement("app-rating-stars")
export class RatingStars extends LitElement {
  render() {
    return html`
      <input type="radio" name="stars" id="star-null" />
      <input type="radio" name="stars" id="star-1" />
      <input type="radio" name="stars" id="star-2" />
      <input type="radio" name="stars" id="star-3" />
      <input type="radio" name="stars" id="star-4" checked />
      <input type="radio" name="stars" id="star-5" />

      <section>
        <label for="star-1">
          <svg width="255" height="240" viewBox="0 0 51 48">
            <path d="m25,1 6,17h18l-14,11 5,17-15-10-15,10 5-17-14-11h18z" />
          </svg>
        </label>
        <label for="star-2">
          <svg width="255" height="240" viewBox="0 0 51 48">
            <path d="m25,1 6,17h18l-14,11 5,17-15-10-15,10 5-17-14-11h18z" />
          </svg>
        </label>
        <label for="star-3">
          <svg width="255" height="240" viewBox="0 0 51 48">
            <path d="m25,1 6,17h18l-14,11 5,17-15-10-15,10 5-17-14-11h18z" />
          </svg>
        </label>
        <label for="star-4">
          <svg width="255" height="240" viewBox="0 0 51 48">
            <path d="m25,1 6,17h18l-14,11 5,17-15-10-15,10 5-17-14-11h18z" />
          </svg>
        </label>
        <label for="star-5">
          <svg width="255" height="240" viewBox="0 0 51 48">
            <path d="m25,1 6,17h18l-14,11 5,17-15-10-15,10 5-17-14-11h18z" />
          </svg>
        </label>
      </section>
    `;
  }
  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
