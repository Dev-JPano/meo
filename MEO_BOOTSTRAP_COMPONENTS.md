# MEO Café — Bootstrap Framework Components Used

This document lists the Bootstrap elements, components, JavaScript plugins, and utility classes used in the current **MEO Café** static website.

## Bootstrap version and files

The project uses **Bootstrap 5.3.8**, which belongs to the Bootstrap 5.3.x series.

| Bootstrap file | Purpose | Loaded in |
|---|---|---|
| `styles/bootstrap.min.css` | Bootstrap layout, components, utilities, responsive breakpoints, and colour modes | `index.html` |
| `scripts/bootstrap.min.js` | Bootstrap interactive components such as Collapse, Carousel, and Modal | `index.html` |

The project also uses Bootstrap's colour-mode attribute:

```html
<html lang="en" data-bs-theme="light">
```

JavaScript changes `data-bs-theme` between `light` and `dark`, while the Auto option follows the device theme.

---

# 1. Bootstrap Components

## 1.1 Navbar

**Used in:** `scripts/script.js` → generated website header

The Navbar provides the main MEO Café header, logo, navigation links, responsive layout, and mobile menu button.

Bootstrap classes used:

```text
navbar
navbar-expand-lg
navbar-brand
navbar-nav
nav-item
nav-link
navbar-toggler
navbar-toggler-icon
navbar-collapse
sticky-top
```

Where each part is used:

| Part | Bootstrap classes | Location |
|---|---|---|
| Main navigation wrapper | `navbar navbar-expand-lg sticky-top` | Header in `script.js` |
| MEO logo and brand name | `navbar-brand` | Left side of the header |
| Navigation list | `navbar-nav` | Home, Menu, About, and Contact links |
| Navigation entries | `nav-item`, `nav-link` | Each navigation link |
| Mobile menu button | `navbar-toggler`, `navbar-toggler-icon` | Header on phones and tablets |
| Collapsible navigation area | `collapse navbar-collapse` | Mobile navigation menu |
| Active page state | `active` | Current section link |

---

## 1.2 Collapse

**Used in:** `scripts/script.js` → mobile navigation

The Collapse component opens and closes the hamburger menu on smaller screens.

Bootstrap data attributes used:

```html
data-bs-toggle="collapse"
data-bs-target="#main-navigation"
```

Bootstrap JavaScript API used:

```javascript
bootstrap.Collapse.getOrCreateInstance(...)
```

The menu is also closed automatically after the user selects a navigation link.

---

## 1.3 Carousel

**Used in:** `scripts/home.js` → Home section image slideshow

The Carousel displays the coffee, pastry, and café-interior slides.

Bootstrap classes used:

```text
carousel
slide
carousel-indicators
carousel-inner
carousel-item
carousel-caption
carousel-control-prev
carousel-control-prev-icon
carousel-control-next
carousel-control-next-icon
```

Bootstrap data attributes used:

```text
data-bs-ride="carousel"
data-bs-interval="5500"
data-bs-touch="true"
data-bs-slide="prev"
data-bs-slide="next"
data-bs-slide-to
data-bs-target
```

Bootstrap JavaScript API used:

```javascript
bootstrap.Carousel.getOrCreateInstance(...)
```

---

## 1.4 Cards

Cards are used throughout the one-page website.

Bootstrap classes used:

```text
card
card-body
```

| Section | Card usage | File |
|---|---|---|
| Home | Three café information cards | `scripts/home.js` |
| Menu | Product cards for drinks, pastries, and meals | `scripts/menu.js` |
| About | Value cards and the MEO promise card | `scripts/about.js` |
| Contact | Owner card, contact form card, and map card | `scripts/contact.js` |

Common card-related utilities include:

```text
h-100
border-0
shadow-sm
overflow-hidden
rounded-4
```

---

## 1.5 Modal

**Used in:** `scripts/menu.js` → View Details

The Modal displays complete product information without leaving the Menu section.

Bootstrap classes used:

```text
modal
fade
modal-dialog
modal-dialog-centered
modal-dialog-scrollable
modal-lg
modal-content
modal-header
modal-title
modal-body
modal-footer
btn-close
```

Bootstrap data attribute used:

```html
data-bs-dismiss="modal"
```

Bootstrap JavaScript API used:

```javascript
bootstrap.Modal.getOrCreateInstance(...).show()
bootstrap.Modal.getInstance(...).hide()
```

The modal contains:

