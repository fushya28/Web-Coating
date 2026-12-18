# PT. Chugoku Paints Indonesia

The industrial and marine coatings catalogue uses Bootstrap 5 and Node.js.

## Run locally
Install Node.js with npm. From the repository root, run:

    npm ci
    npm start

Open http://127.0.0.1:3001. Set PORT to use another port.

## Customize
Edit STORE_SETTINGS and PRODUCT_GROUPS in app.js. Use digits only for WHATSAPP_NUMBER.
Place photos in images/ and set a product image to a path such as images/product.jpg.
An empty image field uses DEFAULT_PRODUCT_IMAGE.

Edit index.html for sections and slideshow photos, and style.css for layout and motion.

## Static deployment
Publish the repository root with no build command. Include index.html, app.js,
style.css, images/ and vendor/. The Bootstrap utilities CSS and license are
copied from the installed bootstrap package. Refresh both when upgrading it.
