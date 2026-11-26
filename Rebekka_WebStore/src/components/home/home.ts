import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
export type CollectionTab = 'TODAS' | 'VESTIDOS' | 'BLUSAS' | 'PANTALONES' | 'SHORTS'| 'CHAQUETAS' | 'CALZADO';
export type AccessoryTab = 'TODAS' | 'BOLSAS' | 'ARETES' | 'COLLARES' | 'ANILLOS' | 'LENTES';

export interface CatalogProduct {
  id: number;
  section: 'coleccion' | 'accesorios';
  tab: CollectionTab | AccessoryTab;
  categoryLabel: string;
  name: string;
  price: number;
  oldPrice?: number;
  reviewsCount?: number;
  rating: number;
  image: string;
  alt: string;
  imageClass?: string;
}

export interface FeedbackItem {
  id: number;
  name: string;
  handle: string;
  avatar: string;
  alt: string;
  rating: number;
  paragraphs: string[];
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
// Pestañas y estado de NUEVA COLECCIÓN
  readonly collectionTabs: CollectionTab[] = ['TODAS' , 'VESTIDOS' , 'BLUSAS' , 'PANTALONES' , 'SHORTS', 'CHAQUETAS' , 'CALZADO'];
  selectedCollectionTab = signal<CollectionTab>('TODAS');

