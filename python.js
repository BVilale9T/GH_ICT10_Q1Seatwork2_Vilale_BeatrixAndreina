menu = [
    {"item": "Spaghetti Carbonara", "price": "₱79.99"},
    {"item": "Garlic Bread", "price": "₱50.00"},
    {"item": "Caesar Salad", "price": "₱150.00"},
    {"item": "Iced Tea", "price": "₱30.00"},
    {"item": "Sparkling Water", "price": "₱20.00"},
]

html = """<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
    <title>Beatrix's Place</title>
</head>
<body class="container mt-4">

    <header class="mb-4">
        <h1>BEATRIX'S PLACE</h1>
        <p>Owner: Beatrix Vilale</p>
        <p>Since 2025</p>
    </header>

    <div class="row">
        <div class="col-3">
            <strong>Item</strong>
            <ul class="list-unstyled">
"""

# Add menu items
for m in menu:
    html += f"                <li>{m['item']}</li>\n"

html += """            </ul>
        </div>
        <div class="col-1 text-end">
            <strong>Price</strong>
            <ul class="list-unstyled">
"""

# Add menu prices
for m in menu:
    html += f"                <li>{m['price']}</li>\n"

html += """            </ul>
        </div>
    </div>

</body>
</html>
"""

# Save to index.html
with open("index.html", "w", encoding="utf-8") as f:
    f.write(html)

print("✅ index.html generated successfully!")