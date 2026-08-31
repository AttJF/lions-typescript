import { AppError } from "../error/app-error.js";
import type { IProduct } from "../model/product.model.js";

export class ProductService {
  private products: IProduct[] = [
    { id: 1, name: "Camisa", price: 44.99 },
  ];

  getAll(): IProduct[] {
    return this.products;
  }

  getById(id: number): IProduct | undefined {
    return this.products.find((product) => product.id === id);
  }

  create(product: IProduct): IProduct {
    if (this.getById(product.id)) {
      throw new AppError(
        `Product with id ${product.id} already exists`,
        400,
      );
    }

    this.products.push(product);
    return product;
  }

  update(id: number, changes: Partial<IProduct>): IProduct | undefined {
    const product = this.products.find((product) => product.id === id);

    if (!product) {
      return undefined;
    }

    if (changes.name !== undefined) {
      product.name = changes.name;
    }

    if (changes.price !== undefined) {
      product.price = changes.price;
    }

    return product;
  }

  delete(id: number): boolean {
    const productIndex = this.products.findIndex(
      (product) => product.id === id,
    );

    if (productIndex === -1) {
      return false;
    }

    this.products.splice(productIndex, 1);
    return true;
  }
}
