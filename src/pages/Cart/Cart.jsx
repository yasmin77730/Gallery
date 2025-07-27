import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function CartsPage() {
  const [carts, setCarts] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchCarts() {
    const { data } = await axios.get("https://fakestoreapi.com/carts");
    setCarts(data);
  }

  async function fetchProducts() {
    const { data } = await axios.get("https://fakestoreapi.com/products");
    setProducts(data);
  }

  useEffect(() => {
    async function loadData() {
      await Promise.all([fetchCarts(), fetchProducts()]);
      setLoading(false);
    }
    loadData();
  }, []);

  const getProductDetails = (id) => products.find((p) => p.id === id);

  //  Delete single cart
  async function deleteCart(cartId) {
    

    try {
      await axios.delete(`https://fakestoreapi.com/carts/${cartId}`);
      toast.success(`Cart ${cartId} deleted`);
      setCarts((prev) => prev.filter((c) => c.id !== cartId));
    } catch (err) {
      toast.error("Delete failed");
    }
  }

  // Delete all carts
  async function deleteAllCarts() {
    const confirm = window.confirm("Delete ALL carts?");
    if (!confirm) return;

    try {
      
      await Promise.all(carts.map((c) => axios.delete(`https://fakestoreapi.com/carts/${c.id}`)));
      toast.success("All carts deleted");
      setCarts([]);
    } catch (err) {
      toast.error("Failed to delete all carts");
    }
  }

 
  const calculateCartTotal = (cart) => {
    let total = 0;
    for (let item of cart.products) {
      const product = getProductDetails(item.productId);
      if (product) {
        total += product.price * item.quantity;
      }
    }
    return total.toFixed(2);
  };

  if (loading) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Shopping Carts</h1>
        {carts.length > 0 && (
          <button
            onClick={deleteAllCarts}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
          >
            Delete All Carts
          </button>
        )}
      </div>

      <div className="space-y-6">
        {carts.map((cart) => (
          <div
            key={cart.id}
            className="border rounded-lg p-4 shadow bg-white space-y-4 relative"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-amber-600">
                🧾 Cart ID: {cart.id} - User: {cart.userId}
              </h2>
              <button
                onClick={() => deleteCart(cart.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded text-sm"
              >
                Delete
              </button>
            </div>

            <p className="text-sm text-gray-500">
              🕒 Date: {new Date(cart.date).toLocaleDateString()}
            </p>

            {/* ✅ Total per cart */}
            <p className="text-md font-semibold text-green-700">
              Total: ${calculateCartTotal(cart)}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              {cart.products.map((item, index) => {
                const product = getProductDetails(item.productId);
                return (
                  <div
                    key={index}
                    className="flex flex-col border rounded p-3 bg-gray-50"
                  >
                    {product && (
                      <>
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-full h-48 object-contain mb-2"
                        />
                        <h3 className="text-sm font-semibold mb-1">{product.title}</h3>
                        <p className="text-sm">Quantity: {item.quantity}</p>
                        <p className="text-sm text-gray-600">
                          Price: ${product.price}
                        </p>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

