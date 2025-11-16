// ------------------ FLOWER DATA ------------------
const flowerData = {
  rose: {
    title: "Rose Varieties",
    cards: [
      {
        name: "Red Rose",
        img: "Images/flower-details-images/Red Roses.jpeg",
        price: "250 PKR per stem",
        season: "Summer",
        occasions: "Valentine’s, Weddings",
        care: "Keep in sunlight, change water daily.",
        description: `
    <h5>Red Rose Overview</h5>
    <p>The Red Rose is the ultimate symbol of love, passion, and admiration. Its vibrant color and delicate petals make it a perfect gift for romantic occasions and celebrations.</p>
    
    <h5>Flower Types</h5>
    <p>100% Fresh Red Roses – carefully selected to ensure vibrant color and long-lasting freshness.</p>
    
    <h5>Colors Available</h5>
    <p>Deep Red – classic and timeless, representing love and romance.</p>
    
    <h5>Occasions</h5>
    <p>Ideal for Valentine’s Day, weddings, anniversaries, or any moment to express deep affection.</p>
    
    <h5>Price</h5>
    <p>250 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Long-lasting freshness when properly cared for</li>
      <li>Perfect for bouquets, centerpieces, and arrangements</li>
      <li>Handpicked for premium quality and elegance</li>
    </ul>
  `
      },
      {
        name: "White Rose",
        img: "Images/flower-details-images/whiterose.jpg",
        price: "250 PKR per stem",
        season: "Spring",
        occasions: "Funerals, Peace offerings",
        care: "Keep in cool place, avoid direct heat.",
        description: `
    <h5>White Rose Overview</h5>
    <p>The White Rose is a symbol of purity, innocence, and new beginnings. It conveys respect, remembrance, and everlasting love, making it ideal for weddings and special occasions.</p>
    
    <h5>Flower Types</h5>
    <p>100% Fresh White Roses – carefully selected for elegance and long-lasting freshness.</p>
    
    <h5>Colors Available</h5>
    <p>Pure White – classic and timeless shade perfect for any arrangement.</p>
    
    <h5>Occasions</h5>
    <p>Ideal for weddings, anniversaries, sympathy arrangements, or gifting to express admiration and respect.</p>
    
    <h5>Price</h5>
    <p>250 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Long-lasting freshness when properly cared for</li>
      <li>Perfect for bouquets, centerpieces, and arrangements</li>
      <li>Handpicked for premium quality</li>
    </ul>
  `
      },
      {
        name: "Pink Rose",
        img: "Images/flower-details-images/pinkrose.jpg",
        price: "250 PKR per stem",
        season: "All Seasons",
        occasions: "Birthdays, Anniversaries",
        care: "Water regularly, use flower food.",
        description: `
    <h5>Pink Rose Overview</h5>
    <p>The Pink Rose symbolizes admiration, gratitude, and joy. Its soft and charming hue makes it perfect for celebrations, gestures of appreciation, or adding elegance to bouquets.</p>
    
    <h5>Flower Types</h5>
    <p>100% Fresh Pink Roses – handpicked for quality and vibrant color.</p>
    
    <h5>Colors Available</h5>
    <p>Soft Pink, Baby Pink, Hot Pink – ideal for various decorative arrangements.</p>
    
    <h5>Occasions</h5>
    <p>Perfect for weddings, anniversaries, birthdays, or expressing gratitude and admiration.</p>
    
    <h5>Price</h5>
    <p>250 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Long-lasting freshness with proper care</li>
      <li>Great for bouquets, floral arrangements, and gifting</li>
      <li>Premium quality petals and vibrant color</li>
    </ul>
  `
      }
    ]
  },

  tulip: {
    title: "Tulip Varieties",
    cards: [
      {
        name: "Red Tulip",
        img: "Images/flower-details-images/redtulip.jpeg",
        price: "600 PKR per stem",
        season: "Spring",
        occasions: "Romantic gifts",
        care: "Keep stems trimmed, use cool water.",
        description: `
    <h5>Red Tulip Overview</h5>
    <p>The Red Tulip is a timeless symbol of perfect love and elegance. Its vibrant red petals bring warmth and charm to any floral arrangement.</p>
    
    <h5>Flower Types</h5>
    <p>100% Fresh Red Tulips – carefully selected for vivid color and durability.</p>
    
    <h5>Colors Available</h5>
    <p>Red (Classic), Burgundy, Dark Red</p>
    
    <h5>Occasions</h5>
    <p>Ideal for Valentine's Day, weddings, anniversaries, or romantic gestures.</p>
    
    <h5>Price</h5>
    <p>600 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Long-lasting freshness when properly cared for</li>
      <li>Perfect for bouquets, centerpieces, and gifting</li>
      <li>Premium petals with vivid, eye-catching color</li>
    </ul>
  `
      },
      {
        name: "Yellow Tulip",
        img: "Images/flower-details-images/yellowtulip.jpg.png",
        price: "600 PKR per stem",
        season: "Spring",
        occasions: "Friendship, Get Well Soon",
        care: "Keep in cool place, refresh water.",
        description: `
    <h5>Yellow Tulip Overview</h5>
    <p>The Yellow Tulip symbolizes cheerful thoughts, happiness, and positivity. Its bright yellow petals bring warmth and a sunny vibe to any arrangement.</p>
    
    <h5>Flower Types</h5>
    <p>100% Fresh Yellow Tulips – carefully selected for vibrant color and long-lasting freshness.</p>
    
    <h5>Colors Available</h5>
    <p>Yellow (Classic), Pale Yellow, Golden</p>
    
    <h5>Occasions</h5>
    <p>Perfect for celebrating friendship, wishing someone well, or sending joyful greetings on birthdays.</p>
    
    <h5>Price</h5>
    <p>600 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Long-lasting freshness with proper care</li>
      <li>Brightens up bouquets, centerpieces, and gifting arrangements</li>
      <li>Premium petals with rich, vivid color</li>
    </ul>
  `
      },
      {
        name: "Purple Tulip",
        img: "Images/flower-details-images/purpletulip.jpeg",
        price: "600 PKR per stem",
        season: "Spring",
        occasions: "Royal events",
        care: "Change water daily, indirect sunlight.",
      description: `
    <h5>Purple Tulip Overview</h5>
    <p>The Purple Tulip represents royalty, elegance, and admiration. Its rich hue adds a touch of sophistication to any floral arrangement.</p>
    
    <h5>Flower Types</h5>
    <p>Premium Fresh Purple Tulips – selected for deep color and long vase life.</p>
    
    <h5>Colors Available</h5>
    <p>Purple (Classic), Lavender, Deep Violet</p>
    
    <h5>Occasions</h5>
    <p>Ideal for weddings, anniversaries, and romantic gifts to express admiration and elegance.</p>
    
    <h5>Price</h5>
    <p>600 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Long-lasting freshness with proper care</li>
      <li>Enhances bouquets with a regal and luxurious look</li>
      <li>Deep, vivid petals perfect for premium arrangements</li>
    </ul>
  `
 }
    ]
  },

  orchid: {
    title: "Orchid Varieties",
    cards: [
      {
        name: "Purple Orchid",
        img: "Images/flower-details-images/purpleorchid.jpg",
        price: "1,200 PKR per stem",
        season: "All Seasons",
        occasions: "Luxury gifts, Anniversaries",
        care: "Need indirect light, mist leaves regularly.",
        description: `
    <h5>Purple Orchid Overview</h5>
    <p>The Purple Orchid symbolizes admiration, dignity, and respect. Its exotic beauty makes it a standout choice for elegant floral arrangements.</p>
    
    <h5>Flower Types</h5>
    <p>Premium Phalaenopsis Orchids – carefully selected for vibrant color and long-lasting blooms.</p>
    
    <h5>Colors Available</h5>
    <p>Purple, Lavender, Deep Violet</p>
    
    <h5>Occasions</h5>
    <p>Perfect for weddings, anniversaries, corporate gifts, and special celebrations where sophistication is desired.</p>
    
    <h5>Price</h5>
    <p>1,200 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Exotic and elegant appearance</li>
      <li>Long-lasting blooms with proper care</li>
      <li>Ideal for luxury bouquets and floral décor</li>
    </ul>
  `
      },
      {
        name: "Pink Orchid",
        img: "Images/flower-details-images/pinkorchids.jpeg",
        price: "1,200 per stem",
        season: "Winter",
        occasions: "Luxury gifts",
        care: "Mist leaves, keep roots moist, place in indirect light.",
        description: `
    <h5>Pink Orchid Overview</h5>
    <p>The Pink Orchid represents grace, joy, and femininity. Its delicate beauty adds elegance to any floral arrangement.</p>
    
    <h5>Flower Types</h5>
    <p>Premium Phalaenopsis Orchids – known for vibrant pink petals and long-lasting blooms.</p>
    
    <h5>Colors Available</h5>
    <p>Soft Pink, Hot Pink, Light Coral</p>
    
    <h5>Occasions</h5>
    <p>Ideal for weddings, anniversaries, birthdays, and celebrations of love and appreciation.</p>
    
    <h5>Price</h5>
    <p>1,200 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Elegant and delicate appearance</li>
      <li>Long-lasting blooms with proper care</li>
      <li>Perfect for bouquets, gifts, and decorative displays</li>
    </ul>
  `
      },
      {
        name: "White Orchid",
        img: "Images/flower-details-images/whiteorchid.jpg",
        price: "1,200 PKR per stem",
        season: "All Seasons",
        occasions: "Weddings, Elegance",
        care: "Place in bright indirect light, avoid overwatering.",
        description: `
    <h5>White Orchid Overview</h5>
    <p>The White Orchid symbolizes purity, elegance, and serenity. Its pristine petals and sophisticated appearance make it a timeless choice for any occasion.</p>
    
    <h5>Flower Types</h5>
    <p>Premium Phalaenopsis Orchids – known for their long-lasting white blooms and graceful arching stems.</p>
    
    <h5>Colors Available</h5>
    <p>Pure White, Ivory, Cream</p>
    
    <h5>Occasions</h5>
    <p>Perfect for weddings, anniversaries, sympathy arrangements, and formal events where elegance is desired.</p>
    
    <h5>Price</h5>
    <p>1,200 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Elegant, long-lasting blooms</li>
      <li>Versatile for both gifts and decor</li>
      <li>Requires minimal care when placed in optimal conditions</li>
    </ul>
  `
      }
    ]
  },

  lily: {
    title: "Lily Varieties",
    cards: [
      {
        name: "White Lily",
        img: "Images/flower-details-images/lily.jpg",
        price: "500 PKR per stem",
        season: "Summer",
        occasions: "Funerals, Weddings",
        care: "Use fresh water, trim stems at angle.",
        description: `
    <h5>White Lily Overview</h5>
    <p>The White Lily is a symbol of purity, innocence, and refined beauty. Its elegant trumpet-shaped blooms make it a popular choice for ceremonial and decorative arrangements.</p>
    
    <h5>Flower Types</h5>
    <p>Premium Oriental Lilies – renowned for their large, fragrant white blooms and long vase life.</p>
    
    <h5>Colors Available</h5>
    <p>Pure White, Ivory</p>
    
    <h5>Occasions</h5>
    <p>Ideal for weddings, sympathy arrangements, anniversaries, and any formal event requiring a touch of sophistication.</p>
    
    <h5>Price</h5>
    <p>500 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Fragrant, long-lasting blooms</li>
      <li>Elegant and versatile for various arrangements</li>
      <li>Requires minimal care for long-lasting freshness</li>
    </ul>
  `
      },
      {
        name: "Pink Lily",
        img: "Images/flower-details-images/pinklilies.jpeg",
        price: "500 PKR per stem",
        season: "Summer",
        occasions: "Birthdays, Anniversaries",
        care: "Avoid direct heat, use fresh water.",
        description: `
    <h5>Pink Lily Overview</h5>
    <p>The Pink Lily represents admiration, prosperity, and femininity. Its vibrant pink trumpet-shaped blooms add charm and elegance to any floral arrangement.</p>
    
    <h5>Flower Types</h5>
    <p>Premium Oriental Lilies – known for their large, fragrant pink blooms and long-lasting freshness.</p>
    
    <h5>Colors Available</h5>
    <p>Soft Pink, Vibrant Pink</p>
    
    <h5>Occasions</h5>
    <p>Perfect for weddings, anniversaries, birthdays, and special events that call for elegance and beauty.</p>
    
    <h5>Price</h5>
    <p>500 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Long-lasting blooms with delicate fragrance</li>
      <li>Bright and vibrant color for visual impact</li>
      <li>Easy to arrange in bouquets or decorative displays</li>
    </ul>
  `
      },
      {
        name: "Purple Lily",
        img: "Images/flower-details-images/purplelilies.jpg.jpeg",
        price: "500 PKR per stem",
        season: "Spring",
        occasions: "Weddings, Romantic occasions",
        care: "Trim stems, avoid too much sun.",
        description: `
    <h5>Purple Lily Overview</h5>
    <p>The Purple Lily symbolizes royalty, admiration, and mystery. Its deep, rich purple blooms create a striking focal point in bouquets and floral arrangements.</p>
    
    <h5>Flower Types</h5>
    <p>Oriental and Asiatic Lilies – prized for their bold purple petals and elegant form.</p>
    
    <h5>Colors Available</h5>
    <p>Deep Purple, Lavender</p>
    
    <h5>Occasions</h5>
    <p>Ideal for weddings, anniversaries, birthdays, and any celebration requiring sophistication and elegance.</p>
    
    <h5>Price</h5>
    <p>500 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Striking purple color for visual impact</li>
      <li>Long-lasting blooms with subtle fragrance</li>
      <li>Perfect for elegant bouquets and arrangements</li>
    </ul>
  `
      }
    ]
  },

  daisy: {
    title: "Daisy Varieties",
    cards: [
      {
        name: "White Daisy",
        img: "Images/flower-details-images/whitedaisy.jpg",
        price: "800 PKR per stem",
        season: "Spring, Summer",
        occasions: "Friendship, Cheerful gifts",
        care: "Use fresh water daily.",
        description: `
    <h5>White Daisy Overview</h5>
    <p>The White Daisy represents purity, innocence, and cheerfulness. Its bright white petals with a sunny yellow center bring a fresh and uplifting vibe to any arrangement.</p>
    
    <h5>Flower Types</h5>
    <p>Shasta Daisy and Gerbera Daisy – known for their crisp white petals and long-lasting blooms.</p>
    
    <h5>Colors Available</h5>
    <p>White with Yellow Center</p>
    
    <h5>Occasions</h5>
    <p>Perfect for birthdays, get well soon bouquets, congratulations, and everyday floral arrangements to brighten up spaces.</p>
    
    <h5>Price</h5>
    <p>800 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Cheerful and uplifting appearance</li>
      <li>Long-lasting blooms suitable for bouquets</li>
      <li>Pairs well with other flowers for vibrant arrangements</li>
    </ul>
  `
      },
      {
        name: "Yellow Daisy",
        img: "Images/flower-details-images/yellowdaisy.jpeg",
        price: "800 PKR per stem",
        season: "Spring",
        occasions: "Get Well Soon, Friendship",
        care: "Place in light, change water daily.",
        description: `
    <h5>Yellow Daisy Overview</h5>
    <p>The Yellow Daisy symbolizes happiness, positivity, and friendship. Its bright yellow petals bring warmth and cheer to any floral arrangement.</p>
    
    <h5>Flower Types</h5>
    <p>Gerbera Daisy, Sunburst Daisy – vibrant yellow petals with long-lasting stems, ideal for bouquets.</p>
    
    <h5>Colors Available</h5>
    <p>Yellow</p>
    
    <h5>Occasions</h5>
    <p>Perfect for birthdays, get well soon bouquets, congratulations, or simply to brighten up a room.</p>
    
    <h5>Price</h5>
    <p>800 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Bright and cheerful appearance</li>
      <li>Long-lasting blooms suitable for bouquets</li>
      <li>Pairs well with white daisies and other vibrant flowers</li>
    </ul>
  `
      },
      {
        name: "Pink Daisy",
        img: "Images/flower-details-images/pinkdaisy.jpg.jpg",
        price: "800 PKR per stem",
        season: "Spring-Summer",
        occasions: "Love,Appericiation",
        care: "Keep in Light, keep soil slightly moist",
      description: `
    <h5>Pink Daisy Overview</h5>
    <p>The Pink Daisy represents admiration, grace, and sweetness. Its soft pink petals add elegance and charm to any floral arrangement.</p>
    
    <h5>Flower Types</h5>
    <p>Gerbera Daisy, Sweet Pink Daisy – delicate pink petals with sturdy stems, perfect for gifting and decor.</p>
    
    <h5>Colors Available</h5>
    <p>Pink</p>
    
    <h5>Occasions</h5>
    <p>Ideal for birthdays, anniversaries, congratulations, or to show appreciation on Mother's Day.</p>
    
    <h5>Price</h5>
    <p>800 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Soft, delicate appearance</li>
      <li>Long-lasting blooms suitable for bouquets and vases</li>
      <li>Pairs beautifully with white and yellow daisies</li>
    </ul>
  ` }
    ]
  },

  sunflower: {
    title: "Sunflower Varieties",
    cards: [
      {
        name: "Classic Sunflower",
        img: "Images/flower-details-images/sunflower.jpg",
        price: "1,500 PKR per stem",
        season: "Summer",
        occasions: "Cheerful gifts, Positivity",
        care: "Keep in sunlight, refresh water daily.",
        description: `
    <h5>Sunflower Overview</h5>
    <p>The Sunflower is a cheerful and vibrant flower symbolizing happiness, positivity, and loyalty. Its large golden petals bring warmth and energy to any arrangement.</p>
    
    <h5>Flower Types</h5>
    <p>Common Sunflower, Giant Sunflower – tall stems with bright yellow petals and a dark central disk, perfect for bouquets and decorations.</p>
    
    <h5>Colors Available</h5>
    <p>Yellow with brown center</p>
    
    <h5>Occasions</h5>
    <p>Perfect for sending joy on birthdays, congratulating someone, cheering up a loved one, or summer-themed events.</p>
    
    <h5>Price</h5>
    <p>1,5000 PKR per stem</p>
    
    <h5>Special Features</h5>
    <ul>
      <li>Bright and uplifting appearance</li>
      <li>Long-lasting in water</li>
      <li>Pairs well with daisies and roses in mixed arrangements</li>
    </ul>
  `
      }
    ]
  }
};

