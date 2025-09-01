// import React, { useState, useEffect } from "react";
// import { toast } from "sonner";
// import axios from "axios";
// import { useLocation } from "react-router-dom";
// import { Menu, Trash2 } from "lucide-react";

// function Retail() {
//   const location = useLocation();
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState("");
//   const [cart, setCart] = useState([]);
//   const [showRetailForm, setShowRetailForm] = useState(false);
//   const [customer, setCustomer] = useState({
//     name: "",
//     mobile: "",
//     address: "",
//   });
//   const [isRetailMode, setIsRetailMode] = useState(false);
//   const [showWorkerModal, setShowWorkerModal] = useState(false);
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");

//   useEffect(() => {
//     fetchProducts();
//   }, [location.pathname]);

//   const fetchProducts = async () => {
//     try {
//       const res = await axios.get("http://localhost/murugan/product/read.php");
//       const allProducts = res.data;
//       setProducts(allProducts);
//       const uniqueCats = [
//         ...new Set(allProducts.map((p) => p.category).filter(Boolean)),
//       ];
//       setCategories(uniqueCats);
//     } catch (err) {
//       console.error("Fetch error:", err);
//     }
//   };

// const filteredProducts = (
//   selectedCategory
//     ? products.filter((p) => p.category === selectedCategory)
//     : products
// ).filter((p) => p.product.toLowerCase().includes(searchTerm.toLowerCase()));

// const addToCart = (product) => {
//   const exists = cart.find((item) => item.id === product.id);
//   if (exists) {
//     setCart(
//       cart.map((item) =>
//         item.id === product.id
//           ? { ...item, quantity: item.quantity + 1 }
//           : item
//       )
//     );
//   } else {
//     setCart([...cart, { ...product, quantity: 1 }]);
//   }
// };

// const updateQuantity = (id, delta) => {
//   setCart(
//     cart
//       .map((item) => {
//         if (item.id === id) {
//           const qty = Math.max(0, item.quantity + delta);
//           return qty === 0 ? null : { ...item, quantity: qty };
//         }
//         return item;
//       })
//       .filter(Boolean)
//   );
// };

//   const getTotalAmount = () => {
//     const baseTotal = cart.reduce(
//       (acc, item) => acc + item.price * item.quantity,
//       0
//     );
//     return isRetailMode ? Math.round(baseTotal * 1.1) : Math.round(baseTotal);
//   };

// const removeFromCart = (id) => {
//   setCart(cart.filter((item) => item.id !== id));
// };

//   const handleRetailCheckout = async () => {
//     if (!customer.name || !customer.mobile || !customer.address) {
//       return toast.error("Enter all customer details");
//     }

//     const retailOrder = {
//       customer,
//       cart,
//       total: getTotalAmount(),
//       timestamp: new Date().toISOString(),
//       date: new Date().toLocaleDateString(),
//     };

//     try {
//       await axios.post(
//         "http://localhost/murugan/retail/retail_save.php",
//         retailOrder,
//         {
//           headers: { "Content-Type": "application/json" },
//         }
//       );

//       await Promise.all(
//         cart.map((item) =>
//           axios.put(
//             `http://localhost/murugan/product/update.php?id=${item.id}`,
//             { stock: item.stock - item.quantity },
//             { headers: { "Content-Type": "application/json" } }
//           )
//         )
//       );

