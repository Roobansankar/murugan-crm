// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function RetailDetails() {
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost/murugan/retail/retail_get.php")
//       .then((res) => setOrders(res.data))
//       .catch((err) => {
//         console.error("Error fetching retail orders:", err);
//       });
//   }, []);

//   if (orders.length === 0) {
//     return <p className="text-center mt-4">No retail orders found.</p>;
//   }

//   return (
//     <div className="container mt-4">
//       <div
//         className="overflow-auto"
//         style={{ maxHeight: "80vh", paddingRight: "10px" }}
//       >
//         {orders.map((order, index) => (
//           <div key={index} className="card mb-4 shadow-sm">
//             <div className="card-body">
//               <h5 className="card-title">
//                 {order.customer_name} &nbsp;
//                 <small className="text-muted">({order.customer_mobile})</small>
//               </h5>
//               <p className="mb-1">
//                 <strong>Date:</strong> {order.date}
//               </p>

//               <div className="table-responsive">
//                 <table className="table table-bordered table-sm mt-3">
//                   <thead className="table-light">
//                     <tr>
//                       <th>Item</th>
//                       <th>Qty</th>
//                       <th>Price</th>
//                       <th>Subtotal</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {order.cart.map((item, idx) => (
//                       <tr key={idx}>
//                         <td>{item.product}</td>
//                         <td>{item.quantity}</td>
//                         <td>₹{item.price}</td>
//                         <td>₹{item.quantity * item.price}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               <h6 className="text-end mt-3">
//                 <strong>Total: ₹{order.total}</strong>
//               </h6>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function RetailDetails() {
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost/murugan/retail/retail_get.php")
//       .then((res) => {
//         console.log("📦 Retail Orders from API:", res.data); // ✅ log response
//         setOrders(res.data);
//       })
//       .catch((err) => {
//         console.error("Error fetching retail orders:", err);
//       });
//   }, []);

//   if (orders.length === 0) {
//     return <p className="text-center mt-4">No retail orders found.</p>;
//   }

//   return (
//     <div className="container mt-4">
//       <div className="table-responsive" style={{ maxHeight: "80vh" }}>
//         <table className="table table-bordered ">
//           <thead className="table-dark">
//             <tr>
//               <th>S.NO</th>
//               <th>Customer Name</th>
//               <th>Mobile</th>
//               <th>Date</th>
//               <th>Item</th>
//               <th>Qty</th>
//               <th>Price</th>
//               <th>Subtotal</th>
//               <th>Total</th>
//             </tr>
//           </thead>
//           <tbody>
//             {orders.map((order, orderIndex) =>
//               order.cart.map((item, itemIndex) => (
//                 <tr key={`${orderIndex}-${itemIndex}`}>
//                   {itemIndex === 0 && (
//                     <>
//                       <td rowSpan={order.cart.length}>{orderIndex + 1}</td>
//                       <td rowSpan={order.cart.length}>{order.customer_name}</td>
//                       <td rowSpan={order.cart.length}>
//                         {order.customer_mobile}
//                       </td>
//                       <td rowSpan={order.cart.length}>{order.date}</td>
//                     </>
//                   )}
//                   <td>{item.product}</td>
//                   <td>{item.quantity}</td>
//                   <td>₹{item.price}</td>
//                   <td>₹{item.quantity * item.price}</td>
//                   {itemIndex === 0 && (
//                     <td rowSpan={order.cart.length}>₹{order.total}</td>
//                   )}
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function RetailDetails() {
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost/murugan/retail/retail_get.php")
//       .then((res) => {
//         console.log("📦 Retail Orders from API:", res.data);
//         setOrders(res.data);
//       })
//       .catch((err) => {
//         console.error("Error fetching retail orders:", err);
//       });
//   }, []);

//   if (orders.length === 0) {
//     return <p className="text-center mt-4">No retail orders found.</p>;
//   }

//   return (
//     <div className="container mt-4">
//       <div className="table-responsive" style={{ maxHeight: "80vh" }}>
//         <table className="table table-bordered">
//           <thead className="table-dark">
//             <tr>
//               <th>S.NO</th>
//               <th>Invoice no</th>
//               <th>Customer Name</th>
//               <th>Mobile</th>
//               <th>Date</th>
//               <th>Item</th>
//               <th>Qty</th>
//               <th>Price</th>
//               <th>Subtotal</th>
//               <th>CGST</th>
//               <th>SGST</th>
//               <th>Total</th>
//             </tr>
//           </thead>
//           <tbody>
//             {orders.map((order, orderIndex) =>
//               order.cart.map((item, itemIndex) => (
//                 <tr key={`${orderIndex}-${itemIndex}`}>
//                   {itemIndex === 0 && (
//                     <>
//                       <td rowSpan={order.cart.length}>{orderIndex + 1}</td>
//                       <td rowSpan={order.cart.length}>{order.invoice_no}</td>
//                       <td rowSpan={order.cart.length}>{order.customer_name}</td>
//                       <td rowSpan={order.cart.length}>
//                         {order.customer_mobile}
//                       </td>
//                       <td rowSpan={order.cart.length}>{order.order_date}</td>
//                     </>
//                   )}
//                   <td>{item.product_name}</td>
//                   <td>{item.quantity}</td>
//                   <td>₹{parseFloat(item.price).toFixed(2)}</td>
//                   <td>
//                     ₹{(item.quantity * parseFloat(item.price)).toFixed(2)}
//                   </td>
//                   {itemIndex === 0 && (
//                     <>
//                       <td rowSpan={order.cart.length}>
//                         ₹{parseFloat(order.cgst).toFixed(2)}
//                       </td>
//                       <td rowSpan={order.cart.length}>
//                         ₹{parseFloat(order.sgst).toFixed(2)}
//                       </td>
//                       <td rowSpan={order.cart.length}>
//                         ₹{parseFloat(order.total).toFixed(2)}
//                       </td>
//                     </>
//                   )}
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Trash } from "lucide-react"; // delete icon

