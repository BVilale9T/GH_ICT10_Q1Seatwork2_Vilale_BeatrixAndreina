from pyscript import display

# 1. String
restaurant_name = "Beatrix's Place"

# 2. String
owner_name = "Beatrix Vilale"

# 3. Integer
year_established = 2025

# 4. Float
popular_item_price = 120.50

# 5. Boolean
has_delivery = True

# 6. List
product_names = ["Burger Meal", "Spaghetti", "Halo-Halo"]

# 7. Dictionary
business_hours = {
    "open": "11:00 AM",
    "close": "10:00 PM"
}

# 8.Dictionary
menu_prices = {
    "Spaghetti Carbonara": 79.99,
    "Garlic Bread": 50.00,
    "Ceasar Salad": 150.00,
    "Iced Tea": 30.00,
    "Sparkling Water": 20.00
}

# 9.List
common_allergens = ["Peanuts", "Seafood", "Dairy"]

# 10. Float
tax_rate = 0.08


# Displaying Items
for x in menu_prices:
    display(x, target="menu_items")
    display(f"₱{menu_prices[x]}", target="menu_prices")

display(restaurant_name, target="place_name")
display(f"Since {year_established}", target="year")
display(f"Owner: {owner_name}", target="owner_name")
display(f"Open: {business_hours["open"]} - {business_hours['close']}", target="time")
