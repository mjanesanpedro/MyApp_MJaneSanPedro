import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonCardContent, 
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonIcon,
  IonButtons,
  IonFab,
  IonFabButton,
  IonBadge,
  IonSpinner,
  ToastController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  menu, 
  cart, 
  eye, 
  add, 
  checkmark, 
  cafe,
  alertCircle,
  refresh,
  image
} from 'ionicons/icons';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string;
  image: string;
  tags: string[];
  isNew?: boolean;
  isPopular?: boolean;
  addedToCart?: boolean;
  addingToCart?: boolean;
  imageLoaded?: boolean;
  imageError?: boolean;
}

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.page.html',
  styleUrls: ['./product-list.page.scss'],
  standalone: true,
  imports: [
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar, 
    IonCard, 
    IonCardHeader, 
    IonCardTitle, 
    IonCardSubtitle, 
    IonCardContent, 
    IonButton,
    IonGrid,
    IonRow,
    IonCol,
    IonIcon,
    IonButtons,
    IonFab,
    IonFabButton,
    IonBadge,
    IonSpinner,
    CommonModule, 
    FormsModule
  ],
  animations: [
    trigger('cardAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(50px) scale(0.8)' }),
          stagger(100, [
            animate('600ms cubic-bezier(0.35, 0, 0.25, 1)', 
              style({ opacity: 1, transform: 'translateY(0) scale(1)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class ProductListPage implements OnInit {
  
  cartCount = 0;
  animationStates: string[] = [];
  isLoading = true;
  
  products: Product[] = [];

  constructor(private toastController: ToastController) {
    addIcons({ 
      menu, 
      cart, 
      eye, 
      add, 
      checkmark, 
      cafe, 
      alertCircle, 
      refresh, 
      image 
    });
  }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.isLoading = true;
    this.products = [];
    
    // Simulate API call delay
    setTimeout(() => {
      this.products = [
        {
          id: 1,
          name: 'Caramel Macchiato',
          price: 5.45,
          description: 'Freshly steamed milk with vanilla-flavored syrup, espresso and caramel drizzle.',
          category: 'Espresso',
          image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FyYW1lbCUyMG1hY2NoaWF0b3xlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80',
          tags: ['Hot', 'Sweet', 'Dairy'],
          isPopular: true,
          imageLoaded: false,
          imageError: false
        },
        {
          id: 2,
          name: 'Pumpkin Spice Latte',
          price: 5.95,
          originalPrice: 6.45,
          description: 'Signature espresso and steamed milk with pumpkin spice flavor and whipped cream.',
          category: 'Seasonal',
          image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHVtcGtpbiUyMHNwaWNlJTIwbGF0dGV8ZW58MHx8MHx8fDA%3D&w=1000&q=80',
          tags: ['Seasonal', 'Spiced', 'Dairy'],
          isNew: true,
          imageLoaded: false,
          imageError: false
        },
        {
          id: 3,
          name: 'Iced Brown Sugar Oatmilk',
          price: 5.75,
          description: 'Starbucks Blonde Espresso, brown sugar and oatmilk over ice.',
          category: 'Iced Coffee',
          image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aWNlZCUyMGNvZmZlZXxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80',
          tags: ['Iced', 'Vegan', 'Sweet'],
          isPopular: true,
          imageLoaded: false,
          imageError: false
        },
        {
          id: 4,
          name: 'Matcha Green Tea Latte',
          price: 4.95,
          description: 'Smooth and creamy matcha sweetened just right and served with steamed milk.',
          category: 'Tea',
          image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWF0Y2hhJTIwbGF0dGV8ZW58MHx8MHx8fDA%3D&w=1000&q=80',
          tags: ['Green Tea', 'Sweet', 'Dairy'],
          imageLoaded: false,
          imageError: false
        },
        {
          id: 5,
          name: 'Cold Brew',
          price: 4.25,
          description: 'Slow-steeped in cool water for 20 hours for super-smooth flavor.',
          category: 'Cold Brew',
          image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMGJyZXd8ZW58MHx8MHx8fDA%3D&w=1000&q=80',
          tags: ['Iced', 'Strong', 'Low Calorie'],
          imageLoaded: false,
          imageError: false
        },
        {
          id: 6,
          name: 'Caffè Mocha',
          price: 5.25,
          description: 'Espresso with bittersweet mocha sauce and steamed milk, topped with sweetened whipped cream.',
          category: 'Espresso',
          image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9jaGF8ZW58MHx8MHx8fDA%3D&w=1000&q=80',
          tags: ['Chocolate', 'Sweet', 'Dairy'],
          imageLoaded: false,
          imageError: false
        },
        {
          id: 7,
          name: 'Dragon Drink',
          price: 4.95,
          description: 'Sweet mango and dragonfruit flavors with coconutmilk and real diced dragonfruit.',
          category: 'Refreshers',
          image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHJhZ29uZnJ1aXQlMjBkcmlua3xlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80',
          tags: ['Refreshing', 'Fruity', 'Vegan'],
          isNew: true,
          imageLoaded: false,
          imageError: false
        },
        {
          id: 8,
          name: 'Vanilla Sweet Cream',
          price: 4.75,
          description: 'Starbucks Cold Brew sweetened with vanilla and topped with a delicate float of house-made vanilla sweet cream.',
          category: 'Cold Brew',
          image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmFuaWxsYSUyMGNyZWFtJTIwY29sZCUyMGJyZXd8ZW58MHx8MHx8fDA%3D&w=1000&q=80',
          tags: ['Iced', 'Creamy', 'Sweet'],
          imageLoaded: false,
          imageError: false
        },
        {
          id: 9,
          name: 'White Chocolate Mocha',
          price: 5.65,
          description: 'Espresso with white chocolate sauce and steamed milk, topped with whipped cream.',
          category: 'Espresso',
          image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d2hpdGUlMjBjaG9jb2xhdGUlMjBtb2NoYXxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80',
          tags: ['White Chocolate', 'Sweet', 'Dairy'],
          isPopular: true,
          imageLoaded: false,
          imageError: false
        },
        {
          id: 10,
          name: 'Caffè Americano',
          price: 3.95,
          description: 'Rich, full-bodied espresso with hot water in true European style.',
          category: 'Espresso',
          image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YW1lcmljYW5vfGVufDB8fDB8fHww&w=1000&q=80',
          tags: ['Strong', 'Simple', 'Low Calorie'],
          imageLoaded: false,
          imageError: false
        },
        {
          id: 11,
          name: 'Java Chip Frappuccino',
          price: 5.85,
          description: 'Coffee Frappuccino with rich mocha sauce and chocolate chips blended with milk.',
          category: 'Frappuccino',
          image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZnJhcHB1Y2Npbm98ZW58MHx8MHx8fDA%3D&w=1000&q=80',
          tags: ['Iced', 'Chocolate', 'Sweet'],
          isPopular: true,
          imageLoaded: false,
          imageError: false
        },
        {
          id: 12,
          name: 'Chai Tea Latte',
          price: 4.75,
          description: 'Black tea infused with cinnamon, clove and other warming spices with steamed milk.',
          category: 'Tea',
          image: 'https://images.unsplash.com/photo-1561336317-62e38d83f0cc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hhaSUyMHRlYXxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80',
          tags: ['Spiced', 'Sweet', 'Dairy'],
          imageLoaded: false,
          imageError: false
        }
      ];
      
      this.animationStates = this.products.map(() => 'inactive');
      this.isLoading = false;
    }, 1500);
  }

  animateCard(index: number) {
    setTimeout(() => {
      this.animationStates[index] = 'active';
    }, index * 100);
  }

  onImageLoad(product: Product) {
    product.imageLoaded = true;
    product.imageError = false;
  }

  onImageError(product: Product) {
    product.imageLoaded = false;
    product.imageError = true;
    // Set a fallback coffee image
    product.image = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29mZmVlfGVufDB8fDB8fHww&w=1000&q=80';
  }

  async addToCart(product: Product) {
    if (product.addingToCart) return;
    
    product.addingToCart = true;
    
    // Simulate API call
    setTimeout(async () => {
      product.addingToCart = false;
      product.addedToCart = true;
      this.cartCount++;
      
      const toast = await this.toastController.create({
        message: `${product.name} added to cart!`,
        duration: 2000,
        position: 'bottom',
        color: 'success',
        buttons: [
          {
            text: 'View Cart',
            role: 'view',
            handler: () => {
              this.openCart();
            }
          }
        ]
      });
      
      await toast.present();
      
      // Reset added state after 3 seconds
      setTimeout(() => {
        product.addedToCart = false;
      }, 3000);
    }, 800);
  }

  getButtonText(product: Product): string {
    if (product.addingToCart) return 'Adding...';
    if (product.addedToCart) return 'Added!';
    return 'Add to Cart';
  }

  async quickView(product: Product) {
    const toast = await this.toastController.create({
      message: `Quick view: ${product.name}`,
      duration: 1500,
      position: 'middle',
      color: 'primary'
    });
    
    await toast.present();
  }

  openMenu() {
    console.log('Menu button clicked');
    // Implement menu functionality
  }

  openCart() {
    console.log('Cart button clicked - Items in cart:', this.cartCount);
    // Implement cart functionality
  }
}