// ------------------ RELATED PRODUCTS ------------------
const relatedProductsData = {
  rose: [
    {
    name: "Elegant Wedding Decor",
    img: "Images/allproducts-images/wedding (1).jpeg",
    price: "50,000 PKR",
    flowers: "Roses",
    colors: "Pink, White, Red",
    link: "Text/wedding1.docx"
  },
  {
    name: "Vows in Bloom",
    img: "Images/allproducts-images/wedimage2.jpg",
    price: "15,000 PKR",
    flowers: "Lilies, Daisies, Roses",
    colors: "White, Pink, Peach",
    link: "Text/wedding2.docx"
  },
  {
    name: "Floral Horizon",
    img: "Images/allproducts-images/wedding-arch.jpeg",
    price: "40,000 PKR",
    flowers: "Orchids, Roses",
    colors: "White, Pink, Purple",
    link: "Text/wedding3.docx"
  },
  {
    name: "Sweetheart Blooms",
    img: "Images/allproducts-images/anniversary-bouquet.jpeg",
    price: "15,000 PKR",
    flowers: "Roses, Sunflowers, Lilies",
    colors: "Red, Pink, White, Yellow",
    link: "Text/anniversary1.docx"
  },
  {
    name: "Anniversary Decoration",
    img: "Images/allproducts-images/anniversary-decor.jpeg",
    price: "40,000 PKR",
    flowers: "Roses, Daisies",
    colors: "White, Pink, Peach, Red",
    link: "Text/anniversary2.docx"
  },
  {
    name: "Scarlet Embrace",
    img: "Images/allproducts-images/Red Roses.jpeg",
    price: "20,000 PKR",
    flowers: "Red Roses",
    colors: "Red",
    link: "Text/anniversary3.docx"
  },
  {
    name: "Graduation Glory",
    img: "Images/allproducts-images/grad-party.jpeg",
    price: "25,000 PKR",
    flowers: "Roses, Daisies, Tulips",
    colors: "Pink, White, Peach, Yellow",
    link: "Text/graduation1.docx"
  },
  {
    name: "Petals of Success",
    img: "Images/allproducts-images/graimage2.jpeg",
    price: "10,000 PKR",
    flowers: "Roses, Daisies",
    colors: "White, Pink, Peach",
    link: "Text/graduation2.docx"
  },
  {
    name: "Petal Parade",
    img: "Images/allproducts-images/stage-decor.jpeg",
    price: "35,000 PKR",
    flowers: "Roses, Tulips",
    colors: "White, Pink, Yellow",
    link: "Text/graduation3.docx"
  },
  {
    name: "Sugar & Stems",
    img: "Images/allproducts-images/mothers-box.jpeg",
    price: "15,000 PKR",
    flowers: "Roses, Tulips",
    colors: "Pink, White, Peach",
    link: "Text/m-f-1.docx"
  },
  {
    name: "Bouquet of Affection",
    img: "Images/allproducts-images/mothers-bouquet.jpeg",
    price: "12,000 PKR",
    flowers: "Roses, Daisies",
    colors: "White, Peach",
    link: "Text/m-f-2.docx"
  },
  {
    name: "Mug of Love",
    img: "Images/allproducts-images/fathers-gift.jpeg",
    price: "8,000 PKR",
    flowers: "Sunflowers, Roses",
    colors: "Red, Pink, Yellow",
    link: "Text/m-f-3.docx"
  },
  {
    name: "Get Well Soon Decor",
    img: "Images/allproducts-images/getwell-decor.jpeg",
    price: "10,000 PKR",
    flowers: "Roses, Daisies, Orchids",
    colors: "Pink, Purple, Peach",
    link: "Text/getwell1.docx"
  },
  {
    name: "Blossoms Decor",
    img: "Images/allproducts-images/fesimage1.jpg",
    price: "35,000 PKR",
    flowers: "Roses, Sunflowers, Daisies",
    colors: "Pink, Red, Yellow, White",
    link: "Text/festival1.docx"
  },
  {
    name: "Garden Gateway",
    img: "Images/allproducts-images/fesimage3.jpg",
    price: "25,000 PKR",
    flowers: "Daisies, Sunflowers, Roses",
    colors: "White, Pink, Red, Yellow",
    link: "Text/festival3.docx"
  },
  {
    name: "Bloom Basket",
    img: "Images/allproducts-images/decimage1.jfif",
    price: "8,000 PKR",
    flowers: "Roses, Daisies, Lilies",
    colors: "Red, Yellow, Pink",
    link: "Text/decor1.docx"
  },
  {
    name: "Blooming Reflection",
    img: "Images/allproducts-images/deciamge3.jpeg",
    price: "18,000 PKR",
    flowers: "Daisies, Lilies, Roses",
    colors: "White, Purple, Peach, Pink",
    link: "Text/decor3.docx"
  },
  {
    name: "Bloom & Choco Delight",
    img: "Images/allproducts-images/conimage1.jpeg",
    price: "15,000 PKR",
    flowers: "Roses",
    colors: "Red, Yellow, Pink",
    link: "Text/congrats1.docx"
  },
  {
    name: "Sweet Blooms Bouquet",
    img: "Images/allproducts-images/conimage2.png",
    price: "15,000 PKR",
    flowers: "Roses",
    colors: "Pink, Red, Purple",
    link: "Text/congrats2.docx"
  },
  {
    name: "Blooming Chocolates Box",
    img: "Images/allproducts-images/conimagge3.jpg",
    price: "18,000 PKR",
    flowers: "Roses",
    colors: "White, Purple, Peach, Pink",
    link: "Text/congrats3.docx"
  },
  {
    name: "Wrist Bloom",
    img: "Images/allproducts-images/floimage1.jpg",
    price: "10,000 PKR",
    flowers: "Roses, Daisies",
    colors: "Purple, Yellow, Pink",
    link: "Text/jewellery1.docx"
  },
  {
    name: "Floral Hairclip",
    img: "Images/allproducts-images/floimage3.jpg",
    price: "8,000 PKR",
    flowers: "Roses, Daisies, Sunflowers",
    colors: "White, Purple, Peach, Yellow",
    link: "Text/jewellery3.docx"
  },
  {
    name: "Bloom Lapel",
    img: "Images/allproducts-images/bonimage1.jpg",
    price: "15,000 PKR",
    flowers: "Roses, Lilies",
    colors: "Red, Yellow, Pink",
    link: "Text/corsage1.docx"
  },
  {
    name: "Petal Pin",
    img: "Images/allproducts-images/bonimage2.jpg",
    price: "10,000 PKR",
    flowers: "Roses",
    colors: "Pink, Red, Purple",
    link: "Text/corsage2.docx"
  },
  {
    name: "Petal Cluster",
    img: "Images/allproducts-images/bonimage3.jpg",
    price: "10,000 PKR",
    flowers: "Roses, Lilies",
    colors: "White, Peach, Pink",
    link: "Text/corsage3.docx"
  }
  ],

  tulip: [
   {
    name: "Wedding Bouquet",
    img: "Images/allproducts-images/wedimage2.jpg",
    price: "15,000 PKR",
    flowers: "Lilies, Daisies, Tulips",
    colors: "White, Pink, Peach",
    link: "Text/wedding2.docx"
  },
  {
    name: "Graduation Glory",
    img: "Images/allproducts-images/grad-party.jpeg",
    price: "25,000 PKR",
    flowers: "Roses, Daisies, Tulips",
    colors: "Pink, White, Peach, Yellow",
    link: "Text/graduation1.docx"
  },
  {
    name: "Petal Parade",
    img: "Images/allproducts-images/stage-decor.jpeg",
    price: "35,000 PKR",
    flowers: "Roses, Tulips",
    colors: "White, Pink, Yellow",
    link: "Text/graduation3.docx"
  },
  {
    name: "Sugar & Stems",
    img: "Images/allproducts-images/mothers-box.jpeg",
    price: "15,000 PKR",
    flowers: "Roses, Tulips",
    colors: "Pink, White, Peach",
    link: "Text/m-f-1.docx"
  },
  {
    name: "Floral Ride",
    img: "Images/allproducts-images/tricycle.jpeg",
    price: "12,000 PKR",
    flowers: "Tulips",
    colors: "Yellow, Pink, White",
    link: "Text/decor2.docx"
  }
  ],

  orchid: [
    {
    name: "Floral Horizon",
    img: "Images/allproducts-images/wedding-arch.jpeg",
    price: "40,000 PKR",
    flowers: "Orchids, Roses",
    colors: "White, Pink, Purple",
    link: "Text/wedding3.docx"
  },
  {
    name: "Get Well Soon Decor",
    img: "Images/allproducts-images/getwell-decor.jpeg",
    price: "10,000 PKR",
    flowers: "Roses, Daisies, Orchids",
    colors: "Pink, Purple, Peach",
    link: "Text/getwell1.docx"
  },
  {
    name: "Floral Earings",
    img: "Images/allproducts-images/floimage2.jpg",
    price: "10,000 PKR",
    flowers: "Orchids",
    colors: "Pink, White",
    link: "Text/jewellery2.docx"
  }
  ],

  lily: [
    {
    name: "Bloom Haven",
    img: "Images/allproducts-images/birthdaybasket.jpeg",
    price: "8,000 PKR",
    flowers: "Rose, Daisies, Lilies",
    colors: "Shades of Pink, White, Peach",
    link: "Text/birthday1.docx"
  },
  {
    name: "Birthday Decoration",
    img: "Images/allproducts-images/birthimage1.png",
    price: "20,000 PKR",
    flowers: "Lilies, Daisies and/or Roses",
    colors: "White, Yellow, Baby Pink",
    link: "Text/birthday2.docx"
  },
  {
    name: "Birthday Bouquet",
    img: "Images/allproducts-images/birthimage2.jpg",
    price: "7,000 PKR",
    flowers: "Lilies, Daisy",
    colors: "White, Pink, Yellow",
    link: "Text/birthday3.docx"
  },
  {
    name: "Vows in Bloom",
    img: "Images/allproducts-images/wedimage2.jpg",
    price: "15,000 PKR",
    flowers: "Lilies, Daisies, Roses",
    colors: "White, Pink, Peach",
    link: "Text/wedding2.docx"
  },
  {
    name: "Sweetheart Blooms",
    img: "Images/allproducts-images/anniversary-bouquet.jpeg",
    price: "15,000 PKR",
    flowers: "Roses, Sunflowers, Lilies",
    colors: "Red, Pink, White, Yellow",
    link: "Text/anniversary1.docx"
  },
  {
    name: "Wellness Bouquet",
    img: "Images/allproducts-images/getimage3.jpeg",
    price: "10,000 PKR",
    flowers: "Daisies, Tulips, Lilies",
    colors: "White, Pink, Yellow, Purple",
    link: "Text/getwell3.docx"
  },
  {
    name: "Heavenly Lilies",
    img: "Images/allproducts-images/religious.jpeg",
    price: "15,000 PKR",
    flowers: "Lilies",
    colors: "White",
    link: "Text/festival2.docx"
  },
  {
    name: "Bloom Basket",
    img: "Images/allproducts-images/decimage1.jfif",
    price: "8,000 PKR",
    flowers: "Roses, Daisies, Lilies",
    colors: "Red, Yellow, Pink",
    link: "Text/decor1.docx"
  },
  {
    name: "Blooming Reflection",
    img: "Images/allproducts-images/deciamge3.jpeg",
    price: "18,000 PKR",
    flowers: "Daisies, Lilies, Roses",
    colors: "White, Purple, Peach, Pink",
    link: "Text/decor3.docx"
  },
  {
    name: "Bloom Lapel",
    img: "Images/allproducts-images/bonimage1.jpg",
    price: "15,000 PKR",
    flowers: "Roses, Lilies",
    colors: "Red, Yellow, Pink",
    link: "Text/corsage1.docx"
  },
  {
    name: "Petal Cluster",
    img: "Images/allproducts-images/bonimage3.jpg",
    price: "10,000 PKR",
    flowers: "Roses, Lilies",
    colors: "White, Peach, Pink",
    link: "Text/corsage3.docx"
  }
  ],

  daisy: [
    {
    name: "Bloom Haven",
    img: "Images/allproducts-images/birthdaybasket.jpeg",
    price: "8,000 PKR",
    flowers: "Rose, Daisies, Lilies",
    colors: "Shades of Pink, White, Peach",
    link: "Text/birthday1.docx"
  },
  {
    name: "Birthday Decoration",
    img: "Images/allproducts-images/birthimage1.png",
    price: "20,000 PKR",
    flowers: "Lilies, Daisies and/or Roses",
    colors: "White, Yellow, Baby Pink",
    link: "Text/birthday2.docx"
  },
  {
    name: "Birthday Bouquet",
    img: "Images/allproducts-images/birthimage2.jpg",
    price: "7,000 PKR",
    flowers: "Lilies, Daisy",
    colors: "White, Pink, Yellow",
    link: "Text/birthday3.docx"
  },
  {
    name: "Vows in Bloom",
    img: "Images/allproducts-images/wedimage2.jpg",
    price: "15,000 PKR",
    flowers: "Lilies, Daisies, Roses",
    colors: "White, Pink, Peach",
    link: "Text/wedding2.docx"
  },
  {
    name: "Anniversary Decoration",
    img: "Images/allproducts-images/anniversary-decor.jpeg",
    price: "40,000 PKR",
    flowers: "Roses, Daisies",
    colors: "White, Pink, Peach, Red",
    link: "Text/anniversary2.docx"
  },
  {
    name: "Wellness Bouquet",
    img: "Images/allproducts-images/getimage3.jpeg",
    price: "10,000 PKR",
    flowers: "Daisies, Tulips, Lilies",
    colors: "White, Pink, Yellow, Purple",
    link: "Text/getwell3.docx"
  },
  {
    name: "Blooming Reflection",
    img: "Images/allproducts-images/deciamge3.jpeg",
    price: "18,000 PKR",
    flowers: "Daisies, Lilies, Roses",
    colors: "White, Purple, Peach, Pink",
    link: "Text/decor3.docx"
  },
  {
    name: "Floral Hairclip",
    img: "Images/allproducts-images/floimage3.jpg",
    price: "8,000 PKR",
    flowers: "Roses, Daisies, Sunflower",
    colors: "White, Purple, Peach, Yellow",
    link: "Text/jewellery3.docx"
  },
  {
    name: "Blossoms Decor",
    img: "Images/allproducts-images/fesimage1.jpg",
    price: "35,000 PKR",
    flowers: "Roses, Sunflower, Daisy",
    colors: "Pink, Red, Yellow, White",
    link: "Text/festival1.docx"
  },
  {
    name: "Garden Gateway",
    img: "Images/allproducts-images/fesimage3.jpg",
    price: "25,000 PKR",
    flowers: "Daisies, Sunflower, Roses",
    colors: "White, Pink, Red, Yellow",
    link: "Text/festival3.docx"
  }
  ],

  sunflower: [
    {
    name: "Sweetheart Blooms",
    img: "Images/allproducts-images/anniversary-bouquet.jpeg",
    price: "15,000 PKR",
    flowers: "Roses, Sunflowers, Lilies",
    colors: "Red, Pink, White, Yellow",
    link: "Text/anniversary1.docx"
  },
  {
    name: "Sunshine in Bloom",
    img: "Images/allproducts-images/sunflowers-bouquet.jpeg",
    price: "10,000 PKR",
    flowers: "Sunflowers",
    colors: "Yellow",
    link: "Text/getwell2.docx"
  },
  {
    name: "Floral Hairclip",
    img: "Images/allproducts-images/floimage3.jpg",
    price: "8,000 PKR",
    flowers: "Roses, Daisies, Sunflower",
    colors: "White, Purple, Peach, Yellow",
    link: "Text/jewellery3.docx"
  },
  {
    name: "Mug of Love",
    img: "Images/allproducts-images/fathers-gift.jpeg",
    price: "8,000 PKR",
    flowers: "Sunflowers, Roses",
    colors: "Red, Pink, Yellow",
    link: "Text/m-f-3.docx"
  },
  {
    name: "Blossoms Decor",
    img: "Images/allproducts-images/fesimage1.jpg",
    price: "35,000 PKR",
    flowers: "Roses, Sunflower, Daisy",
    colors: "Pink, Red, Yellow, White",
    link: "Text/festival1.docx"
  },
  {
    name: "Garden Gateway",
    img: "Images/allproducts-images/fesimage3.jpg",
    price: "25,000 PKR",
    flowers: "Daisies, Sunflower, Roses",
    colors: "White, Pink, Red, Yellow",
    link: "Text/festival3.docx"
  }
    
  ]
};

