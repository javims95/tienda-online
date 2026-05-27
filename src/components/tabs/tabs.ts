import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import styles from "./tabs.scss";

type TabItem = {
  id: string;
  label: string;
};

@customElement("app-tabs")
export class Tabs extends LitElement {
  @property({ type: Array })
  tabs: TabItem[] = [];

  @state()
  activeTab = "";

  firstUpdated() {
    if (this.tabs.length) {
      this.activeTab = this.tabs[0].id;
    }
  }

  setTab(tab: string) {
    this.activeTab = tab;
  }

  render() {
    return html`
      <section class="tabs-section">
        <div class="tabs-container">
          <!-- NAV -->
          <ul class="tabs-nav">
            ${this.tabs.map(
              (tab) => html`
                <li
                  class="tab ${this.activeTab === tab.id ? "active" : ""}"
                  @click=${() => this.setTab(tab.id)}
                >
                  ${tab.label}
                </li>
              `,
            )}
          </ul>

          <!-- CONTENT -->
          <div class="tabs-content">
            ${this.tabs.map(
              (tab) => html`
                <div
                  class="tab-pane ${this.activeTab === tab.id ? "active" : ""}"
                >
                  <slot name="${tab.id}"></slot>
                </div>
              `,
            )}
          </div>
        </div>
      </section>
    `;
  }

  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
