import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ShopService } from '../services/shop.service';

interface ColorOption {
  name: string;
  bgClass: string;
}

export interface CatalogProduct {
  id: number;
  title: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  images?: string[];
  description?: string;
  color: string;
  size: string;
  gender?: 'mujer' | 'hombre';
  isNew?: boolean;
  onSale?: boolean;
}

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  public shopService = inject(ShopService);



// Catálogo base para relacionar productos reales del catálogo
  private readonly catalogItems: CatalogProduct[] = [
    { id: 1, title: 'Camisa formal negra', category: 'Camisas', price: 799.00, rating: 5, reviewsCount: 5, image: 'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA2_1.avif', color: 'blue', size: 'L', gender: 'hombre', isNew: true },
    { id: 2, title: 'Pantalón caqui casual', category: 'Pantalones', price: 899.00, rating: 5, reviewsCount: 5, image: 'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON1_1.jpg', color: 'orange', size: 'M', gender: 'hombre' },
    { id: 3, title: 'Jeans de mezclilla', category: 'Pantalones', price: 999.00, rating: 5, reviewsCount: 5, image: 'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON2_1.avif', color: 'blue', size: 'L', gender: 'hombre', isNew: true },
    { id: 4, title: 'Camisa tipo polo', category: 'Camisas', price: 499.00, originalPrice: 899.00, rating: 5, reviewsCount: 21, image: 'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA3_1.avif', color: 'black', size: 'S', gender: 'hombre', onSale: true },
    { id: 5, title: 'Pantalón casual gris', category: 'Pantalones', price: 599.00, originalPrice: 999.00, rating: 5, reviewsCount: 21, image: 'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON3_1.avif', color: 'black', size: 'S', gender: 'hombre', onSale: true },
    { id: 6, title: 'Camisa casual de manga corta', category: 'Camisas', price: 699.00, rating: 5, reviewsCount: 5, image: 'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA1_1.jpg', color: 'orange', size: 'M', gender: 'hombre' },
    { id: 7, title: 'Pantalón casual de lino', category: 'Pantalones', price: 699.00, originalPrice: 1299.00, rating: 5, reviewsCount: 12, image: 'assets/img/ROPA/MUJER/PANTALONES/PANTALON3_1.jpg', color: 'blue', size: 'S', gender: 'mujer', onSale: true },
    { id: 8, title: 'Vestido veraniego elegante', category: 'Vestidos', price: 1199.00, rating: 5, reviewsCount: 5, image: 'assets/img/ROPA/MUJER/VESTIDOS/VESTIDO1_1.jpg', color: 'red', size: 'M', gender: 'mujer', isNew: true },
    { id: 9, title: 'Pantalón de vestir elegante', category: 'Pantalones', price: 899.00, rating: 5, reviewsCount: 8, image: 'assets/img/ROPA/MUJER/PANTALONES/PANTALON2_1.avif', color: 'black', size: 'L', gender: 'mujer' },
    { id: 10, title: 'Vestido largo de noche', category: 'Vestidos', price: 1499.00, rating: 5, reviewsCount: 8, image: 'assets/img/ROPA/MUJER/VESTIDOS/VESTIDO2_1.jpg', color: 'red', size: 'L', gender: 'mujer' },
    { id: 11, title: 'Vestido casual estampado', category: 'Vestidos', price: 799.00, originalPrice: 1399.00, rating: 5, reviewsCount: 12, image: 'assets/img/ROPA/MUJER/VESTIDOS/VESTIDO3_1.jpg', color: 'purple', size: 'S', gender: 'mujer', onSale: true },
    { id: 12, title: 'Pantalón tipo cargo moderno', category: 'Pantalones', price: 849.00, rating: 5, reviewsCount: 5, image: 'assets/img/ROPA/MUJER/PANTALONES/PANTALON1_1.jpg', color: 'green', size: 'M', gender: 'mujer', isNew: true },
    { id: 13, title: 'Blusa blanca formal', category: 'Blusas', price: 599.00, rating: 5, reviewsCount: 5, image: 'assets/img/ROPA/MUJER/BLUSAS/BLUSA1_1.jpg', color: 'white', size: 'M', gender: 'mujer', isNew: true },
  ];

  // Galerías y descripciones detalladas por ID
  private readonly detailsById: Record<
    number,
    { description: string; images: string[]; category: string; gender?: 'mujer' | 'hombre'; reviewsCount: number }
  > = {
    1: {
      category: 'Camisas',
      gender: 'hombre',
      reviewsCount: 5,
      description: 'Camisa formal negra para hombre, diseñada para máxima comodidad y un estilo elegante y moderno.',
      images: [
        'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA2_1.avif',
        'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA2_2.avif',
        'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA2_3.avif',
        'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA2_4.avif',
      ],
    },
    2: {
      category: 'Pantalones',
      gender: 'hombre',
      reviewsCount: 5,
      description: 'Pantalón caqui casual de corte moderno, ideal para un look versátil y cómodo del día a día.',
      images: [
        'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON1_1.jpg',
        'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON1_2.jpg',
        'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON1_3.jpg',
        'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON1_4.jpg',
      ],
    },
    3: {
      category: 'Pantalones',
      gender: 'hombre',
      reviewsCount: 5,
      description: 'Jeans de mezclilla resistentes y de gran durabilidad, con ajuste perfecto para cualquier ocasión.',
      images: [
        'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON2_1.avif',
        'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON2_2.avif',
        'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON2_3.avif',
        'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON2_4.avif',
      ],
    },
    4: {
      category: 'Camisas',
      gender: 'hombre',
      reviewsCount: 21,
      description: 'Camisa tipo polo clásica, suave al tacto, transpirable y perfecta para un estilo casual relajado.',
      images: [
        'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA3_1.avif',
        'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA3_2.avif',
        'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA3_3.avif',
        'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA3_4.avif',
      ],
    },
    5: {
      category: 'Pantalones',
      gender: 'hombre',
      reviewsCount: 21,
      description: 'Pantalón casual gris en oferta, cómodo, ligero y fácil de combinar con cualquier camisa o playera.',
      images: [
        'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON3_1.avif',
        'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON3_2.avif',
        'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON3_3.avif',
        'assets/img/ROPA/HOMBRE/PANTALONES/PANTALON3_4.avif',
      ],
    },
    6: {
      category: 'Camisas',
      gender: 'hombre',
      reviewsCount: 5,
      description: 'Camisa casual de manga corta fresca y ligera, ideal para climas cálidos o días de descanso.',
      images: [
        'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA1_1.jpg',
        'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA1_2.jpg',
        'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA1_3.jpg',
        'assets/img/ROPA/HOMBRE/CAMISAS/CAMISA1_4.jpg',
      ],
    },
    7: {
      category: 'Pantalones',
      gender: 'mujer',
      reviewsCount: 12,
      description: 'Pantalón de lino ligero y transpirable, excelente opción en rebaja para un look fresco y chic.',
      images: [
        'assets/img/ROPA/MUJER/PANTALONES/PANTALON3_1.jpg',
        'assets/img/ROPA/MUJER/PANTALONES/PANTALON3_2.jpg',
        'assets/img/ROPA/MUJER/PANTALONES/PANTALON3_3.jpg',
        'assets/img/ROPA/MUJER/PANTALONES/PANTALON3_4.jpg',
      ],
    },
    8: {
      category: 'Vestidos',
      gender: 'mujer',
      reviewsCount: 5,
      description: 'Vestido veraniego con diseño elegante y fluido, ideal para eventos al aire libre y paseos.',
      images: [
        'assets/img/ROPA/MUJER/VESTIDOS/VESTIDO1_1.jpg',
        'assets/img/ROPA/MUJER/VESTIDOS/VESTIDO1_2.jpg',
        'assets/img/ROPA/MUJER/VESTIDOS/VESTIDO1_3.jpg',
        'assets/img/ROPA/MUJER/VESTIDOS/VESTIDO1_4.jpg',
      ],
    },
    9: {
      category: 'Pantalones',
      gender: 'mujer',
      reviewsCount: 8,
      description: 'Pantalón de vestir elegante con caída limpia, ideal para oficina o eventos formales.',
      images: [
        'assets/img/ROPA/MUJER/PANTALONES/PANTALON2_1.avif',
        'assets/img/ROPA/MUJER/PANTALONES/PANTALON2_2.avif',
        'assets/img/ROPA/MUJER/PANTALONES/PANTALON2_3.avif',
        'assets/img/ROPA/MUJER/PANTALONES/PANTALON2_4.avif',
      ],
    },
    10: {
      category: 'Vestidos',
      gender: 'mujer',
      reviewsCount: 8,
      description: 'Sofisticado vestido largo de noche diseñado para resaltar tu figura en ocasiones especiales.',
      images: [
        'assets/img/ROPA/MUJER/VESTIDOS/VESTIDO2_1.jpg',
        'assets/img/ROPA/MUJER/VESTIDOS/VESTIDO1_1.jpg',
      ],
    },
    11: {
      category: 'Vestidos',
      gender: 'mujer',
      reviewsCount: 12,
      description: 'Hermoso vestido casual con estampado colorido, cómodo y fresco para usar todos los días.',
      images: [
        'assets/img/ROPA/MUJER/VESTIDOS/VESTIDO3_1.jpg',
        'assets/img/ROPA/MUJER/VESTIDOS/VESTIDO3_2.jpg',
        'assets/img/ROPA/MUJER/VESTIDOS/VESTIDO3_3.jpg',
        'assets/img/ROPA/MUJER/VESTIDOS/VESTIDO3_4.jpg',
      ],
    },
    12: {
      category: 'Pantalones',
      gender: 'mujer',
      reviewsCount: 5,
      description: 'Pantalón cargo moderno para mujer, con múltiples bolsillos y un estilo urbano muy actual.',
      images: [
        'assets/img/ROPA/MUJER/PANTALONES/PANTALON1_1.jpg',
        'assets/img/ROPA/MUJER/PANTALONES/PANTALON1_2.jpg',
        'assets/img/ROPA/MUJER/PANTALONES/PANTALON1_3.jpg',
        'assets/img/ROPA/MUJER/PANTALONES/PANTALON1_4.jpg',
      ],
    },
    13: {
      category: 'Blusas',
      gender: 'mujer',
      reviewsCount: 5,
      description: 'Blusa blanca formal y elegante, corte clásico indispensable para la oficina o juntas importantes.',
      images: [
        'assets/img/ROPA/MUJER/BLUSAS/BLUSA1_1.jpg',
        'assets/img/ROPA/MUJER/BLUSAS/BLUSA1_2.jpg',
        'assets/img/ROPA/MUJER/BLUSAS/BLUSA1_3.jpg',
        'assets/img/ROPA/MUJER/BLUSAS/BLUSA1_4.jpg',
      ],
    },
  };

