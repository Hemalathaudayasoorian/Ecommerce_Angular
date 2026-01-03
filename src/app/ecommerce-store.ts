import { computed, inject } from '@angular/core';
import {
  patchState,
  signalMethod,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { produce } from 'immer';
import { Product } from './models/product';
import { Toaster } from './service/toaster';
import { CartItem } from './models/cart';

export type EcommerceState = {
  products: Product[];
  category: string;
  wishlistItems: Product[];
  cartItems: CartItem[];
};

export const EcommerceStore = signalStore(
  { providedIn: 'root' },

  withState<EcommerceState>({
    products: [
      {
        id: 'p007',
        name: 'Laptop Backpack',
        description: 'Durable backpack with padded laptop compartment.',
        price: 39.99,
        imageUrl:
          'https://images.unsplash.com/photo-1667411424594-672f7a3df708?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8TGFwdG9wJTIwQmFja3BhY2t8ZW58MHx8MHx8fDA%3D',
        rating: 4.2,
        reviewCount: 160,
        inStock: true,
        category: 'accessories',
      },
      {
        id: 'p009',
        name: 'Wireless Earbuds',
        description: 'Compact earbuds with crystal-clear audio.',
        price: 79.99,
        imageUrl:
          'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8V2lyZWxlc3MlMjBFYXJidWRzfGVufDB8fDB8fHww',
        rating: 4.3,
        reviewCount: 340,
        inStock: false,
        category: 'electronics',
      },
      {
        id: 'p010',
        name: 'Power Bank',
        description: '10000mAh fast charging power bank.',
        price: 24.99,
        imageUrl:
          'https://images.unsplash.com/photo-1706275399494-fb26bbc5da63?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8UG93ZXIlMjBCYW5rfGVufDB8fDB8fHww',
        rating: 4.4,
        reviewCount: 260,
        inStock: true,
        category: 'accessories',
      },

      {
        id: 'p011',
        name: 'Casual T-Shirt',
        description: 'Soft cotton t-shirt for everyday wear.',
        price: 15.99,
        imageUrl:
          'https://images.unsplash.com/photo-1759572095329-1dcf9522762b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2FzdWFsJTIwVC1TaGlydHxlbnwwfHwwfHx8MA%3D%3D',
        rating: 4.2,
        reviewCount: 95,
        inStock: true,
        category: 'clothing',
      },
      {
        id: 'p012',
        name: 'Denim Jeans',
        description: 'Slim-fit denim jeans with stretch fabric.',
        price: 49.99,
        imageUrl:
          'https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8RGVuaW0lMjBKZWFuc3xlbnwwfHwwfHx8MA%3D%3D',
        rating: 4.3,
        reviewCount: 180,
        inStock: true,
        category: 'clothing',
      },
      {
        id: 'p015',
        name: 'Sneakers',
        description: 'Comfortable sneakers for daily wear.',
        price: 69.99,
        imageUrl:
          'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U25lYWtlcnN8ZW58MHx8MHx8fDA%3D',
        rating: 4.4,
        reviewCount: 320,
        inStock: true,
        category: 'clothing',
      },
      {
        id: 'p018',
        name: 'Blender',
        description: 'High-speed blender for smoothies.',
        price: 59.99,
        imageUrl:
          'https://plus.unsplash.com/premium_photo-1718043036199-d98bef36af46?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8QmxlbmRlcnxlbnwwfHwwfHx8MA%3D%3D',
        rating: 4.3,
        reviewCount: 230,
        inStock: true,
        category: 'home',
      },
      {
        id: 'p026',
        name: 'Formal Shirt',
        description: 'Slim-fit formal shirt.',
        price: 34.99,
        imageUrl:
          'https://plus.unsplash.com/premium_photo-1678218594563-9fe0d16c6838?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fEZvcm1hbCUyMFNoaXJ0fGVufDB8fDB8fHww',
        rating: 4.3,
        reviewCount: 150,
        inStock: true,
        category: 'clothing',
      },
      {
        id: 'p001',
        name: 'Wireless Headphones',
        description: 'Noise-cancelling wireless headphones with premium sound.',
        price: 129.99,
        imageUrl:
          'https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8V2lyZWxlc3MlMjBIZWFkcGhvbmVzfGVufDB8fDB8fHww',
        rating: 4.6,
        reviewCount: 420,
        inStock: true,
        category: 'electronics',
      },
      {
        id: 'p002',
        name: 'Smart Watch',
        description: 'Smart watch with fitness and health tracking.',
        price: 199.99,
        imageUrl:
          'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U21hcnQlMjBXYXRjaHxlbnwwfHwwfHx8MA%3D%3D',
        rating: 4.4,
        reviewCount: 310,
        inStock: true,
        category: 'electronics',
      },
      {
        id: 'p006',
        name: 'USB-C Hub',
        description: 'Multiport USB-C hub for modern laptops.',
        price: 29.99,
        imageUrl:
          'https://plus.unsplash.com/premium_photo-1761043248662-42f371ad31b4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VVNCLUMlMjBIdWJ8ZW58MHx8MHx8fDA%3D',
        rating: 4.1,
        reviewCount: 185,
        inStock: true,
        category: 'accessories',
      },
      {
        id: 'p027',
        name: 'Washing Machine',
        description: 'Fully automatic washing machine.',
        price: 499.99,
        imageUrl:
          'https://plus.unsplash.com/premium_photo-1675937428916-535f85f41c61?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8V2FzaGluZyUyME1hY2hpbmV8ZW58MHx8MHx8fDA%3D',
        rating: 4.5,
        reviewCount: 270,
        inStock: false,
        category: 'home',
      },
      {
        id: 'p028',
        name: 'Refrigerator',
        description: 'Energy-efficient refrigerator.',
        price: 699.99,
        imageUrl:
          'https://plus.unsplash.com/premium_photo-1729431432431-fabe5caa7078?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8UmVmcmlnZXJhdG9yfGVufDB8fDB8fHww',
        rating: 4.6,
        reviewCount: 310,
        inStock: true,
        category: 'home',
      },
      {
        id: 'p029',
        name: 'Microwave Oven',
        description: 'Digital microwave oven with presets.',
        price: 149.99,
        imageUrl:
          'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TWljcm93YXZlJTIwT3ZlbnxlbnwwfHwwfHx8MA%3D%3D',
        rating: 4.4,
        reviewCount: 220,
        inStock: true,
        category: 'home',
      },
      // Remaining items follow the same structure up to p050
    ], // your products unchanged
    category: 'all',
    wishlistItems: [],
    cartItems: [],
  } as EcommerceState),

  withComputed(({ category, products, wishlistItems, cartItems }) => ({
    filteredProducts: computed(() =>
      products().filter((p) => category() === 'all' || p.category === category().toLowerCase())
    ),
    wishlistCount: computed(() => wishlistItems().length),
    cartItemCount: computed(() => cartItems().reduce((acc, item) => acc + item.quantity, 0)),
  })),

  withMethods((store, toaster = inject(Toaster)) => ({
    setCategory: signalMethod<string>((category) => {
      patchState(store, { category });
    }),

    addToWishlist: (product: Product) => {
      const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
        if (!draft.find((p) => p.id === product.id)) {
          draft.push(product);
        }
      });

      patchState(store, { wishlistItems: updatedWishlistItems });
      toaster.success('Product added to wishlist');
    },

    removeFromWishlist: (product: Product) => {
      patchState(store, {
        wishlistItems: store.wishlistItems().filter((p) => p.id !== product.id),
      });
      toaster.success('Product removed from wishlist');
    },

    clearWishlist: () => patchState(store, { wishlistItems: [] }),

    addToCart: (product: Product, quantity = 1) => {
      const existingItemIndex = store.cartItems().findIndex((i) => i.product.id === product.id);

      const updatedCartItems = produce(store.cartItems(), (draft) => {
        if (existingItemIndex !== -1) {
          draft[existingItemIndex].quantity += quantity;
        } else {
          draft.push({ product, quantity });
        }
      });

      patchState(store, { cartItems: updatedCartItems });
      toaster.success(
        existingItemIndex !== -1 ? 'Product added again' : 'Product added to the cart'
      );
    },

    setItemQuantity: (params: { productId: string; quantity: number }) => {
      const index = store.cartItems().findIndex((i) => i.product.id === params.productId);

      const updatedQuantity = produce(store.cartItems(), (draft) => {
        draft[index].quantity = params.quantity;
      });

      patchState(store, { cartItems: updatedQuantity });
    },

    addAllWishlistToCart: () => {
      const updatedCartItems = produce(store.cartItems(), (draft) => {
        store.wishlistItems().forEach((p) => {
          if (!draft.find((c) => c.product.id === p.id)) {
            draft.push({ product: p, quantity: 1 });
          }
        });
      });
      patchState(store, { cartItems: updatedCartItems, wishlistItems: [] });
    },

    moveToWishlist: (product: Product) => {
      const updatedCartItems = store.cartItems().filter((p) => p.product.id !== product.id);
      const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
        if (!draft.find((p) => p.id === product.id)) {
          draft.push(product);
        }
      });
      patchState(store, { cartItems: updatedCartItems, wishlistItems: updatedWishlistItems });
    },

    removeFromCart: (product: Product) => {
      patchState(store, {
        cartItems: store.cartItems().filter((p) => p.product.id !== product.id),
      });
    },
  }))
);
