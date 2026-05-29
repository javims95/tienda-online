import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import styles from "./checkbox.scss";

@customElement("app-checkbox")
export class Checkbox extends LitElement {
  @property({ type: String }) id: string;
  @property({ type: String }) labelText: string;

  isChecked() {
    const checkbox = this.shadowRoot?.querySelector(
      'input[type="checkbox"]',
    ) as HTMLInputElement;

    return checkbox?.checked ?? false;
  }

  render() {
    return html`
      <input type="checkbox" id="${this.id}" />
      <label for="${this.id}">${this.labelText}</label>
    `;
  }
  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