- Product image
- Product name and category
- Price in Philippine Peso
- Description
- Serving size
- Ingredients
- Allergens
- Best-use suggestion
- Availability
- Enquiry and direction buttons

---

## 1.6 Pagination

**Used in:** `scripts/menu.js` → Menu section

Pagination limits the displayed products to six items per page.

Bootstrap classes used:

```text
pagination
page-item
page-link
active
disabled
justify-content-center
flex-wrap
```

The Previous, numbered-page, and Next buttons are generated through JavaScript.

---

## 1.7 Forms

Bootstrap form styling is used in the header, Menu section, and Contact section.

Bootstrap classes used:

```text
form-label
form-control
form-select
form-select-sm
form-text
invalid-feedback
was-validated
```

| Form element | Location | File |
|---|---|---|
| Auto/Light/Dark theme selector | Header | `scripts/script.js` |
| Menu search field | Menu toolbar | `scripts/menu.js` |
| Name input | Contact form | `scripts/contact.js` |
| Email input | Contact form | `scripts/contact.js` |
| Phone input | Contact form | `scripts/contact.js` |
| Subject selector | Contact form | `scripts/contact.js` |
| Message textarea | Contact form | `scripts/contact.js` |
| Validation feedback | Contact form | `scripts/contact.js` |

---

## 1.8 Input Group

**Used in:** `scripts/menu.js` → search control

Bootstrap classes used:

```text
input-group
input-group-text
form-control
```

The search symbol and search input are combined into one Bootstrap input group.

---

## 1.9 Buttons

Buttons are used in all major sections.

Bootstrap classes used:

```text
btn
btn-primary
btn-outline-secondary
btn-link
btn-lg
btn-close
```

| Button type | Where used |
|---|---|
| Primary buttons | Home actions, About actions, Contact form, owner contact, menu enquiry |
| Outline buttons | Navigation actions, category filters, product details, directions |
| Link buttons | Contact form reset and modal direction link |
| Large buttons | Main Home, About, and Contact actions |
| Close button | Menu details modal |

---

## 1.10 Badges

Badges display short labels and café highlights.

Bootstrap classes used:

```text
badge
rounded-pill
text-bg-light
```

| Badge use | Location |
|---|---|
| Home café highlights | Home welcome area |
| Home image label | Hero image |
| Menu product label | Each menu card |
| Philippine Peso notice | Menu heading |
| About image label | About story image |

Additional theme-aware badge utilities include:

```text
bg-body
text-body
text-body-secondary
border
px-3
py-2
```

---

## 1.11 Alerts

Bootstrap Alerts display notices and status messages.

Bootstrap classes used:

```text
alert
alert-warning
alert-info
alert-light
```

| Alert | Location |
|---|---|
| JavaScript-disabled warning | `index.html` |
| No matching menu products | `scripts/menu.js` |
| Contact form information, warning, and success messages | `scripts/contact.js` |

The Contact section also dynamically uses:

```text
alert-success
alert-warning
```

---

## 1.12 Spinners

Bootstrap Spinners are used as loading indicators.

Bootstrap classes used:

```text
spinner-border
spinner-border-sm
```

| Spinner use | Location |
|---|---|
| Initial Home, Menu, About, and Contact placeholders | `index.html` |
| Image loading indicator | `scripts/script.js` |

---

## 1.13 Ratio

Bootstrap Ratio helpers maintain consistent image and map proportions.

Bootstrap classes used:

```text
ratio
ratio-4x3
ratio-16x9
```

| Ratio | Location |
|---|---|
| `ratio-4x3` | Menu product thumbnails and modal image |
| `ratio-16x9` | About promise image |
| `ratio` with custom ratio value | Contact map |

---

## 1.14 Close Button

**Used in:** `scripts/menu.js`

```text
btn-close
```

This is the close control in the Menu View Details modal.

---

## 1.15 Blockquote

**Used in:** `scripts/about.js` → Our Promise card

Bootstrap classes used:

```text
blockquote
```

The quotation also uses heading, spacing, and line-height utilities.

---

# 2. Bootstrap Layout System

## 2.1 Containers

```text
container
```

Used in:

- Header
- Home section
- Menu section
- About section
- Contact section
- Footer
- JavaScript-disabled notice

---

## 2.2 Grid Rows

```text
row
```

Used to organise:

- Home welcome content
- Home cards and section headings
- Menu toolbar, products, and modal content
- About story, facts, values, and journey
- Contact cards, owner details, form, hours, and map

---

## 2.3 Columns

