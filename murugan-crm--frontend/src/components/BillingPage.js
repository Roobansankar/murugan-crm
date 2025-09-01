import React, { useState, useEffect } from "react";
import { Trash2, Menu } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { useLocation } from "react-router-dom";

function BillingPage() {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [cart, setCart] = useState([]);
  const [selectedWorker, setSelectedWorker] = useState("");
  const [workers, setWorkers] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [invoiceNo, setInvoiceNo] = useState("");
  const [cgst, setCgst] = useState(0);
  const [sgst, setSgst] = useState(0);

  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          "http://localhost/murugan/worker/get_all.php",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setWorkers(res.data);
        console.log("Workers fetched:", res.data);
      } catch (err) {
        console.error("Failed to fetch workers:", err);
      }
    };

    fetchWorkers();
    setInvoiceNo("INV" + Date.now());
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost/murugan/product/read.php");
      setProducts(res.data);
      const uniqueCats = [
        ...new Set(res.data.map((p) => p.category).filter(Boolean)),
      ];
      setCategories(uniqueCats);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [location.pathname]);

  const filteredProducts = (
    selectedCategory
      ? products.filter((p) => p.category === selectedCategory)
      : products
  ).sort((a, b) => {
    const aMatch = a.product.toLowerCase().includes(searchTerm.toLowerCase())
      ? -1
      : 1;
    const bMatch = b.product.toLowerCase().includes(searchTerm.toLowerCase())
      ? -1
      : 1;
    return aMatch - bMatch;
  });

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

  const removeFromCart = (id) => setCart(cart.filter((item) => item.id !== id));

  const getSubTotal = () =>
    cart.reduce((total, item) => total + item.price * item.quantity, 0);

  // Taxes
  const getTaxAmount = () => {
    const subtotal = getSubTotal();
    return (subtotal * cgst) / 100 + (subtotal * sgst) / 100;
  };

  const getTotalAmount = () => getSubTotal() + getTaxAmount();

  // const printBill = (bill) => {
  //   const iframe = document.createElement("iframe");
  //   iframe.style.position = "absolute";
  //   iframe.style.width = "0";
  //   iframe.style.height = "0";
  //   iframe.style.border = "0";
  //   document.body.appendChild(iframe);

  //   const doc = iframe.contentWindow.document;
  //   doc.open();
  //   doc.write(`
  // <html>
  //   <head>
  //     <title>Invoice ${bill.invoiceNo}</title>
  //     <script src="https://cdn.tailwindcss.com"></script>
  //     <style>
  //       * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  //       @media print {
  //         @page { size: A4; margin: 12mm; }
  //         thead { display: table-header-group; }
  //         tfoot { display: table-footer-group; }
  //         tr { page-break-inside: avoid; }
  //       }
  //     </style>
  //   </head>
  //   <body class="font-sans text-sm text-gray-900">

  //     <div class="max-w-3xl mx-auto p-6 bg-white relative">

  //       <!-- Logo & Header -->
  //       <div class="text-center border-b pb-4">
  //         <img src="/logo.jpg" class="h-20 mx-auto mb-2" />
  //         <h2 class="text-xl font-bold uppercase">Sri Murugan Nalam Ayurvedhic Health Care</h2>
  //         <p class="text-gray-600">📞 9876543210</p>
  //       </div>

  //       <!-- Invoice Info -->
  //       <div class="grid grid-cols-2 gap-4 mt-4">
  //         <div>
  //           <p><b>Invoice No:</b> ${bill.invoiceNo}</p>
  //           <p><b>Date:</b> ${bill.date}</p>
  //         </div>
  //         <div class="text-right">
  //           <p><b>Worker:</b> ${bill.workerName}</p>
  //         </div>
  //       </div>

  //       <!-- Items Table -->
  //       <table class="w-full border border-gray-400 mt-4 text-sm">
  //         <thead class="bg-gray-100">
  //           <tr>
  //             <th class="border border-gray-400 px-2 py-1 text-left">Product</th>
  //             <th class="border border-gray-400 px-2 py-1 text-center">Qty</th>
  //             <th class="border border-gray-400 px-2 py-1 text-right">Price</th>
  //             <th class="border border-gray-400 px-2 py-1 text-right">Amount</th>
  //           </tr>
  //         </thead>
  //         <tbody>
  //           ${bill.items
  //             .map(
  //               (item) => `
  //             <tr>
  //               <td class="border border-gray-400 px-2 py-1">${
  //                 item.product
  //               }</td>
  //               <td class="border border-gray-400 px-2 py-1 text-center">${
  //                 item.quantity
  //               }</td>
  //               <td class="border border-gray-400 px-2 py-1 text-right">₹${
  //                 item.price
  //               }</td>
  //               <td class="border border-gray-400 px-2 py-1 text-right">₹${(
  //                 item.price * item.quantity
  //               ).toFixed(2)}</td>
  //             </tr>`
  //             )
  //             .join("")}
  //         </tbody>
  //       </table>

  //       <!-- Totals Section -->
  //       <div class="w-1/3 ml-auto mt-4">
  //         <table class="w-full border border-gray-400 text-sm">
  //           <tr>
  //             <td class="border px-2 py-1">Subtotal</td>
  //             <td class="border px-2 py-1 text-right">₹${bill.subtotal}</td>
  //           </tr>
  //           <tr>
  //             <td class="border px-2 py-1">CGST (${bill.cgst}%)</td>
  //             <td class="border px-2 py-1 text-right">₹${bill.cgstAmount}</td>
  //           </tr>
  //           <tr>
  //             <td class="border px-2 py-1">SGST (${bill.sgst}%)</td>
  //             <td class="border px-2 py-1 text-right">₹${bill.sgstAmount}</td>
  //           </tr>
  //           <tr class="bg-gray-100 font-bold">
  //             <td class="border px-2 py-1">Total</td>
  //             <td class="border px-2 py-1 text-right">₹${bill.total}</td>
  //           </tr>
  //         </table>
  //       </div>

  //       <!-- Footer -->
  //       <p class="text-center mt-6 text-gray-600">🙏 Thank you! Visit again!</p>
  //     </div>

  //   </body>
  // </html>
  // `);
  //   doc.close();

  //   iframe.onload = () => {
  //     iframe.contentWindow.focus();
  //     iframe.contentWindow.print();
  //     setTimeout(() => document.body.removeChild(iframe), 1000);
  //   };
  // };

  const printBill = (bill) => {
    const iframe = document.createElement("iframe");
    iframe.style.position = "absolute";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(`
  <html>
    <head>
      <title>Invoice ${bill.invoiceNo}</title>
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

        <!-- Header with Red Background -->
        <div class="flex justify-between items-start bg-red-700 text-white p-4 rounded">
          
          <!-- Left Logo + Company -->
          <div class="flex items-center space-x-3">
            <img src="/logo.jpg" class="h-16 w-16 object-contain bg-white p-2 rounded" />
            <div>
              <h2 class="text-lg font-bold uppercase">SRI MURUGAN NALAM AYURVEDHIC HEALTH CARE</h2>
              <p class="text-xs italic">Healing with Ayurveda & Natural Care</p>
              <p class="text-xs">📞 ${bill.phone || "9876543210"}</p>
            </div>
          </div>

          <!-- Right Details -->
          <div class="text-right text-xs leading-5">
            <div><b>GSTIN:</b> 33XXXXXXX99Z</div>
            <div>✉️ sri.murugan@ayurveda.com</div>
            <div>
              9/235, Peruthu Kothuru, Anthiyur Main Road,<br/>
              New Kasipalayam, Erode - 638052
            </div>
          </div>
        </div>

        <!-- Invoice Info -->
        <div class="grid grid-cols-2 gap-4 mt-4">
          <div class="border p-2">
            <p><b>Invoice No:</b> ${bill.invoiceNo}</p>
            <p><b>Date:</b> ${bill.date}</p>
          </div>
          <div class="border p-2 text-right">
            <p><b>Worker:</b> ${bill.workerName}</p>
          </div>
        </div>

        <!-- Items Table -->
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
            ${bill.items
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

        <!-- Totals Section -->
        <div class="w-1/3 ml-auto mt-4">
          <table class="w-full border border-gray-400 text-sm">
            <tr>
              <td class="border px-2 py-1">Subtotal</td>
              <td class="border px-2 py-1 text-right">₹${bill.subtotal}</td>
            </tr>
            <tr>
              <td class="border px-2 py-1">CGST (${bill.cgst}%)</td>
              <td class="border px-2 py-1 text-right">₹${bill.cgstAmount}</td>
            </tr>
            <tr>
              <td class="border px-2 py-1">SGST (${bill.sgst}%)</td>
              <td class="border px-2 py-1 text-right">₹${bill.sgstAmount}</td>
            </tr>
            <tr class="bg-gray-100 font-bold">
              <td class="border px-2 py-1">Total</td>
              <td class="border px-2 py-1 text-right">₹${bill.total}</td>
            </tr>
          </table>
        </div>

        <!-- Footer -->
        <p class="text-center mt-6 italic text-gray-700">"Medicine is not only a science; it is also an art of restoring balance"</p>
        <p class="text-center mt-2">🙏 Thank you! Visit again!</p>
      </div>
    </body>
  </html>
  `);
    doc.close();

    iframe.onload = () => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      setTimeout(() => document.body.removeChild(iframe), 1000);
    };
  };

  const handleCheckout = async () => {
    if (!selectedWorker) return toast.error("Select a worker");
    if (cart.length === 0) return toast.error("Cart is empty");

    const worker = workers.find((w) => w.id === selectedWorker);

    // ✅ Define values before using
    const subtotal = getSubTotal();
    const cgstAmount = (subtotal * cgst) / 100;
    const sgstAmount = (subtotal * sgst) / 100;

    const bill = {
      invoiceNo,
      workerId: selectedWorker,
      workerName: worker ? worker.username : "Unknown",
      items: cart,
      subtotal,
      cgst,
      sgst,
      cgstAmount,
      sgstAmount,
      total: getTotalAmount(),
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString(),
    };

    try {
      await axios.post("http://localhost/murugan/bills/post.php", bill);

      await Promise.all(
        cart.map((item) =>
          axios.put(
            `http://localhost/murugan/product/update.php?id=${item.id}`,
            {
              stock: item.stock - item.quantity,
            },
            {
              headers: { "Content-Type": "application/json" },
            }
          )
        )
      );

      toast.success(`Bill created for ${worker?.username}`);
      printBill(bill);

      setCart([]);
      setSelectedWorker("");
      setInvoiceNo("INV" + Date.now());
      fetchProducts();
    } catch (err) {
      toast.error("Checkout failed");
    }
  };

  return (
    <div>
      {/* <h3>Billing for wholesale</h3> */}
      <div className="h-[83vh] flex flex-col md:flex-row bg-gray-100 overflow-hidden">
        <div
          className={`fixed top-0 left-0 z-40 w-64 h-[85vh] bg-[#0d1224] text-white p-4 overflow-y-auto transform transition-transform duration-300 md:relative md:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Categories</h2>
            <button
              className="md:hidden text-white"
              onClick={() => setSidebarOpen(false)}
            >
              ✕
            </button>
          </div>

          <button
            onClick={() => {
              setSelectedCategory("");
              setSidebarOpen(false);
            }}
            className={`block w-full px-3 py-2 rounded text-left mb-2 ${
              selectedCategory === ""
                ? "bg-green-600"
                : "hover:bg-gray-700 transition"
            }`}
          >
            All Products
          </button>

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setSidebarOpen(false);
              }}
              className={`block w-full px-3 py-2 rounded text-left mb-2 ${
                selectedCategory === cat
                  ? "bg-green-600"
                  : "hover:bg-gray-700 transition"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex-1 flex flex-col md:flex-row">
          <div
            className="flex-1 p-4 overflow-y-auto"
            style={{ maxHeight: "80vh" }}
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
              {filteredProducts.length > 0 ? (
                filteredProducts.map((item) => (
                  <div
                    key={item.id}
                    className={`border rounded p-3 transition cursor-pointer ${
                      item.stock < 1
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "bg-white hover:shadow"
                    }`}
                    onClick={() => {
                      if (item.stock >= 1) addToCart(item);
                    }}
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.product}
                        className="w-full h-24 object-cover rounded mb-1"
                      />
                    )}
                    <div className="font-medium text-gray-900">
                      {item.product}
                    </div>
                    <div>₹{item.price}</div>
                    <div className="text-sm">
                      Stock:{" "}
                      <span
                        className={
                          item.stock < 1 ? "text-red-500" : "text-gray-400"
                        }
                      >
                        {item.stock}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div>No products found.</div>
              )}
            </div>
          </div>

          <div
            className="w-full md:w-1/3 bg-white p-4 border-t md:border-l md:border-t-0 flex flex-col overflow-y-auto"
            style={{ maxHeight: "85vh" }}
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              🛒 Cart ({cart.length})
            </h3>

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
                        <div className="font-medium text-gray-900">
                          {item.product}
                        </div>
                        <div className="text-gray-500 text-sm">
                          ₹{item.price * item.quantity} ({item.quantity}x)
                        </div>

                        <div className="flex items-center gap-2 mt-2">
                          <button
                            className="px-2 py-1 bg-gray-200 rounded text-lg"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            className="px-2 py-1 bg-gray-200 rounded text-lg"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        className="text-red-600 absolute top-2 right-2"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-4 text-right font-semibold text-gray-800">
                  Total: ₹{getTotalAmount()}
                </div>

                <div className="flex gap-2 mt-2">
                  <input
                    type="number"
                    placeholder="CGST %"
                    value={cgst}
                    onChange={(e) => setCgst(Number(e.target.value))}
                    className="w-1/2 p-2 border rounded"
                  />
                  <input
                    type="number"
                    placeholder="SGST %"
                    value={sgst}
                    onChange={(e) => setSgst(Number(e.target.value))}
                    className="w-1/2 p-2 border rounded"
                  />
                </div>

                <div className="mt-2 text-right">
                  <p>CGST: ₹{((getSubTotal() * cgst) / 100).toFixed(2)}</p>
                  <p>SGST: ₹{((getSubTotal() * sgst) / 100).toFixed(2)}</p>
                  <h2>Total: ₹{getTotalAmount().toFixed(2)}</h2>
                </div>

                <select
                  value={selectedWorker}
                  onChange={(e) => setSelectedWorker(e.target.value)}
                  className="w-full mt-3 p-2 border rounded"
                >
                  <option value="">Select Worker</option>
                  {workers.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.id} ({w.username})
                    </option>
                  ))}
                </select>

                <button
                  className="w-full mt-4 bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600 font-semibold text-lg"
                  onClick={handleCheckout}
                >
                  🧾 Checkout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BillingPage;
