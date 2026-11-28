
# Sole District

**Own Every Step.**

Sole District is a modern footwear business website created to showcase and sell footwear across different styles and price ranges, from affordable everyday shoes to premium and luxury-inspired designs.

The website provides a responsive shopping experience with product discovery, filtering, a shopping cart and WhatsApp-based order enquiries.

---

## Project Information

**Project name:** Sole District  
**Repository:** `sole-district`  
**Project type:** Footwear e-commerce frontend  
**Currency:** Nigerian Naira (₦)

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts
- Unsplash image hosting
- Browser localStorage
- WhatsApp click-to-chat

## Project Structure

```text
sole-district/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Features

### Shopping experience

- Responsive product catalogue
- Product categories
- Product search
- Product sorting
- Price filtering
- Shoe-size filtering
- Colour filtering
- Product detail windows
- Product descriptions
- Product prices
- Available sizes and colours

### Shopping cart

- Add products to cart
- Increase and decrease quantities
- Remove products
- Automatic subtotal calculation
- Cart persistence using localStorage
- WhatsApp-based checkout enquiry

### Customer enquiries

- WhatsApp product enquiries
- General WhatsApp contact
- Product information included in enquiry messages
- Cart contents included in order enquiries

### Design

- Premium editorial-style layout
- Dark and light section contrast
- Responsive navigation
- Mobile-friendly product grid
- Product photography
- Responsive shopping cart and product windows

---

## Installation

1. Create a GitHub repository named `sole-district`.
2. Create the four files in the repository root.
3. Paste the corresponding code into each file.
4. Save and commit your changes.
5. Open `index.html` in a browser to preview the website.

## Important Business Configuration

Before publishing, open `script.js`.

Find:

```javascript
const BUSINESS = {
    name: "Sole District",
    whatsappNumber: "2340000000000",
    currency: "NGN",
    storageKey: "sole_district_cart_v1"
};
```

Replace the sample WhatsApp number with the business's official number.

Use the international format without the plus sign, spaces or leading local zero.

For example, a Nigerian number should begin with `234`.

---

## Managing Products

Products are stored in the `products` array inside `script.js`.

Each product has:

- Unique product ID
- Product name
- Category
- Selling price
- Optional previous price
- Product badge
- Description
- Image URL
- Available colours
- Available sizes
- Featured status
- Price tier

To add a product, create another product object with a unique ID.

To update a product, edit its existing object.

To remove a product, remove its object from the array.

### Supported categories

- Sneakers
- Heels
- Formal
- Casual
- Sandals

### Supported colour filters

- Black
- White
- Brown
- Red
- Beige
- Blue

### Product price tiers

- Everyday
- Premium

---

## WhatsApp Ordering

The checkout feature prepares a message containing:

- Product names
- Selected sizes
- Selected colours
- Quantities
- Individual prices
- Estimated subtotal

The customer is then directed to WhatsApp to confirm availability and discuss delivery and payment.

**Important:** This is an enquiry-based checkout, not an automated payment system. The business must confirm the order and payment arrangements.

---

## GitHub Pages Deployment

1. Create the repository `sole-district`.
2. Upload all four files.
3. Open the repository's Settings.
4. Select Pages.
5. Under Build and deployment, choose Deploy from a branch.
6. Select the `main` branch.
7. Select `/ (root)`.
8. Save.

After GitHub finishes deployment, the website should be available at:

`https://YOUR-GITHUB-USERNAME.github.io/sole-district/`

---

## Important Limitations

This project is a static frontend.

It currently does not include:

- A server-side product database
- Administrator product management
- Automatic inventory management
- Online card payments
- Customer accounts
- Server-side order storage
- Automatic delivery calculations
- Automated order confirmation

The cart is saved in the visitor's browser. It does not synchronise between devices.

For a larger commercial operation, a backend, secure payment integration and order-management system can be added later.

---

## Branding

**Brand:** Sole District

**Slogan:** Own Every Step.

**Brand description:**

Step into your individuality with footwear designed to make every entrance unforgettable. Find your style. Own your moment.

**Visual identity:**

- Deep plum-black
- Warm cream
- Muted gold
- Editorial typography
- Fashion-led product photography

---

Created for Sole District.
