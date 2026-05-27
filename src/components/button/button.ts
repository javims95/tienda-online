import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import styles from "./button.scss";

@customElement("app-button")
export class Button extends LitElement {
  @property({ type: String }) text: string;
  @property({ type: String }) type: string;

  getClass() {
	switch (this.type) {
		case "cart":
			return "round-black-btn"
				
		default:
			break;
	}
  }

  render() {
    return html` <button class="${this.getClass()}">${this.text}</button> `;
  }
  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
