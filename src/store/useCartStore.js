import toast from 'react-hot-toast';
import { create } from 'zustand';

const getUserId = () => {
  try {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    return user ? user.id : null;
  } catch (error) {
    console.error("Failed to parse loggedInUser from localStorage:", error);
    return null;
  }
};

const getInitialState = (key, userId) => {
 try {
  if (!userId) {
   return [];
  }
  const storedValue = localStorage.getItem(`${key}_${userId}`);
  return storedValue ? JSON.parse(storedValue) : [];
 } catch (error) {
  console.error("Failed to load from localStorage:", error);
  return [];
 }
};

export const useCartStore = create((set, get) => ({
 userId: getUserId(),
 cart: getInitialState('cart', getUserId()),
 wishlist: getInitialState('wishlist', getUserId()),

 updateUserId: (newUserId) => {
  set({
   userId: newUserId,
   cart: getInitialState('cart', newUserId),
   wishlist: getInitialState('wishlist', newUserId),
  });
 },

 addItem: (item) => set((state) => {
  if (!state.userId) {
   toast.error("Please log in to add items to your cart.")
   return state;
  }
  const color = item.color || 'no-color';
  const size = item.size || 'no-size';
  const uniqueId = `${item.id}-${color}-${size}`;
  const newCart = [...state.cart, { ...item, uniqueId, quantity: item.quantity, color, size }];
  localStorage.setItem(`cart_${state.userId}`, JSON.stringify(newCart));
  return { cart: newCart };
 }),

 removeItem: (uniqueId) => set((state) => {
  if (!state.userId) return state;
  const newCart = state.cart.filter(cartItem => cartItem.uniqueId !== uniqueId);
  localStorage.setItem(`cart_${state.userId}`, JSON.stringify(newCart));
  return { cart: newCart };
 }),

 updateQuantity: (uniqueId, newQuantity) => set((state) => {
  if (!state.userId) return state;
  const newCart = state.cart.map(cartItem =>
   cartItem.uniqueId === uniqueId
    ? { ...cartItem, quantity: newQuantity }
    : cartItem
  ).filter(cartItem => cartItem.quantity > 0);
  localStorage.setItem(`cart_${state.userId}`, JSON.stringify(newCart));
  return { cart: newCart };
 }),

addToWishlist: (item) => set((state) => {
  if (!state.userId) {
    toast.error("Please log in to add items to your wishlist.");
    return state;
  }
  const color = item.color || 'no-color';
  const size = item.size || 'no-size';
  const uniqueId = `${item.id}-${color}-${size}`;
  const exists = state.wishlist.some(w => w.uniqueId === uniqueId);
  const newWishlist = exists ? state.wishlist : [...state.wishlist, { ...item, uniqueId }];
  localStorage.setItem(`wishlist_${state.userId}`, JSON.stringify(newWishlist));
  return { wishlist: newWishlist };
}),

 removeFromWishlist: (itemId) => set((state) => {
  if (!state.userId) return state;
  const newWishlist = state.wishlist.filter(item => item.id !== itemId);
  localStorage.setItem(`wishlist_${state.userId}`, JSON.stringify(newWishlist));
  return { wishlist: newWishlist };
 }),

 updateItem: (uniqueId, newQuantity, newColor, newSize) => set((state) => {
  if (!state.userId) return state;
  const newCart = state.cart.map(cartItem => {
   if (cartItem.uniqueId === uniqueId) {
    return {
     ...cartItem,
     quantity: newQuantity,
     color: newColor,
     size: newSize,
    };
   }
   return cartItem;
  });
  localStorage.setItem(`cart_${state.userId}`, JSON.stringify(newCart));
  return { cart: newCart };
 }),

 countCartItems: () => {
  const userId = get().userId;
  const cart = getInitialState('cart', userId);
  return cart.reduce((total, item) => total + item.quantity, 0);
 },

  countWishlistItems: () => {
  const userId = get().userId;
  const wishlist = getInitialState('wishlist', userId);
  return wishlist.length;
 },

 moveItemToCartFromWishlist: (item) => set((state) => {
  if (!state.userId) return state;
  const uniqueId = `${item.id}-${item.color || 'no-color'}-${item.size || 'no-size'}`;
  
  // Remove from wishlist
  const newWishlist = state.wishlist.filter(wishlistItem => wishlistItem.id !== item.id);
  
  // Add to cart
  const existingItemInCart = state.cart.find(cartItem => cartItem.uniqueId === uniqueId);
  let newCart;
  if (existingItemInCart) {
   newCart = state.cart.map(cartItem =>
    cartItem.uniqueId === uniqueId
     ? { ...cartItem, quantity: cartItem.quantity + 1 }
     : cartItem
   );
  } else {
   newCart = [...state.cart, { ...item, uniqueId, quantity: 1, color: item.color || 'no-color', size: item.size || 'no-size' }];
  }

  localStorage.setItem(`wishlist_${state.userId}`, JSON.stringify(newWishlist));
  localStorage.setItem(`cart_${state.userId}`, JSON.stringify(newCart));

  return {
   wishlist: newWishlist,
   cart: newCart,
  };
 }),

  clearCart: () => set((state) => {
  if (!state.userId) return state;
  localStorage.setItem(`cart_${state.userId}`, JSON.stringify([]));
  return { cart: [] };
 }),
}));