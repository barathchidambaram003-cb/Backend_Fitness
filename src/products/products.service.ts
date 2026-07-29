import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Product, ProductCategory } from './product.interface';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

interface FindAllOptions {
  category?: ProductCategory;
  search?: string;
  sort?: 'price_asc' | 'price_desc' | 'name';
}

@Injectable()
export class ProductsService {
  private products: Product[] = [];

  constructor() {
    this.seed();
  }

  private seed() {
    const raw: Omit<Product, 'id'>[] = [
      {
        name: 'Adjustable Dumbbell Set (24kg)',
        category: 'equipment',
        price: 8999,
        imageUrl: 'https://picsum.photos/seed/dumbbell/600/600',
        stock: 25,
        description: 'Space-saving adjustable dumbbells, 2.5–24kg per hand.',
        brand: 'IronCore',
        rating: 4.7,
      },
      {
        name: 'Olympic Barbell 20kg',
        category: 'equipment',
        price: 6499,
        imageUrl: 'https://picsum.photos/seed/barbell/600/600',
        stock: 15,
        description: '7ft chrome Olympic barbell, 700lb rated.',
        brand: 'IronCore',
        rating: 4.8,
      },
      {
        name: 'Rubber Hex Dumbbell 10kg',
        category: 'equipment',
        price: 1799,
        imageUrl: 'https://picsum.photos/seed/hex/600/600',
        stock: 40,
        description: 'Single rubber-coated hex dumbbell, anti-roll.',
        brand: 'GripFit',
        rating: 4.5,
      },
      {
        name: 'Resistance Bands Set (5 levels)',
        category: 'equipment',
        price: 999,
        imageUrl: 'https://picsum.photos/seed/bands/600/600',
        stock: 60,
        description: 'Five stackable bands with handles and door anchor.',
        brand: 'FlexPro',
        rating: 4.4,
      },
      {
        name: 'Adjustable Weight Bench',
        category: 'equipment',
        price: 7999,
        imageUrl: 'https://picsum.photos/seed/bench/600/600',
        stock: 12,
        description: '6-position incline/decline bench, folds flat.',
        brand: 'IronCore',
        rating: 4.6,
      },
      {
        name: 'Cast Iron Kettlebell 16kg',
        category: 'equipment',
        price: 2499,
        imageUrl: 'https://picsum.photos/seed/kettlebell/600/600',
        stock: 30,
        description: 'Powder-coated cast iron kettlebell, wide handle.',
        brand: 'GripFit',
        rating: 4.7,
      },
      {
        name: 'Whey Protein Isolate 2kg',
        category: 'supplements',
        price: 3499,
        imageUrl: 'https://picsum.photos/seed/whey/600/600',
        stock: 50,
        description: '27g protein per scoop, low carb, chocolate.',
        brand: 'PureFuel',
        rating: 4.8,
      },
      {
        name: 'Creatine Monohydrate 250g',
        category: 'supplements',
        price: 899,
        imageUrl: 'https://picsum.photos/seed/creatine/600/600',
        stock: 80,
        description: 'Micronized creatine, 50 servings, unflavored.',
        brand: 'PureFuel',
        rating: 4.9,
      },
      {
        name: 'BCAA Energy (30 servings)',
        category: 'supplements',
        price: 1299,
        imageUrl: 'https://picsum.photos/seed/bcaa/600/600',
        stock: 45,
        description: '2:1:1 BCAAs with natural caffeine, fruit punch.',
        brand: 'PureFuel',
        rating: 4.3,
      },
      {
        name: 'Pre-Workout 300g',
        category: 'supplements',
        price: 1599,
        imageUrl: 'https://picsum.photos/seed/preworkout/600/600',
        stock: 35,
        description: 'Beta-alanine + citrulline blend, blue raspberry.',
        brand: 'PureFuel',
        rating: 4.5,
      },
    ];
    this.products = raw.map((p) => ({ id: randomUUID(), ...p }));
  }

  findAll(options: FindAllOptions = {}): Product[] {
    let result = [...this.products];

    if (options.category) {
      result = result.filter((p) => p.category === options.category);
    }
    if (options.search) {
      const q = options.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }
    switch (options.sort) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    return result;
  }

  findOne(id: string): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  create(dto: CreateProductDto): Product {
    const product: Product = { id: randomUUID(), rating: 0, ...dto };
    this.products.push(product);
    return product;
  }

  update(id: string, dto: UpdateProductDto): Product {
    const product = this.findOne(id);
    Object.assign(product, dto);
    return product;
  }

  remove(id: string): { id: string; deleted: boolean } {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) throw new NotFoundException('Product not found');
    this.products.splice(index, 1);
    return { id, deleted: true };
  }
}