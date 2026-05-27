import { LitElement, html, css, unsafeCSS } from "lit";
import { customElement } from "lit/decorators.js";
import styles from "./nav.scss";

@customElement("app-nav")
export class Nav extends LitElement {
  render() {
    return html`
      <!-- ───────────────────── Flash Sale Command Center demo ───────────────────── -->
      <nav class="mm-dea" aria-label="Flash Sale Command Center menu">
        <!-- Promo ticker -->
        <div class="ticker-wrap" aria-hidden="true">
          <div class="ticker-content">
            <span class="ticker-item"
              >&#9889; Flash Sale &mdash; Up to 70% Off
              <span class="t-sep">&middot;</span> Ends in 04:22:08</span
            >
            <span class="ticker-item"
              >CODE: SUMMER30 &mdash; Extra 30% off clearance
              <span class="t-sep">&middot;</span> Today only</span
            >
            <span class="ticker-item"
              >BOGO on all sneakers <span class="t-sep">&middot;</span> Buy 1
              Get 1 50% Off</span
            >
            <span class="ticker-item"
              >Free returns &middot; No minimum
              <span class="t-sep">&middot;</span> 28-day window</span
            >
            <span class="ticker-item"
              >&#9889; Flash Sale &mdash; Up to 70% Off
              <span class="t-sep">&middot;</span> Ends in 04:22:08</span
            >
            <span class="ticker-item"
              >CODE: SUMMER30 &mdash; Extra 30% off clearance
              <span class="t-sep">&middot;</span> Today only</span
            >
            <span class="ticker-item"
              >BOGO on all sneakers <span class="t-sep">&middot;</span> Buy 1
              Get 1 50% Off</span
            >
            <span class="ticker-item"
              >Free returns &middot; No minimum
              <span class="t-sep">&middot;</span> 28-day window</span
            >
          </div>
        </div>
        <div class="nav-container">
          <ul class="nav-bar" role="menubar">
            <!-- WOMEN -->
            <li class="nav-item" role="none">
              <button
                type="button"
                class="nav-trigger"
                role="menuitem"
                aria-haspopup="true"
                aria-expanded="false"
              >
                Women <span class="chevron" aria-hidden="true">&#9662;</span>
              </button>
              <div class="mega mega-regular" role="menu">
                <div class="reg-col">
                  <div class="reg-col-title">Clothing</div>
                  <ul class="reg-links">
                    <li>
                      <a href="#" role="menuitem"
                        >Dresses <span class="badge badge-new">New</span></a
                      >
                    </li>
                    <li><a href="#" role="menuitem">Tops &amp; T-Shirts</a></li>
                    <li>
                      <a href="#" role="menuitem"
                        >Jeans <span class="badge badge-sale">Sale</span></a
                      >
                    </li>
                    <li><a href="#" role="menuitem">Knitwear</a></li>
                    <li><a href="#" role="menuitem">Coats &amp; Jackets</a></li>
                    <li><a href="#" role="menuitem">Trousers</a></li>
                  </ul>
                </div>
                <div class="reg-col">
                  <div class="reg-col-title">Shoes</div>
                  <ul class="reg-links">
                    <li><a href="#" role="menuitem">Trainers</a></li>
                    <li>
                      <a href="#" role="menuitem"
                        >Heels <span class="badge badge-sale">Sale</span></a
                      >
                    </li>
                    <li><a href="#" role="menuitem">Boots</a></li>
                    <li>
                      <a href="#" role="menuitem"
                        >Sandals <span class="badge badge-new">New</span></a
                      >
                    </li>
                    <li><a href="#" role="menuitem">Loafers</a></li>
                  </ul>
                </div>
                <div class="reg-col">
                  <div class="reg-col-title">Accessories</div>
                  <ul class="reg-links">
                    <li><a href="#" role="menuitem">Bags</a></li>
                    <li><a href="#" role="menuitem">Sunglasses</a></li>
                    <li><a href="#" role="menuitem">Jewellery</a></li>
                    <li><a href="#" role="menuitem">Scarves</a></li>
                    <li><a href="#" role="menuitem">Belts</a></li>
                  </ul>
                </div>
                <div class="mega-footer">
                  <div class="f-links">
                    <a href="#">New In</a>
                    <a href="#">Bestsellers</a>
                    <a href="#" class="hot">&#128293; Women's Sale</a>
                  </div>
                  <div class="f-right"><a href="#">All Women</a></div>
                </div>
              </div>
            </li>

            <!-- MEN -->
            <li class="nav-item" role="none">
              <button
                type="button"
                class="nav-trigger"
                role="menuitem"
                aria-haspopup="true"
                aria-expanded="false"
              >
                Men <span class="chevron" aria-hidden="true">&#9662;</span>
              </button>
              <div class="mega mega-regular" role="menu">
                <div class="reg-col">
                  <div class="reg-col-title">Clothing</div>
                  <ul class="reg-links">
                    <li>
                      <a href="#" role="menuitem"
                        >T-Shirts <span class="badge badge-new">New</span></a
                      >
                    </li>
                    <li>
                      <a href="#" role="menuitem">Hoodies &amp; Sweatshirts</a>
                    </li>
                    <li><a href="#" role="menuitem">Jeans</a></li>
                    <li>
                      <a href="#" role="menuitem"
                        >Shorts <span class="badge badge-sale">Sale</span></a
                      >
                    </li>
                    <li><a href="#" role="menuitem">Shirts</a></li>
                    <li><a href="#" role="menuitem">Outerwear</a></li>
                  </ul>
                </div>
                <div class="reg-col">
                  <div class="reg-col-title">Footwear</div>
                  <ul class="reg-links">
                    <li><a href="#" role="menuitem">Trainers</a></li>
                    <li><a href="#" role="menuitem">Boots</a></li>
                    <li>
                      <a href="#" role="menuitem">Slides &amp; Sandals</a>
                    </li>
                    <li><a href="#" role="menuitem">Smart Shoes</a></li>
                  </ul>
                </div>
                <div class="reg-col">
                  <div class="reg-col-title">Accessories</div>
                  <ul class="reg-links">
                    <li><a href="#" role="menuitem">Hats &amp; Caps</a></li>
                    <li>
                      <a href="#" role="menuitem">Bags &amp; Backpacks</a>
                    </li>
                    <li><a href="#" role="menuitem">Watches</a></li>
                    <li><a href="#" role="menuitem">Sunglasses</a></li>
                  </ul>
                </div>
                <div class="mega-footer">
                  <div class="f-links">
                    <a href="#">New In</a>
                    <a href="#">Top Rated</a>
                    <a href="#" class="hot">&#128293; Men's Sale</a>
                  </div>
                  <div class="f-right"><a href="#">All Men</a></div>
                </div>
              </div>
            </li>

            <!-- DEALS -->
            <li class="nav-item deals-item" role="none">
              <button
                type="button"
                class="nav-trigger"
                role="menuitem"
                aria-haspopup="true"
                aria-expanded="false"
              >
                <span class="live-dot" aria-hidden="true"></span>
                Deals &amp; Sales
                <span class="chevron" aria-hidden="true">&#9662;</span>
              </button>
              <div class="mega mega-deals" role="menu">
                <!-- Hero -->
                <div class="deals-hero">
                  <div class="deals-hero-label">
                    <span class="live-badge">LIVE</span>
                    Active Now
                  </div>
                  <div class="deals-hero-title">Summer<br />Sale</div>
                  <div class="deals-hero-sub">Ends in</div>

                  <div class="countdown" aria-hidden="true">
                    <div class="cd-unit">
                      <div class="cd-num" data-mm-dea-cd="h">04</div>
                      <div class="cd-label">Hrs</div>
                    </div>
                    <div class="cd-sep">:</div>
                    <div class="cd-unit">
                      <div class="cd-num" data-mm-dea-cd="m">22</div>
                      <div class="cd-label">Min</div>
                    </div>
                    <div class="cd-sep">:</div>
                    <div class="cd-unit">
                      <div class="cd-num" data-mm-dea-cd="s">08</div>
                      <div class="cd-label">Sec</div>
                    </div>
                  </div>

                  <div class="savings-pills">
                    <a href="#" class="savings-pill">
                      <span class="sp-label">Clearance</span>
                      <span class="sp-pct">Up to 70% Off</span>
                    </a>
                    <a href="#" class="savings-pill">
                      <span class="sp-label">Outlet</span>
                      <span class="sp-pct">From $5</span>
                    </a>
                    <a href="#" class="savings-pill">
                      <span class="sp-label">Last Sizes</span>
                      <span class="sp-pct">Extra 20% Off</span>
                    </a>
                  </div>
                </div>

                <!-- Clearance -->
                <div class="deal-col">
                  <div class="deal-col-header">
                    <span class="deal-col-title">Clearance</span>
                    <span class="deal-col-type type-clearance">Permanent</span>
                  </div>
                  <ul class="deal-links">
                    <li>
                      <a href="#" role="menuitem"
                        ><span class="d-name">Women's Clothing</span
                        ><span class="d-off">&minus;60%</span></a
                      >
                    </li>
                    <li>
                      <a href="#" role="menuitem"
                        ><span class="d-name">Men's Shoes</span
                        ><span class="d-off">&minus;55%</span></a
                      >
                    </li>
                    <li>
                      <a href="#" role="menuitem"
                        ><span class="d-name">Kids' Outerwear</span
                        ><span class="d-off">&minus;70%</span></a
                      >
                    </li>
                    <li>
                      <a href="#" role="menuitem"
                        ><span class="d-name">Bags &amp; Luggage</span
                        ><span class="d-off">&minus;45%</span></a
                      >
                    </li>
                    <li>
                      <a href="#" role="menuitem"
                        ><span class="d-name">Home &amp; Living</span
                        ><span class="d-off">&minus;50%</span></a
                      >
                    </li>
                    <li>
                      <a href="#" role="menuitem"
                        ><span class="d-name">Last Chance Items</span
                        ><span class="d-off">&minus;80%</span></a
                      >
                    </li>
                  </ul>
                </div>

                <!-- Promo codes -->
                <div class="deal-col">
                  <div class="deal-col-header">
                    <span class="deal-col-title">Promo Codes</span>
                    <span class="deal-col-type type-promo">Today</span>
                  </div>
                  <ul class="deal-links">
                    <li>
                      <a href="#" role="menuitem"
                        ><span class="d-name">Any Order</span
                        ><span class="d-off gold">CODE: SAVE10</span></a
                      >
                    </li>
                    <li>
                      <a href="#" role="menuitem"
                        ><span class="d-name">Orders $50+</span
                        ><span class="d-off gold">CODE: TWENTY</span></a
                      >
                    </li>
                    <li>
                      <a href="#" role="menuitem"
                        ><span class="d-name">Clearance Items</span
                        ><span class="d-off gold">CODE: SUMMER30</span></a
                      >
                    </li>
                  </ul>
                  <div class="promo-block">
                    <div class="pb-label">Best Code Today</div>
                    <div class="pb-code">
                      <div class="code">SUMMER30</div>
                      <button type="button" class="copy-btn" data-mm-dea-copy>
                        Copy
                      </button>
                    </div>
                  </div>
                  <ul class="deal-links" style="margin-top:12px;">
                    <li>
                      <a href="#" role="menuitem"
                        ><span class="d-name">Student Discount</span
                        ><span class="d-off gold">&minus;15%</span></a
                      >
                    </li>
                    <li>
                      <a href="#" role="menuitem"
                        ><span class="d-name">BOGO Footwear</span
                        ><span class="d-off gold">Buy 1 Get 1</span></a
                      >
                    </li>
                  </ul>
                </div>

                <!-- Flash sales -->
                <div class="deal-col">
                  <div class="deal-col-header">
                    <span class="deal-col-title">&#9889; Flash Sales</span>
                    <span class="deal-col-type type-flash">Live Now</span>
                  </div>
                  <div class="flash-item">
                    <div class="fi-info">
                      <div class="fi-name">Nike Air Max 270</div>
                      <div class="fi-stock">Only 14 left</div>
                    </div>
                    <div class="fi-pct">&minus;40%</div>
                  </div>
                  <div class="flash-item">
                    <div class="fi-info">
                      <div class="fi-name">Levi's 501 Jeans</div>
                      <div class="fi-stock">Only 8 left</div>
                    </div>
                    <div class="fi-pct">&minus;35%</div>
                  </div>
                  <div class="flash-item">
                    <div class="fi-info">
                      <div class="fi-name">North Face Puffer</div>
                      <div class="fi-stock">22 remaining</div>
                    </div>
                    <div class="fi-pct">&minus;50%</div>
                  </div>
                  <div class="flash-item">
                    <div class="fi-info">
                      <div class="fi-name">Ray-Ban Wayfarers</div>
                      <div class="fi-stock">Only 5 left</div>
                    </div>
                    <div class="fi-pct">&minus;30%</div>
                  </div>
                  <div class="flash-item">
                    <div class="fi-info">
                      <div class="fi-name">
                        Fj&auml;llr&auml;ven K&aring;nken
                      </div>
                      <div class="fi-stock">18 remaining</div>
                    </div>
                    <div class="fi-pct">&minus;25%</div>
                  </div>
                </div>

                <div class="mega-footer">
                  <div class="f-links">
                    <a href="#" class="hot">&#128293; All Clearance</a>
                    <a href="#">Outlet Store</a>
                    <a href="#">Price Drop Tracker</a>
                    <a href="#">Wishlist Sale Alerts</a>
                  </div>
                  <div class="f-right">
                    <a href="#" class="hot-cta">All Deals &amp; Sales</a>
                  </div>
                </div>
              </div>
            </li>

            <!-- Plain triggers -->
            <li class="nav-item" role="none">
              <button
                type="button"
                class="nav-trigger"
                role="menuitem"
                aria-haspopup="true"
                aria-expanded="false"
              >
                New In <span class="chevron" aria-hidden="true">&#9662;</span>
              </button>
            </li>
            <li class="nav-item" role="none">
              <button
                type="button"
                class="nav-trigger"
                role="menuitem"
                aria-haspopup="true"
                aria-expanded="false"
              >
                Brands <span class="chevron" aria-hidden="true">&#9662;</span>
              </button>
            </li>
          </ul>
          <ul class="nav-bar" role="menubar">
            <li class="nav-item" role="none">
              <button
                type="button"
                class="nav-trigger"
                role="menuitem"
                aria-haspopup="true"
                aria-expanded="false"
              >
                Login
              </button>
            </li>
            <li class="nav-item" role="none">
              <button
                type="button"
                class="nav-trigger"
                role="menuitem"
                aria-haspopup="true"
                aria-expanded="false"
              >
                Registro
              </button>
            </li>
          </ul>
        </div>
      </nav>
    `;
  }

  static styles = css`
    ${unsafeCSS(styles)}
  `;
}
