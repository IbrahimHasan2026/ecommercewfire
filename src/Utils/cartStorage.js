export const GUEST_CART_KEY = "cart_guest";

export function getCartKey(userId) {
  return userId ? `cart_${userId}` : GUEST_CART_KEY;
}

export function getCart(userId) {
  try {
    const storedCart = localStorage.getItem(getCartKey(userId));
    return storedCart ? JSON.parse(storedCart) : [];
  } catch (error) {
    console.error("Unable to read the cart", error);
    return [];
  }
}

export function saveCart(userId, cart) {
  try {
    localStorage.setItem(getCartKey(userId), JSON.stringify(cart));
  } catch (error) {
    console.error("Unable to save the cart", error);
  }
}
