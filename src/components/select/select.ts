import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import styles from "./select.scss";

@customElement("app-select")
export class Select extends LitElement {
  @property({ type: String }) labelText: string;
  @property({ type: Array }) elements: string[] = [];

  render() {
    return html`
      <div class="container-fuild">
        <div class="dropdwon_box">
          <div class="col-md-4">
            <select name="select" id="select-option" class="form-control">
              <option value="">
                ${this.labelText ? this.labelText : "Selecione una opción"}
              </option>
              ${this.elements.map(
                (item) => html` <option value="${item}">${item}</option> `,
              )}
            </select>
          </div>
        </div>
      </div>
    `;
  }
  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
