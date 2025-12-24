import axios from "axios";
import React, { useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    qty: "",
    price: "",
    userId: "",
    file: "",
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("qty", form.qty);
    formData.append("userId", "b2793f5b-d40c-40c7-92c3-9d3de9536aec");
    formData.append("price", form.price);
    formData.append("file", form.file);
   
    console.log(formData.get("name"));
    console.log(formData.get("qty"));
    console.log(formData.get("userId"));
    console.log(formData.get("name"));
    console.log(formData.get("file"));
    try {
      await axios
        .post("http://localhost:3000/product", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        })
        .then(() => alert("success"));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          value={form.name}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              name: e.target.value,
            }))
          }
          placeholder="name"
        />
        <input
          value={form.qty}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              qty: e.target.value,
            }))
          }
          placeholder="qty"
        />
        <input
          value={form.price}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              price: e.target.value,
            }))
          }
          placeholder="price"
        />
        <input
        type="file"
          value={form.file}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              file: e.target.value,
            }))
          }
          
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
