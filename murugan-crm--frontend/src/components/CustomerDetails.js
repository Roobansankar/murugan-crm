// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function CustomerDetails() {
//   const [customers, setCustomers] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");

//   useEffect(() => {
//     axios
//       .get("http://localhost/murugan/retail/retail_get.php")
//       .then((res) => {
//         setCustomers(res.data);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch data:", err);
//       });
//   }, []);

//   const filteredCustomers = customers
//     .filter((cust) =>
//       cust.customer_mobile.toLowerCase().includes(searchTerm.toLowerCase())
//     )
//     .sort((a, b) => {
//       if (a.customer_mobile === searchTerm) return -1;
//       if (b.customer_mobile === searchTerm) return 1;
//       return 0;
//     });

//   return (
//     <div className="p-4">
//       <h2 className="text-2xl font-bold mb-4 text-center">Customer Details</h2>

//       <div className="flex justify-center mb-6">
//         <input
//           type="text"
//           placeholder="Search by Mobile Number"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="w-full max-w-md px-4 py-2 border rounded shadow focus:outline-none focus:ring"
//         />
//       </div>

//       {filteredCustomers.length === 0 ? (
//         <p className="text-center text-gray-500">No customers found.</p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {filteredCustomers.map((cust) => (
//             <div
//               key={cust.id}
//               className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition"
//             >
//               <h3 className="text-lg font-bold mb-2">{cust.customer_name}</h3>
//               <p>
//                 <span className="font-semibold">Mobile:</span>{" "}
//                 {cust.customer_mobile}
//               </p>
//               <p>
//                 <span className="font-semibold">Total:</span> ₹{cust.total}
//               </p>
//               <p>
//                 <span className="font-semibold">Timestamp:</span>{" "}
//                 {cust.timestamp}
//               </p>
//               <p>
//                 <span className="font-semibold">Date:</span> {cust.date}
//               </p>
//               <p>
//                 <span className="font-semibold">Address:</span>{" "}
//                 {cust.customer_address}
//               </p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import axios from "axios";

export default function CustomerDetails() {
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost/murugan/retail/retail_get.php")
      .then((res) => {
        setCustomers(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.error("Failed to fetch data:", err);
      });
  }, []);

  const filteredCustomers = customers
    .filter((cust) =>
      cust.customer_mobile?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (a.customer_mobile === searchTerm) return -1;
      if (b.customer_mobile === searchTerm) return 1;
      return 0;
    });

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4 text-center">Customer Details</h2>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search by Mobile Number"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md px-4 py-2 border rounded shadow focus:outline-none focus:ring"
        />
      </div>

      {filteredCustomers.length === 0 ? (
        <p className="text-center text-gray-500">No customers found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 text-sm md:text-base">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-2 px-4 border">S.No</th>
                <th className="py-2 px-4 border">Name</th>
                <th className="py-2 px-4 border">Mobile</th>
                <th className="py-2 px-4 border">Total</th>
                <th className="py-2 px-4 border">Date</th>
                {/* <th className="py-2 px-4 border">Date</th> */}
                <th className="py-2 px-4 border">Address</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((cust, index) => (
                <tr key={cust.id} className="hover:bg-blue-50">
                  <td className="py-2 px-4 border text-center">{index + 1}</td>
                  <td className="py-2 px-4 border">{cust.customer_name}</td>
                  <td className="py-2 px-4 border">{cust.customer_mobile}</td>
                  <td className="py-2 px-4 border">₹{cust.total}</td>
                  <td className="py-2 px-4 border">{cust.order_date}</td>
                  {/* <td className="py-2 px-4 border">{cust.date}</td> */}
                  <td className="py-2 px-4 border">{cust.customer_address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
