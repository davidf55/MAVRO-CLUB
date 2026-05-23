# SC Mavro Club - Website

## Project Structure

```
MARVO/
├── index.html                  ← Main homepage
├── assets/
│   ├── css/                    ← All stylesheets
│   │   ├── style.css           ← Global styles
│   │   ├── events.css
│   │   ├── store.css
│   │   ├── login.css
│   │   ├── admin.css
│   │   ├── admin-index.css
│   │   ├── members.css
│   │   ├── subscriptions.css
│   │   ├── teams.css
│   │   ├── expenses.css
│   │   ├── reports.css
│   │   ├── checkout.css
│   │   ├── payment.css
│   │   ├── payment-details.css
│   │   ├── electronic-payment.css
│   │   ├── add-event.css
│   │   ├── view-event.css
│   │   └── success.css
│   ├── js/                     ← All JavaScript files
│   │   ├── script.js           ← Main/homepage JS
│   │   ├── mobile-menu.js
│   │   ├── events.js
│   │   ├── store.js
│   │   ├── login.js
│   │   ├── admin.js
│   │   ├── admin-tabs.js
│   │   ├── admin-index.js
│   │   ├── members.js
│   │   ├── subscriptions.js
│   │   ├── teams.js
│   │   ├── expenses.js
│   │   ├── reports.js
│   │   ├── checkout.js
│   │   ├── payment.js
│   │   ├── payment-details.js
│   │   ├── electronic-payment.js
│   │   ├── add-event.js
│   │   ├── view-events.js
│   │   └── success.js
│   ├── images/
│   │   ├── logos/
│   │   │   ├── mavro-logo.png
│   │   │   └── ravio-logo.png
│   │   ├── directors/
│   │   │   ├── director-marslino.jpg
│   │   │   ├── director-remon.jpg
│   │   │   ├── director-mario.jpg
│   │   │   ├── director-david.jpg
│   │   │   └── director-beshoy.jpg
│   │   ├── products/
│   │   │   ├── tshirt-01.jpg → tshirt-11.jpg
│   │   │   └── ticket-holo.png
│   │   ├── events/
│   │   │   └── event-01.jpg → event-14.jpg
│   │   └── misc/
│   │       └── misc-01.jpg → misc-04.jpg
│   └── icons/
│       ├── facebook.png
│       ├── instagram.png
│       └── search.png
└── pages/
    ├── events.html
    ├── store.html
    ├── login.html
    ├── admin.html
    ├── admin-index.html
    ├── members.html
    ├── subscriptions.html
    ├── teams.html
    ├── expenses.html
    ├── reports.html
    ├── checkout.html
    ├── payment.html
    ├── payment-details.html
    ├── electronic-payment.html
    ├── view-events.html
    ├── custom-tshirt.html
    └── success.html
```

## Path Rules
- From `index.html` → assets: `assets/css/...`, `assets/js/...`, `assets/images/...`
- From `pages/*.html` → assets: `../assets/css/...`, `../assets/js/...`, `../assets/images/...`
- From `pages/*.html` → home: `../index.html`
- From `pages/*.html` → other pages: `other-page.html` (same folder)