Bootstrap column classes used:

```text
col
col-12
col-5
col-7
col-md
col-md-5
col-md-6
col-md-7
col-md-auto
col-lg-4
col-lg-5
col-lg-6
col-lg-7
col-lg-8
```

Examples:

| Column layout | Location |
|---|---|
| `col-12 col-lg-6` | Home hero and About story |
| `col-12 col-lg-7` / `col-12 col-lg-5` | Section headings, Contact form and hours |
| `col-12 col-md-5` / `col-12 col-md-7` | Menu details modal |
| `col-5` / `col-7` | Menu product detail rows |
| `col-md-auto` | Owner image and contact button |

---

## 2.4 Responsive Row Columns

```text
row-cols-1
row-cols-2
row-cols-sm-2
row-cols-md-3
row-cols-lg-4
row-cols-xl-3
row-cols-xl-4
```

Where used:

| Classes | Location |
|---|---|
| `row-cols-1 row-cols-md-3` | Home information cards and About value cards |
| `row-cols-1 row-cols-sm-2 row-cols-xl-3` | Menu product cards |
| `row-cols-2 row-cols-lg-4` | About fact cards |
| `row-cols-1 row-cols-sm-2 row-cols-xl-4` | Contact information cards |

---

## 2.5 Gutters

```text
g-0
g-3
g-4
g-lg-4
g-lg-5
g-xl-5
```

Used to control spacing between Bootstrap grid rows and columns throughout Home, Menu, About, Contact, and the modal.

---

# 3. Bootstrap Utility Classes

## 3.1 Display Utilities

```text
d-block
d-flex
d-grid
d-inline-flex
d-none
d-sm-block
d-sm-flex
```

Used for:

- Flex and grid layouts
- Mobile-first button stacking
- Hiding carousel descriptions on very small screens
- Inline icons and badges
- Responsive content display

---

## 3.2 Flex Utilities

```text
flex-column
flex-grow-1
flex-shrink-0
flex-sm-row
flex-wrap
```

Used in:

- Full-height page layout
- Product card content
- Contact form actions
- Contact hours
- Owner links
- Pagination
- Header and footer content

---

## 3.3 Alignment and Justification

```text
align-items-center
align-items-end
align-items-sm-center
align-items-start
align-items-stretch
align-self-start
justify-content-between
justify-content-center
justify-content-md-start
```

Used throughout cards, section headings, the navbar, footer, forms, owner card, product cards, and modal.

---

## 3.4 Gap Utilities

```text
gap-1
gap-2
gap-3
gap-sm-3
gap-sm-4
```

Used between navigation controls, buttons, cards, contact links, footer content, and milestone items.

---

## 3.5 Ordering Utilities

```text
order-1
order-2
order-lg-1
order-lg-2
order-lg-3
```

Used in:

- Home hero content and image
- Header navigation, theme selector, and mobile toggle

These utilities change the visual order depending on screen size.

---

## 3.6 Spacing Utilities

### Margin

```text
m-3
m-sm-4
mb-0
mb-1
mb-2
mb-3
mb-4
mb-lg-0
mb-lg-5
me-2
me-lg-3
ms-auto
ms-sm-auto
mt-1
mt-4
mt-auto
mt-lg-5
mx-auto
```

### Padding

```text
p-0
p-2
p-3
p-4
p-md-4
p-sm-4
p-lg-4
p-lg-5
pb-1
pb-4
pb-5
px-0
px-3
px-4
py-2
py-3
py-4
py-5
```

These classes handle spacing across every website section.

> `py-lg-6` also appears in the project, but it is a **custom MEO class**, not a standard Bootstrap class.

---

## 3.7 Typography Utilities

```text
display-4
display-6
h1
h2
h3
h4
h5
lead
small
fw-bold
fw-semibold
lh-base
lh-sm
text-uppercase
text-nowrap
text-start
text-center
text-lg-end
text-md-start
text-md-end
text-sm-end
```

Used for:

- Main headings
- Section titles
- Product titles and prices
- Labels and eyebrow text
- Owner details
- Footer text
- Responsive text alignment

---

## 3.8 Text and Link Colours

```text
text-body
text-body-secondary
text-white
link-body-emphasis
text-decoration-none
```

Used to keep text and links compatible with Bootstrap light and dark themes.

---

## 3.9 Background Utilities

```text
bg-body
bg-body-secondary
bg-body-tertiary
text-bg-light
```

Used in:

