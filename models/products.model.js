
import { db } from "../config/firebase.config.js";

const productsCollection = db.collection("products");

export async function getAllProductsModel() {
  const snapshot = await productsCollection.get();

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data()
  }));
}

export async function getProductByIdModel(id) {
  const productRef = productsCollection.doc(id);
  const snapshot = await productRef.get();

  if (!snapshot.exists) {
    return null;
  }

  return {
    id: snapshot.id,
    ...snapshot.data()
  };
}

export async function createProductModel(product) {
  const document = await productsCollection.add(product);

  return {
    id: document.id,
    ...product
  };
}

export async function deleteProductModel(id) {
  const productRef = productsCollection.doc(id);
  const snapshot = await productRef.get();

  if (!snapshot.exists) {
    return null;
  }

  const deletedProduct = {
    id: snapshot.id,
    ...snapshot.data()
  };

  await productRef.delete();

  return deletedProduct;
}
