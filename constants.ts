import { MenuCategory } from './types';

export const RESTAURANT_INFO = {
  name: "USA Restaurant",
  address: "1515 N Main St, Monticello, IN 47960",
  phone: "+1 574-583-8179",
  hours: "Open Daily • 6:00 AM – 9:00 PM",
  mapsLink: "https://maps.app.goo.gl/eroRNX5dzq7fHG2UA",
  rating: 4.4,
  reviewCount: 1667
};

export const MENU_DATA: MenuCategory[] = [
  {
    id: "breakfast",
    title: "Sweet Breakfast",
    note: "Served with whipped butter and maple syrup",
    items: [
      { name: "1 Buttermilk Pancake", price: "$4.50" },
      { name: "2 Buttermilk Pancakes", price: "$7.50" },
      { name: "3 Buttermilk Pancakes", price: "$9.50" },
      { name: "Mickey Mouse Pancake", price: "$4.50" },
      { name: "2x2 Special", price: "$8.99", description: "2 pancakes + 2 eggs" },
      { name: "Silver Dollar Pancakes", price: "$8.99" },
      { name: "Chocolate Chip Pancakes", price: "$10.99" },
      { name: "Nutty Pancakes", price: "$10.99", description: "Packed with pecans" },
      { name: "Pancake Sandwich", price: "$11.50" },
      { name: "3 Pigs in a Blanket", price: "$11.99" },
      { name: "Plain Waffle", price: "$8.99" },
      { name: "Waffle à la Mode", price: "$11.99" },
      { name: "Fluffy French Toast (Full)", price: "$7.99" },
      { name: "French Toast + Eggs", price: "$8.99" }
    ]
  },
  {
    id: "sides",
    title: "Side Kicks",
    items: [
      { name: "Hot Oatmeal", price: "$3.75 - $4.99" },
      { name: "Bacon", price: "$4.25" },
      { name: "Sausage Patties / Links", price: "$4.25" },
      { name: "Hand-Carved Ham", price: "$6.25" },
      { name: "Corned Beef Hash", price: "$6.99" },
      { name: "Hash Browns", price: "$3.99" },
      { name: "Biscuits & Jelly", price: "$2.99" },
      { name: "Bagel + Cream Cheese", price: "$3.50" }
    ]
  },
  {
    id: "sandwiches",
    title: "Sandwiches & Wraps",
    note: "Served with fries and cup of soup",
    items: [
      { name: "Beef & Swiss Wrap", price: "$12.99", description: "Roast beef, Swiss cheese, lettuce, tomato, mayo" },
      { name: "Chicken Caesar Wrap", price: "$12.99" },
      { name: "Gyro Sandwich", price: "$12.99", description: "Gyro meat, onions, tomatoes, tzatziki on pita" },
      { name: "Reuben", price: "$12.99", description: "Corned beef, Swiss, sauerkraut, 1000 island on rye" },
      { name: "Club Sandwich", price: "$11.99", description: "Turkey or Chicken, bacon, lettuce, tomato, mayo" },
      { name: "Philly Croissant", price: "$11.99", description: "Steak, onions, peppers, Swiss cheese" }
    ]
  },
  {
    id: "dinners",
    title: "Dinners & Classics",
    note: "Served with potato, veggie, and soup or salad",
    items: [
      { name: "Country Fried Steak", price: "$15.99", description: "Topped with country gravy" },
      { name: "Baked Meatloaf", price: "$15.50", description: "Fresh in-house ground meat blend" },
      { name: "Roast Pork Dinner", price: "$15.99", description: "With herb dressing and gravy" },
      { name: "Fried Chicken", price: "$15.99", description: "4 pieces, golden brown (allow 20 mins)" },
      { name: "Ribeye Steak", price: "$24.99", description: "12oz charbroiled to perfection" },
      { name: "Chopped Steak", price: "$16.99", description: "Topped with grilled onions" }
    ]
  },
  {
    id: "greek",
    title: "Greek Favorites",
    items: [
      { name: "Gyros Dinner", price: "$14.99", description: "Served with small Greek salad and Greek potatoes" },
      { name: "Greek Salad", price: "$12.99", description: "Greens, cucumbers, tomatoes, olives, feta" },
      { name: "Greek Pork Chops", price: "$16.99", description: "Seasoned with oregano and lemon" },
      { name: "Spanakopita", price: "$13.99", description: "Spinach pie with feta cheese" }
    ]
  },
  {
    id: "seniors",
    title: "Seniors Menu",
    note: "65+ | Mon–Fri 11am-5pm | Dine-in only",
    items: [
      { name: "Senior Special Meal", price: "$12.50", description: "Includes 2 sides, roll, veggie. Options: Pork Chop, Chicken Breast, Meatloaf, Spaghetti, Liver & Onions, Catfish, Roast Pork" }
    ]
  },
  {
    id: "kids",
    title: "Children's Menu",
    note: "12 & under | Ice cream included",
    items: [
      { name: "Hamburger & Fries", price: "$6.50" },
      { name: "Cheeseburger & Fries", price: "$8.99" },
      { name: "Grilled Cheese & Fries", price: "$6.99" },
      { name: "Chicken Tenders & Fries", price: "$8.99" },
      { name: "Spaghetti", price: "$8.50" }
    ]
  },
  {
    id: "desserts",
    title: "Desserts",
    items: [
      { name: "Fruit Pies", price: "$4.99", description: "Strawberry Cheesecake, Blueberry, Lemon Meringue, Coconut Cream" },
      { name: "Carrot Cake", price: "$4.99" },
      { name: "Rice Pudding", price: "$3.50" },
      { name: "Ice Cream", price: "$3.50" },
      { name: "Jell-O", price: "$3.50" }
    ]
  },
  {
    id: "drinks",
    title: "Beverages",
    items: [
      { name: "Coffee", price: "$2.99" },
      { name: "Soft Drinks", price: "$2.99", description: "Pepsi products" },
      { name: "Juices", price: "$2.99 - $5.99" },
      { name: "Beer", price: "$4.50", description: "Coors, Miller, Heineken, Corona" },
      { name: "Wine", price: "$4.50", description: "Merlot, Chardonnay, Pinot Grigio" }
    ]
  }
];