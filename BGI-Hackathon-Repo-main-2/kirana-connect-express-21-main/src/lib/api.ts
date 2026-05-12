const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const fetchShops = async () => {
  const response = await fetch(`${API_BASE_URL}/shops`);
  if (!response.ok) {
    throw new Error('Failed to fetch shops');
  }
  return response.json();
};

export const fetchShopById = async (id: string) => {
  const response = await fetch(`${API_BASE_URL}/shops/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch shop');
  }
  return response.json();
};

export const createShop = async (shopData: any) => {
  const response = await fetch(`${API_BASE_URL}/shops`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(shopData),
  });
  if (!response.ok) {
    throw new Error('Failed to create shop');
  }
  return response.json();
};