// ------------------ MAIN SCRIPT ------------------
const params = new URLSearchParams(window.location.search);
const flowerKey = params.get("flower");

// Show flower details
if (flowerKey && flowerData[flowerKey]) {
  const flower = flowerData[flowerKey];
  document.getElementById("flowerTitle").innerText = flower.title;

  let html = "";
  flower.cards.forEach(c => {
    html += `
      <div class="col-md-4 mb-4" data-aos="fade-up">
        <div class="card">
          <img src="${c.img}" class="card-img-top" alt="${c.name}">
          <div class="card-body">
            <h5 class="card-title">${c.name}</h5>
            <p><strong>Price:</strong> ${c.price}</p>
            <p><strong>Season:</strong> ${c.season}</p>
            <p><strong>Occasions:</strong> ${c.occasions}</p>
            <p><strong>Care Tips:</strong> ${c.care}</p>
            <button type="button" class="btn btn-pink" 
              data-bs-toggle="modal" 
              data-bs-target="#flowerModal" 
              data-description="${encodeURIComponent(c.description)}" 
              data-name="${c.name}">
              More Info
            </button>
          </div>
        </div>
      </div>
    `;
  });
  document.getElementById("flowerDetails").innerHTML = html;

  // Modal handling
  const flowerModal = document.getElementById('flowerModal');
  flowerModal.addEventListener('show.bs.modal', event => {
    const button = event.relatedTarget;
    const name = button.getAttribute('data-name');
    const description = decodeURIComponent(button.getAttribute('data-description'));

    flowerModal.querySelector('.modal-title').textContent = name;
    flowerModal.querySelector('.modal-body').innerHTML = description;
  });

  // Show related products
  if (relatedProductsData[flowerKey]) {
    let relatedHTML = "";
    relatedProductsData[flowerKey].forEach(p => {
      relatedHTML += `
        <div class="col-lg-4 col-md-6 col-sm-8 mb-4" data-aos="fade-up">
          <div class="card">
            <img class="card-img-top" src="${p.img}" alt="${p.name}">
            <div class="card-body">
              <h4 class="card-title text-center">${p.name}</h4>
              <p class="card-text">
                Flowers: ${p.flowers}<br>
                Price: ${p.price}<br>
                Colors: ${p.colors}
              </p>
              <a href="${p.link}" class="btn btn-pink" style="width:140px">More Details</a>
            </div>
          </div>
        </div>
      `;
    });
    document.getElementById("relatedProducts").innerHTML = relatedHTML;
  }
} else {
  document.getElementById("flowerTitle").innerText = "Flower Not Found";
  document.getElementById("flowerDetails").innerHTML = `<p class="text-center">No details found.</p>`;
  document.getElementById("relatedProducts").innerHTML = `<p class="text-center">No related products found.</p>`;
}
