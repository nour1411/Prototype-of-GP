import { Search, TrendingUp, Package, AlertCircle } from "lucide-react";

import { useState } from "react";

export default function Inventory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const medicines = [
    {
      id: 1,
      name: "5 us tablets",
      brand: "Koldriol",
      image: "📦",
      quantity: 120,
      activeSelling: 120,
      stock: 0,
      price: "$5",
      status: "In Stock"
    },
    {
      id: 2,
      name: "Paracetamol",
      brand: "Panadol",
      image: "💊",
      quantity: 120,
      activeSelling: 30,
      stock: 35,
      price: "$8",
      status: "In Stock"
    },
    {
      id: 3,
      name: "Medicine X",
      brand: "Panadol Y",
      image: "🏥",
      quantity: 0,
      activeSelling: 35,
      stock: 27,
      price: "$12",
      status: "Out Stock"
    },
    {
      id: 4,
      name: "Medicine Y",
      brand: "Aznol",
      image: "💊",
      quantity: 0,
      activeSelling: 35,
      stock: 35,
      price: "$15",
      status: "Extra"
    },
    {
      id: 5,
      name: "Medicine X",
      brand: "Aznol",
      image: "📦",
      quantity: 15,
      activeSelling: 30,
      stock: 60,
      price: "$9",
      status: "In Stock"
    },
    {
      id: 6,
      name: "Caregvix 2",
      brand: "Caregvial",
      image: "💊",
      quantity: 0,
      activeSelling: 0,
      stock: 0,
      price: "$6",
      status: "In Stock"
    },
    {
      id: 7,
      name: "Medicine X",
      brand: "Finaxdol Y",
      image: "🏥",
      quantity: 1,
      activeSelling: 15,
      stock: 60,
      price: "$14",
      status: "In Stock"
    },
    {
      id: 8,
      name: "Caregvix 2",
      brand: "Caregvial",
      image: "📦",
      quantity: 0,
      activeSelling: 0,
      stock: 0,
      price: "$10",
      status: "In Stock"
    }
  ];

  const filteredMedicines = medicines.filter(medicine =>
    medicine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    medicine.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case "In Stock":
        return "bg-yellow-100 text-yellow-800";
      case "Out Stock":
        return "bg-red-100 text-red-800";
      case "Extra":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Current Inventory Overview */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">Current Inventory Overview</h2>

              {/* Search and Filter Bar */}
              <div className="flex gap-4 mb-6">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <Search className="absolute right-3 top-2.5 w-5 h-5 text-cyan-400" />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option>Category</option>
                  <option>All</option>
                  <option>Tablets</option>
                  <option>Capsules</option>
                  <option>Liquids</option>
                </select>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-2 font-semibold text-foreground">Medicine Name</th>
                      <th className="text-center py-3 px-2 font-semibold text-foreground">Medicine Qty</th>
                      <th className="text-center py-3 px-2 font-semibold text-foreground">Active Selling patients</th>
                      <th className="text-center py-3 px-2 font-semibold text-foreground">Stock (in USD)</th>
                      <th className="text-center py-3 px-2 font-semibold text-foreground">Price (USD)</th>
                      <th className="text-center py-3 px-2 font-semibold text-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMedicines.map((medicine) => (
                      <tr key={medicine.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-2">
                          <div className="flex items-center gap-3">
                            <div className="text-3xl">{medicine.image}</div>
                            <div>
                              <div className="font-medium text-foreground">{medicine.name}</div>
                              <div className="text-xs text-muted-foreground">{medicine.brand}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-2 text-center font-medium text-foreground">{medicine.quantity}</td>
                        <td className="py-4 px-2 text-center text-foreground">{medicine.activeSelling}</td>
                        <td className="py-4 px-2 text-center text-foreground">{medicine.stock}</td>
                        <td className="py-4 px-2 text-center font-medium text-foreground">{medicine.price}</td>
                        <td className="py-4 px-2 text-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(medicine.status)}`}>
                            {medicine.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredMedicines.length === 0 && (
                <div className="text-center py-8">
                  <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                  <p className="text-muted-foreground">No medicines found</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="flex flex-col gap-6">
            {/* Smart Inventory Forecast */}
            <div className="bg-white rounded-lg border-2 border-cyan-400 p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-cyan-400" />
                <h3 className="font-bold text-foreground">Smart Inventory Forecast</h3>
              </div>

              <div className="mb-6 p-4 bg-cyan-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <Package className="w-5 h-5 text-cyan-400 shrink-0 mt-1" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Smart Recommendation: Re-order</p>
                    <div className="flex items-center gap-2 mt-2">
                      {/* <img src="📦" alt="Product" className="w-8 h-8" /> */}
                      <span className="text-xs text-muted-foreground">Paracetamol - Panadol</span>
                      <span className="bg-cyan-400 text-white text-xs px-2 py-1 rounded">Order: 30 units</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Simple Chart Visualization */}
              <div className="relative h-32 mb-4">
                <div className="absolute inset-0 flex items-end justify-center gap-1">
                  {[40, 50, 35, 60, 70, 80, 75, 85, 90].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-linear-to-t from-cyan-300 to-primary/50 rounded-t opacity-80"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>

              <div className="text-xs text-muted-foreground text-center">Predicted Demand Over Time</div>
            </div>

            {/* Local Insearch Trend */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-bold text-foreground">Local Insearch Trend</h3>
                </div>
                <button className="text-muted-foreground hover:text-foreground">⭐</button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-4 bg-cyan-50 rounded-lg">
                  <div className="flex justify-center mb-2">
                    <div className="w-12 h-12 rounded-full border-4 border-cyan-400 flex items-center justify-center">
                      <Package className="w-6 h-6 text-cyan-400 " />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">Local Search Health</p>
                  <p className="text-lg font-bold text-foreground">up 15%</p>
                </div>

                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="flex justify-center mb-2">
                    <div className="w-12 h-12 rounded-full border-4 border-green-500 flex  items-center justify-center">
                      <span className="text-xl font-bold text-green-500 ">78%</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">Stock Efficiency</p>
                </div>
              </div>

              <button className="w-full bg-cyan-400 text-white py-2 rounded-lg font-medium hover:bg-cyan-500/90 transition-colors text-sm">
                Generate New Report
              </button>
            </div>
          </div>
        </div>
      </main>

      
    </div>
  );
}
