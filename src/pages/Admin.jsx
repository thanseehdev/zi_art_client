import React, { useState, useEffect } from "react";
import { getProducts, createProduct, deleteProduct } from "../api";
import { Loader2, Lock, Plus, Trash2, Image as ImageIcon, CheckCircle } from "lucide-react";
import { toast } from "react-hot-toast";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  
  // Form states
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Check if password exists in localStorage on mount
  useEffect(() => {
    const savedPassword = localStorage.getItem("admin_password");
    if (savedPassword) {
      setPassword(savedPassword);
      setIsAuthenticated(true);
    }
  }, []);

  // Fetch products if authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchAdminProducts();
    }
  }, [isAuthenticated]);

  const fetchAdminProducts = async () => {
    try {
      setLoadingProducts(true);
      const data = await getProducts();
      if (data.success) {
        setProducts(data.products || []);
      }
    } catch (err) {
      console.error("Error fetching admin products:", err);
      toast.error("Failed to load products list.");
    } finally {
      setLoadingProducts(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!password.trim()) {
      toast.error("Please enter a password");
      return;
    }
    localStorage.setItem("admin_password", password);
    setIsAuthenticated(true);
    toast.success("Welcome back, Admin!");
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_password");
    setPassword("");
    setIsAuthenticated(false);
    setProducts([]);
    toast.success("Logged out successfully");
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("Please select an image file");
        return;
      }
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();

    if (!title.trim() || !price || !imageFile) {
      toast.error("Please fill in all fields and select an image");
      return;
    }

    try {
      setSubmitting(true);
      
      const formData = new FormData();
      formData.append("title", title);
      formData.append("price", price);
      formData.append("image", imageFile);

      const response = await createProduct(formData, password);
      
      if (response.success) {
        toast.success("Artwork added successfully!");
        // Reset form
        setTitle("");
        setPrice("");
        setImageFile(null);
        setImagePreview(null);
        // Refresh products list
        fetchAdminProducts();
      }
    } catch (err) {
      console.error("Error creating product:", err);
      const errMsg = err.response?.data?.message || "Failed to add product.";
      toast.error(errMsg);
      
      if (err.response?.status === 401) {
        // Auth failed, reset auth status
        handleLogout();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this artwork? This action cannot be undone.")) {
      return;
    }

    try {
      const response = await deleteProduct(id, password);
      if (response.success) {
        toast.success("Artwork deleted successfully!");
        setProducts(products.filter((p) => p._id !== id));
      }
    } catch (err) {
      console.error("Error deleting product:", err);
      const errMsg = err.response?.data?.message || "Failed to delete product.";
      toast.error(errMsg);

      if (err.response?.status === 401) {
        handleLogout();
      }
    }
  };

  // LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[70vh] px-4">
        <div className="w-full max-w-md bg-white/40 backdrop-blur-md border border-[#e2e2eb] rounded-3xl p-6 sm:p-10 shadow-soft text-center">
          <div className="mx-auto w-12 h-12 bg-green/10 text-green rounded-2xl flex items-center justify-center mb-6">
            <Lock size={22} />
          </div>
          
          <h2 className="text-2xl font-semibold text-[#111225]">Admin Portal</h2>
          <p className="text-sm text-[#6f6f7f] mt-2 mb-8">Please enter your password to manage the gallery.</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Enter Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#d2d2db] focus:border-green focus:ring-1 focus:ring-green outline-none transition text-sm bg-white/60"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-green text-white font-semibold text-sm hover:bg-green/90 transition shadow-card active:scale-[0.98]"
            >
              Access Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ADMIN DASHBOARD
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-10 min-h-[80vh]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-[#e2e2eb] pb-6 mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-medium tracking-tight text-[#111225]" style={{ fontFamily: "Cinzel, serif" }}>
            Admin Dashboard
          </h2>
          <p className="text-sm text-[#6f6f7f] mt-1">Upload new creations and manage your gallery.</p>
        </div>
        <button
          onClick={handleLogout}
          className="self-start sm:self-center px-4 py-2 text-xs font-semibold border border-red-200 text-red-500 rounded-xl hover:bg-red-50 transition"
        >
          Logout Admin
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Side: Add Product Form */}
        <div className="lg:col-span-5">
          <div className="bg-white/50 backdrop-blur-sm border border-[#e2e2eb] rounded-3xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-[#111225] flex items-center gap-2 mb-6">
              <Plus size={18} className="text-green" />
              <span>Add New Artwork</span>
            </h3>

            <form onSubmit={handleAddProduct} className="space-y-5">
              {/* Title Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#4e4e5a]">Artwork Title</label>
                <input
                  type="text"
                  placeholder="e.g. Girl With Flower Frame"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#d2d2db] focus:border-green focus:ring-1 focus:ring-green outline-none bg-white/70 text-sm transition"
                  required
                />
              </div>

              {/* Price Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#4e4e5a]">Price (INR ₹)</label>
                <input
                  type="number"
                  placeholder="e.g. 2500"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#d2d2db] focus:border-green focus:ring-1 focus:ring-green outline-none bg-white/70 text-sm transition"
                  min="0"
                  required
                />
              </div>

              {/* File Upload Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#4e4e5a]">Artwork Image</label>
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-[#c2c2cf] hover:border-green rounded-2xl cursor-pointer bg-white/30 transition-all overflow-hidden relative">
                    {imagePreview ? (
                      <div className="absolute inset-0">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                          <span className="text-white text-xs font-semibold">Change Image</span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center pt-5 pb-6 text-[#6f6f7f]">
                        <ImageIcon size={28} className="mb-2 text-[#8c8c99]" />
                        <p className="text-xs font-medium">Click to select image file</p>
                        <p className="text-[10px] text-[#8c8c99] mt-1">PNG, JPG, JPEG (Max 5MB)</p>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageChange}
                      required={!imagePreview}
                    />
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-green text-white font-bold text-xs uppercase tracking-wider shadow-card transition-all duration-300 hover:bg-green/90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Uploading to Cloudinary...</span>
                  </>
                ) : (
                  <span>Publish Artwork</span>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Manage Products List */}
        <div className="lg:col-span-7">
          <div className="bg-white/50 backdrop-blur-sm border border-[#e2e2eb] rounded-3xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-[#111225] mb-6">
              Manage Gallery ({products.length} Items)
            </h3>

            {loadingProducts ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-green" />
                <p className="mt-2 text-xs text-[#6f6f7f]">Fetching records...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-[#c2c2cf] rounded-2xl bg-white/20">
                <p className="text-xs text-[#6f6f7f]">Your gallery is currently empty.</p>
              </div>
            ) : (
              <div className="divide-y divide-[#e2e2eb] max-h-[600px] overflow-y-auto pr-1">
                {products.map((product) => (
                  <div key={product._id} className="flex items-center py-4 gap-4 first:pt-0 last:pb-0">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-12 h-16 object-cover rounded-md border border-[#d6d6df] bg-[#f4f4f2]"
                    />
                    <div className="flex-grow min-w-0">
                      <h4 className="text-sm font-semibold text-[#111225] truncate">{product.title}</h4>
                      <p className="text-xs text-green font-medium mt-0.5">₹{product.price}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteProduct(product._id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                      title="Delete Artwork"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
