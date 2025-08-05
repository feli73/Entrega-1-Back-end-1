import { Router } from "express";
import CartManager from "../manager/cartManager.js";

const router = Router();
const manager = new CartManager('./data/carritos.json');




// Post

router.post("/", async (req, res) => {
    try{
    console.log('Body recibido:', req.body); 
    const newCart = await manager.createCart();
    res.status(201).send({
        message: 'Carrito creado exitosamente',
        cart: newCart
    });
    } catch (error) {
        console.error('Error al crear el carrito:', error);
        res.status(500).send({error: 'No se pudo crear el carrito'});
    }

});





// Get

//Esta ruta es GET, no se debe enviar body ni headers con 'Content-Type: application/json'(desactivarlo) al testear.
// Si se manda, puede generar error de "Unexpected end of JSON input" .



router.get("/:cid", async (req, res) => {
 const cartId = req.params.cid;

  try {
    const cart = await manager.getCartById(cartId);

    if(!cart) {
        return res.status(404).json({ error: 'Carrito no encontrado' });
    }

    res.status(200).json({ productos: cart.products });
  } catch (error) {
    console.error('Error al obtener el carrito', error);
    res.status(500).json({ error: 'No se pudo obtener el carrito' });

  }


});






// POst


router.post("/:cid/product/:pid", async (req, res) => {
  const cartId = parseInt(req.params.cid);
  const productId = req.params.pid;

  try {
    const updatedCart = await manager.addProductToCart(cartId, productId);

    if (!updatedCart) {
      return res.status(404).json({ error: 'Carrito no encontrado' });
    }

    res.status(200).json({
      message: 'Producto agregado al carrito',
      cart: updatedCart
    });
  } catch (error) {
    console.error('Error al agregar producto al carrito:', error);
    res.status(500).json({ error: 'No se pudo agregar el producto' });
  }
});




export default router;