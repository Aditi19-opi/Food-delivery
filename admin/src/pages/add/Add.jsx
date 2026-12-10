import React, { useEffect, useMemo, useState } from "react";
import "./add.css";
import { assets } from "../../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";
import { UploadIcon } from "../../components/Icons";

const Add = () => {
  const url = import.meta.env.VITE_API_URL;
  const [image, setimage] = useState(null);
  const [data, setdata] = useState({
    name: "",
    description: "",
    price: "",
    category: "Salad",
  });

  const previewUrl = useMemo(
    () => (image ? URL.createObjectURL(image) : ""),
    [image]
  );

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const onchangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setdata((data) => ({ ...data, [name]: value }));
  };

  const onsubmitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", Number(data.price));
    formData.append("category", data.category);
    formData.append("image", image);

    const response = await axios.post(`${url}/api/food/add`, formData);
    if (response.data.success) {
      setdata({
        name: "",
        description: "",
        price: "",
        category: "Salad",
      });
      setimage(null);
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message);
    }
  };

  return (
    <div className="add-page">
      <div className="admin-page-header">
        <div>
          <span className="admin-eyebrow">Dish Studio</span>
          <h1>Add New Menu Item</h1>
          <p>
            Upload a dish photograph, set category and price, and preview how it
            appears on the customer menu.
          </p>
        </div>
      </div>

      <div className="add-studio-grid">
        <form className="add-form-card" onSubmit={onsubmitHandler}>
          <div className="add-img-upload flex-col">
            <span className="field-label">Dish Photography</span>
            <label htmlFor="image" className="upload-dropzone">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Selected dish preview"
                  className="upload-preview-img"
                />
              ) : (
                <div className="upload-placeholder">
                  <span className="upload-icon-circle">
                    <UploadIcon />
                  </span>
                  <strong>Click to upload dish image</strong>
                  <span>PNG, JPG or WEBP recommended</span>
                </div>
              )}
            </label>
            <input
              onChange={(e) => setimage(e.target.files[0])}
              type="file"
              id="image"
              hidden
              required
            />
          </div>

          <div className="add-product-name flex-col">
            <label htmlFor="food-name" className="field-label">
              Product Name
            </label>
            <input
              id="food-name"
              onChange={onchangeHandler}
              value={data.name}
              type="text"
              name="name"
              placeholder="e.g. Mediterranean Herb Salad"
              required
            />
          </div>

          <div className="add-product-description flex-col">
            <label htmlFor="food-desc" className="field-label">
              Product Description
            </label>
            <textarea
              id="food-desc"
              onChange={onchangeHandler}
              value={data.description}
              name="description"
              rows="4"
              placeholder="Describe ingredients, flavor profile, and preparation..."
              required
            ></textarea>
          </div>

          <div className="add-category-price">
            <div className="add-category flex-col">
              <label htmlFor="food-cat" className="field-label">
                Product Category
              </label>
              <select
                id="food-cat"
                onChange={onchangeHandler}
                name="category"
                value={data.category}
              >
                <option value="Salad">Salad</option>
                <option value="Rolls">Rolls</option>
                <option value="Deserts">Deserts</option>
                <option value="Sandwich">Sandwich</option>
                <option value="Cake">Cake</option>
                <option value="Pure veg">Pure veg</option>
                <option value="Pasta">Pasta</option>
                <option value="Noodles">Noodles</option>
              </select>
            </div>

            <div className="add-price flex-col">
              <label htmlFor="food-price" className="field-label">
                Product Price (USD)
              </label>
              <input
                id="food-price"
                onChange={onchangeHandler}
                value={data.price}
                type="number"
                name="price"
                placeholder="20"
                required
              />
            </div>
          </div>

          <button type="submit" className="add-btn">
            Publish Dish to Menu
          </button>
        </form>

        <aside className="add-preview-panel" aria-label="Live storefront card preview">
          <span className="preview-panel-label">Live Storefront Preview</span>
          <div className="preview-dish-card">
            <div className="preview-dish-media">
              <img
                src={previewUrl || assets.upload_area}
                alt="Live dish preview"
                className={previewUrl ? "has-photo" : "is-placeholder"}
              />
              <span className="preview-cat-chip">{data.category}</span>
            </div>
            <div className="preview-dish-body">
              <div className="preview-dish-head">
                <h3>{data.name || "Dish Title"}</h3>
                <span className="preview-price-badge tabular-nums">
                  ${data.price || "0"}
                </span>
              </div>
              <p>
                {data.description ||
                  "Your dish description will appear here on the customer storefront."}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Add;