  // Pestañas y estado de ACCESORIOS (misma lógica que Nueva Colección)
  readonly accessoryTabs: AccessoryTab[] = ['TODAS' , 'BOLSAS' , 'ARETES' , 'COLLARES' , 'ANILLOS' , 'LENTES'];
  selectedAccessoryTab = signal<AccessoryTab>('TODAS');

// Arreglo unificado de productos para ambas secciones
  readonly products = signal<CatalogProduct[]>([
    // --- NUEVA COLECCIÓN (ropa y calzado) ---
// --- VESTIDOS (4) ---
    {
      id: 1,
      section: 'coleccion',
      tab: 'VESTIDOS',
      categoryLabel: 'VESTIDOS',
      name: 'VESTIDO FLUIDO AZUL',
      price: 699.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80',
      alt: 'Vestido azul',
    },
    {
      id: 2,
      section: 'coleccion',
      tab: 'VESTIDOS',
      categoryLabel: 'VESTIDOS',
      name: 'VESTIDO VERANIEGO ROJO',
      price: 799.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80',
      alt: 'Vestido rojo elegante',
      imageClass: 'object-top',
    },
    {
      id: 3,
      section: 'coleccion',
      tab: 'VESTIDOS',
      categoryLabel: 'VESTIDOS',
      name: 'VESTIDO MIDI SATINADO',
      price: 899.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80',
      alt: 'Vestido midi satinado',
      imageClass: 'object-top',
    },
    {
      id: 4,
      section: 'coleccion',
      tab: 'VESTIDOS',
      categoryLabel: 'VESTIDOS',
      name: 'VESTIDO COCTEL NEGRO',
      price: 949.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=600&q=80',
      alt: 'Vestido negro de noche',
      imageClass: 'object-top',
    },

    // --- BLUSAS (4) ---
    {
      id: 5,
      section: 'coleccion',
      tab: 'BLUSAS',
      categoryLabel: 'BLUSAS',
      name: 'BLUSA FLUIDA EDITORIAL',
      price: 450.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=600&q=80',
      alt: 'Blusa de moda',
      imageClass: 'object-top',
    },
    {
      id: 6,
      section: 'coleccion',
      tab: 'BLUSAS',
      categoryLabel: 'BLUSAS',
      name: 'CAMISA CASUAL ESTAMPADA',
      price: 499.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80',
      alt: 'Camisa estampada',
    },
    {
      id: 7,
      section: 'coleccion',
      tab: 'BLUSAS',
      categoryLabel: 'BLUSAS',
      name: 'BLUSA CROP AMARILLA',
      price: 420.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
      alt: 'Top y blusa amarilla',
      imageClass: 'object-top',
    },
    {
      id: 8,
      section: 'coleccion',
      tab: 'BLUSAS',
      categoryLabel: 'BLUSAS',
      name: 'BLUSA SATÍN BLANCA',
      price: 520.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=600&q=80',
      alt: 'Blusa blanca elegante',
      imageClass: 'object-top',
    },

    // --- PANTALONES (4) ---
    {
      id: 9,
      section: 'coleccion',
      tab: 'PANTALONES',
      categoryLabel: 'PANTALONES',
      name: 'PANTALÓN SASTRE BEIGE',
      price: 699.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80',
      alt: 'Pantalón de vestir beige',
    },
    {
      id: 10,
      section: 'coleccion',
      tab: 'PANTALONES',
      categoryLabel: 'PANTALONES',
      name: 'JEANS RECTOS CLÁSICOS',
      price: 649.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80',
      alt: 'Jeans rectos de mezclilla',
    },
    {
      id: 11,
      section: 'coleccion',
      tab: 'PANTALONES',
      categoryLabel: 'PANTALONES',
      name: 'PANTALÓN WIDE LEG NEGRO',
      price: 720.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80',
      alt: 'Pantalón ancho negro',
    },
    {
      id: 12,
      section: 'coleccion',
      tab: 'PANTALONES',
      categoryLabel: 'PANTALONES',
      name: 'PANTALÓN CARGO URBANO',
      price: 680.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?auto=format&fit=crop&w=600&q=80',
      alt: 'Pantalón casual',
    },

    // --- SHORTS (4) ---
    {
      id: 13,
      section: 'coleccion',
      tab: 'SHORTS',
      categoryLabel: 'SHORTS',
      name: 'SHORT MEZCLILLA VERANO',
      price: 399.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=600&q=80',
      alt: 'Short de mezclilla',
    },
    {
      id: 14,
      section: 'coleccion',
      tab: 'SHORTS',
      categoryLabel: 'SHORTS',
      name: 'FALDA SHORT MIDI NEGRA',
      price: 450.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=600&q=80',
      alt: 'Falda short negra',
    },
    {
      id: 15,
      section: 'coleccion',
      tab: 'SHORTS',
      categoryLabel: 'SHORTS',
      name: 'SHORT LINO TIRO ALTO',
      price: 430.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=600&q=80',
      alt: 'Short de lino casual',
    },
    {
      id: 16,
      section: 'coleccion',
      tab: 'SHORTS',
      categoryLabel: 'SHORTS',
      name: 'SHORT SASTRE ELEGANTE',
      price: 480.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?auto=format&fit=crop&w=600&q=80',
      alt: 'Short sastre',
    },

    // --- CHAQUETAS (4) ---
    {
      id: 17,
      section: 'coleccion',
      tab: 'CHAQUETAS',
      categoryLabel: 'CHAQUETAS',
      name: 'CHAMARRA PIEL CLÁSICA',
      price: 1199.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80',
      alt: 'Chaqueta de cuero negra',
    },
    {
      id: 18,
      section: 'coleccion',
      tab: 'CHAQUETAS',
      categoryLabel: 'CHAQUETAS',
      name: 'BLAZER ESTRUCTURADO',
      price: 999.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80',
      alt: 'Blazer casual',
    },
    {
      id: 19,
      section: 'coleccion',
      tab: 'CHAQUETAS',
      categoryLabel: 'CHAQUETAS',
      name: 'CHAQUETA DENIM OVERSIZE',
      price: 850.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80',
      alt: 'Chaqueta de mezclilla',
    },
    {
      id: 20,
      section: 'coleccion',
      tab: 'CHAQUETAS',
      categoryLabel: 'CHAQUETAS',
      name: 'GABARDINA CLÁSICA CAMEL',
      price: 1299.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=600&q=80',
      alt: 'Abrigo ligero camel',
    },

    // --- CALZADO (4) ---
    {
      id: 21,
      section: 'coleccion',
      tab: 'CALZADO',
      categoryLabel: 'CALZADO',
      name: 'TACONES PEDRERÍA',
      price: 899.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80',
      alt: 'Tacones con pedrería',
    },
    {
      id: 22,
      section: 'coleccion',
      tab: 'CALZADO',
      categoryLabel: 'CALZADO',
      name: 'TENIS URBANOS BLANCOS',
      price: 799.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80',
      alt: 'Tenis blancos',
    },
    {
      id: 23,
      section: 'coleccion',
      tab: 'CALZADO',
      categoryLabel: 'CALZADO',
      name: 'BOTINES PIEL NEGROS',
      price: 1099.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=600&q=80',
      alt: 'Botines negros',
    },
    {
      id: 24,
      section: 'coleccion',
      tab: 'CALZADO',
      categoryLabel: 'CALZADO',
      name: 'SANDALIAS TACÓN MINIMAL',
      price: 749.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=600&q=80',
      alt: 'Sandalias de tacón',
    },

    // --- ACCESORIOS (misma estructura de datos y comportamiento) ---
// --- BOLSAS (4) ---
    {
      id: 101,
      section: 'accesorios',
      tab: 'BOLSAS',
      categoryLabel: 'BOLSAS',
      name: 'BOLSO ESTRUCTURADO ROJO',
      price: 650.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
      alt: 'Bolso estructurado',
    },
    {
      id: 102,
      section: 'accesorios',
      tab: 'BOLSAS',
      categoryLabel: 'BOLSAS',
      name: 'BOLSO TEJIDO TERRACOTA',
      price: 590.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80',
      alt: 'Bolso tejido',
    },
    {
      id: 103,
      section: 'accesorios',
      tab: 'BOLSAS',
      categoryLabel: 'BOLSAS',
      name: 'BOLSO CROSSBODY NEGRO',
      price: 620.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
      alt: 'Bolso negro clásico',
    },
    {
      id: 104,
      section: 'accesorios',
      tab: 'BOLSAS',
      categoryLabel: 'BOLSAS',
      name: 'TOTE BAG MINIMALISTA',
      price: 540.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=600&q=80',
      alt: 'Tote bag elegante',
    },

    // --- ARETES (4) ---
    {
      id: 105,
      section: 'accesorios',
      tab: 'ARETES',
      categoryLabel: 'ARETES',
      name: 'ARETES DORADOS ESTILO',
      price: 280.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=600&q=80',
      alt: 'Aretes dorados',
    },
    {
      id: 106,
      section: 'accesorios',
      tab: 'ARETES',
      categoryLabel: 'ARETES',
      name: 'ARETES CRISTAL AZUL',
      price: 320.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
      alt: 'Aretes de pedrería',
    },
    {
      id: 107,
      section: 'accesorios',
      tab: 'ARETES',
      categoryLabel: 'ARETES',
      name: 'ARRACADAS CLÁSICAS ORO',
      price: 260.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80',
      alt: 'Arracadas doradas',
    },
    {
      id: 108,
      section: 'accesorios',
      tab: 'ARETES',
      categoryLabel: 'ARETES',
      name: 'ARETES PERLA DELICADOS',
      price: 290.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80',
      alt: 'Aretes con perla',
    },

    // --- COLLARES (4) ---
    {
      id: 109,
      section: 'accesorios',
      tab: 'COLLARES',
      categoryLabel: 'COLLARES',
      name: 'COLLAR CADENA DELICADA',
      price: 340.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
      alt: 'Collar dorado',
    },
    {
      id: 110,
      section: 'accesorios',
      tab: 'COLLARES',
      categoryLabel: 'COLLARES',
      name: 'COLLAR PERLAS CLÁSICO',
      price: 380.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=600&q=80',
      alt: 'Collar de perlas',
    },
    {
      id: 111,
      section: 'accesorios',
      tab: 'COLLARES',
      categoryLabel: 'COLLARES',
      name: 'GARGANTILLA DORADA FINA',
      price: 310.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80',
      alt: 'Gargantilla dorada',
    },
    {
      id: 112,
      section: 'accesorios',
      tab: 'COLLARES',
      categoryLabel: 'COLLARES',
      name: 'COLLAR DIJE MINIMAL',
      price: 350.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=600&q=80',
      alt: 'Collar con dije',
    },

    // --- ANILLOS (4) ---
    {
      id: 113,
      section: 'accesorios',
      tab: 'ANILLOS',
      categoryLabel: 'ANILLOS',
      name: 'ANILLO DETALLE PIEDRA',
      price: 270.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80',
      alt: 'Anillo con piedra',
    },
    {
      id: 114,
      section: 'accesorios',
      tab: 'ANILLOS',
      categoryLabel: 'ANILLOS',
      name: 'SET ANILLOS DORADOS',
      price: 310.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80',
      alt: 'Set de anillos',
    },
    {
      id: 115,
      section: 'accesorios',
      tab: 'ANILLOS',
      categoryLabel: 'ANILLOS',
      name: 'ANILLO SOLITARIO PLATA',
      price: 290.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80',
      alt: 'Anillo plateado',
    },
    {
      id: 116,
      section: 'accesorios',
      tab: 'ANILLOS',
      categoryLabel: 'ANILLOS',
      name: 'ANILLO SELLO ORGÁNICO',
      price: 280.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80',
      alt: 'Anillo dorado moderno',
    },

    // --- LENTES (4) ---
    {
      id: 117,
      section: 'accesorios',
      tab: 'LENTES',
      categoryLabel: 'LENTES',
      name: 'LENTES DE SOL CLÁSICOS',
      price: 420.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
      alt: 'Lentes de sol negros',
    },
    {
      id: 118,
      section: 'accesorios',
      tab: 'LENTES',
      categoryLabel: 'LENTES',
      name: 'LENTES CAT EYE RETRO',
      price: 450.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80',
      alt: 'Lentes de sol estilo retro',
    },
    {
      id: 119,
      section: 'accesorios',
      tab: 'LENTES',
      categoryLabel: 'LENTES',
      name: 'LENTES ARMAZÓN DORADO',
      price: 470.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80',
      alt: 'Lentes armazón metálico',
    },
    {
      id: 120,
      section: 'accesorios',
      tab: 'LENTES',
      categoryLabel: 'LENTES',
      name: 'LENTES CAREY EDITORIAL',
      price: 440.00,
      rating: 5,
      image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=600&q=80',
      alt: 'Lentes estilo carey',
    },
  ]);

