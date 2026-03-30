import { useEffect, useState } from "react";
import API from "../api";

function PropertyList() {

  const [properties, setProperties] = useState([]);

  useEffect(() => {
    API.get("/properties").then(res => {
      setProperties(res.data);
    });
  }, []);

  return (
    <div>
      <h2>Property List</h2>

      {properties.length === 0 ? (
        <p style={{ textAlign: "center", color: "#888" }}>No properties found. Add one above!</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Location</th>
              <th>Type</th>
              <th>Bedrooms</th>
              <th>Area</th>
              <th>Status</th>
              <th>Price</th>
            </tr>
          </thead>

          <tbody>
            {properties.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.title}</td>
                <td>{p.location}</td>
                <td>{p.type}</td>
                <td>{p.bedrooms}</td>
                <td>{p.area} sqft</td>
                <td>
                  <span style={{
                    padding: "3px 10px",
                    borderRadius: "12px",
                    fontSize: "12px",
                    fontWeight: "bold",
                    background: p.status === "Available" ? "#d4edda" : "#f8d7da",
                    color: p.status === "Available" ? "#155724" : "#721c24"
                  }}>
                    {p.status}
                  </span>
                </td>
                <td className="price">₹ {Number(p.price).toLocaleString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PropertyList;