export default function RetailDetails() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = () => {
    axios
      .get("http://localhost/murugan/retail/retail_get.php")
      .then((res) => {
        console.log("📦 Retail Orders from API:", res.data);
        setOrders(res.data);
      })
      .catch((err) => {
        console.error("Error fetching retail orders:", err);
      });
  };

  const handleDelete = (orderId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This order will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .post("http://localhost/murugan/retail/retail_delete.php", {
            order_id: orderId,
          })
          .then((res) => {
            if (res.data.status === "success") {
              Swal.fire("Deleted!", res.data.message, "success");
              fetchOrders(); // refresh list
            } else {
              Swal.fire("Error!", res.data.message, "error");
            }
          })
          .catch((err) => {
            console.error("Delete error:", err);
            Swal.fire("Error!", "Something went wrong.", "error");
          });
      }
    });
  };

  if (orders.length === 0) {
    return <p className="text-center mt-4">No retail orders found.</p>;
  }

  return (
    <div className="container mt-4">
      <div className="table-responsive" style={{ maxHeight: "80vh" }}>
        <table className="table table-bordered">
          <thead className="table-dark">
            <tr>
              <th>S.NO</th>
              <th>Invoice no</th>
              <th>Customer Name</th>
              <th>Mobile</th>
              <th>Date</th>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Subtotal</th>
              <th>CGST</th>
              <th>SGST</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, orderIndex) =>
              order.cart.map((item, itemIndex) => (
                <tr key={`${orderIndex}-${itemIndex}`}>
                  {itemIndex === 0 && (
                    <>
                      <td rowSpan={order.cart.length}>{orderIndex + 1}</td>
                      <td rowSpan={order.cart.length}>{order.invoice_no}</td>
                      <td rowSpan={order.cart.length}>{order.customer_name}</td>
                      <td rowSpan={order.cart.length}>
                        {order.customer_mobile}
                      </td>
                      <td rowSpan={order.cart.length}>{order.order_date}</td>
                    </>
                  )}
                  <td>{item.product_name}</td>
                  <td>{item.quantity}</td>
                  <td>₹{parseFloat(item.price).toFixed(2)}</td>
                  <td>
                    ₹{(item.quantity * parseFloat(item.price)).toFixed(2)}
                  </td>
                  {itemIndex === 0 && (
                    <>
                      <td rowSpan={order.cart.length}>
                        ₹{parseFloat(order.cgst).toFixed(2)}
                      </td>
                      <td rowSpan={order.cart.length}>
                        ₹{parseFloat(order.sgst).toFixed(2)}
                      </td>
                      <td rowSpan={order.cart.length}>
                        ₹{parseFloat(order.total).toFixed(2)}
                      </td>
                      <td rowSpan={order.cart.length} className="text-center">
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(order.id)}
                        >
                          <Trash size={16} />
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
