import React from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowDown } from "lucide-react";

const CropMarketList = ({ crops }) => {
  if (!crops || crops.length === 0) {
    return <p className="text-gray-500">No crop data available.</p>;
  }

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg p-6 mb-6"
      whileHover={{ scale: 1.02 }}
    >
      <h2 className="text-xl font-semibold mb-4">Crop Prices</h2>
      <ul className="space-y-3">
        {crops.map((c, i) => (
          <li
            key={i}
            className="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50"
          >
            <span className="font-medium">{c.crop}</span>
            <span className="flex items-center gap-2 font-medium">
              ₹{c.price} / Quintal
              {c.trend === "up" ? (
                <ArrowUp className="text-green-600" size={18} />
              ) : (
                <ArrowDown className="text-red-600" size={18} />
              )}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export default CropMarketList;