//       // ✅ Create print content
//       const billContent = `
//       <div style="padding: 20px; font-family: Arial;">
//         <div style="text-align:center; margin-bottom:20px;">
//           <h2>Murugan Ayurvedhic Bhavani</h2>
//           <h4>📞 9876543210</h4>
//         </div>
//         <div style="margin-bottom:15px;">
//           <p><strong>Customer:</strong> ${customer.name}</p>
//           <p><strong>Mobile:</strong> ${customer.mobile}</p>
//           <p><strong>Address:</strong> ${customer.address}</p>
//           <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
//         </div>
//         <table style="width:100%; border-collapse:collapse;" border="1">
//           <thead>
//             <tr>
//               <th style="padding:8px;">Product</th>
//               <th style="padding:8px;">Qty</th>
//               <th style="padding:8px;">Price</th>
//               <th style="padding:8px;">Amount</th>
//             </tr>
//           </thead>
//           <tbody>
//             ${cart
//               .map(
//                 (item) => `
//               <tr>
//                 <td style="padding:8px;">${item.product}</td>
//                 <td style="padding:8px;">${item.quantity}</td>
//                 <td style="padding:8px;">₹${item.price}</td>
//                 <td style="padding:8px;">₹${item.price * item.quantity}</td>
//               </tr>
//             `
//               )
//               .join("")}
//           </tbody>
//         </table>
//         <div style="text-align:right; margin-top:20px; font-weight:bold;">
//           Total: ₹${getTotalAmount()}
//         </div>
//         <div style="margin-top:40px; text-align:center;">
//           <p>Thank you! Visit again!</p>
//         </div>
//       </div>
//     `;

//       // ✅ Instead of window.open, use hidden iframe
//       const iframe = document.createElement("iframe");
//       iframe.style.position = "fixed";
//       iframe.style.right = "0";
//       iframe.style.bottom = "0";
//       iframe.style.width = "0";
//       iframe.style.height = "0";
//       iframe.style.border = "0";
//       document.body.appendChild(iframe);

//       iframe.contentDocument.open();
//       iframe.contentDocument.write(`
//       <html>
//         <head><title>Invoice</title></head>
//         <body>${billContent}</body>
//       </html>
//     `);
//       iframe.contentDocument.close();

//       iframe.contentWindow.focus();
//       iframe.contentWindow.print();

//       // cleanup
//       setTimeout(() => document.body.removeChild(iframe), 1000);

//       // Reset
//       setCart([]);
//       setCustomer({ name: "", mobile: "", address: "" });
//       setShowRetailForm(false);
//       fetchProducts();
//     } catch (err) {
//       toast.error("Failed to complete retail order");
//     }
//   };

//   return (
//     <div>
//       {/* <h3 className="text-success mb-2">🧾 Billing for Retail System</h3> */}
//       {/* <div className="h-[80vh] flex flex-col md:flex-row"> */}
//       <div className="h-[83vh] flex flex-col md:flex-row bg-gray-100 overflow-hidden">
//         {/* Search & Sidebar */}
//         <div className="w-full md:hidden bg-white shadow px-4 py-3 flex items-center justify-between sticky top-0 z-30">
//           <button onClick={() => setSidebarOpen(true)}>
//             <Menu className="text-gray-800" />
//           </button>
//           <h2 className="text-lg font-bold text-green-600">Retail Billing</h2>
//         </div>

//         <div
//           className={`fixed top-0 left-0 z-40 w-64 h-[85vh] bg-[#0d1224] text-white border-r shadow p-4 overflow-y-auto transform transition-transform duration-300 md:relative md:translate-x-0 ${
//             sidebarOpen ? "translate-x-0" : "-translate-x-full"
//           }`}
//         >
//           <div className="flex items-center justify-between mb-4">
//             <h6 className="font-bold">Categories</h6>
//             <button className="md:hidden" onClick={() => setSidebarOpen(false)}>
//               ✕
//             </button>
//           </div>

//           <button
//             className={`w-full text-left mb-2 px-3 py-2 rounded ${
//               selectedCategory === ""
//                 ? "bg-green-600 text-white"
//                 : "hover:bg-gray-200"
//             }`}
//             onClick={() => {
//               setSelectedCategory("");
//               setSidebarOpen(false);
//             }}
//           >
//             All Products
//           </button>

//           {categories.map((cat) => (
//             <button
//               key={cat}
//               className={`w-full text-left mb-2 px-3 py-2 rounded ${
//                 selectedCategory === cat
//                   ? "bg-green-600 text-white"
//                   : "hover:bg-gray-700"
//               }`}
//               onClick={() => {
//                 setSelectedCategory(cat);
//                 setSidebarOpen(false);
//               }}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>

