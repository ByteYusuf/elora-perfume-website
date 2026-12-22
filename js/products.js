const NAIRA_RATE = 1550; // $1 = ₦1,550 (update anytime)

function formatPrice(usdAmount) {
    const naira = Math.round(usdAmount * NAIRA_RATE).toLocaleString("en-NG");
    return `$${usdAmount} <span class="text-muted-elora small fw-normal">(₦${naira})</span>`;
}

const PRODUCTS = [
    // =========================================================================
    // 1–10: YOUR ORIGINAL 10 SIGNATURE PERFUMES
    // =========================================================================
    {
        id: "el-01",
        name: "Noir Velours Extrait",
        brand: "ÉLORA Privé",
        price: 185,
        category: "Luxury Collections",
        gender: "Unisex",
        size: "100ml",
        availability: "In Stock",
        notes: "Bergamot, Saffron, Aged Oud, Smoked Vanilla",
        description: "An opulent evening extrait crafted around rare aged oud and warm Madagascar vanilla.",
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: "el-02",
        name: "Lumière D'Or",
        brand: "ÉLORA Maison",
        price: 145,
        category: "Women's Fragrances",
        gender: "Women",
        size: "75ml",
        availability: "In Stock",
        notes: "White Peach, Jasmine Sambac, Cashmere Musk",
        description: "Radiant florals draped in silky cashmere musk and sunlit nectar.",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: "el-03",
        name: "Obsidian Cedar",
        brand: "ÉLORA Homme",
        price: 130,
        category: "Men's Fragrances",
        gender: "Men",
        size: "100ml",
        availability: "In Stock",
        notes: "Black Pepper, Atlas Cedar, Vetiver, Leather",
        description: "Sharp, magnetic woods balanced with cracked pepper and supple leather.",
        image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: "el-04",
        name: "Santal Imperial",
        brand: "ÉLORA Privé",
        price: 165,
        category: "Unisex Fragrances",
        gender: "Unisex",
        size: "100ml",
        availability: "In Stock",
        notes: "Cardamom, Mysore Sandalwood, Iris, Amber",
        description: "Creamy sandalwood illuminated by crisp green cardamom and powdery iris.",
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: "el-05",
        name: "Rose De Minuit",
        brand: "ÉLORA Maison",
        price: 155,
        category: "Women's Fragrances",
        gender: "Women",
        size: "100ml",
        availability: "In Stock",
        notes: "Damask Rose, Pink Pepper, Patchouli, Amber",
        description: "A hypnotic nocturnal rose steeped in dark patchouli and spiced petals.",
        image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: "el-06",
        name: "Côte D'Azur Breeze",
        brand: "ÉLORA Atelier",
        price: 115,
        category: "Fresh and Citrus",
        gender: "Unisex",
        size: "75ml",
        availability: "In Stock",
        notes: "Sicilian Lemon, Neroli, Sea Salt, White Cedar",
        description: "Crisp Mediterranean citrus carried on a cool coastal mineral breeze.",
        image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: "el-07",
        name: "Amber Oud Royale",
        brand: "ÉLORA Privé",
        price: 210,
        category: "Woody and Oriental",
        gender: "Unisex",
        size: "100ml",
        availability: "In Stock",
        notes: "Labdanum, Agarwood, Cinnamon, Golden Amber",
        description: "Deep resinous amber intertwined with smoky oud and warm spices.",
        image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: "el-08",
        name: "Vetiver Nocturne",
        brand: "ÉLORA Homme",
        price: 140,
        category: "Men's Fragrances",
        gender: "Men",
        size: "100ml",
        availability: "In Stock",
        notes: "Grapefruit, Haitian Vetiver, Oakmoss, Incense",
        description: "Earthy vetiver lifted by bitter citrus and a dry smoky incense trail.",
        image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: "el-09",
        name: "Fleur De Vanille",
        brand: "ÉLORA Maison",
        price: 150,
        category: "Women's Fragrances",
        gender: "Women",
        size: "75ml",
        availability: "In Stock",
        notes: "Orange Blossom, Tonka Bean, Bourbon Vanilla",
        description: "Luminous white petals resting on a velvety base of roasted tonka and vanilla.",
        image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: "el-10",
        name: "Dior Sauvage Elixir",
        brand: "Dior",
        price: 185,
        category: "Men's Fragrances",
        gender: "Men",
        size: "100ml",
        availability: "In Stock",
        notes: "Cinnamon, Nutmeg, Cardamom, Sandalwood",
        description: "Intense spicy-woody luxury scent crafted for commanding presence.",
        image: "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dw0a9edc36/Y0996460/Y0996460_C099600755_E01_RHC.jpg?sw=800"
    },

    {
        id: "el-11",
        name: "Creed Aventus",
        brand: "Creed",
        price: 320,
        category: "Men's Fragrances",
        gender: "Men",
        size: "100ml",
        availability: "In Stock",
        notes: "Pineapple, Birch, Musk, Oakmoss",
        description: "Iconic fruity-smoky masterpiece built for lasting sillage.",
        image: "https://hrd-live.cdn.scayle.cloud/images/a98ab852f2bb5d81fc9d0819c12bb438.jpg?quality=75"
    },
    {
        id: "el-12",
        name: "Acqua di Giò Profondo",
        brand: "Giorgio Armani",
        price: 140,
        category: "Men's Fragrances",
        gender: "Men",
        size: "100ml",
        availability: "In Stock",
        notes: "Sea Notes, Green Mandarin, Cypress, Musk",
        description: "Deep aquatic freshness with mineral masculinity.",
        image: "https://static.thcdn.com/productimg/original/15383806-8645318189755248.jpg"
    },
    {
        id: "el-13",
        name: "Y Eau de Parfum",
        brand: "Yves Saint Laurent",
        price: 150,
        category: "Men's Fragrances",
        gender: "Men",
        size: "100ml",
        availability: "In Stock",
        notes: "Apple, Ginger, Sage, Tonka Bean",
        description: "Bold, fresh, and long-lasting modern daily scent.",
        image: "https://static.thcdn.com/productimg/130/130/11866959-5904936818157353.jpg"
    },
    {
        id: "el-14",
        name: "Spicebomb Extreme",
        brand: "Viktor&Rolf",
        price: 135,
        category: "Men's Fragrances",
        gender: "Men",
        size: "90ml",
        availability: "In Stock",
        notes: "Vanilla, Tobacco, Cinnamon, Black Pepper",
        description: "Explosive warm spicy evening fragrance.",
        image: "https://static.thcdn.com/productimg/original/12740403-1365318376635136.jpg"
    },
    {
        id: "el-15",
        name: "The One for Men EDP",
        brand: "Dolce & Gabbana",
        price: 120,
        category: "Men's Fragrances",
        gender: "Men",
        size: "100ml",
        availability: "In Stock",
        notes: "Grapefruit, Cardamom, Amber, Tobacco",
        description: "Warm, charismatic date-night scent.",
        image: "https://static.thcdn.com/productimg/original/17632146-5125374650307638.jpg"
    },
    {
        id: "el-16",
        name: "Stronger With You Intensely",
        brand: "Emporio Armani",
        price: 130,
        category: "Men's Fragrances",
        gender: "Men",
        size: "100ml",
        availability: "In Stock",
        notes: "Toffee, Cinnamon, Vanilla, Amberwood",
        description: "Rich, sweet, and cozy evening fragrance.",
        image: "https://static.thcdn.com/productimg/original/12020417-1275339371395882.jpg"
    },
    {
        id: "el-17",
        name: "Le Male Le Parfum",
        brand: "Jean Paul Gaultier",
        price: 135,
        category: "Men's Fragrances",
        gender: "Men",
        size: "125ml",
        availability: "In Stock",
        notes: "Cardamom, Lavender, Iris, Vanilla",
        description: "Sleek amber-vanilla signature.",
        image: "https://static.thcdn.com/productimg/original/12644211-1555321817110529.jpg"
    },

    {
        id: "el-18",
        name: "Coco Mademoiselle",
        brand: "Chanel",
        price: 170,
        category: "Women's Fragrances",
        gender: "Women",
        size: "100ml",
        availability: "In Stock",
        notes: "Orange, Turkish Rose, Patchouli, Vanilla",
        description: "Crisp, modern Parisian elegance.",
        image: "https://img.vivantiscdn.net/photos/-/p/_orig/CA/chanel-coco-mademoiselle-edp_14083563100923.jpg"
    },
    {
        id: "el-19",
        name: "Miss Dior EDP",
        brand: "Dior",
        price: 165,
        category: "Women's Fragrances",
        gender: "Women",
        size: "100ml",
        availability: "In Stock",
        notes: "Peony, Centifolia Rose, Iris, Musk",
        description: "Velvety floral bouquet with soft warmth.",
        image: "https://cdn11.bigcommerce.com/s-2vt02okold/images/stencil/1280x1280/products/3992/9102/MMISD2__42671.1766598712.jpg?c=1"
    },
    {
        id: "el-20",
        name: "Libre Intense",
        brand: "Yves Saint Laurent",
        price: 160,
        category: "Women's Fragrances",
        gender: "Women",
        size: "90ml",
        availability: "In Stock",
        notes: "Lavender, Orange Blossom, Orchid, Vanilla",
        description: "Bold floral-vanilla confidence.",
        image: "https://www.sephora.com.br/dw/image/v2/BFJC_PRD/on/demandware.static/-/Sites-masterCatalog_Sephora/pt_BR/dwa1c9edbe/images/hi-res-BR/PDPs/YSL/3614273069557.02_1000px.jpg?sh=680&sm=fit&sw=556"
    },

    {
        id: "el-21",
        name: "Black Opium",
        brand: "Yves Saint Laurent",
        price: 145,
        category: "Women's Fragrances",
        gender: "Women",
        size: "90ml",
        availability: "In Stock",
        notes: "Coffee, Vanilla, White Flowers, Pear",
        description: "Addictive sweet coffee-vanilla night scent.",
        image: "https://f.nooncdn.com/p/pzsku/ZB9493049B1E2908038F5Z/45/_/1779094746/e61f3fb1-9921-48b0-bc83-0f3c3378846d.jpg"
    },
    {
        id: "el-22",
        name: "Delina Exclusif",
        brand: "Parfums de Marly",
        price: 310,
        category: "Women's Fragrances",
        gender: "Women",
        size: "75ml",
        availability: "In Stock",
        notes: "Lychee, Turkish Rose, Incense, Vanilla",
        description: "Opulent creamy rose and exotic fruits.",
        image: "https://us.parfums-de-marly.com/cdn/shop/files/2301_MARLY_DELINA_75ml_01v3_1024x.jpg?v=1698411391"
    },
    {
        id: "el-23",
        name: "Yara Velvet",
        brand: "Lattafa",
        price: 52,
        category: "Women's Fragrances",
        gender: "Women",
        size: "100ml",
        availability: "In Stock",
        notes: "Orchid, Heliotrope, Tropical Fruits, Vanilla",
        description: "Creamy sweet tropical vanilla.",
        image: "https://f.nooncdn.com/p/pzsku/Z0DB14631A454937DFAECZ/45/_/1710837680/e247ba50-1947-41e1-9564-f77233a2c4ed.jpg"
    },

    {
        id: "el-24",
        name: "Oud Wood",
        brand: "Tom Ford",
        price: 295,
        category: "Luxury Collections",
        gender: "Unisex",
        size: "100ml",
        availability: "In Stock",
        notes: "Oud, Rosewood, Cardamom, Sandalwood",
        description: "Refined smoky exotic woods.",
        image: "https://www.tomfordbeauty.com/cdn/shop/files/tf_sku_T1XG01_2000x2000_3_68a62996-0388-4ad6-8443-d169c2b955bb.jpg?v=1797583921&width=840"
    },
    {
        id: "el-25",
        name: "Tobacco Vanille",
        brand: "Tom Ford",
        price: 290,
        category: "Luxury Collections",
        gender: "Unisex",
        size: "100ml",
        availability: "In Stock",
        notes: "Tobacco Leaf, Spices, Vanilla, Cacao",
        description: "Opulent warm spiced tobacco and vanilla.",
        image: "https://sdcdn.io/tf/tf_sku_T0CA01_2000x2000_1.png?height=1400px&width=1400px"
    },

    {
        id: "el-26",
        name: "By the Fireplace",
        brand: "Maison Margiela",
        price: 165,
        category: "Unisex Fragrances",
        gender: "Unisex",
        size: "100ml",
        availability: "In Stock",
        notes: "Chestnut, Clove, Vanilla, Guaiac Wood",
        description: "Cozy roasted chestnuts and hearth smoke.",
        image: "https://www.maisonmargiela-fragrances.us/dw/image/v2/AANG_PRD/on/demandware.static/-/Sites-margiela-master-catalog/default/dw6d67dade/images/products/MM008/Updated%20Images/MM008_01.webp?sw=1440&sh=1440&sm=cut&sfrm=jpg&q=70"
    },
    {
        id: "el-27",
        name: "Angels' Share",
        brand: "By Kilian",
        price: 255,
        category: "Luxury Collections",
        gender: "Unisex",
        size: "50ml",
        availability: "In Stock",
        notes: "Cognac, Cinnamon, Tonka Bean, Oak",
        description: "Warm boozy spiced luxury.",
        image: "https://dscentsation.ng/cdn/shop/products/KilianAngels_ShareEDP50ml.jpg?v=1664970588&width=800"
    },
    {
        id: "el-28",
        name: "Naxos",
        brand: "Xerjoff",
        price: 245,
        category: "Luxury Collections",
        gender: "Unisex",
        size: "100ml",
        availability: "In Stock",
        notes: "Honey, Tobacco, Lavender, Vanilla",
        description: "Golden Sicilian honey and rich tobacco.",
        image: "https://tsafragrances.com/image/products/casamorati-lira_10484.jpg"
    },
    {
        id: "el-29",
        name: "Lost Cherry",
        brand: "Tom Ford",
        price: 310,
        category: "Luxury Collections",
        gender: "Unisex",
        size: "50ml",
        availability: "In Stock",
        notes: "Black Cherry, Bitter Almond, Tonka, Plum",
        description: "Luscious dark cherry liqueur.",
        image: "https://www.tomfordbeauty.com/cdn/shop/files/tf_sku_T6LN01_2000x2000_1_22561998-577f-46bc-a44d-fc7bd0555ae7.jpg?v=1797583930&width=840"
    },
    {
        id: "el-30",
        name: "Wood Sage & Sea Salt",
        brand: "Jo Malone",
        price: 155,
        category: "Fresh and Citrus",
        gender: "Unisex",
        size: "100ml",
        availability: "In Stock",
        notes: "Sea Salt, Sage, Ambrette, Grapefruit",
        description: "Breezy coastal mineral freshness.",
        image: "https://www.jomalone.co.uk/media/export/cms/products/1000x1000/jo_sku_L41501_1000x1000_2.png"
    },

    {
        id: "el-31",
        name: "Misk Al-Tahara",
        brand: "Al-Haramain",
        price: 35,
        category: "Oud & Attar",
        gender: "Unisex",
        size: "12ml Oil",
        availability: "In Stock",
        notes: "White Musk, Clean Cotton, Soft Lily",
        description: "Pure alcohol-free white musk oil.",
        image: "https://alharamainperfumes.co.uk/cdn/shop/products/Al-Haramain-Concentrated-Loose-Oils-800x800_v2_134e2168-6492-4450-be7f-4aa2249e9f23.jpg?v=1640859350&width=750"
    },
    {
        id: "el-32",
        name: "Oud Al-Layl",
        brand: "Arabian Oud",
        price: 75,
        category: "Oud & Attar",
        gender: "Unisex",
        size: "100ml",
        availability: "In Stock",
        notes: "Rose, Saffron, Dark Oud, Amber",
        description: "Deep nocturnal Arabian oud and rose.",
        image: "https://www.fragrancevilla.ng/_next/image?url=https%3A%2F%2Fgplfxexbhwtbfbltohcu.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Fproducts%2Farabiyat-oud-al-layl-eau-de-parfum-100ml-for-men%2F79e0f13c-5bf1-49db-ac6d-c536a68b3092.jpg&w=640&q=75"
    },
    {
        id: "el-33",
        name: "Ameer Al Oudh Intense",
        brand: "Lattafa",
        price: 55,
        category: "Oud & Attar",
        gender: "Unisex",
        size: "100ml",
        availability: "In Stock",
        notes: "Woody Notes, Agarwood, Sugar, Vanilla",
        description: "Warm sweet smoky oud.",
        image: "https://storage.googleapis.com/mkhasa-c0b3a.appspot.com/products/lattafa-ameer-al-oudh-intense-oud-eau-de-parfum-100ml2.png?GoogleAccessId=firebase-adminsdk-h7ys1%40mkhasa-c0b3a.iam.gserviceaccount.com&Expires=16447014000&Signature=f7z0g9gSqWcpoDQgGXdsdIACXYLva2XK6Hs16ANipoLtwb6cme%2B%2FIg3XAZ5QMlzzqVipg5voj0cyfbkOCGbQS5MRax3X7QP2mwpIOmcodSTIlS2XFJ6rg4wzdVX%2Ff8nwNGXoizB68DmrGa1qzgqkqRtwQoK%2B3YSXzDBNgtHlCrGhU2837sCBNyNCRNmoJTAQFC2VRgWNbeekT2CqQhD9BJzdP5I5jEfd%2FJsxC7NYLq4yEtpsZfyGFxvpsKI3ko7OhvUJAhjE9R8GaxOZt3Fc5LY144Bjci683yAD6onzr6pOXUd2mQIofs0v%2FKltNhouNaQ1s%2B%2Bm6XHpBvX8%2Bu6vew%3D%3D"
    },
    {
        id: "el-34",
        name: "Khamrah",
        brand: "Lattafa",
        price: 68,
        category: "Oud & Attar",
        gender: "Unisex",
        size: "100ml",
        availability: "In Stock",
        notes: "Cinnamon, Dates, Praline, Tonka Bean",
        description: "Rich spiced dates and warm vanilla.",
        image: "https://www.lattafa-usa.com/cdn/shop/files/Khamrah-2_34a8222e-a770-40b3-9268-b5ee164ad013.png?v=1747421472&width=1946"
    },
    {
        id: "el-35",
        name: "Shaghaf Oud",
        brand: "Swiss Arabian",
        price: 62,
        category: "Oud & Attar",
        gender: "Unisex",
        size: "75ml",
        availability: "In Stock",
        notes: "Saffron, Oud, Praline, Damask Rose",
        description: "Rich Middle Eastern rose-oud gourmand.",
        image: "https://ksa.swissarabian.com/cdn/shop/files/B076CSFM9C.PT01_460x.jpg?v=1753997046"
    },
    {
        id: "el-36",
        name: "Dehn Al Oud Cambodi",
        brand: "Ajmal",
        price: 145,
        category: "Oud & Attar",
        gender: "Men",
        size: "6ml Oil",
        availability: "In Stock",
        notes: "Pure Aged Cambodian Oud Oil",
        description: "Authentic, rare pure oud oil.",
        image: "https://sabysaeedanwar.com/cdn/shop/files/DehnAlOudCambodi2.webp?v=1791208088&width=720"
    },
    {
        id: "el-37",
        name: "Attar Al Kaaba",
        brand: "Al-Haramain",
        price: 85,
        category: "Oud & Attar",
        gender: "Unisex",
        size: "25ml Oil",
        availability: "In Stock",
        notes: "Sandalwood, Taif Rose, Agarwood, Amber",
        description: "Sacred floral-oud heritage oil.",
        image: "https://alharamainperfumes.co.uk/cdn/shop/products/AHP1152ATTARALKAABA_BLACK.jpg?v=1648543700&width=750"
    },
    {
        id: "el-38",
        name: "Asad Black",
        brand: "Lattafa",
        price: 50,
        category: "Oud & Attar",
        gender: "Men",
        size: "100ml",
        availability: "In Stock",
        notes: "Black Pepper, Tobacco, Pineapple, Vanilla",
        description: "Strong spicy amber bestseller.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScxafpq5IY1Ee6HdJrw_uY00dqrQ3KrwTJLjo6nY-voBSo7yaRCwDajkvx&s=10"
    },
    {
        id: "el-39",
        name: "Bade'e Al Oud (Oud for Glory)",
        brand: "Lattafa",
        price: 58,
        category: "Oud & Attar",
        gender: "Unisex",
        size: "100ml",
        availability: "In Stock",
        notes: "Saffron, Lavender, Agarwood, Patchouli",
        description: "Regal spicy oud signature.",
        image: "https://www.lattafa-usa.com/cdn/shop/files/2_7f7a2c86-3138-4e61-a04d-56907552a5aa.png?v=1747556003&width=1946"
    },
    {
        id: "el-40",
        name: "Choco Musk Attar",
        brand: "Al-Rehab",
        price: 20,
        category: "Oud & Attar",
        gender: "Unisex",
        size: "6ml Oil",
        availability: "In Stock",
        notes: "Milk Chocolate, Vanilla, White Musk",
        description: "Sweet cozy chocolate-vanilla oil.",
        image: "https://www.intenseoud.com/cdn/shop/files/al-rehab-choco-musk-perfume-oil-6ml-image-3.webp?v=1793642467&width=3840"
    },
    // ===== BODY SPRAYS (10) =====

    {
        id: "el-41",
        name: "Noir Amber Mist Spray",
        brand: "ÉLORA Privé",
        category: "Body Spray",
        size: "150ml",
        price: 16,
        image: "https://media.stories.com/assets/005/5b/8a/5b8ac2814625315e16a1cdf27a189174b4e68699_xxl-1.jpg"
    },
    {
        id: "el-42",
        name: "Saffron Rush Spray",
        brand: "Lattafa",
        category: "Body Spray",
        size: "200ml",
        price: 14,
        image: "https://public.cosmetify.com/images/availability/products/1256335.webp"
    },
    {
        id: "el-43",
        name: "Midnight Bergamot Spray",
        brand: "ÉLORA Studio",
        category: "Body Spray",
        size: "150ml",
        price: 15,
        image: "https://m.media-amazon.com/images/I/61ubI9W2iIL._AC_UF350,350_QL80_.jpg"
    },
    {
        id: "el-44",
        name: "Royal Musk Fresh Spray",
        brand: "Rasasi",
        category: "Body Spray",
        size: "200ml",
        price: 12,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScvH6yrRzxyHCPqsMaXDMYKe-iM92MAjISyuGjyhcXNNHmArg_uuY2oQo&s=10"
    },
    {
        id: "el-45",
        name: "Cedar & Smoke Body Spray",
        brand: "ÉLORA Privé",
        category: "Body Spray",
        size: "150ml",
        price: 19,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOeC-QHUVEdalL_eH043gl28cAZAsKcWeDeo70eUCGP_q2DsfBqG81GEmB&s=10"
    },

    {
        id: "el-46",
        name: "Spiced Vetiver Active Spray",
        brand: "ÉLORA Privé",
        category: "Body Spray",
        size: "150ml",
        price: 17,
        image: "https://seventhavenuecandles.com/cdn/shop/files/RS2L_WB_VL_2.jpg?v=1783115911&width=1780"
    },

    // ===== BODY MISTS / BODY MIX (10) =====
    {
        id: "el-47",
        name: "Champagne Rose Body Mist",
        brand: "ÉLORA Privé",
        category: "Body Mist",
        size: "250ml",
        price: 22,
        image: "https://cdn.fragrancenet.com/images/photos/promo1/600x600/468412.jpg"
    },
    {
        id: "el-48",
        name: "Honeyed Almond Body Mist",
        brand: "ÉLORA Studio",
        category: "Body Mist",
        size: "250ml",
        price: 20,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxfx2QB1BY7PVVHBJ1FqzoCwyYZCpbIOooCei8yge7Ea7e4NSMvCUaGb1J&s=10"
    },


    {
        id: "el-49",
        name: "Vanilla Cashmere Body Mist",
        brand: "ÉLORA Privé",
        category: "Body Mist",
        size: "250ml",
        price: 21,
        image: "https://images.unsplash.com/photo-1720967361123-9c17ec9025dc?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
        id: "el-50",
        name: "Coconut Amber Glow Mist",
        brand: "ÉLORA Studio",
        category: "Body Mist",
        size: "236ml",
        price: 19,
        image: "https://images.unsplash.com/photo-1589493732575-11a963a7c415?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
        id: "el-51",
        name: "Crimson Berry Body Mist",
        brand: "Lattafa",
        category: "Body Mist",
        size: "250ml",
        price: 18,
        image: "https://images.unsplash.com/photo-1594118252385-f190dc2ebcc1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
        id: "el-52",
        name: "White Tea & Fig Mist",
        brand: "ÉLORA Privé",
        category: "Body Mist",
        size: "250ml",
        price: 23,
        image: "https://images.unsplash.com/photo-1634944119603-74cab6454618?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },

    // ===== ROLL-ONS (10) =====
    {
        id: "el-53",
        name: "Nivea Men Roll-On",
        brand: "Nivea Essentials",
        category: "Roll-On",
        size: "50ml",
        price: 10, image: "https://images.unsplash.com/photo-1604523412953-ec5f89b57be3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
        id: "el-54",
        name: "Rexona Roll-On",
        brand: "Rexona Privé",
        category: "Roll-On",
        size: "50ml",
        price: 12,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFN91pb4g28Rgeo7U_ZCavl9X8QGVGcyQeI82oIFYQQlGEO9RJLcgrdQY&s=10"
    },
    {
        id: "el-55",
        name: "Dove Roll-On",
        brand: "Dove Essentials",
        category: "Roll-On",
        size: "50ml",
        price: 9,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrP8YMu-lalZHxylpmEMpCQ-T3rvijm7iSJbCNPIFIu5utca_aTXjP5KYT&s=10"
    },
    {
        id: "el-56",
        name: "Mitchum Roll-On",
        brand: "Mitchum",
        category: "Roll-On",
        size: "50ml",
        price: 8,
        image: "https://brandadvisor.co.za/media/reviews/photos/original/3f/2e/98/302062-mitchum-roll-on-pure-energy-for-men-100ml-39-1701253044.jpg"
    },
    {
        id: "el-57",
        name: "Cosmo Roll-On",
        brand: "Cosmo Studio",
        category: "Roll-On",
        size: "50ml",
        price: 11,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZAxSYVSIIVsAa-kU5SeuEosrN6vFo8xEcI3Zf6Qb2SeVyWYeD3fIFzvc&s=10"
    },
    {
        id: "el-58",
        name: "24k Roll-On",
        brand: "24k Essentials",
        category: "Roll-On",
        size: "50ml",
        price: 10,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdQg9EkEf6H5hvUNq1d2x_UY16nmeDnfy-wRoRjlqJoWpHeLHlhJP2k38X&s=10"
    },
    {
        id: "el-59",
        name: "Sure Roll-On",
        brand: "Sure",
        category: "Roll-On",
        size: "50ml",
        price: 9,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoqxgZB_jhEX_5npgVkBRBkUo7ftJrghRnQhVxMiNwyTgVbPbS7J3zWu9B&s=10"
    },
    {
        id: "el-60",
        name: "Soft & Gentle Roll-On",
        brand: "Soft & Gentle",
        category: "Roll-On",
        size: "50ml",
        price: 10,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTNA-e1sAqkHsVvh18G4OIrNvIDC7BdWtDrJf4pKfnIKEqbhEltimQpizM&s=10"
    },

    // ===== PERFUME OILS (10) =====
    {
        id: "el-61",
        name: "Imperial Oud Perfume Oil",
        brand: "ÉLORA Privé",
        category: "Perfume Oil",
        size: "12ml",
        price: 28,
        image: "https://images.unsplash.com/photo-1696488732383-0b3aee12bfd1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },

    {
        id: "el-62",
        name: "Choco Musk Concentrated Oil",
        brand: "Al-Rehab",
        category: "Perfume Oil",
        size: "6ml",
        price: 14,
        image: "https://perfumesforlessng.com/cdn/shop/files/Al-rehab-Choco-Musk.png?v=1788785642"
    },
    {
        id: "el-63",
        name: "White Musk Tahara Oil",
        brand: "Swiss Arabian",
        category: "Perfume Oil",
        size: "12ml",
        price: 22,
        image: "https://kacg.org.uk/wp-content/uploads/2026/06/WhatsApp-Image-2026-06-04-at-09.58.43-1.jpeg"
    },
    {
        id: "el-64",
        name: "Golden Amber Attar Oil",
        brand: "ÉLORA Privé",
        category: "Perfume Oil",
        size: "10ml", price: 25,
        image: "https://www.jainperfumers.com/cdn/shop/files/AmberRollonPerfume3.png?v=1779387040"
    },
    {
        id: "el-65",
        name: "Saffron Leather Oil",
        brand: "Ajmal",
        category: "Perfume Oil",
        size: "12ml",
        price: 30,
        image: "https://oudhrafan.com/cdn/shop/products/IMG_1487.jpg?v=1637966998"
    },
    {
        id: "el-66",
        name: "Rose Taifi Concentrated Oil",
        brand: "ÉLORA Privé",
        category: "Perfume Oil",
        size: "6ml",
        price: 26,
        image: "https://pk.hemaniherbals.com/cdn/shop/files/rosetaifi..webp?v=1796126175"
    },
    {
        id: "el-67",
        name: "Vanilla Bourbon Perfume Oil",
        brand: "ÉLORA Studio",
        category: "Perfume Oil",
        size: "10ml",
        price: 20,
        image: "https://www.scentiment.com/cdn/shop/files/Scentiment_Diffuser-Fragrance-Oil_Vanilla-Bourbon_grande.jpg?v=1778694582"
    },
    {
        id: "el-68",
        name: "Black Musk Intense Oil",
        brand: "Rasasi",
        category: "Perfume Oil",
        size: "12ml",
        price: 24,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAqsSZv5nxTHlwuwrVd8bwV9W9mgRw4Bn70K5SeMrbQOfewmLXfRgWyV4R&s=10"
    },
    {
        id: "el-69",
        name: "Sandalwood & Honey Oil",
        brand: "ÉLORA Privé",
        category: "Perfume Oil",
        size: "10ml",
        price: 23,
        image: "https://images-static.nykaa.com/media/catalog/product/4/e/4efd5c48906014450362_2.jpg?tr=w-500"
    },
    {
        id: "el-70",
        name: "Smoked Frankincense Oil",
        brand: "Maison Alhambra",
        category: "Perfume Oil",
        size: "6ml",
        price: 21,
        image: "https://www.candlesupply.com.au/cdn/shop/files/Gold_Frankincense_Myrrh_Fragrance_Oil_1200_x_1200_e0e3080e-2cdb-4f45-a319-d1714bc2a87a_512x512.png?v=1793089471"
    },

];
// Active navigation link highlighting (runs on every page)
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll("#eloraNav .nav-link");

  navLinks.forEach((link) => {
    const href = (link.getAttribute("href") || "").trim();
    if (!href) return;

    // Match exact page (e.g. wishlist.html, orders.html, index.html)
    const isMatch =
      href === currentPage ||
      (currentPage === "index.html" && href === "index.html") ||
      (window.location.hash && href.endsWith(window.location.hash));

    link.classList.toggle("active", isMatch);
  });
});
document.querySelectorAll("#eloraNav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document
      .querySelectorAll("#eloraNav .nav-link")
      .forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});
    