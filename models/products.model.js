import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  deleteDoc
} from "firebase/firestore";

import { db } from "../config/firebase.config.js";

const productsCollection = collection(db, "products");

export async function getAllProductsModel() {
  const snapshot = await getDocs(productsCollection);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data()
  }));
}

export async function getProductByIdModel(id) {
  const productRef = doc(db, "products", id);
  const snapshot = await getDoc(productRef);

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...snapshot.data()
  };
}

export async function createProductModel(product) {
  const document = await addDoc(productsCollection, product);

  return {
    id: document.id,
    ...product
  };
}

export async function deleteProductModel(id) {
  const productRef = doc(db, "products", id);
  const snapshot = await getDoc(productRef);

  if (!snapshot.exists()) {
    return null;
  }

  const deletedProduct = {
    id: snapshot.id,
    ...snapshot.data()
  };

  await deleteDoc(productRef);

  return deletedProduct;
}