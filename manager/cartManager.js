import fs from 'fs';

class CartManager{
constructor(path){
 this.path = path;

}




async getCarts() {
try {
    if (fs.existsSync(this.path)) {
        const data = await fs.promises.readFile(this.path, 'utf-8');
        return JSON.parse(data);
    }
    return [];
} catch(error) {
    console.error('Error al leer carritos:', error);
    return [];
}
}


async createCart() {

 const carts = await this.getCarts();
 const newId = carts.length > 0 ? carts[carts.length - 1].id + 1 : 1;

 const newCart = {
    id: newId,
    products: []
 };


 carts.push(newCart);
 await fs.promises.writeFile(this.path, JSON.stringify(carts, null, 2));
 return newCart;

}


getCartById = async (id) => {
  const carritos = await this.getCarts();
  return carritos.find(num => num.id == id);
};





async addProductToCart(cartId, productId) {
  const carts = await this.getCarts();
  const cart = carts.find(num => num.id == cartId);

  if (!cart) {
    return null; 
  }

const productIdNum = parseInt(productId);

const existingProduct = cart.products.find(p => p.product === productIdNum);

if (existingProduct) {
  existingProduct.quantity += 1;
} else {
  cart.products.push({ product: productIdNum, quantity: 1 });
}


  await fs.promises.writeFile(this.path, JSON.stringify(carts, null, 2));
  return cart;
}





}




export default CartManager;