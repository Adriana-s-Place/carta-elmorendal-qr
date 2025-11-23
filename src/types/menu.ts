export interface MenuItem {
    name: string;
    description: string;
    price: number;
    allergens?: string[];
  }
  
  export interface MenuSection {
    section: string;
    items: MenuItem[];
  }
  