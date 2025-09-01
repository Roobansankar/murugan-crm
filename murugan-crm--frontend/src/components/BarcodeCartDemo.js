// import { useEffect, useState } from "react";
// import Swal from "sweetalert2";

// export default function BarcodeCartDemo() {
//   // Sample product database (you can fetch from backend later)
//   const products = [
//     {
//       id: 1,
//       name: "Insomnia",
//       price: 100,
//       barcode: "8906064452439", // barcode from the image
//     },
//   ];

//   const [cart, setCart] = useState([]);

//   useEffect(() => {
//     let buffer = "";
//     let timer;

//     const handleKeyDown = (e) => {
//       if (timer) clearTimeout(timer);

//       if (e.key === "Enter") {
//         processScannedCode(buffer);
//         buffer = "";
//         return;
//       }

//       // Append scanned key
//       buffer += e.key;

//       // Reset buffer if idle
//       timer = setTimeout(() => {
//         buffer = "";
//       }, 300);
//     };

//     window.addEventListener("keydown", handleKeyDown);

//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, []);

//   const processScannedCode = (code) => {
//     if (!code) return;

//     const product = products.find((p) => p.barcode === code);

//     if (product) {
//       setCart((prev) => {
//         const existing = prev.find((item) => item.id === product.id);
//         if (existing) {
//           return prev.map((item) =>
//             item.id === product.id ? { ...item, qty: item.qty + 1 } : item
//           );
//         }
//         return [...prev, { ...product, qty: 1 }];
//       });

//       Swal.fire("Added!", `${product.name} added to cart`, "success");
//     } else {
//       Swal.fire("Not Found", "No product matches this barcode", "error");
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <div className="row">
//         {/* Product Section */}
//         <div className="col-md-6">
//           <h3>Products</h3>
//           <div className="card p-3 shadow-sm">
//             <h5>{products[0].name}</h5>
//             <p>Price: ₹{products[0].price}</p>
//             <p>Barcode: {products[0].barcode}</p>
//           </div>
//         </div>

//         {/* Cart Section */}
//         <div className="col-md-6">
//           <h3>Cart</h3>
//           <div className="card p-3 shadow-sm">
//             {cart.length === 0 ? (
//               <p className="text-muted">Cart is empty. Scan a product...</p>
//             ) : (
//               <ul className="list-group">
//                 {cart.map((item) => (
//                   <li
//                     key={item.id}
//                     className="list-group-item d-flex justify-content-between align-items-center"
//                   >
//                     {item.name} (x{item.qty})
//                     <span>₹{item.price * item.qty}</span>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";

export default function BarcodeCartDemo() {
  const products = [
    {
      id: 1,
      name: "Insomnia",
      price: 100,
      barcode: "8906064452439", // barcode from the image
    },
  ];

  const [cart, setCart] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    // Always keep the input focused (scanner will type here)
    inputRef.current.focus();
    const handleFocus = () => inputRef.current.focus();
    window.addEventListener("click", handleFocus);
    return () => window.removeEventListener("click", handleFocus);
  }, []);

  const handleScan = (e) => {
    if (e.key === "Enter") {
      const scannedCode = e.target.value.trim();
      e.target.value = ""; // clear input

      const product = products.find((p) => p.barcode === scannedCode);

      if (product) {
        setCart((prev) => {
          const existing = prev.find((item) => item.id === product.id);
          if (existing) {
            return prev.map((item) =>
              item.id === product.id ? { ...item, qty: item.qty + 1 } : item
            );
          }
          return [...prev, { ...product, qty: 1 }];
        });

        Swal.fire("Added!", `${product.name} added to cart`, "success");
      } else {
        Swal.fire("Not Found", "No product matches this barcode", "error");
      }
    }
  };

  return (
    <div className="container mt-4">
      {/* Hidden input for scanner */}
      <input
        ref={inputRef}
        type="text"
        onKeyDown={handleScan}
        style={{ position: "absolute", top: "-100px" }}
      />

      <div className="row">
        {/* Product Section */}
        <div className="col-md-6">
          <h3>Products</h3>
          <div className="card p-3 shadow-sm">
            <h5>{products[0].name}</h5>
            <p>Price: ₹{products[0].price}</p>
            <p>Barcode: {products[0].barcode}</p>
          </div>
        </div>

        {/* Cart Section */}
        <div className="col-md-6">
          <h3>Cart</h3>
          <div className="card p-3 shadow-sm">
            {cart.length === 0 ? (
              <p className="text-muted">Cart is empty. Scan a product...</p>
            ) : (
              <ul className="list-group">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    {item.name} (x{item.qty})
                    <span>₹{item.price * item.qty}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// import React, { useState, useEffect } from "react";

// export default function BarcodeCart() {
//   const [cart, setCart] = useState([]);
//   const [scannedCode, setScannedCode] = useState("");

//   // Example product list (from DB or API)
//   const products = [
//     { barcode: "8906064452439", name: "Product A", price: 100 },
//     { barcode: "8906064452453", name: "Product B", price: 150 },
//     { barcode: "8906143540071", name: "Product C", price: 200 },
//   ];

//   useEffect(() => {
//     const handleKeyPress = (e) => {
//       if (e.key === "Enter") {
//         const product = products.find((p) => p.barcode === scannedCode);

//         if (product) {
//           setCart((prevCart) => {
//             const existingItem = prevCart.find(
//               (item) => item.barcode === product.barcode
//             );
//             if (existingItem) {
//               // Increase quantity
//               return prevCart.map((item) =>
//                 item.barcode === product.barcode
//                   ? { ...item, quantity: item.quantity + 1 }
//                   : item
//               );
//             } else {
//               // Add new product
//               return [...prevCart, { ...product, quantity: 1 }];
//             }
//           });
//         }
//         setScannedCode(""); // reset scanner buffer
//       } else {
//         setScannedCode((prev) => prev + e.key);
//       }
//     };

//     window.addEventListener("keypress", handleKeyPress);
//     return () => window.removeEventListener("keypress", handleKeyPress);
//   }, [scannedCode, products]);

//   return (
//     <div>
//       <h2>Cart</h2>
//       {cart.length === 0 ? (
//         <p>No items in cart</p>
//       ) : (
//         <ul>
//           {cart.map((item) => (
//             <li key={item.barcode}>
//               {item.name} - {item.quantity} × ₹{item.price} = ₹
//               {item.quantity * item.price}
//             </li>
//           ))}
//         </ul>
//       )}
//       <h3>
//         Total: ₹
//         {cart.reduce((sum, item) => sum + item.quantity * item.price, 0)}
//       </h3>
//     </div>
//   );
// }
