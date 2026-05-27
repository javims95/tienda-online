import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import styles from "./input.scss";

@customElement("app-input")
export class Input extends LitElement {
  @property({ type: String }) id: string;
  @property({ type: String }) type = "text";
  @property({ type: String }) placeholder = "";
  @property({ type: String }) errorMessage = "Completa este campo";

  @state() invalid = false;
  @state() touched = false;

  validate() {
    const input = this.shadowRoot?.querySelector("input");

    if (!input) return false;

    const value = input.value.trim();

    // vacío
    if (!value) {
      this.invalid = true;

      this.errorMessage = "Completa este campo";

      return false;
    }

    // email
    if (this.type === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(value)) {
        this.invalid = true;

        this.errorMessage = "Email inválido";

        return false;
      }
    }

    // teléfono
    if (this.type === "tel") {
      const phoneRegex = /^[0-9+\s()-]{6,20}$/;

      if (!phoneRegex.test(value)) {
        this.invalid = true;

        this.errorMessage = "Teléfono inválido";

        return false;
      }
    }

    this.invalid = false;

    return true;
  }

  handleBlur(e: Event) {
    this.touched = true;
    this.validate();
  }

  getValue() {
    const input = this.shadowRoot?.querySelector("input");

    return input?.value ?? "";
  }

  render() {
    return html`
      <div class="input-wrapper">
        <input
          id=${this.id}
          type=${this.type}
          placeholder=${this.placeholder}
          class=${this.invalid ? "invalid" : ""}
          @blur=${this.handleBlur}
        />

        ${this.invalid && this.touched
          ? html`
              <p class="error">
                <span class="icon">⚠</span>

                ${this.errorMessage}
              </p>
            `
          : ""}
      </div>
    `;
  }

  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
