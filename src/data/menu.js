export const COLORS = {
  bg:'#0A0A0A', surface:'#111111', surface2:'#161616',
  border:'#1E1E1E', accent:'#FF6B2C', accent2:'#FF3A00',
  text:'#F0E8DC', muted:'#666666', dim:'#2A2A2A',
  red:'#FF4444', green:'#2ECC71',
};
export const MENU = [
  { id:1,  name:'Crispy Chicken Burger', category:'Burgers',  price:12.99, emoji:'🍔', desc:'Double-stacked with sriracha mayo',       calories:680,  time:'15 min', hot:true  },
  { id:2,  name:'Margherita Pizza',      category:'Pizza',    price:14.99, emoji:'🍕', desc:'San Marzano tomatoes, fresh mozzarella',  calories:820,  time:'20 min', hot:false },
  { id:3,  name:'Truffle Fries',         category:'Sides',    price:7.99,  emoji:'🍟', desc:'Parmesan & rosemary infused',             calories:430,  time:'10 min', hot:true  },
  { id:4,  name:'Dragon Roll',           category:'Sushi',    price:16.99, emoji:'🍣', desc:'Avocado, spicy tuna, unagi glaze',        calories:520,  time:'18 min', hot:false },
  { id:5,  name:'BBQ Ribs Platter',      category:'Mains',    price:22.99, emoji:'🥩', desc:'Slow-smoked 6hr with house sauce',        calories:1100, time:'25 min', hot:true  },
  { id:6,  name:'Pad Thai',              category:'Noodles',  price:13.99, emoji:'🍜', desc:'Wok-tossed with tamarind & peanuts',      calories:750,  time:'15 min', hot:false },
  { id:7,  name:'Caesar Salad',          category:'Salads',   price:9.99,  emoji:'🥗', desc:'Romaine, anchovies, house croutons',      calories:380,  time:'8 min',  hot:false },
  { id:8,  name:'Mango Lassi',           category:'Drinks',   price:5.99,  emoji:'🥭', desc:'Alphonso mango, cardamom yogurt',         calories:210,  time:'5 min',  hot:false },
  { id:9,  name:'Chocolate Lava Cake',   category:'Desserts', price:8.99,  emoji:'🍫', desc:'Molten Valrhona center, vanilla bean',    calories:540,  time:'12 min', hot:true  },
  { id:10, name:'Veggie Burrito',        category:'Wraps',    price:11.99, emoji:'🌯', desc:'Black beans, roasted peppers, guac',      calories:620,  time:'12 min', hot:false },
  { id:11, name:'Lobster Bisque',        category:'Soups',    price:10.99, emoji:'🦞', desc:'Cream, cognac, fresh herbs',              calories:390,  time:'10 min', hot:true  },
  { id:12, name:'Tiramisu',              category:'Desserts', price:7.49,  emoji:'☕', desc:'Mascarpone, espresso-soaked ladyfingers', calories:460,  time:'5 min',  hot:false },
];
export const CATEGORIES = ['All', ...new Set(MENU.map(i => i.category))];
export const SUGGESTIONS = ['Pizza', 'Burger', 'Sushi', 'Dessert', 'Noodles', 'Spicy'];
export const fmt = n => `$${Number(n).toFixed(2)}`;
