# Subscription Plan Card UI Upgrade — Runnable Project

Recreation of the uploaded **“SUBSCRIPTION PLAN CARD UI UPGRADE — HTML | CSS”** video.

## UI shown in the video

### Basic — Clean & Traditional
Three subscription cards:
- **Free:** $0/month — 5 Projects, Basic Support, Community Access.
- **Pro:** $9/month — 50 Projects, Priority Support, Advanced Analytics.
- **Business:** $29/month — Unlimited Projects, Premium Support, Advanced Analytics.
Each has a Select Plan button.

### Premium — Modern & Advanced
Three redesigned cards:
- **Free:** $0/month — Everything you need to get started.
- **Pro:** $12/month — More power for growing creators. Featured card with gradient CTA and Cancel anytime note.
- **Business:** $32/month — Advanced tools for your entire team.
Each card lists the same feature set as its Basic tier. Monthly/Yearly billing toggle is included.

## Working interactions

- Monthly / Yearly toggle updates premium prices and billing label.
- Plan buttons show selected state and a confirmation toast.
- Cards, buttons and layout adapt to mobile screens.

**Yearly display note:** The video shows the Monthly view and a Yearly toggle, but does not show exact annual prices. In this recreation, annual figures are calculated as 12 × the displayed monthly price (no annual discount assumed).

## Readable source code transcribed from the video

### HTML (visible portion)

```html
<section class="pricing-section premium-section">
  <div class="premium-plans">
    <article class="premium-card starter-card">
      <div class="premium-body">
        <h2>Free</h2>
        <div class="premium-price">
          <strong>$0</strong>
          <span>/ month</span>
        </div>
        <p class="premium-description"></p>
        <div class="premium-action">
          <button class="premium-button starter-button"></button>
        </div>
        <div class="premium-features-title"></div>
        <ul class="premium-features"></ul>
      </div>
    </article>
  </div>
</section>
```

### CSS (visible portions)

```css
.premium-card {
  background: linear-gradient(145deg,
    rgba(255,255,255,.98), rgba(249,251,255,.96));
  border: 1px solid #dfe5ee;
  border-radius: 22px;
  box-shadow: 0 16px 38px rgba(43,58,85,.07);
}

.starter-icon {
  color: #079b8d;
  background: linear-gradient(145deg, #e1faf6, #c9f1eb);
}

.premium-price strong {
  font-size: 37px;
  font-weight: 700;
}

.premium-price span {
  color: var(--muted);
  font-size: 14px;
}

.premium-button {
  width: 100%;
  height: 54px;
  font-weight: 700;
  border-radius: 15px;
  font-size: 14px;
  transition: transform .3s ease,
    box-shadow .3s ease, background .3s ease;
}
```

The editor panel only shows a portion of the original markup/styles. The rest of the HTML, CSS and JavaScript is reconstructed to match the visible cards and make the demo interactive.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
subscription-plan-card-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a functional recreation based on the visible screen and readable source snippets, not a byte-for-byte extraction of the creator's full original source project.