//         {/* Main Body */}
//         <div className="flex-1 flex flex-col md:flex-row">
//           {/* Product List */}
//           <div
//             className="flex-1 p-4 overflow-y-auto"
//             style={{ maxHeight: "85vh" }}
//           >
//             <div className="mb-4">
//               <input
//                 type="text"
//                 placeholder="🔍 Search product..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full md:w-1/2 p-2 border border-gray-300 rounded"
//               />
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//               {filteredProducts.map((item) => (
//                 <div
//                   key={item.id}
//                   onClick={() => item.stock > 0 && addToCart(item)}
//                   className={`border rounded shadow p-2 bg-white cursor-pointer hover:shadow-md transition text-sm ${
//                     item.stock <= 0 ? "opacity-50 pointer-events-none" : ""
//                   }`}
//                 >
//                   {item.image && (
//                     <img
//                       src={item.image}
//                       alt={item.product}
//                       className="w-full h-24 object-cover rounded mb-1"
//                     />
//                   )}
//                   <h6 className="font-semibold text-sm mb-1">{item.product}</h6>
//                   <p className="text-xs text-gray-500 mb-1">₹{item.price}</p>
//                   <p className="text-xs text-gray-500">Stock: {item.stock}</p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Cart */}

//           <div
//             className="w-full md:w-1/3 bg-white p-4 border-t md:border-l md:border-t-0 flex flex-col overflow-y-auto"
//             style={{ maxHeight: "85vh" }}
//           >
//             <h5 className="text-lg font-semibold mb-3">
//               🛒 Cart ({cart.length})
//             </h5>

//             {cart.length === 0 ? (
//               <p className="text-gray-500">Your cart is empty.</p>
//             ) : (
//               <>
//                 <div className="space-y-3">
//                   {cart.map((item) => (
//                     <div
//                       key={item.id}
//                       className="flex justify-between items-start p-3 border rounded-lg shadow-sm hover:shadow-md relative"
//                     >
//                       <div>
//                         <strong className="text-gray-900">
//                           {item.product}
//                         </strong>
//                         <div className="text-sm text-gray-500">
//                           ₹{item.price * item.quantity} ({item.quantity}x)
//                         </div>

//                         <div className="flex items-center gap-2 mt-2">
//                           <button
//                             className="px-2 py-1 bg-gray-200 rounded text-lg"
//                             onClick={() => updateQuantity(item.id, -1)}
//                           >
//                             -
//                           </button>
//                           <span className="px-2">{item.quantity}</span>
//                           <button
//                             className="px-2 py-1 bg-gray-200 rounded text-lg"
//                             onClick={() => updateQuantity(item.id, 1)}
//                           >
//                             +
//                           </button>
//                         </div>
//                       </div>

//                       {/* Delete button */}
//                       <button
//                         className="text-red-600 absolute top-2 right-2 hover:text-red-700"
//                         onClick={() => removeFromCart(item.id)}
//                       >
//                         <Trash2 size={18} />
//                       </button>
//                     </div>
//                   ))}
//                 </div>

//                 <div className="font-semibold text-end mt-4 text-gray-800">
//                   Total: ₹{getTotalAmount()}
//                 </div>

//                 <button
//                   className="mt-4 bg-yellow-500 text-white w-full py-2 rounded font-semibold text-lg hover:bg-yellow-600"
//                   onClick={() => {
//                     setIsRetailMode(true);
//                     setShowRetailForm(true);
//                   }}
//                 >
//                   Retail
//                 </button>

