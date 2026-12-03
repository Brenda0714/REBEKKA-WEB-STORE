import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product, ShopService } from '../services/shop.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html'
})
export class CartComponent {
  public shopService = inject(ShopService);

  // Muestra los colores en español aunque vengan en inglés desde el catálogo
  private readonly colorNames: Record<string, string> = {
    red: 'Rojo', pink: 'Rosa', white: 'Blanco', blue: 'Azul', green: 'Verde',
    yellow: 'Amarillo', black: 'Negro', orange: 'Naranja', purple: 'Morado',
    gray: 'Gris', beige: 'Beige', brown: 'Café'
  };

  // Porcentaje de la barra de envío gratis
  get freeShippingProgress(): number {
    const min = this.shopService.FREE_SHIPPING_MIN;
    if (!min) return 100;
    return Math.min(100, (this.shopService.cartSubtotal / min) * 100);
  }

  colorLabel(color?: string): string {
    if (!color) return '';
    return this.colorNames[color.toLowerCase()] ?? color;
  }

  lineTotal(item: Product): number {
    return item.price * (item.quantity || 1);
  }

  goToCheckout(): void {
    this.shopService.proceedToCheckout();
  }
}
