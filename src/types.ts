/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Category {
  id: number;
  name: string;
  normalizedName: string; // kebab-case, e.g., 'motor-yachts'
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number; // Price in BYN (Belarusian Rubles)
  image: string; // Image URL or Base64 string
  categoryId: number;
  power: number; // Engine power in hp (л.с.)
  length: number; // Length in meters (м)
}

export interface User {
  email: string;
  name: string;
  avatar: string | null; // Base64 string or image URL
  role: 'admin' | 'user';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

// REST API Response Wrapper matching Lab 4/5 guidelines
export interface ResponseData<T> {
  data: T;
  success: boolean;
  errorMessage: string;
}
