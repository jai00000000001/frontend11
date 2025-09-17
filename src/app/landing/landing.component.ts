import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CategoryService } from '../services/category.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent implements OnInit {
  categories: any[] = [];
  isLoading = false;

  constructor(
    private router: Router,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.isLoading = true;
    this.categoryService.getAll().subscribe({
      next: (categories) => {
        console.log('Categories received from backend:', categories);
        // Map backend categories to include image URLs
        this.categories = categories.map(cat => {
          const imageUrl = this.getCategoryImage(cat.name);
          console.log(`Category: ${cat.name} -> Image: ${imageUrl}`);
          return {
            id: cat.id,
            name: cat.name,
            imageUrl: imageUrl
          };
        });
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load categories:', err);
        // Fallback to default categories if API fails
        this.categories = this.getDefaultCategories();
        this.isLoading = false;
      }
    });
  }

  private getCategoryImage(categoryName: string): string {
    // Normalize the category name (trim, lowercase)
    const normalizedName = categoryName?.trim().toLowerCase() || '';
    
    const imageMap: { [key: string]: string } = {
      // Beverages
      'beverage': 'assets/images/beverages.jpg',
      'beverages': 'assets/images/beverages.jpg',
      'drinks': 'assets/images/beverages.jpg',
      'drink': 'assets/images/beverages.jpg',
      'fresh juice': 'assets/images/fresh-juice.jpg',
      'freshjuice': 'assets/images/fresh-juice.jpg',
      'juice': 'assets/images/fresh-juice.jpg',
      'cold coffee': 'assets/images/cold-coffee.jpg',
      'coldcoffee': 'assets/images/cold-coffee.jpg',
      'coffee': 'assets/images/cold-coffee.jpg',
      'lemon iced tea': 'assets/images/Lemon Iced Tea.jpg',
      'iced tea': 'assets/images/Lemon Iced Tea.jpg',
      'tea': 'assets/images/Lemon Iced Tea.jpg',
      
      // Starters/Appetizers
      'starter': 'assets/images/starters.jpg',
      'starters': 'assets/images/starters.jpg',
      'appetizer': 'assets/images/starters.jpg',
      'appetizers': 'assets/images/starters.jpg',
      
      // Main Courses
      'main course': 'assets/images/maincourses.jpg',
      'maincourse': 'assets/images/maincourses.jpg',
      'main courses': 'assets/images/maincourses.jpg',
      'main': 'assets/images/maincourses.jpg',
      'mains': 'assets/images/maincourses.jpg',
      
      // Snacks
      'snack': 'assets/images/snacks.jpg',
      'snacks': 'assets/images/snacks.jpg',
      'nachos': 'assets/images/nachos.jpg',
      'fries': 'assets/images/french-fries.jpg',
      'french fries': 'assets/images/french-fries.jpg',
      'garlic bread': 'assets/images/garlic-bread.jpg',
      
      // Desserts/Sweets
      'dessert': 'assets/images/sweets.jpg',
      'desserts': 'assets/images/sweets.jpg',
      'sweet': 'assets/images/sweets.jpg',
      'sweets': 'assets/images/sweets.jpg',
      
      // Bread
      'bread': 'assets/images/breads.jpg',
      'breads': 'assets/images/breads.jpg',
      
      // Specific food items
      'pizza': 'assets/images/margherita-pizza.jpg',
      'pizzas': 'assets/images/margherita-pizza.jpg',
      'pasta': 'assets/images/white-sauce-pasta.jpg',
      'pastas': 'assets/images/white-sauce-pasta.jpg',
      'burger': 'assets/images/paneer-burger.jpg',
      'burgers': 'assets/images/paneer-burger.jpg',
      'sandwich': 'assets/images/veg-sandwich.jpg',
      'sandwiches': 'assets/images/veg-sandwich.jpg',
      'chicken': 'assets/images/chicken.jpg'
    };
    
    const imageUrl = imageMap[normalizedName] || 'assets/images/default-food.jpg';
    console.log(`Mapped "${categoryName}" (normalized: "${normalizedName}") to: ${imageUrl}`);
    return imageUrl;
  }

  private getDefaultCategories(): any[] {
    return [
      {
        id: 'Beverage',
        name: 'Beverage',
        imageUrl: 'assets/images/beverages.jpg'
      },
      {
        id: 'Starter',
        name: 'Starter',
        imageUrl: 'assets/images/starters.jpg'
      },
      {
        id: 'MainCourse',
        name: 'Main Course',
        imageUrl: 'assets/images/maincourses.jpg'
      },
      {
        id: 'Snack',
        name: 'Snack',
        imageUrl: 'assets/images/snacks.jpg'
      },
      {
        id: 'Sweets',
        name: 'Sweets',
        imageUrl: 'assets/images/sweets.jpg'
      },
      {
        id: 'Bread',
        name: 'Bread',
        imageUrl: 'assets/images/breads.jpg'
      },
      {
        id: 'Fresh Juice',
        name: 'Fresh Juice',
        imageUrl: 'assets/images/fresh-juice.jpg'
      }
    ];
  }

  // ✅ Navigate to menu with or without category filter
  goToMenu(category?: string) {
    if (category) {
      this.router.navigate(['/menu'], { queryParams: { category } });
    } else {
      this.router.navigate(['/menu']);
    }
  }
}
