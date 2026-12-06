# Reusable Components

This site uses JavaScript-based reusable components for the header and footer to make maintenance easier.

## How to Use

### For New Pages

1. Create your HTML file with the basic structure
2. Add the script references in the `<head>` section:

```html
<link rel="stylesheet" href="assets/style.css">
<script src="assets/script.js" defer></script>
<script src="assets/header.js" defer></script>
<script src="assets/footer.js" defer></script>
```

3. In the `<body>`, replace the header and footer with container divs:

```html
<body>
<div id="header-container"></div>
<main>
  <!-- Your page content here -->
</main>
<div id="footer-container"></div>
</body>
```

### For Blog Posts

Use relative paths for the scripts:

```html
<link rel="stylesheet" href="../assets/style.css">
<script src="../assets/script.js" defer></script>
<script src="../assets/header.js" defer></script>
<script src="../assets/footer.js" defer></script>
```

## Components

### Header (`assets/header.js`)

The header component automatically:
- Displays the navigation menu
- Sets the active state (`aria-current="page"`) based on the current URL
- Includes links to: About, Skills, Blog, Beyond Code, Referrals, Contact

### Footer (`assets/footer.js`)

The footer component displays:
- Navigation links: Home, Blog, Beyond Code, Referrals, Contact
- Consistent across all pages

## Modifying Components

To update the header or footer site-wide, edit the corresponding file:

- **Header**: `assets/header.js` - modify the `headerHTML` template
- **Footer**: `assets/footer.js` - modify the `footerHTML` template

Changes will automatically apply to all pages that use these components.

## Benefits

- **Single source of truth**: Update navigation in one place
- **Consistency**: Ensures all pages have the same header/footer
- **Easy maintenance**: Add/remove links without editing every page
- **Active state handling**: Automatically highlights the current page
