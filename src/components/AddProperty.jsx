import { useState } from "react";
import API from "../api";

function AddProperty({ refresh }) {

  const [property, setProperty] = useState({
    title: "",
    location: "",
    price: "",
    type: "",
    bedrooms: "",
    area: "",
    status: "Available",
    description: ""
  });

  const handleChange = (e) => {
    setProperty({
      ...property,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/properties", property);

    alert("Property Added Successfully!");

    setProperty({
      title: "",
      location: "",
      price: "",
      type: "",
      bedrooms: "",
      area: "",
      status: "Available",
      description: ""
    });

    refresh();
  };

  return (
    <div>
      <h2>Add Property</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="title"
          placeholder="Title"
          value={property.title}
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={property.location}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price (₹)"
          value={property.price}
          onChange={handleChange}
          required
        />

        <input
          name="type"
          placeholder="Type (Apartment / Villa / Plot)"
          value={property.type}
          onChange={handleChange}
        />

        <input
          type="number"
          name="bedrooms"
          placeholder="Bedrooms"
          value={property.bedrooms}
          onChange={handleChange}
        />

        <input
          type="number"
          name="area"
          placeholder="Area (sqft)"
          value={property.area}
          onChange={handleChange}
        />

        <select name="status" value={property.status} onChange={handleChange}>
          <option>Available</option>
          <option>Sold</option>
        </select>

        <textarea
          name="description"
          placeholder="Property Description"
          value={property.description}
          onChange={handleChange}
          rows={3}
          style={{ width: "100%", padding: "10px", marginBottom: "12px",
                   border: "1px solid #ccc", borderRadius: "6px", fontSize: "14px" }}
        />

        <button type="submit">Add Property</button>

      </form>
    </div>
  );
}

export default AddProperty;