  readonly feedbacks = signal<FeedbackItem[]>([
    {
      id: 1,
      name: 'Sofía',
      handle: '@sofia_mty',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      alt: 'Foto de Sofía',
      rating: 5,
      paragraphs: [
        'La calidad de las prendas superó mis expectativas; la tela se siente suave y el corte queda increíble desde el primer uso.',
        'El envío llegó rápido y bien empacado. Definitivamente volvería a pedir para armar más looks.',
      ],
    },
    {
      id: 2,
      name: 'Valeria',
      handle: '@valeria_style',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      alt: 'Foto de Valeria',
      rating: 5,
      paragraphs: [
        'Pedí un vestido y unos accesorios para combinar y todo llegó tal cual en las fotos, con muy buenos acabados.',
        'Me encanta que las piezas son versátiles y súper fáciles de combinar para el día o una salida especial.',
      ],
    },
    {
      id: 3,
      name: 'Camila',
      handle: '@camila_closet',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
      alt: 'Foto de Camila',
      rating: 5,
      paragraphs: [
        'Excelente relación calidad-precio. Las tallas corresponden bien y los detalles de cada prenda hacen toda la diferencia.',
        'La atención fue muy buena y la experiencia de compra en la página es súper práctica.',
      ],
    },
  ]);


  // Semillas/listas aleatorias para cuando se selecciona 'TODAS'
  private randomCollection = signal<CatalogProduct[]>(this.getShuffledSection('coleccion'));
  private randomAccessories = signal<CatalogProduct[]>(this.getShuffledSection('accesorios'));

