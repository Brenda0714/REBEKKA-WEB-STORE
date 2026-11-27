import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- Necesario para el binding de los inputs ([ngModel])
import { ShopifyCheckoutService, ShippingRate } from '../services/shopify-checkout.service';
import { MercadoPagoService } from '../services/mercado-pago.service';
import { ShopService } from '../services/shop.service';
import { Router, RouterLink } from '@angular/router';

export type CheckoutStep = 'shipping' | 'payment' | 'confirmation';

interface OrderItem {
  name: string;
  color: string;
  size: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], // <-- Agregado FormsModule aquí
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {
  private shopifyService = inject(ShopifyCheckoutService);
  private mpService = inject(MercadoPagoService);
  private router = inject(Router);
  public shopService = inject(ShopService);

  // Estado reactivo de los pasos: 'shipping' | 'payment' | 'confirmation'
  currentStep = signal<CheckoutStep>('shipping');
  checkoutMessage = signal<string | null>(null);
  checkoutError = signal<string | null>(null);



  // ID del carrito activo en Shopify (Reemplaza con tu lógica real de obtención de Carrito ID)
  cartId = 'gid://shopify/Cart/YOUR_CART_ID';

  // Objeto de dirección enlazado al formulario HTML con [(ngModel)]
  addressForm = {
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    country: 'México',
    postalCode: '',
    phone: '',
    email: ''
  };

  // Datos de tarjeta enlazados con [(ngModel)]
  cardForm = {
    number: '',
    name: '',
    expiry: '',
    cvv: '',
    docType: 'INE',
    docNumber: ''
  };

  // Resumen del pedido
  orderSummary = {
    id: '#0297509',
    date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(),
    time: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()
  };

  // Estado con Signals de Angular para las tarifas de Shopify
  shippingRates = signal<ShippingRate[]>([]);
  isLoadingRates = signal<boolean>(false);
  selectedRate = signal<ShippingRate | null>(null);
  isProcessingPayment = signal<boolean>(false);

  // --- CÁLCULOS DINÁMICOS REACTIVOS ---

  get subtotal(): number {
    return this.shopService.cartSubtotal;
  }

  get shippingCost(): number {
    const rate = this.selectedRate();
    return rate ? parseFloat(rate.price.amount) : 0;
  }

  get finalTotal(): number {
    return this.subtotal + this.shippingCost;
  }

  // Ancho de la barra verde del stepper
  get progressWidthClass(): string {
    switch (this.currentStep()) {
      case 'confirmation':
        return 'w-full';
      case 'payment':
        return 'w-2/3';
      case 'shipping':
      default:
        return this.selectedRate() ? 'w-1/2' : 'w-1/3';
    }
  }

  // --- NAVEGACIÓN ENTRE PASOS ---

  goToStep(step: CheckoutStep): void {
    this.checkoutError.set(null);
    if (step === 'payment' && !this.selectedRate()) {
      this.checkoutError.set('Primero calcula y selecciona un método de envío.');
      return;
    }
    this.currentStep.set(step);
  }

  onAddressChange(): void {
    this.checkoutError.set(null);
    if (this.currentStep() === 'confirmation') {
      this.currentStep.set('shipping');
    }
  }

  // --- MÉTODOS DE SHOPIFY API ---

    fetchShopifyShippingRates(): void {
    if (!this.addressForm.postalCode || !this.addressForm.city) {
      alert('Por favor ingresa al menos la ciudad y el código postal para calcular las tarifas.');
      return;
    }

    this.isLoadingRates.set(true);

    this.shopifyService.getShippingRates(this.cartId, this.addressForm).subscribe({
      next: (rates) => {
        this.shippingRates.set(rates);
        if (rates.length > 0) {
          this.selectedRate.set(rates[0]);
        }
        this.isLoadingRates.set(false);
      },
      error: (err) => {
        console.error('Error al obtener tarifas de Shopify:', err);
        this.isLoadingRates.set(false);
      }
    });
  }

  selectRate(rate: ShippingRate): void {
    this.checkoutError.set(null);
    this.selectedRate.set(rate);
    this.currentStep.set('payment');
  }

  // --- PROCESAMIENTO DE PAGO CON MERCADO PAGO ---
  async onPayment(): Promise<void> {
    this.checkoutError.set(null);
    this.checkoutMessage.set(null);

    if (this.shopService.cartCount === 0) {
      this.checkoutError.set('Tu carrito está vacío.');
      return;
    }

    if (!this.selectedRate()) {
      this.checkoutError.set('Selecciona o calcula una tarifa de envío antes de pagar.');
      this.currentStep.set('shipping');
      return;
    }

    try {
      this.isProcessingPayment.set(true);
      this.currentStep.set('payment');

      const [month = '', yearShort = ''] = this.cardForm.expiry.split('/');
      const cleanYear = yearShort.trim().length === 2 ? `20${yearShort.trim()}` : yearShort.trim();

      const cardToken = await this.mpService.createCardToken({
        cardNumber: this.cardForm.number.replace(/\s+/g, ''),
        cardholderName: this.cardForm.name.trim(),
        cardExpirationMonth: month.trim(),
        cardExpirationYear: cleanYear,
        securityCode: this.cardForm.cvv.trim(),
        identificationType: this.cardForm.docType,
        identificationNumber: this.cardForm.docNumber.trim()
      });

      const fullAddress = [
        this.addressForm.address,
        this.addressForm.apartment,
        this.addressForm.city,
        this.addressForm.state,
        this.addressForm.postalCode,
        this.addressForm.country
      ]
        .map((part) => part?.trim())
        .filter(Boolean)
        .join(', ');

      this.shopService.createOrder({
        customerName: `${this.addressForm.firstName} ${this.addressForm.lastName}`.trim(),
        email: this.addressForm.email.trim(),
        phone: this.addressForm.phone.trim(),
        shippingAddress: fullAddress,
        shippingMethod: this.selectedRate()?.title || 'Estándar',
        shippingCost: this.shippingCost,
        paymentTokenId: cardToken.id
      });

      this.currentStep.set('confirmation');
      this.checkoutMessage.set('¡Pago procesado y orden confirmada correctamente!');
      this.isProcessingPayment.set(false);
    } catch (error) {
      console.error('Error al generar el token de Mercado Pago:', error);
      this.checkoutError.set('Ocurrió un error al procesar tu tarjeta. Verifica los datos.');
      this.isProcessingPayment.set(false);
    }
  }

  // --- ACCIONES DE USUARIO ---

  onCancel(): void {
    this.checkoutError.set(null);
    this.checkoutMessage.set(null);
    this.selectedRate.set(null);
    this.shippingRates.set([]);
    this.currentStep.set('shipping');
    this.router.navigate(['/category-catalog/mujer']);
  }
}
