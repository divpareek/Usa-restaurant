export interface MenuItem {
  name: string;
  price: string;
  description?: string;
  tags?: string[]; // e.g., "New", "Popular", "Vegetarian"
}

export interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
  note?: string; // e.g., "Served with whipped butter"
}

export interface NavLink {
  label: string;
  href: string;
}
