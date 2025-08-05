import { Router } from "express";
import ProductManager  from "../manager/productManager.js";

const router = Router();


const manager = new ProductManager('./data/productos.json');


// GET

router.get('/', async (req, res) => {  
  const products = await manager.getProducts();
  res.json(products);
}); 


router.get('/:pid', async (req, res) => {
  const id = req.params.pid;
  const product = await manager.getProductById(id);
  if (!product) return res.status(404).send('Producto no encontrado');
  res.json(product);
})





// POST

router.post('/', async (req, res) => {
  try {
    console.log('Body recibido:', req.body); 
    const newProduct = await manager.addProduct(req.body);
    res.status(201).send({
      message: 'Producto agregado correctamente',
      product: newProduct
    });
  } catch (error) {
    console.error('Error real:', error);
    res.status(500).send({ error: 'Error al agregar el producto' });
  }
});



// PUT

router.put('/:pid', async (req, res) => {
  try {
    const id = req.params.pid;
    const updates = req.body;

    // Evita que se intente cambiar el id
    if ('id' in updates) {
      return res.status(400).send({ error: 'No se puede modificar el ID del producto' });
    }

    const updatedProduct = await manager.updateProduct(id, updates);

    if (!updatedProduct) {
      return res.status(404).send({ error: 'Producto no encontrado' });
    }

    res.send({
      message: 'Producto actualizado correctamente',
      product: updatedProduct
    });
  } catch (error) {
    console.error('Error al actualizar el producto:', error);
    res.status(500).send({ error: 'Error al actualizar el producto' });
  }
});



// DELETE

router.delete('/:pid', async (req, res) => {
  try {
    const id = req.params.pid;
    const deleted = await manager.deleteProduct(id);

    if (!deleted) {
      return res.status(404).send({ error: 'Producto no encontrado' });
    }

    res.send({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar el producto:', error);
    res.status(500).send({ error: 'Error al eliminar el producto' });
  }
});






export default router;