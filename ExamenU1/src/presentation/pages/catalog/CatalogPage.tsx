import { useState } from "react"

export const CatalogPage = () =>{
    const [cartCount, setCartCount] = useState(0)
    const [totalSpent, setTotalSpent] = useState(0)
    const [showCart, setShowCart] = useState(false)


    const increment = function(){
    setCartCount(prev => prev + 1);
    }

    const incrementSpent = function(){
        setTotalSpent(prev => prev + 59.99);
    }

    const reset = function(){
        setCartCount(0);
        setTotalSpent(0);
    }


    return (
      <div>
        <button
          onClick={() => {
            increment();
            incrementSpent();
          }}
          className="mouse-pointer bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Agregar al Carrito{cartCount > 0 && ` ${cartCount} - $${totalSpent.toFixed(2)} `}
        </button>
        <button
          onClick={reset}
          className="mouse-pointer bg-red-400 text-white px-4 py-2 rounded hover:bg-red-700 ml-2"
        >
          Vaciar carrito
        </button>
      </div>
    );
}