// Estado del producto activo
  product: {
    id: number;
    title: string;
    category: string;
    price: number;
    originalPrice?: number;
    rating: number;
    reviewsCount: number;
    description: string;
    images: string[];
    gender?: 'mujer' | 'hombre';
  } = {
    id: 8,
    title: 'Vestido veraniego elegante',
    category: 'Vestidos',
    price: 1199.00,
    rating: 5,
    reviewsCount: 5,
    description: '',
    images: [],
    gender: 'mujer',
  };

  relatedProducts = signal<CatalogProduct[]>([]);

// Estados interactivos
  selectedImage: string = '';
  selectedSize: string = 'M';
  quantity: number = 1;

  // Lista de colores
  colors: ColorOption[] = [
    { name: 'Red', bgClass: 'bg-red-500' },
    { name: 'Pink', bgClass: 'bg-pink-300' },
    { name: 'White', bgClass: 'bg-gray-200' },
    { name: 'Blue', bgClass: 'bg-indigo-900' },
    { name: 'Green', bgClass: 'bg-emerald-500' },
    { name: 'Yellow', bgClass: 'bg-amber-400' }
  ];
  selectedColor: ColorOption = this.colors[0];

  // Tallas disponibles
  sizes: string[] = ['S', 'M', 'L', 'XL', 'XXL'];

  // Estados de acordeones
  shippingOpen: boolean = false;
  faqOpen: boolean = false;

ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const idParam = Number(params.get('id')) || 8;
      const base = this.catalogItems.find((p) => p.id === idParam) ?? this.catalogItems[0];
      const extra = this.detailsById[base.id];

      const gallery = extra?.images?.length ? extra.images : [base.image];
      this.product = {
        id: base.id,
        title: base.title,
        category: extra?.category ?? base.category,
        price: base.price,
        originalPrice: base.originalPrice,
        rating: base.rating,
        reviewsCount: extra?.reviewsCount ?? base.reviewsCount,
        description: extra?.description ?? `${base.title} disponible en ${base.category}.`,
        images: gallery,
        gender: extra?.gender ?? base.gender,
      };

      this.selectedImage = gallery[0] ?? '';
      this.selectedSize = base.size || 'M';
      this.quantity = 1;

      this.relatedProducts.set(this.buildRelatedProducts(base, this.catalogItems));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  private buildRelatedProducts(target: CatalogProduct, all: CatalogProduct[]): CatalogProduct[] {
    const others = all.filter((p) => p.id !== target.id);

    // 1. Misma categoría y mismo género
    const exactMatch = others.filter(
      (p) => p.category === target.category && p.gender === target.gender
    );

    // 2. Mismo género o misma categoría
    const partialMatch = others.filter(
      (p) =>
        !exactMatch.some((e) => e.id === p.id) &&
        (p.category === target.category || (target.gender && p.gender === target.gender))
    );

    // 3. Resto del catálogo para completar 4
    const remaining = others.filter(
      (p) =>
        !exactMatch.some((e) => e.id === p.id) &&
        !partialMatch.some((m) => m.id === p.id)
    );

    return [...exactMatch, ...partialMatch, ...remaining].slice(0, 4);
  }

  selectImage(img: string): void {
    this.selectedImage = img;
  }

  selectColor(color: ColorOption): void {
    this.selectedColor = color;
  }

  selectSize(size: string): void {
    this.selectedSize = size;
  }

  incrementQuantity(): void {
    this.quantity++;
  }

  decrementQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  toggleShipping(): void {
    this.shippingOpen = !this.shippingOpen;
  }

  toggleFaq(): void {
    this.faqOpen = !this.faqOpen;
  }

  addToCart(): void {
    const productForCart: any = {
      id: this.product.id,
      title: this.product.title,
      category: this.product.category,
      price: this.product.price,
      originalPrice: this.product.originalPrice,
      rating: this.product.rating,
      reviewsCount: this.product.reviewsCount,
      image: this.selectedImage || this.product.images[0] || '',
      color: this.selectedColor.name,
      size: this.selectedSize,
      quantity: this.quantity,
      gender: this.product.gender,
    };

    this.shopService.addToCart(productForCart);
  }

  viewAllRelated(): void {
    const section = this.product.gender ?? 'mujer';
    this.router.navigate(['/category-catalog', section]);
  }

}
