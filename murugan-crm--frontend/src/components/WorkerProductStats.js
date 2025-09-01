import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const WorkerProductStats = () => {
  const { id } = useParams();
  const [productStats, setProductStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBills = async () => {
      try {
        // const res = await axios.get(`http://localhost:5000/bill/${id}`);
        // http://localhost/murugan/worker/bills/get_by_worker.php?worker_id=${id}
        // const res = await axios.get(
        //   `http://localhost/murugan/bills/get_by_worker.php?worker_id=${id}`
        // );
        const res = await axios.get(
          `http://localhost/murugan/bills/get_by_worker.php?worker_id=${id}`
        );

        console.log(res.data);

        const productCount = {};
        res.data.forEach((bill) => {
          bill.items.forEach((item) => {
            productCount[item.product] =
              (productCount[item.product] || 0) + item.quantity;
          });
        });
        setProductStats(productCount);
      } catch (err) {
        console.error("Failed to fetch product stats", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBills();
  }, [id]);

  if (loading)
    return (
      <p className="text-muted text-center mt-4">Loading product stats...</p>
    );

  if (Object.keys(productStats).length === 0) {
    return (
      <p className="text-muted text-center mt-4">No product stats available.</p>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-success mb-4 text-2xl font-semibold">
        📦 Product Usage Summary
      </h2>
      <div className="row">
        {Object.entries(productStats).map(([product, count]) => (
          <div key={product} className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title text-primary">{product}</h5>
                <p className="card-text">
                  <strong>Stock:</strong> {count}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkerProductStats;
