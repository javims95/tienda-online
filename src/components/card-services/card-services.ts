import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement } from "lit/decorators.js";
import styles from "./card-services.scss";

import gear from "../../assets/svg/gear.svg"

@customElement("app-card-services")
export class Servicios extends LitElement {
  render() {
    return html`
      <!-- ADVERTISERS SERVICE CARD -->
      <section id="advertisers" class="advertisers-service-sec pt-5 pb-5">
        <div class="container">
          <div class="row">
            <div class="section-header text-center">
              <h2 class="fw-bold fs-1">
                Nuestros
                <span class="b-class-secondary">Servicios </span>destacados
              </h2>
              <p class="sec-icon"><img class="gear" src="${gear}" alt=""></p>
            </div>
          </div>
          <div
            class="content-card"
          >
            <div class="col">
              <div class="service-card">
                <div class="icon-wrapper">
                  <i class="fa-solid fa-chart-line"></i>
                </div>
                <h3>Tracking Lead</h3>
                <p>
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Quisquam consequatur necessitatibus eaque.
                </p>
              </div>
            </div>
            <div class="col">
              <div class="service-card">
                <div class="icon-wrapper">
                  <i class="fa-solid fa-arrows-down-to-people"></i>
                </div>
                <h3>Advanced Targeting solution</h3>
                <p>
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Quisquam consequatur necessitatibus eaque.
                </p>
              </div>
            </div>
            <div class="col">
              <div class="service-card">
                <div class="icon-wrapper">
                  <i class="fa-solid fa-globe"></i>
                </div>
                <h3>Global Reach & Quality Traffic</h3>
                <p>
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Quisquam consequatur necessitatibus eaque.
                </p>
              </div>
            </div>
            <div class="col">
              <div class="service-card">
                <div class="icon-wrapper">
                  <i class="fa-solid fa-money-check-dollar"></i>
                </div>
                <h3>Flexible pricing models</h3>
                <p>
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Quisquam consequatur necessitatibus eaque.
                </p>
              </div>
            </div>
            <div class="col">
              <div class="service-card">
                <div class="icon-wrapper">
                  <i class="fa-regular fa-circle-check"></i>
                </div>
                <h3>Advanced optimization technologies & methodologies</h3>
                <p>
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Quisquam consequatur necessitatibus eaque.
                </p>
              </div>
            </div>
            <div class="col">
              <div class="service-card">
                <div class="icon-wrapper">
                  <i class="fa-solid fa-people-group"></i>
                </div>
                <h3>Dedicated account management team</h3>
                <p>
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Quisquam consequatur necessitatibus eaque.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <!-- ADVERTISERS SERVICE CARD ENDED -->
    `;
  }
  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
