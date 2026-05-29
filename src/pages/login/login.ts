import { LitElement, css, html, unsafeCSS } from "lit";
import { customElement } from "lit/decorators.js";
import styles from "./login.scss";

import userPlus from "../../assets/svg/user-plus.svg";
import "../../components/checkbox/checkbox";

@customElement("login-page")
export class LoginPage extends LitElement {
  handleLogin() {
    const email = (
      this.renderRoot.querySelectorAll("app-input")[0] as any
    ).getValue();
    const password = (
		this.renderRoot.querySelectorAll("app-input")[1] as any
    ).getValue();
	const rememberMe = (
	  this.renderRoot.querySelectorAll("app-checkbox")[0] as any
	).isChecked();

    console.log(email);
    console.log(password);
    console.log(rememberMe);
  }

  render() {
    return html`
      <div class="wrap">
        <div class="container">
          <div class="login">
            <div class="container">
              <h1>Log in</h1>
              <app-input
                id="email"
                type="email"
                placeholder="Email"
              ></app-input>
              <app-input
                id="password"
                type="password"
                placeholder="Contraseña"
              ></app-input>
              <div class="d-flex">
                <app-checkbox
                  id="rememberMe"
                  labelText="Recuerdame"
                ></app-checkbox>
                <a href="#">¿Olvidaste tu contraseña?</a>
              </div>
              <button @click="${this.handleLogin}">log in</button>
            </div>
          </div>
          <div class="register">
            <div class="container">
              <img class="user-plus" src="${userPlus}" alt="" />
              <h2>¿Nuevo usuario?</h2>
              <p>
                Introduce tus datos personales y comienza tu aventura con
                nosotros
              </p>
              <a href="/registro"
                ><button>
                  Registro
                  <svg
                    class="circle-arrow-right"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 640"
                  >
                    <path
                      d="M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM361 417C351.6 426.4 336.4 426.4 327.1 417C317.8 407.6 317.7 392.4 327.1 383.1L366.1 344.1L216 344.1C202.7 344.1 192 333.4 192 320.1C192 306.8 202.7 296.1 216 296.1L366.1 296.1L327.1 257.1C317.7 247.7 317.7 232.5 327.1 223.2C336.5 213.9 351.7 213.8 361 223.2L441 303.2C450.4 312.6 450.4 327.8 441 337.1L361 417.1z"
                    />
                  </svg></button
              ></a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
