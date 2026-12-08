export const GUEST_WISHLIST_KEY = "wishlist_guest";

export function getWishlistKey(userId) {
  return userId ? `wishlist_${userId}` : GUEST_WISHLIST_KEY;
}

export function getWishlist(userId) {
  try {
    const saved = localStorage.getItem(getWishlistKey(userId));
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Unable to read the wishlist", error);
    return [];
  }
}

export function saveWishlist(userId, wishlist) {
  try {
    localStorage.setItem(getWishlistKey(userId), JSON.stringify(wishlist));
  } catch (error) {
    console.error("Unable to save the wishlist", error);
  }
}
