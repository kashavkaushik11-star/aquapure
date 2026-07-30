import React, { useState } from 'react';
import { Package, Plus, Edit2, Trash2, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Product, ProductCategory } from '../../types';
import { ProductImage } from '../ProductImage';

export const ProductsView: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProd, setEditingProd] = useState<Product | null>(null);

  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<ProductCategory>('1L');
  const [formPackDetails, setFormPackDetails] = useState('Pack of 6');
  const [formPrice, setFormPrice] = useState(160);
  const [formOriginalPrice, setFormOriginalPrice] = useState(200);
  const [formStockCount, setFormStockCount] = useState(450);
  const [formDescription, setFormDescription] = useState('Pristine drinking water bottle');
  const [formImageUrl, setFormImageUrl] = useState('');

  const handleOpenAdd = () => {
    setEditingProd(null);
    setFormName('');
    setFormCategory('1L');
    setFormPackDetails('Pack of 6');
    setFormPrice(160);
    setFormOriginalPrice(200);
    setFormStockCount(300);
    setFormDescription('Pristine drinking water pack.');
    setFormImageUrl('https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=800&q=80');
    setShowAddModal(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProd(p);
    setFormName(p.name);
    setFormCategory(p.category);
    setFormPackDetails(p.packDetails);
    setFormPrice(p.price);
    setFormOriginalPrice(p.originalPrice || p.price);
    setFormStockCount(p.stockCount);
    setFormDescription(p.description);
    setFormImageUrl(p.imageUrl || '');
    setShowAddModal(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProd) {
      updateProduct(editingProd.id, {
        name: formName,
        category: formCategory,
        packDetails: formPackDetails,
        price: Number(formPrice),
        originalPrice: Number(formOriginalPrice),
        stockCount: Number(formStockCount),
        description: formDescription,
        imageUrl: formImageUrl || undefined,
      });
    } else {
      addProduct({
        name: formName,
        category: formCategory,
        packDetails: formPackDetails,
        price: Number(formPrice),
        originalPrice: Number(formOriginalPrice),
        rating: 4.8,
        reviewCount: 10,
        inStock: true,
        stockCount: Number(formStockCount),
        description: formDescription,
        badge: 'New',
        volumeMl: 1000,
        imageType: formCategory === '20L Jar' ? 'jar_20000' : 'bottle_1000',
        imageUrl: formImageUrl || undefined,
      });
    }
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header Controls */}
      <div className="flex items-center justify-between bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wide">
            Water Products Inventory
          </h3>
          <p className="text-xs text-slate-400">
            Manage bottle sizes, jar supplies, stock levels & pricing
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl flex items-center space-x-2 shadow-lg shadow-blue-600/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Product List Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => {
          const isLowStock = product.stockCount < 200;
          return (
            <div
              key={product.id}
              className="bg-slate-950/80 border border-slate-800 rounded-3xl p-5 shadow-lg space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold bg-blue-900/60 text-cyan-300 px-2.5 py-0.5 rounded-full border border-cyan-800">
                    {product.category}
                  </span>

                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      isLowStock
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    }`}
                  >
                    {product.stockCount} Units Available
                  </span>
                </div>

                <div className="flex items-center space-x-3 my-1 p-2 bg-slate-900/60 rounded-2xl border border-slate-800">
                  <div className="w-20 h-20 shrink-0 flex items-center justify-center">
                    <ProductImage product={product} size="full" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <h4 className="text-sm font-black text-white">{product.name}</h4>
                    <p className="text-xs text-slate-400">{product.packDetails}</p>
                    <span className="inline-block text-[9px] font-bold text-sky-300 bg-sky-950/60 px-2 py-0.5 rounded-md border border-sky-800">
                      📷 Product Photo
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-lg font-black text-cyan-400">₹{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-slate-500 line-through">
                        ₹{product.originalPrice}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleOpenEdit(product)}
                    className="px-2 py-1 bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-800/80 text-cyan-300 text-[10px] font-bold rounded-lg flex items-center space-x-1"
                    title="Change Price"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>Rate / Price</span>
                  </button>
                </div>

                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Bottom Card Actions */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => updateProduct(product.id, { stockCount: product.stockCount + 100 })}
                  className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-sky-300 border border-slate-700 text-[10px] font-bold rounded-lg flex items-center space-x-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>+100 Stock</span>
                </button>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleOpenEdit(product)}
                    className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl"
                    title="Edit Product"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteProduct(product.id)}
                    className="p-2 bg-rose-950/80 hover:bg-rose-900 text-rose-300 rounded-xl border border-rose-800"
                    title="Delete Product"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveProduct}
            className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black text-white uppercase">
                {editingProd ? 'Edit Water Product' : 'Add New Water Product'}
              </h4>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Product Title</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-blue-500"
                  placeholder="e.g. 1 Litre Bottle"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as ProductCategory)}
                    className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none"
                  >
                    <option value="250ml">250ml Bottle</option>
                    <option value="500ml">500ml Bottle</option>
                    <option value="1L">1 Litre Bottle</option>
                    <option value="2L">2 Litre Bottle</option>
                    <option value="20L Jar">20 Litre Jar</option>
                    <option value="Bulk Order">Bulk Order</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Pack Details</label>
                  <input
                    type="text"
                    value={formPackDetails}
                    onChange={(e) => setFormPackDetails(e.target.value)}
                    className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none"
                    placeholder="e.g. Pack of 6"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Price (₹)</label>
                  <input
                    type="number"
                    value={formPrice}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Original (₹)</label>
                  <input
                    type="number"
                    value={formOriginalPrice}
                    onChange={(e) => setFormOriginalPrice(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Stock Count</label>
                  <input
                    type="number"
                    value={formStockCount}
                    onChange={(e) => setFormStockCount(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none"
                    required
                  />
                </div>
              </div>



              <div>
                <label className="text-slate-300 font-semibold block mb-1">Description</label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none h-16"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg"
            >
              Save Product
            </button>
          </form>
        </div>
      )}

    </div>
  );
};
