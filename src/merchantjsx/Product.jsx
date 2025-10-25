// src/merchantjsx/Product.jsx
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import productAPI from "../API/productapi";
import "../merchantcss/merchantproduct.css";

function Product() {
  const navigate = useNavigate();
  const location = useLocation();
  const isUpdate = location.state?.isUpdate || false;
  const productData = location.state?.product || null;

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    brand: "",
    image: "",
  });

  const [categoryName, setCategoryName] = useState("");

  useEffect(() => {
    const merchantId = sessionStorage.getItem("merchantId");
    const categoryNameFromSession = sessionStorage.getItem(
      "selectedCategoryName"
    );

    if (!merchantId) {
      alert("Merchant ID not found. Please login again.");
      navigate("/merchant/login");
      return;
    }

    if (isUpdate && productData) {
      // Update mode - populate with existing product data
      setFormData({
        name: productData.name || "",
        description: productData.description || "",
        price: productData.price || "",
        stock: productData.stock || "",
        brand: productData.brand || "",
        image: productData.image || "",
      });
      setCategoryName(getCategoryName(productData.categoryid));
    } else {
      // Add mode - category should be selected
      if (!categoryNameFromSession) {
        alert("Please select a category first!");
        navigate("/merchant/category");
        return;
      }
      setCategoryName(categoryNameFromSession);
    }
  }, [isUpdate, productData, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.price ||
      !formData.stock ||
      !formData.brand
    ) {
      alert("Please fill all required fields!");
      return;
    }

    // For INSERT: Backend will get merchantid and categoryId from session
    // For UPDATE: Send complete product data
    const submitData = isUpdate
      ? {
          ...formData,
          price: parseFloat(formData.price),
          categoryid: parseInt(productData.categoryid),
          merchantid: parseInt(productData.merchantid),
        }
      : {
          name: formData.name,
          description: formData.description,
          price: parseFloat(formData.price),
          stock: formData.stock,
          brand: formData.brand,
          image: formData.image,
          // merchantid and categoryid will be taken from session by backend
        };

    try {
      let url = isUpdate
        ? productAPI.UPDATE_PRODUCT(productData.id)
        : productAPI.INSERT_PRODUCT;
      let method = isUpdate ? "PUT" : "POST";

      console.log("📤 Submitting product:", submitData);

      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        credentials: "include", // Important for session
        body: JSON.stringify(submitData),
      });

      if (response.ok) {
        const message = await response.text();
        alert(message);

        // Clear category selection from session
        sessionStorage.removeItem("selectedCategoryName");

        navigate("/merchant/home");
      } else {
        const error = await response.text();
        alert("Failed to save product: " + error);
      }
    } catch (error) {
      console.error("Error saving product:", error);
      alert("An error occurred!");
    }
  };

  const getCategoryName = (categoryId) => {
    const categoryMap = {
      1: "Electrical",
      2: "Accessories",
      3: "Home Appliances",
      4: "Gifts",
      5: "Cloths",
      6: "Others",
    };
    return categoryMap[parseInt(categoryId)] || "Unknown";
  };

  return (
    <div className="product-wrapper">
      <div className="product-container">
        <div className="product-header">
          <h1>{isUpdate ? "Update Product" : "Add New Product"}</h1>
          <p className="category-info">
            Category: <strong>{categoryName}</strong>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name">
                Product Name <span className="required">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter product name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="brand">
                Brand <span className="required">*</span>
              </label>
              <input
                type="text"
                id="brand"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                placeholder="Enter brand name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="price">
                Price (₹) <span className="required">*</span>
              </label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="stock">
                Stock Quantity <span className="required">*</span>
              </label>
              <input
                type="text"
                id="stock"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="Enter stock quantity"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product description"
              rows="4"
            ></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="image">Image URL</label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Enter image URL"
            />
            {formData.image && (
              <div className="image-preview">
                <img
                  src={formData.image}
                  alt="Preview"
                  onError={(e) => (e.target.style.display = "none")}
                />
              </div>
            )}
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={() => {
                sessionStorage.removeItem("selectedCategoryName");
                navigate("/merchant/home");
              }}
            >
              Cancel
            </button>
            <button type="submit" className="btn-save">
              {isUpdate ? "Update Product" : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Product;