- Page sections
- Cards
- Header and footer
- Product image placeholders
- Menu toolbar
- Contact opening-hours panel
- About and Menu images
- Badges

---

## 3.10 Border Utilities

```text
border
border-0
border-bottom
border-top
```

Used around cards, controls, badges, the header, footer, toolbar, owner card, and Contact hours.

---

## 3.11 Rounded Corners

```text
rounded-4
rounded-circle
rounded-pill
```

Used for:

- Cards and image containers
- Owner image
- Icons
- Category filter buttons
- Badges
- Café information values

---

## 3.12 Shadow and Overflow

```text
shadow-sm
overflow-hidden
overflow-x-auto
```

Used for:

- Cards
- Hero image
- Carousel
- Modal
- Horizontally scrollable Menu filters on mobile

---

## 3.13 Position Utilities

```text
position-relative
position-absolute
top-0
bottom-0
start-0
end-0
sticky-top
```

Used for:

- Sticky header
- Hero caption
- Menu product badges
- Image overlays
- About labels
- Milestone layout

---

## 3.14 Sizing Utilities

```text
w-100
h-100
min-vh-100
```

Used for:

- Full-width images
- Equal-height cards
- Full-page layout
- Modal image sizing
- Map and image containers

---

## 3.15 Accessibility and Helper Utilities

```text
visually-hidden
visually-hidden-focusable
stretched-link
```

| Utility | Location |
|---|---|
| `visually-hidden-focusable` | Skip-to-content link in `index.html` |
| `visually-hidden` | Theme label, carousel controls, and hidden section headings |
| `stretched-link` | Home and Contact cards, making the whole card easier to click |

---

## 3.16 Responsive Visibility

```text
d-none
d-sm-block
```

Used in the Home carousel to hide longer slide descriptions on very small screens and show them from the small breakpoint upward.

---

# 4. Bootstrap JavaScript Plugins Used

Only three Bootstrap JavaScript plugins are actively used:

| Plugin | Purpose | File |
|---|---|---|
| `Collapse` | Opens and closes the mobile navigation | `scripts/script.js` |
| `Carousel` | Runs the Home image slideshow | `scripts/home.js` |
| `Modal` | Opens the Menu product details | `scripts/menu.js` |

No Bootstrap Dropdown, Tooltip, Popover, Toast, Offcanvas, Accordion, or Tab component is currently used.

---

# 5. Bootstrap Colour Mode

Bootstrap 5.3 colour mode is used through:

```html
data-bs-theme="light"
data-bs-theme="dark"
```

Used in:

- `index.html` for the initial theme
- `scripts/script.js` for Auto, Light, and Dark selection
- All sections through Bootstrap theme-aware classes such as:
  - `bg-body`
  - `bg-body-secondary`
  - `bg-body-tertiary`
  - `text-body`
  - `text-body-secondary`
  - `border`

The selected mode is saved in `localStorage`.

---

# 6. Main Bootstrap Usage by File

| File | Main Bootstrap features used |
|---|---|
| `index.html` | Containers, section backgrounds, spacing, spinners, alert, accessibility helpers, full-height flex layout |
| `scripts/script.js` | Navbar, Collapse, responsive navigation, form select, sticky positioning, footer layout, spinner |
| `scripts/home.js` | Grid, cards, buttons, badges, responsive ordering, Carousel, image utilities |
| `scripts/menu.js` | Grid, input group, form control, buttons, cards, badges, ratio, alerts, Pagination, Modal |
| `scripts/about.js` | Grid, cards, badges, buttons, ratio, blockquote, responsive layout |
| `scripts/contact.js` | Grid, cards, forms, validation, buttons, alerts, lists, ratio, responsive owner card and map |

---

# 7. Project Features That Are Custom, Not Bootstrap Components

The following features use custom JavaScript or CSS, although they are designed to work with Bootstrap:

- Time-based greeting
- Active navigation tracking while scrolling
- Online and offline footer indicator
- Custom scrollbar
- Image loading shimmer and fallback message
- Menu filtering and searching logic
- Six-item Menu pagination logic
- Philippine Peso formatting
- Contact form `mailto:` preparation
- Copy-to-clipboard function
- Custom MEO colour palette
- `py-lg-6` spacing class
- MEO-specific classes beginning with `home-`, `menu-`, `about-`, `contact-`, `meo-`, and `network-`

Bootstrap remains responsible for the main responsive layout, standard visual components, colour modes, and interactive Collapse, Carousel, and Modal behaviours.
