/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Category, Product, User } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 1, name: 'Гребные лодки ПВХ', normalizedName: 'rowing-boats' },
  { id: 2, name: 'Моторно-гребные лодки', normalizedName: 'motor-rowing' },
  { id: 3, name: 'Лодки НДНД (надувное дно)', normalizedName: 'ndnd-boats' },
  { id: 4, name: 'Килевые лодки под мотор', normalizedName: 'keel-boats' },
  { id: 5, name: 'РИБ-лодки (жесткое дно)', normalizedName: 'rib-boats' }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Колибри К-240Т',
    description: 'Легкая двухместная гребная надувная лодка из износостойкого пятислойного ПВХ. Идеально подходит для рыбалки в тихих заводях, охоты на озерах и уединенного отдыха на воде. Комплектуется прочными разборными алюминиевыми веслами и удобными подвижными банками.',
    price: 395,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&auto=format&fit=crop&q=80',
    categoryId: 1,
    power: 0,
    length: 2.4
  },
  {
    id: 2,
    name: 'Барк B-280NP',
    description: 'Просторная двухместная гребная лодка, оснащенная навесным транцем под подвесной мотор мощностью до 3 л.с. По периметру установлен защитный привальный брус. Увеличенный диаметр баллонов обеспечивает отличную остойчивость.',
    price: 520,
    image: 'https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=600&auto=format&fit=crop&q=80',
    categoryId: 2,
    power: 3,
    length: 2.8
  },
  {
    id: 3,
    name: 'Аква 3200 НДНД',
    description: 'Высококлассная моторная лодка с надувным дном низкого давления (НДНД). Моментально надувается и собирается. V-образный киль позволяет быстро выходить на уверенное глиссирование даже со слабыми моторами до 9.8 л.с.',
    price: 1180,
    image: 'https://images.unsplash.com/photo-1473842191133-3a568c8f0010?w=600&auto=format&fit=crop&q=80',
    categoryId: 3,
    power: 10,
    length: 3.2
  },
  {
    id: 4,
    name: 'Таймень LX 3400 НДНД Pro',
    description: 'Флагманская модель лодки ПВХ с интегрированным надувным дном. Обладает улучшенными скоростными характеристиками и повышенным комфортом кокпита. Нижняя часть баллонов и киля дополнительно усилена защитной броней.',
    price: 1480,
    image: 'https://images.unsplash.com/photo-1562151744-df7409f50009?w=600&auto=format&fit=crop&q=80',
    categoryId: 3,
    power: 15,
    length: 3.4
  },
  {
    id: 5,
    name: 'Ривьера 3600 СК Компакт',
    description: 'Классическая килевая лодка под мотор с разборным пайолом (жесткий настил из влагостойкой нескользящей фанеры). Стационарный транец повышенной прочности позволяет устанавливать подвесные моторы до 15 л.с.',
    price: 1420,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80',
    categoryId: 4,
    power: 15,
    length: 3.6
  },
  {
    id: 6,
    name: 'Гладиатор RIB 380 AL',
    description: 'Премиальный RIB-катер со сверхпрочным алюминиевым дном и надувными бортами из армированного ПВХ. Сочетает в себе скорость, непревзойденную жесткость хода и 100% непотопляемость при максимальной загрузке.',
    price: 4950,
    image: 'https://images.unsplash.com/photo-1437145394541-0f8f10640d21?w=600&auto=format&fit=crop&q=80',
    categoryId: 5,
    power: 30,
    length: 3.8
  },
  {
    id: 7,
    name: 'Stealth 315 Аэро',
    description: 'Моторная надувная лодка со стационарным надувным дном. Легкая по весу и невероятно компактная в собранном виде. Удобный вариант для быстрой эвакуации на воду силами одного человека.',
    price: 1040,
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&auto=format&fit=crop&q=80',
    categoryId: 3,
    power: 8,
    length: 3.15
  },
  {
    id: 8,
    name: 'Stormline Heavy Duty AL 430',
    description: 'Экспедиционная профессиональная килевая лодка с разборным алюминиевым пайолом. Полное бронирование днища, клапана избыточного давления, усиленный стационарный транец под тяжелые моторы мощностью до 40 л.с.',
    price: 3450,
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=600&auto=format&fit=crop&q=80',
    categoryId: 4,
    power: 40,
    length: 4.3
  }
];

// Helper to initialize local storage
export function initDB() {
  if (!localStorage.getItem('prokopenko_boats_v2_categories')) {
    localStorage.setItem('prokopenko_boats_v2_categories', JSON.stringify(INITIAL_CATEGORIES));
  }
  if (!localStorage.getItem('prokopenko_boats_v2_products')) {
    localStorage.setItem('prokopenko_boats_v2_products', JSON.stringify(INITIAL_PRODUCTS));
  }
}

export function getCategories(): Category[] {
  initDB();
  return JSON.parse(localStorage.getItem('prokopenko_boats_v2_categories') || '[]');
}

export function getProducts(): Product[] {
  initDB();
  return JSON.parse(localStorage.getItem('prokopenko_boats_v2_products') || '[]');
}

export function saveProducts(products: Product[]) {
  localStorage.setItem('prokopenko_boats_v2_products', JSON.stringify(products));
}

export function saveCategories(categories: Category[]) {
  localStorage.setItem('prokopenko_boats_v2_categories', JSON.stringify(categories));
}

// Simulated API Calls returning ResponseData<T>
export const apiService = {
  getCategories(): Promise<Category[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getCategories());
      }, 300); // simulate network latency
    });
  },

  getProducts(categoryName?: string): Promise<Product[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const products = getProducts();
        if (!categoryName || categoryName === 'all') {
          resolve(products);
        } else {
          const categories = getCategories();
          const targetCat = categories.find(
            (c) => c.normalizedName.toLowerCase() === categoryName.toLowerCase()
          );
          if (targetCat) {
            resolve(products.filter((p) => p.categoryId === targetCat.id));
          } else {
            resolve([]);
          }
        }
      }, 300);
    });
  },

  saveProduct(product: Omit<Product, 'id'>, id?: number): Promise<Product> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const products = getProducts();
        if (id) {
          // Update
          const index = products.findIndex((p) => p.id === id);
          const updatedProduct = { ...product, id } as Product;
          if (index !== -1) {
            products[index] = updatedProduct;
          }
          saveProducts(products);
          resolve(updatedProduct);
        } else {
          // Create
          const nextId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
          const newProduct = { ...product, id: nextId } as Product;
          products.push(newProduct);
          saveProducts(products);
          resolve(newProduct);
        }
      }, 300);
    });
  },

  deleteProduct(id: number): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const products = getProducts();
        const filtered = products.filter((p) => p.id !== id);
        saveProducts(filtered);
        resolve(true);
      }, 300);
    });
  }
};
