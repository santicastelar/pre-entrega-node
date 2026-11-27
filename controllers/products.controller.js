import {
  getAllProductsService,
  getProductByIdService,
  createProductService,
  deleteProductService
} from "../services/products.service.js";

export async function getAllProducts(req, res) {
  try {
    const products = await getAllProductsService();

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      error: "Error al obtener los productos"
    });
  }
}

export async function getProductById(req, res) {
  try {
    const { id } = req.params;

    const product = await getProductByIdService(id);

    if (!product) {
      return res.status(404).json({
        error: "Producto no encontrado"
      });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({
      error: "Error al obtener el producto"
    });
  }
}

export async function createProduct(req, res) {
  try {
    const { title, price, category } = req.body;

    if (!title || !price || !category) {
      return res.status(400).json({
        error: "Faltan datos obligatorios"
      });
    }

    const newProduct = await createProductService({
      title,
      price,
      category
    });

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({
      error: "Error al crear el producto"
    });
  }
}

export async function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    const deletedProduct = await deleteProductService(id);

    if (!deletedProduct) {
      return res.status(404).json({
        error: "Producto no encontrado"
      });
    }

    res.status(200).json({
      message: "Producto eliminado correctamente",
      product: deletedProduct
    });
  } catch (error) {
    res.status(500).json({
      error: "Error al eliminar el producto"
    });
  }
}