  private getShuffledSection(section: 'coleccion' | 'accesorios'): CatalogProduct[] {
    const list = this.products().filter((item) => item.section === section);
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, 4);
  }

  readonly filteredCollection = computed(() => {
    const active = this.selectedCollectionTab();
    if (active === 'TODAS') {
      return this.randomCollection();
    }

    return this.products()
      .filter((item) => item.section === 'coleccion' && item.tab === active)
      .sort((a, b) => b.id - a.id)
      .slice(0, 4);
  });

  readonly filteredAccessories = computed(() => {
    const active = this.selectedAccessoryTab();
    if (active === 'TODAS') {
      return this.randomAccessories();
    }

    return this.products()
      .filter((item) => item.section === 'accesorios' && item.tab === active)
      .sort((a, b) => b.id - a.id)
      .slice(0, 4);
  });

  private buildFourItems(matches: CatalogProduct[], fallbackSectionList: CatalogProduct[]): CatalogProduct[] {
    const selected = [...matches];
    if (selected.length < 4) {
      const existingIds = new Set(selected.map((p) => p.id));
      for (const item of fallbackSectionList) {
        if (!existingIds.has(item.id)) {
          selected.push(item);
          existingIds.add(item.id);
        }
        if (selected.length === 4) break;
      }
    }
    return selected.slice(0, 4);
  }


  selectCollectionTab(tab: CollectionTab): void {
    this.selectedCollectionTab.set(tab);
    if (tab === 'TODAS') {
      this.randomCollection.set(this.getShuffledSection('coleccion'));
    }
  }

  selectAccessoryTab(tab: AccessoryTab): void {
    this.selectedAccessoryTab.set(tab);
    if (tab === 'TODAS') {
      this.randomAccessories.set(this.getShuffledSection('accesorios'));
    }
  }

  getStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(Math.max(0, 5 - rating));
  }

  toggleFavorite(event: Event, product: CatalogProduct): void {
    event.stopPropagation();
    event.preventDefault();
    // Aquí conectas tu servicsio de favoritos
    console.log('Favorito:', product.name);
  }

  addToCart(event: Event, product: CatalogProduct): void {
    event.stopPropagation();
    event.preventDefault();
    // Aquí conectas tu servicio de carrito
    console.log('Agregado al carrito:', product.name);
  }
}
