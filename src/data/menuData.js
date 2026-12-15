export const menuCategories = [
  { id: 'sandwiches',  label: 'Sandwiches',   note: 'All sandwiches come standard with kettle chips. Kettle chips are cooked offsite in peanut oil.' },
  { id: 'appetizers',  label: 'Appetizers',   note: null },
  { id: 'noodles',     label: 'Noodles',      note: 'Miso broth available upon request · Gluten free noodles +$3.00' },
  { id: 'greens',      label: 'Fresh Greens', note: null },
  { id: 'cocktails',   label: 'Cocktails',    note: null },
  { id: 'spikedSodas', label: 'Spiked Sodas', note: 'All spiked sodas $10.00' },
  { id: 'cannedBeer',  label: 'Beer',         note: null },
  { id: 'wine',        label: 'Wine',         note: null },
  { id: 'lateNight',   label: 'Late Night',   note: 'Available 10:00 PM – 12:00 AM · All sandwiches come with kettle chips (cooked offsite in peanut oil)' },
]

export const menuData = {

  // ─── SANDWICHES ─────────────────────────────────────────────────────────────
  // Note: All sandwiches come standard with kettle chips.
  // Kettle chips are cooked offsite in peanut oil.
  sandwiches: [
    {
      name: 'Southern Weather',
      description: 'Fried chicken, hot honey, pickles, jalapeño, house made pimento cheese.',
      imageSource: 'professional',
      image: '/images/food/food-crispy-bird.jpg',
      video: null, // optional: set to a video path (e.g. '/videos/item.mp4') to show in the modal instead of image
      allergens: ['Gluten', 'Dairy', 'Eggs'],
    },
    {
      name: 'The Animal',
      description: 'Double smash beef patties, american cheese, onions, pickles, signature cheese sauce, and our house-made werewolf sauce.',
      imageSource: 'professional',
      image: '/images/food/food-society-og.jpg',
      allergens: ['Gluten', 'Dairy'],
    },
    {
      name: 'Chicken Bacon Ranch',
      description: 'Grilled or fried chicken, signature cheese sauce, bacon, zesty ranch, lettuce, and tomato.',
      imageSource: 'professional',
      image: '/images/food/food-chicken-bacon-ranch.jpg',
      allergens: ['Gluten', 'Dairy', 'Eggs'],
    },
    {
      name: 'Pezzo Di Paradiso',
      description: 'House cut pepperoni, genoa salami, bacon, arugula, banana peppers, ricotta, parmesan, and sambal mayo. Served on grilled focaccia.',
      imageSource: 'professional',
      image: '/images/food/food-pezzo-di-paradiso.jpg',
      allergens: ['Gluten', 'Dairy'],
    },
    {
      name: 'The Wrigleyville',
      description: 'Seasoned slow braised beef, vienna beef co. hot italian giardiniera, and au jus for dipping.',
      imageSource: 'professional',
      image: '/images/food/food-philly-mob.jpg',
      allergens: ['Gluten'],
    },
    {
      name: 'Caprese',
      description: 'Fresh buffalo mozzarella, ricotta, pesto, tomato, and grilled focaccia. Add grilled chicken breast $4.00.',
      image: null,
      allergens: ['Gluten', 'Dairy'],
    },
    {
      name: 'Ménage À Hog',
      description: 'Fresh tavern ham, roasted pork, bacon, signature cheese sauce, and sweet & savory.',
      imageSource: 'professional',
      image: '/images/food/food-menage-a-hog.jpg',
      allergens: ['Gluten', 'Dairy'],
    },
    {
      name: 'Seoul Mate',
      description: 'Fried chicken, korean bbq sauce, and tangy asian slaw.',
      imageSource: 'doordash',
      image: '/images/food/food-seoul-mate.jpg',
      allergens: ['Gluten', 'Soy'],
    },
    {
      name: 'Hot Ham \'N Chez',
      description: "Shaved tavern ham, duke's mayo, and signature cheese sauce.",
      imageSource: 'professional',
      image: '/images/food/food-hot-ham-n-chez.jpg',
      allergens: ['Gluten', 'Dairy', 'Eggs'],
    },
    {
      name: 'Hot Chick',
      description: 'Fried chicken, house made hot honey, and pickles.',
      imageSource: 'doordash',
      image: '/images/food/food-hot-chick.jpg',
      allergens: ['Gluten', 'Eggs'],
    },
    {
      name: 'Havana',
      description: 'Mojo pork, shaved tavern ham, sliced pickles, swiss cheese, and spicy mustard.',
      imageSource: 'professional',
      image: '/images/food/food-havana.jpg',
      allergens: ['Gluten', 'Dairy'],
    },
    {
      name: 'Post Balone',
      description: 'Fried bologna, fried egg, lettuce, tomato, American cheese, spicy mustard, and sriracha.',
      imageSource: 'professional',
      image: '/images/food/food-post-balone.jpg',
      allergens: ['Gluten', 'Dairy', 'Eggs'],
    },
    {
      name: 'The JBC',
      description: "Smash beef patty bacon, American cheese, Duke's mayo, lettuce, tomato.",
      imageSource: 'professional',
      image: '/images/food/food-the-jbc.jpg',
      allergens: ['Gluten', 'Dairy', 'Eggs'],
    },
    {
      name: 'Chicken Cordon Bleu',
      description: 'Fried chicken, seared shaved tavern ham, swiss cheese, spicy mustard, and signature cheese sauce.',
      imageSource: 'professional',
      image: '/images/food/food-chicken-cordon-bleu.jpg',
      allergens: ['Gluten', 'Dairy', 'Eggs'],
    },
    {
      name: 'Clifford The Big Red Hot Dog',
      description: 'Jumbo all beef hot dog, bacon, fuego takis and signature cheese sauce.',
      imageSource: 'professional',
      image: '/images/food/food-clifford-hot-dog.jpg',
      allergens: ['Gluten', 'Dairy'],
    },
    {
      name: 'Avocado Toast',
      description: 'Avocado, ricotta, arugula, citrus dressing, sunny side up egg, bacon, and balsamic drizzle.',
      imageSource: 'professional',
      image: '/images/food/food-avocado-toast.jpg',
      allergens: ['Gluten', 'Dairy', 'Eggs'],
    },
    {
      name: 'Cheez Loufeez',
      description: 'Society three cheese blend, grilled focaccia, served with a side of house made hot honey.',
      image: null,
      allergens: ['Gluten', 'Dairy'],
    },
  ],

  // ─── APPETIZERS ─────────────────────────────────────────────────────────────
  appetizers: [
    {
      name: 'Huevos Rancheros Fries',
      description: 'Crispy golden fries, seasoned beef, signature cheese sauce, spicy ranchero sauce, jalapeños, avocado, sunny side up egg.',
      imageSource: 'professional',
      image: '/images/food/food-huevos-rancheros-fries.jpg',
      allergens: ['Dairy', 'Eggs'],
    },
    {
      name: 'Jerk Chicken Fries',
      description: 'Crispy golden fries loaded with bold jerk sauce, creamy signature cheese sauce, grilled chicken, juicy grilled pineapple, and jalapeños.',
      imageSource: 'professional',
      image: '/images/food/food-jerk-chicken-fries.jpg',
      allergens: ['Dairy'],
    },
    {
      name: 'Bacon Cheese Fries',
      description: 'Crispy golden fries, signature cheese sauce, crumbled crispy bacon.',
      imageSource: 'professional',
      image: '/images/food/food-bacon-cheese-fries.jpg',
      allergens: ['Dairy'],
    },
    {
      name: 'Philly Cheese Egg Rolls',
      description: 'Shaved U.S. beef, melted American cheese, and sautéed peppers & onions. Served with our signature cheese sauce. Lovingly handrolled fresh daily — availability is limited for ultimate freshness.',
      imageSource: 'doordash',
      image: '/images/food/food-philly-cheese-eggrolls.jpg',
      allergens: ['Gluten', 'Dairy', 'Eggs'],
    },
    {
      name: 'Red Pepper Hummus',
      description: 'Roasted red pepper hummus served with toasted pita chips.',
      imageSource: 'professional',
      image: '/images/food/food-red-pepper-hummus.jpg',
      allergens: ['Gluten', 'Sesame'],
    },
    {
      name: 'Shrimp Ceviche',
      description: 'Shrimp, leche de tigre, tomatoes, olive oil, avocado, sea salt, crushed black pepper, touch of dill, toasted pita chips.',
      imageSource: 'professional',
      image: '/images/food/food-shrimp-ceviche.jpg',
      allergens: ['Gluten', 'Shellfish'],
    },
    {
      name: 'Jalapeño Pimento Cheese',
      description: 'Jalapeño pimento cheese with crispy bacon, toasted pita chips.',
      image: null,
      allergens: ['Gluten', 'Dairy'],
    },
    {
      name: 'Ricotta Focaccia',
      description: 'Seasoned ricotta, hot honey, candied pecans, and grilled focaccia.',
      imageSource: 'doordash',
      image: '/images/food/food-ricotta-focaccia.jpg',
      allergens: ['Gluten', 'Dairy', 'Tree Nuts'],
    },
  ],

  // ─── NOODLES ────────────────────────────────────────────────────────────────
  // *Miso Broth Available Upon Request. Gluten Free Noodles +$3.00
  noodles: [
    {
      name: "Maui's Power Bowl",
      description: "A mighty mix of ramen noodles tossed in Maui's secret sauce, topped with shaved beef, grilled pineapple, sautéed peppers, and scrambled eggs. A bowl fit for a demigod!",
      image: null,
      allergens: ['Gluten', 'Eggs', 'Soy'],
    },
    {
      name: 'Orange County Bowl',
      description: 'Ramen noodles and crispy fried chicken tossed in our signature Orange sauce with sautéed veggies and charmed orange wheels.',
      imageSource: 'professional',
      image: '/images/food/food-orange-county-bowl.jpg',
      allergens: ['Gluten', 'Eggs'],
    },
    {
      name: 'Coconut Curry Ramen',
      description: 'A coconut curry pork broth with ramen noodles, grilled chicken, chimichurri, fire roasted corn, lime, soft boiled egg, and fuego takis for a spicy kick.',
      image: null,
      allergens: ['Gluten', 'Eggs'],
    },
    {
      name: 'Fuego San Diego',
      description: 'Savory tonkotsu broth with ramen noodles, seasoned beef, jalapeños, avocado, chimichurri, fire roasted corn, lime, soft boiled egg, and fuego takis for a spicy kick.',
      imageSource: 'doordash',
      image: '/images/food/food-fuego-san-diego.jpg',
      allergens: ['Gluten', 'Eggs'],
    },
    {
      name: "Papa Legba's Voodoo Ramen",
      description: 'Tonkotsu broth with ramen noodles, blackened shrimp, andouille sausage, soft boiled egg, sautéed peppers, fried okra, hot sauce, and a sprinkle of black magic.',
      image: null,
      allergens: ['Gluten', 'Shellfish', 'Eggs'],
    },
    {
      name: 'Hot Chick Ramen',
      description: 'Tonkotsu broth with ramen noodles, crispy fried chicken tossed in our house made hot honey, sliced pickles, jalapeños, soft boiled egg, and crispy chili wonton strips.',
      imageSource: 'doordash',
      image: '/images/food/food-hot-chick-ramen.jpg',
      allergens: ['Gluten', 'Eggs'],
    },
    {
      name: 'Chili Lime Shrimp',
      description: 'Tonkotsu broth with ramen noodles, grilled shrimp, chili crunch, sautéed red and green peppers, soft boiled egg, and lime wedges.',
      imageSource: 'professional',
      image: '/images/food/food-chili-lime-shrimp.jpg',
      allergens: ['Gluten', 'Shellfish', 'Eggs'],
    },
  ],

  // ─── FRESH GREENS ───────────────────────────────────────────────────────────
  greens: [
    {
      name: 'Chicken Caesar Salad',
      description: 'Grilled chicken, romaine, crunchy garlic croutons, shaved parmesan, and creamy caesar dressing.',
      image: null,
      allergens: ['Gluten', 'Dairy', 'Eggs', 'Fish'],
    },
    {
      name: 'Mandarin Chicken Salad',
      description: 'Grilled chicken, fresh romaine, mandarin oranges, feta, candied raisins, candied pecans, wonton strips, and tangy asian dressing.',
      imageSource: 'professional',
      image: '/images/food/food-mandarin-chicken-salad.jpg',
      allergens: ['Gluten', 'Dairy', 'Tree Nuts'],
    },
    {
      name: 'The Greek Salad',
      description: 'Grilled chicken, fresh romaine, feta, kalamata olives, tomatoes, capers, cucumbers, onions, and greek dressing.',
      image: null,
      allergens: ['Dairy'],
    },
  ],

  // ─── COCKTAILS ──────────────────────────────────────────────────────────────
  // ─── COCKTAILS ──────────────────────────────────────────────────────────────
  cocktails: [
    {
      name: 'Lady Luck',
      description: 'If we had to make a G&T for Prince. American Gin, Pomegranate Tonic, Peychaud\'s Bitters and Club Soda.',
      image: null,
      allergens: [],
    },
    {
      name: 'Thunder Therapy',
      description: 'Lemon and Vanilla sitting in a tree, K-I-S-S-I-N-G. Lemon Vodka, Licor 43, Pineapple, Passion Fruit, Angostura Bitters.',
      image: null,
      allergens: [],
    },
    {
      name: 'Spicy Boi',
      description: 'Spicy margarita meets a devilishly handsome mule. Jalapeño Blanco Tequila, Cointreau, Fresh Lime, Sugar, and Crisp Ginger Beer.',
      image: null,
      allergens: [],
    },
    {
      name: 'Alley-Oop Punch',
      description: 'Literally an adult juicy kool-aid. Jamaican Navy Rum, Oaxacan Rum, Lemon, Kool-Aid Simple Syrup and Club Soda.',
      image: null,
      allergens: [],
    },
    {
      name: 'The Made Man',
      description: '90% Old Fashioned · 5% Umami · 5% Alpine Skiing. Old Grand-Dad Bonded Whiskey, Braulio Amaro, White Miso, Demerara and Angostura Bitters.',
      image: null,
      allergens: ['Soy'],
    },
    {
      name: 'Night Moves',
      description: 'A negroni that got soft with old age. Pineapple Rum, St. Germain Elderflower, Cynar Aperitif and Orange Bitters.',
      image: null,
      allergens: [],
    },
    {
      name: 'Nightmare on Coffee Street',
      description: 'Bold coffee heart; silky creamy body. Barbados Rum, Irish Cream, Coffee, Xocolatl Mole Bitters.',
      image: null,
      allergens: ['Dairy'],
    },
    {
      name: 'Neighborhood Legend',
      description: 'Well balanced. Smokey and tropical. Tangy lemon. Ilegal Mezcal, Apricot Liqueur, Aperol, Lemon and Sugar.',
      image: null,
      allergens: [],
    },
    {
      name: 'Legends Live Forever',
      description: 'A classic old fashioned. Elijah Craig — City Tavern 20 Year Anniversary Private Barrel, Demerara Sugar, Angostura Bitters, Orange Peel, Bordeaux Cherry.',
      image: null,
      allergens: [],
    },
  ],

  // ─── SPIKED SODAS ───────────────────────────────────────────────────────────
  // All spiked sodas $10.00
  spikedSodas: [
    {
      name: 'Hello Sunshine',
      description: 'Fanta Orange, Vanilla Bean Vodka.',
      image: null,
      allergens: [],
    },
    {
      name: 'Paloma',
      description: 'Jarritos Grapefruit, Silver Tequila, Lime.',
      image: null,
      allergens: [],
    },
    {
      name: 'Cuba Libre',
      description: 'Mexican Coca-Cola, Silver Rum, Lime.',
      image: null,
      allergens: [],
    },
    {
      name: 'Northern Lights',
      description: 'Mexican Sprite, Raspberry Vodka.',
      image: null,
      allergens: [],
    },
    {
      name: 'Polar Pop',
      description: 'Mexican Coca-Cola, Vanilla Bean Vodka.',
      image: null,
      allergens: [],
    },
    {
      name: 'My Rye or Die',
      description: 'Cream Soda, Rye Whiskey, Lemon.',
      image: null,
      allergens: [],
    },
  ],

  // ─── CANNED BEER ────────────────────────────────────────────────────────────
  cannedBeer: [
    { name: 'Pabst Blue Ribbon', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Miller Lite', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Miller High Life', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Bud Light', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Budweiser', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Coors Light', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Coors Banquet', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Mich Ultra', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Yuengling', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Heineken', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Stella Artois', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Narragansett', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Guinness', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Modelo Especial', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Pacifico', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Tecate', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Stone Buenaveza', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Mango Cart', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Allagash White', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Elysian Space Dust', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Voodoo Ranger', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Voodoo Juicy Haze', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Creature Comfort Tropicalia', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Sam Adams Hazy IPA', description: 'Non-Alcoholic', image: null, allergens: ['Gluten'] },
    { name: 'Westbrook Seasonal Gose', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Wicked Weed Perni-Haze', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Wicked Weed Seasonal Burst', description: 'Ask your bartender — rotates seasonally.', image: null, allergens: ['Gluten'] },
    { name: 'Victory Golden Monkey', description: '', image: null, allergens: ['Gluten'] },
    { name: 'Victory Sour Monkey', description: '', image: null, allergens: ['Gluten'] },
    { name: "Doc's Cider Apple", description: '', image: null, allergens: [] },
    { name: 'Blood Orange Cider', description: '', image: null, allergens: [] },
    { name: 'Black Berry Cider', description: '', image: null, allergens: [] },
    { name: 'White Claw', description: 'Various flavors', image: null, allergens: [] },
    { name: 'High Noon', description: 'Variety of flavors', image: null, allergens: [] },
    { name: 'Long Drink', description: 'Regular or Diet', image: null, allergens: [] },
    { name: 'Long Drink Strong', description: '', image: null, allergens: [] },
    { name: 'Surfside Vodka Lemonade', description: '', image: null, allergens: [] },
    { name: 'Rotating Beer Selections', description: 'Ask your bartender about our rotating selection.', image: null, allergens: ['Gluten'] },
  ],

  // ─── WINE ───────────────────────────────────────────────────────────────────
  wine: [
    { name: 'Gulp Hablo Red', description: 'La Mancha, Spain · Garnacha · Juicy red berries, soft tannins, easy-drinking finish.', image: null, allergens: [] },
    { name: 'Gulp Hablo White', description: 'La Mancha, Spain · Verdejo · Bright citrus, crisp green apple, refreshing finish.', image: null, allergens: [] },
    { name: 'Rabble Rosé', description: 'Paso Robles, California · Fresh strawberry, juicy watermelon, kiss of citrus. Bottle $25.', image: null, allergens: [] },
    { name: 'Intercept Chardonnay', description: 'Monterey, California · Ripe orchard fruit, balanced oak, and a lush finish. Bottle $45.', image: null, allergens: [] },
    { name: 'Intercept Pinot Noir', description: 'Monterey, California · Ripe strawberry, warm spice, and delicate oak. Bottle $45.', image: null, allergens: [] },
    { name: 'Intercept Cabernet', description: 'Paso Robles, California · Bold dark fruit, rich berry jam, and velvety tannins. Bottle $45.', image: null, allergens: [] },
  ],

  // ─── LATE NIGHT ─────────────────────────────────────────────────────────────
  // Available 10:00 PM – 12:00 AM · All sandwiches come with kettle chips
  lateNight: [
    {
      name: 'Philly Cheese Fries',
      description: 'Crispy Golden Fries, Shaved US Beef, Signature Cheese Sauce, Sautéed Peppers/Onions.',
      image: null,
      allergens: ['Dairy'],
    },
    {
      name: 'Bacon Cheese Fries',
      description: 'Crispy Golden Fries, Signature Cheese Sauce, Crumbled Crispy Bacon.',
      imageSource: 'professional',
      image: '/images/food/food-bacon-cheese-fries.jpg',
      allergens: ['Dairy'],
    },
    {
      name: 'Pimento Cheese',
      description: 'House-made Jalapeño Pimento Cheese with Crispy Bacon served with Toasted Pita Chips.',
      image: null,
      allergens: ['Gluten', 'Dairy'],
    },
    {
      name: 'Shrimp Ceviche',
      description: 'Shrimp, Lime, Jalapeño, Avocado served with Toasted Pita Chips.',
      imageSource: 'professional',
      image: '/images/food/food-shrimp-ceviche.jpg',
      allergens: ['Gluten', 'Shellfish'],
    },
    {
      name: 'Hummus Be Dreaming',
      description: 'Roasted Red Pepper and Garlic Hummus served with Toasted Pita Chips.',
      image: null,
      allergens: ['Gluten', 'Sesame'],
    },
    {
      name: 'Plate of Fries',
      description: 'Served with your choice of sauce: Ketchup, Ranch, Mustard, BBQ, Korean BBQ.',
      image: null,
      allergens: [],
    },
    {
      name: 'The JBC',
      description: "Smash Beef Patty, American Cheese, Duke's Mayo, Lettuce, Tomato.",
      imageSource: 'professional',
      image: '/images/food/food-the-jbc.jpg',
      allergens: ['Gluten', 'Dairy', 'Eggs'],
    },
    {
      name: 'Cheez Loufeez',
      description: 'Society Three Cheese Blend, Grilled Focaccia, served with a side of House-Made Hot Honey. Add Crispy Bacon +$3.00.',
      image: null,
      allergens: ['Gluten', 'Dairy'],
    },
    {
      name: 'Clifford The Big Red Hot Dog',
      description: 'Jumbo All Beef House-Made Hot Dog, Bacon, Fuego Takis, Signature Cheese Sauce.',
      imageSource: 'professional',
      image: '/images/food/food-clifford-hot-dog.jpg',
      allergens: ['Gluten', 'Dairy'],
    },
    {
      name: 'Philly Cheese Steak',
      description: 'Shaved US Beef, Signature Cheese Sauce, Sautéed Peppers/Onions, Toasted Roma Roll.',
      image: null,
      allergens: ['Gluten', 'Dairy'],
    },
    {
      name: 'The Wrigleyville',
      description: 'Seasoned Slow Braised Beef, Authentic Vienna Beef Co. Hot Italian Giardiniera and Au Jus.',
      imageSource: 'professional',
      image: '/images/food/food-philly-mob.jpg',
      allergens: ['Gluten'],
    },
    {
      name: 'Hot Ham \'N Chez',
      description: "Seared Shaved Tavern Ham, Duke's Mayo, Signature Cheese Sauce.",
      imageSource: 'professional',
      image: '/images/food/food-hot-ham-n-chez.jpg',
      allergens: ['Gluten', 'Dairy', 'Eggs'],
    },
  ],
}
