// Single source of truth for the menu. Every page reads from here.
const MENU = [
  // Coffee
  { id: 'c1', name: 'Brewed Coffee', category: 'Coffee', price: 100, rating: 4.6, popular: false, desc: 'Fresh filter coffee, smooth and balanced.' },
  { id: 'c2', name: 'Espresso', category: 'Coffee', price: 150, rating: 4.9, popular: true, desc: 'Bold, rich and velvety.' },
  { id: 'c3', name: 'Cappuccino', category: 'Coffee', price: 200, rating: 4.8, popular: true, desc: 'Espresso, steamed milk and thick foam.' },
  { id: 'c4', name: 'Latte', category: 'Coffee', price: 200, rating: 4.7, popular: false, desc: 'Espresso with silky steamed milk.' },
  { id: 'c5', name: 'Macchiato', category: 'Coffee', price: 150, rating: 4.6, popular: false, desc: 'Espresso marked with a spoon of foam.' },
  { id: 'c6', name: 'Hot Chocolate', category: 'Coffee', price: 200, rating: 4.7, popular: false, desc: 'Rich cocoa with steamed milk.' },
  { id: 'c7', name: 'Mocha Latte', category: 'Coffee', price: 200, rating: 4.8, popular: true, desc: 'Espresso, chocolate and steamed milk.' },
  // Cold Drinks
  { id: 'd1', name: 'Iced Americano', category: 'Cold Drinks', price: 250, rating: 4.5, popular: false, desc: 'Espresso over ice and cold water.' },
  { id: 'd2', name: 'Iced Latte', category: 'Cold Drinks', price: 250, rating: 4.7, popular: true, desc: 'Chilled espresso with cold milk.' },
  { id: 'd3', name: 'Iced Cappuccino', category: 'Cold Drinks', price: 250, rating: 4.6, popular: false, desc: 'Cold, frothy and lightly sweet.' },
  { id: 'd4', name: 'Iced Mocha Latte', category: 'Cold Drinks', price: 250, rating: 4.8, popular: true, desc: 'Chocolate and espresso over ice.' },
  // Breakfast
  { id: 'b1', name: 'Butter Croissant', category: 'Breakfast', price: 350, rating: 4.7, popular: true, desc: 'Flaky, buttery, baked fresh each morning.' },
  { id: 'b2', name: 'Almond Croissant', category: 'Breakfast', price: 350, rating: 4.8, popular: false, desc: 'Croissant filled with almond cream.' },
  { id: 'b3', name: 'Cinnamon Roll', category: 'Breakfast', price: 350, rating: 4.7, popular: false, desc: 'Soft roll with cinnamon sugar.' },
  // Cake and Desserts
  { id: 'k1', name: 'Chocolate Cake', category: 'Cake', price: 200, rating: 4.8, popular: true, desc: 'Moist dark chocolate layers.' },
  { id: 'e1', name: 'Baklava', category: 'Desserts', price: 300, rating: 4.7, popular: false, desc: 'Layered pastry with nuts and honey.' },
  { id: 'k2', name: 'Caramel Cake', category: 'Desserts', price: 300, rating: 4.7, popular: false, desc: 'Moist, fluffy cake layered with creamy caramel filling and finished with a luscious golden caramel topping.' },
  { id: 'k3', name: 'Tiramisu Cake', category: 'Desserts', price: 300, rating: 4.7, popular: false, desc: 'Delicate coffee-infused sponge layered with smooth mascarpone cream and finished with a dusting of cocoa.' }
];

const CATEGORIES = ['Coffee', 'Cake', 'Desserts', 'Breakfast', 'Cold Drinks'];
// Delivery and promo rules. Change these numbers to match the shop.
const SETTINGS = { deliveryFee: 50, freeDeliveryOver: 1000, promoCode: 'KING25', promoPercent: 25, promoCode: 'COFFEE20', promoPercent: 20 };