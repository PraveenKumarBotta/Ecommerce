export default function ProductCard({ product, onAdd }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <h2 className="text-lg font-bold">{product.name}</h2>

      <p className="text-gray-600">₹ {product.price}</p>

      <button
        className="bg-blue-500 text-white px-4 py-2 mt-3 w-full rounded"
        onClick={() => onAdd(product.id)}
      >
        Add to Cart
      </button>
    </div>
  );
}