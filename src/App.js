import { useState } from "react";

const images = [
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600",
  "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600",
];

const sizes = ["US 7", "US 8", "US 9", "US 10", "US 11"];
const colors = ["#e63946", "#2196f3", "#1b1b1b"];

export default function App() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!selectedSize) return alert("Please select a size!");
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        
        {/* Left - Images */}
        <div className="bg-gray-100 p-8 flex flex-col gap-4">
          <img
            src={images[selectedImage]}
            alt="product"
            className="w-full h-80 object-cover rounded-2xl shadow-md transition-all duration-300"
          />
          <div className="flex gap-3 justify-center">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt="thumb"
                onClick={() => setSelectedImage(i)}
                className={`w-16 h-16 object-cover rounded-xl cursor-pointer border-2 transition-all ${
                  selectedImage === i ? "border-black scale-105" : "border-transparent"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right - Details */}
        <div className="p-8 flex flex-col justify-between">
          <div>
            <p className="text-sm text-gray-400 uppercase tracking-widest mb-1">Nike Collection</p>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Air Max Pro X</h1>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-yellow-400 text-lg">★★★★☆</span>
              <span className="text-gray-400 text-sm">(128 reviews)</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">$129.99</p>
            <p className="text-sm text-green-500 mb-6">In Stock — Free Shipping</p>

            {/* Colors */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-700 mb-2">Color</p>
              <div className="flex gap-3">
                {colors.map((color, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(i)}
                    style={{ backgroundColor: color }}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedColor === i ? "border-black scale-110" : "border-transparent"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-700 mb-2">Size</p>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                      selectedSize === size
                        ? "bg-black text-white border-black"
                        : "border-gray-300 text-gray-700 hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-700 mb-2">Quantity</p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-full border border-gray-300 text-lg font-bold hover:bg-gray-100"
                >
                  −
                </button>
                <span className="text-lg font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-8 h-8 rounded-full border border-gray-300 text-lg font-bold hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3">
            <button
              onClick={handleAddToCart}
              className={`w-full py-3 rounded-2xl font-semibold text-white transition-all duration-300 ${
                added ? "bg-green-500" : "bg-black hover:bg-gray-800"
              }`}
            >
              {added ? "✓ Added to Cart!" : "Add to Cart"}
            </button>
            <button className="w-full py-3 rounded-2xl border-2 border-black text-black font-semibold hover:bg-black hover:text-white transition-all duration-300">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}