//                 {showRetailForm && (
//                   <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//                     <div className="bg-white rounded-lg overflow-hidden shadow-lg w-full max-w-md">
//                       <div className="flex justify-between items-center px-4 py-2 border-b">
//                         <h5 className="text-lg text-success font-semibold">
//                           🧍 Customer Details
//                         </h5>
//                         <button
//                           className="text-gray-500 hover:text-gray-700"
//                           onClick={() => setShowRetailForm(false)}
//                         >
//                           ✕
//                         </button>
//                       </div>
//                       <div className="p-4">
//                         <input
//                           type="text"
//                           className="w-full border rounded px-3 py-2 mb-3"
//                           placeholder="Customer Name"
//                           value={customer.name}
//                           onChange={(e) =>
//                             setCustomer({ ...customer, name: e.target.value })
//                           }
//                         />
//                         <input
//                           type="tel"
//                           className="w-full border rounded px-3 py-2 mb-3"
//                           placeholder="Mobile Number"
//                           value={customer.mobile}
//                           onChange={(e) =>
//                             setCustomer({
//                               ...customer,
//                               mobile: e.target.value,
//                             })
//                           }
//                         />
//                         <textarea
//                           className="w-full border rounded px-3 py-2 mb-3"
//                           placeholder="Address"
//                           value={customer.address}
//                           onChange={(e) =>
//                             setCustomer({
//                               ...customer,
//                               address: e.target.value,
//                             })
//                           }
//                         />
//                         <button
//                           className="w-full bg-green-600 text-white py-2 rounded font-semibold hover:bg-green-700"
//                           onClick={handleRetailCheckout}
//                         >
//                           Print & Save
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Retail;

import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { Menu, Trash2 } from "lucide-react";

function Retail() {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [cart, setCart] = useState([]);
  const [showRetailForm, setShowRetailForm] = useState(false);
  const [customer, setCustomer] = useState({
    name: "",
    mobile: "",
    address: "",
  });
  const [isRetailMode, setIsRetailMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ New states for invoice & GST
  const [invoiceNo, setInvoiceNo] = useState("");
  const [cgst, setCgst] = useState(0);
  const [sgst, setSgst] = useState(0);

  useEffect(() => {
    fetchProducts();
    generateInvoiceNo();
  }, [location.pathname]);

  // ✅ Auto-generate invoice no
  const generateInvoiceNo = () => {
    const now = new Date();
    const unique = "INV" + now.getTime(); // Eg: INV1692523244231
    setInvoiceNo(unique);
  };

  const filteredProducts = (
    selectedCategory
      ? products.filter((p) => p.category === selectedCategory)
      : products
  ).filter((p) => p.product.toLowerCase().includes(searchTerm.toLowerCase()));

  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);
    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost/murugan/product/read.php");
      const allProducts = res.data;
      setProducts(allProducts);
      const uniqueCats = [
        ...new Set(allProducts.map((p) => p.category).filter(Boolean)),
      ];
      setCategories(uniqueCats);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };
  const getSubTotal = () => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  };

  const getTotalAmount = () => {
    const baseTotal = getSubTotal();
    const cgstAmt = (baseTotal * cgst) / 100;
    const sgstAmt = (baseTotal * sgst) / 100;
    return Math.round(baseTotal + cgstAmt + sgstAmt);
  };

  // const handleRetailCheckout = async () => {
  //   if (!customer.name || !customer.mobile || !customer.address) {
  //     return toast.error("Enter all customer details");
  //   }

  //   const retailOrder = {
  //     invoiceNo,
  //     customer,
  //     cart,
  //     subtotal: getSubTotal(),
  //     cgst,
  //     sgst,
  //     total: getTotalAmount(),
  //     timestamp: new Date().toISOString(),
  //     date: new Date().toLocaleDateString(),
  //   };

  //   try {
  //     await axios.post(
  //       "http://localhost/murugan/retail/retail_save.php",
  //       retailOrder,
  //       {
  //         headers: { "Content-Type": "application/json" },
  //       }
  //     );

  //     console.log("📦 Data being sent to backend:", retailOrder); // log payload

  //     await Promise.all(
  //       cart.map((item) =>
  //         axios.put(
  //           `http://localhost/murugan/product/update.php?id=${item.id}`,
  //           { stock: item.stock - item.quantity },
  //           { headers: { "Content-Type": "application/json" } }
  //         )
  //       )
  //     );

  //     // ✅ Print bill
  //     const billContent = `
  //     <div style="padding: 20px; font-family: Arial;">
  //       <div style="text-align:center; margin-bottom:20px;">
  //         <h2>Murugan Ayurvedhic Bhavani</h2>
  //         <h4>📞 9876543210</h4>
  //       </div>
  //       <div style="margin-bottom:15px;">
  //         <p><strong>Invoice No:</strong> ${invoiceNo}</p>
  //         <p><strong>Customer:</strong> ${customer.name}</p>
  //         <p><strong>Mobile:</strong> ${customer.mobile}</p>
  //         <p><strong>Address:</strong> ${customer.address}</p>
  //         <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
  //       </div>
  //       <table style="width:100%; border-collapse:collapse;" border="1">
  //         <thead>
  //           <tr>
  //             <th style="padding:8px;">Product</th>
  //             <th style="padding:8px;">Qty</th>
  //             <th style="padding:8px;">Price</th>
  //             <th style="padding:8px;">Amount</th>
  //           </tr>
  //         </thead>
  //         <tbody>
  //           ${cart
  //             .map(
  //               (item) => `
  //             <tr>
  //               <td style="padding:8px;">${item.product}</td>
  //               <td style="padding:8px;">${item.quantity}</td>
  //               <td style="padding:8px;">₹${item.price}</td>
  //               <td style="padding:8px;">₹${item.price * item.quantity}</td>
  //             </tr>
  //           `
  //             )
  //             .join("")}
  //         </tbody>
  //       </table>
  //       <div style="margin-top:20px; text-align:right;">
  //         <p>Subtotal: ₹${getSubTotal()}</p>
  //         <p>CGST (${cgst}%): ₹${((getSubTotal() * cgst) / 100).toFixed(2)}</p>
  //         <p>SGST (${sgst}%): ₹${((getSubTotal() * sgst) / 100).toFixed(2)}</p>
  //         <h3>Total: ₹${getTotalAmount()}</h3>
  //       </div>
  //       <div style="margin-top:40px; text-align:center;">
  //         <p>Thank you! Visit again!</p>
  //       </div>
  //     </div>
  //   `;

  //     const iframe = document.createElement("iframe");
  //     iframe.style.position = "fixed";
  //     iframe.style.width = "0";
  //     iframe.style.height = "0";
  //     iframe.style.border = "0";
  //     document.body.appendChild(iframe);

  //     iframe.contentDocument.open();
  //     iframe.contentDocument.write(`
  //     <html><head><title>Invoice</title></head><body>${billContent}</body></html>
  //   `);
  //     iframe.contentDocument.close();

  //     iframe.contentWindow.focus();
  //     iframe.contentWindow.print();

  //     setTimeout(() => document.body.removeChild(iframe), 1000);

  //     // Reset
  //     setCart([]);
  //     setCustomer({ name: "", mobile: "", address: "" });
  //     setCgst(0);
  //     setSgst(0);
  //     setShowRetailForm(false);
  //     generateInvoiceNo();
  //     fetchProducts();
  //   } catch (err) {
  //     toast.error("Failed to complete retail order");
  //   }
  // };

  const handleRetailCheckout = async () => {
    if (!customer.name || !customer.mobile || !customer.address) {
      return toast.error("Enter all customer details");
    }

    const retailOrder = {
      invoiceNo,
      customer,
      cart,
      subtotal: getSubTotal(),
      cgst,
      sgst,
      total: getTotalAmount(),
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString(),
    };

    try {
      await axios.post(
        "http://localhost/murugan/retail/retail_save.php",
        retailOrder,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      console.log("📦 Data being sent to backend:", retailOrder);

      await Promise.all(
        cart.map((item) =>
          axios.put(
            `http://localhost/murugan/product/update.php?id=${item.id}`,
            { stock: item.stock - item.quantity },
            { headers: { "Content-Type": "application/json" } }
          )
        )
      );

      // ✅ Tailwind Bill Content for Customers
      // ✅ Tailwind Bill Content for Customers
      const billContent = `
  <html>
    <head>
      <title>Invoice ${invoiceNo}</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <style>
        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        @media print {
          @page { size: A4; margin: 12mm; }
          thead { display: table-header-group; }
          tfoot { display: table-footer-group; }
          tr { page-break-inside: avoid; }
        }
      </style>
    </head>
    <body class="font-sans text-sm text-gray-900">
      <div class="max-w-4xl mx-auto p-6 bg-white relative">

        <!-- Header -->
        <div class="flex justify-between items-start bg-red-700 text-white p-4 rounded">
          <div class="flex items-center space-x-3">
            <img src="/logo.jpg" class="h-16 w-16 object-contain bg-white p-2 rounded" />
            <div>
              <h2 class="text-lg font-bold uppercase">SRI MURUGAN NALAM AYURVEDHIC HEALTH CARE</h2>
              <p class="text-xs italic">Healing with Ayurveda & Natural Care</p>
              <p class="text-xs">📞 9876543210</p>
            </div>
          </div>
          <div class="text-right text-xs leading-5">
            <div><b>GSTIN:</b> 33XXXXXXX99Z</div>
            <div>✉️ sri.murugan@ayurveda.com</div>
            <div>
              9/235, Peruthu Kothuru, Anthiyur Main Road,<br/>
              New Kasipalayam, Erode - 638052
            </div>
          </div>
        </div>

        <!-- Invoice + Customer Info -->
        <div class="grid grid-cols-2 gap-4 mt-4">
          <div class="border p-2">
            <p><b>Invoice No:</b> ${invoiceNo}</p>
            <p><b>Date:</b> ${new Date().toLocaleDateString()}</p>
          </div>
          <div class="border p-2 text-right">
            <p><b>Customer:</b> ${customer.name}</p>
            <p><b>Mobile:</b> ${customer.mobile}</p>
            <p><b>Address:</b> ${customer.address}</p>
          </div>
        </div>

        <!-- Items -->
        <table class="w-full border border-gray-400 mt-4 text-sm">
          <thead class="bg-gray-100">
            <tr>
              <th class="border border-gray-400 px-2 py-1 text-center">S.No</th>
              <th class="border border-gray-400 px-2 py-1 text-left">Product</th>
              <th class="border border-gray-400 px-2 py-1 text-center">Qty</th>
              <th class="border border-gray-400 px-2 py-1 text-right">Price</th>
              <th class="border border-gray-400 px-2 py-1 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${cart
              .map(
                (item, idx) => `
              <tr>
                <td class="border border-gray-400 px-2 py-1 text-center">${
                  idx + 1
                }</td>
                <td class="border border-gray-400 px-2 py-1">${
                  item.product
                }</td>
                <td class="border border-gray-400 px-2 py-1 text-center">${
                  item.quantity
                }</td>
                <td class="border border-gray-400 px-2 py-1 text-right">₹${
                  item.price
                }</td>
                <td class="border border-gray-400 px-2 py-1 text-right">₹${(
                  item.price * item.quantity
                ).toFixed(2)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>

        <!-- Totals -->
        <div class="w-1/3 ml-auto mt-4">
          <table class="w-full border border-gray-400 text-sm">
            <tr>
              <td class="border px-2 py-1">Subtotal</td>
              <td class="border px-2 py-1 text-right">₹${getSubTotal()}</td>
            </tr>
            <tr>
              <td class="border px-2 py-1">CGST (${cgst}%)</td>
              <td class="border px-2 py-1 text-right">₹${(
                (getSubTotal() * cgst) /
                100
              ).toFixed(2)}</td>
            </tr>
            <tr>
              <td class="border px-2 py-1">SGST (${sgst}%)</td>
              <td class="border px-2 py-1 text-right">₹${(
                (getSubTotal() * sgst) /
                100
              ).toFixed(2)}</td>
            </tr>
            <tr class="bg-gray-100 font-bold">
              <td class="border px-2 py-1">Total</td>
              <td class="border px-2 py-1 text-right">₹${getTotalAmount()}</td>
            </tr>
          </table>
        </div>

        <!-- Footer -->
        <p class="text-center mt-6 italic text-gray-700">"Medicine is not only a science; it is also an art of restoring balance"</p>
        <p class="text-center mt-2">🙏 Thank you! Visit again!</p>
      </div>
    </body>
  </html>
`;

      // ✅ Print using srcdoc
      const iframe = document.createElement("iframe");
      iframe.style.position = "fixed";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      iframe.srcdoc = billContent; // <-- ✅ instead of write()
      document.body.appendChild(iframe);

      iframe.onload = () => {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
        setTimeout(() => document.body.removeChild(iframe), 1000);
      };

      // Print

      // Reset
      setCart([]);
      setCustomer({ name: "", mobile: "", address: "" });
      setCgst(0);
      setSgst(0);
      setShowRetailForm(false);
      generateInvoiceNo();
      fetchProducts();
    } catch (err) {
      toast.error("Failed to complete retail order");
    }
  };

  const updateQuantity = (id, delta) => {
    setCart(
      cart
        .map((item) => {
          if (item.id === id) {
            const qty = Math.max(0, item.quantity + delta);
            return qty === 0 ? null : { ...item, quantity: qty };
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  return (
    <div>
      {/* <h3 className="text-success mb-2">🧾 Billing for Retail System</h3> */}
      {/* <div className="h-[80vh] flex flex-col md:flex-row"> */}
      <div className="h-[83vh] flex flex-col md:flex-row bg-gray-100 overflow-hidden">
        {/* Search & Sidebar */}
        <div className="w-full md:hidden bg-white shadow px-4 py-3 flex items-center justify-between sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu className="text-gray-800" />
          </button>
          <h2 className="text-lg font-bold text-green-600">Retail Billing</h2>
        </div>

        <div
          className={`fixed top-0 left-0 z-40 w-64 h-[85vh] bg-[#0d1224] text-white border-r shadow p-4 overflow-y-auto transform transition-transform duration-300 md:relative md:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <h6 className="font-bold">Categories</h6>
            <button className="md:hidden" onClick={() => setSidebarOpen(false)}>
              ✕
            </button>
          </div>

          <button
            className={`w-full text-left mb-2 px-3 py-2 rounded ${
              selectedCategory === ""
                ? "bg-green-600 text-white"
                : "hover:bg-gray-200"
            }`}
            onClick={() => {
              setSelectedCategory("");
              setSidebarOpen(false);
            }}
          >
            All Products
          </button>

          {categories.map((cat) => (
            <button
              key={cat}
              className={`w-full text-left mb-2 px-3 py-2 rounded ${
                selectedCategory === cat
                  ? "bg-green-600 text-white"
                  : "hover:bg-gray-700"
              }`}
              onClick={() => {
                setSelectedCategory(cat);
                setSidebarOpen(false);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Main Body */}
        <div className="flex-1 flex flex-col md:flex-row">
          {/* Product List */}
          <div
            className="flex-1 p-4 overflow-y-auto"
            style={{ maxHeight: "85vh" }}
          >
            <div className="mb-4">
              <input
                type="text"
                placeholder="🔍 Search product..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-1/2 p-2 border border-gray-300 rounded"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProducts.map((item) => (
                <div
                  key={item.id}
                  onClick={() => item.stock > 0 && addToCart(item)}
                  className={`border rounded shadow p-2 bg-white cursor-pointer hover:shadow-md transition text-sm ${
                    item.stock <= 0 ? "opacity-50 pointer-events-none" : ""
                  }`}
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.product}
                      className="w-full h-24 object-cover rounded mb-1"
                    />
                  )}
                  <h6 className="font-semibold text-sm mb-1">{item.product}</h6>
                  <p className="text-xs text-gray-500 mb-1">₹{item.price}</p>
                  <p className="text-xs text-gray-500">Stock: {item.stock}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Cart */}

          <div
            className="w-full md:w-1/3 bg-white p-4 border-t md:border-l md:border-t-0 flex flex-col overflow-y-auto"
            style={{ maxHeight: "85vh" }}
          >
            <h5 className="text-lg font-semibold mb-3">
              🛒 Cart ({cart.length})
            </h5>

            {cart.length === 0 ? (
              <p className="text-gray-500">Your cart is empty.</p>
            ) : (
              <>
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-start p-3 border rounded-lg shadow-sm hover:shadow-md relative"
                    >
                      <div>
                        <strong className="text-gray-900">
                          {item.product}
                        </strong>
                        <div className="text-sm text-gray-500">
                          ₹{item.price * item.quantity} ({item.quantity}x)
                        </div>

                        <div className="flex items-center gap-2 mt-2">
                          <button
                            className="px-2 py-1 bg-gray-200 rounded text-lg"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            -
                          </button>
                          <span className="px-2">{item.quantity}</span>
                          <button
                            className="px-2 py-1 bg-gray-200 rounded text-lg"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Delete button */}
                      <button
                        className="text-red-600 absolute top-2 right-2 hover:text-red-700"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="font-semibold text-end mt-4 text-gray-800">
                  Total: ₹{getTotalAmount()}
                </div>

                <button
                  className="mt-4 bg-yellow-500 text-white w-full py-2 rounded font-semibold text-lg hover:bg-yellow-600"
                  onClick={() => {
                    setIsRetailMode(true);
                    setShowRetailForm(true);
                  }}
                >
                  Retail
                </button>

                {showRetailForm && (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg overflow-hidden shadow-lg w-full max-w-md">
                      <div className="flex justify-between items-center px-4 py-2 border-b">
                        <h5 className="text-lg text-success font-semibold">
                          🧍 Customer Details
                        </h5>
                        <button
                          className="text-gray-500 hover:text-gray-700"
                          onClick={() => setShowRetailForm(false)}
                        >
                          ✕
                        </button>
                      </div>
                      <div className="p-4">
                        <p className="mb-2 font-semibold">
                          Invoice No: {invoiceNo}
                        </p>
                        <input
                          type="text"
                          className="w-full border rounded px-3 py-2 mb-3"
                          placeholder="Customer Name"
                          value={customer.name}
                          onChange={(e) =>
                            setCustomer({ ...customer, name: e.target.value })
                          }
                        />
                        <input
                          type="tel"
                          className="w-full border rounded px-3 py-2 mb-3"
                          placeholder="Mobile Number"
                          value={customer.mobile}
                          onChange={(e) =>
                            setCustomer({ ...customer, mobile: e.target.value })
                          }
                        />
                        <textarea
                          className="w-full border rounded px-3 py-2 mb-3"
                          placeholder="Address"
                          value={customer.address}
                          onChange={(e) =>
                            setCustomer({
                              ...customer,
                              address: e.target.value,
                            })
                          }
                        />
                        {/* ✅ CGST & SGST Inputs */}
                        <input
                          type="number"
                          className="w-full border rounded px-3 py-2 mb-3"
                          placeholder="CGST %"
                          value={cgst}
                          onChange={(e) => setCgst(Number(e.target.value))}
                        />
                        <input
                          type="number"
                          className="w-full border rounded px-3 py-2 mb-3"
                          placeholder="SGST %"
                          value={sgst}
                          onChange={(e) => setSgst(Number(e.target.value))}
                        />
                        <div className="font-semibold text-end text-gray-800 mb-3">
                          Final Total: ₹{getTotalAmount()}
                        </div>
                        <button
                          className="w-full bg-green-600 text-white py-2 rounded font-semibold hover:bg-green-700"
                          onClick={handleRetailCheckout}
                        >
                          Print & Save
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Retail;
