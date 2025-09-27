// src/components/GeneratorLookupTable.jsx
import React, { useState } from "react";

const GeneratorLookupTable = () => {
  // Default lookup data for each generator
  const defaultData = {
    gen1: [
      { id: 1, temperature: 75, dosing: 5, tempThreshold: 90, something: "ON" },
      { id: 2, temperature: 80, dosing: 6, tempThreshold: 95, something: "OFF" },
    ],
    gen2: [
      { id: 1, temperature: 70, dosing: 4, tempThreshold: 85, something: "ON" },
      { id: 2, temperature: 78, dosing: 7, tempThreshold: 92, something: "OFF" },
    ],
    gen3: [
      { id: 1, temperature: 68, dosing: 3, tempThreshold: 82, something: "ON" },
      { id: 2, temperature: 76, dosing: 6, tempThreshold: 90, something: "OFF" },
    ],
  };

  const [data, setData] = useState(defaultData);
  const [selectedGen, setSelectedGen] = useState("gen1");

  const handleChange = (gen, rowId, field, value) => {
    setData((prevData) => {
      const updatedRows = prevData[gen].map((row) =>
        row.id === rowId ? { ...row, [field]: value } : row
      );
      return { ...prevData, [gen]: updatedRows };
    });
  };

  const handleReset = (gen) => {
    setData((prevData) => ({
      ...prevData,
      [gen]: [...defaultData[gen]],
    }));
  };

  const handleSave = () => {
    console.log("🔄 Saving updated data:", data);
    alert("Changes saved successfully ✅");
  };

  return (
    <div className="p-6 bg-gray-50 rounded-2xl shadow-lg max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">
          Generator Lookup Table
        </h2>
        <select
          value={selectedGen}
          onChange={(e) => setSelectedGen(e.target.value)}
          className="border px-4 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400"
        >
          {Object.keys(data).map((gen) => (
            <option key={gen} value={gen}>
              {gen.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl shadow-md border border-gray-200">
        <table className="w-full border-collapse bg-white">
          <thead className="bg-blue-600 text-white text-left">
            <tr>
              <th className="p-3">Row ID</th>
              <th className="p-3">Temperature (°C)</th>
              <th className="p-3">Dosing</th>
              <th className="p-3">Temp Threshold</th>
              <th className="p-3">Something</th>
            </tr>
          </thead>
          <tbody>
            {data[selectedGen].map((row, idx) => (
              <tr
                key={row.id}
                className={`${
                  idx % 2 === 0 ? "bg-gray-50" : "bg-white"
                } hover:bg-blue-50 transition`}
              >
                <td className="border-t px-3 py-2 text-gray-700">{row.id}</td>
                <td className="border-t px-3 py-2">
                  <input
                    type="number"
                    value={row.temperature}
                    onChange={(e) =>
                      handleChange(selectedGen, row.id, "temperature", e.target.value)
                    }
                    className="w-24 border rounded-md px-2 py-1 text-center"
                  />
                </td>
                <td className="border-t px-3 py-2">
                  <input
                    type="number"
                    value={row.dosing}
                    onChange={(e) =>
                      handleChange(selectedGen, row.id, "dosing", e.target.value)
                    }
                    className="w-24 border rounded-md px-2 py-1 text-center"
                  />
                </td>
                <td className="border-t px-3 py-2">
                  <input
                    type="number"
                    value={row.tempThreshold}
                    onChange={(e) =>
                      handleChange(selectedGen, row.id, "tempThreshold", e.target.value)
                    }
                    className="w-28 border rounded-md px-2 py-1 text-center"
                  />
                </td>
                <td className="border-t px-3 py-2">
                  <input
                    type="text"
                    value={row.something}
                    onChange={(e) =>
                      handleChange(selectedGen, row.id, "something", e.target.value)
                    }
                    className="w-28 border rounded-md px-2 py-1 text-center"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-4 mt-6">
        <button
          onClick={() => handleReset(selectedGen)}
          className="px-5 py-2 bg-red-500 text-white font-medium rounded-lg shadow hover:bg-red-600 transition"
        >
          Reset {selectedGen.toUpperCase()}
        </button>
        <button
          onClick={handleSave}
          className="px-5 py-2 bg-green-600 text-white font-medium rounded-lg shadow hover:bg-green-700 transition"
        >
          Save All Changes
        </button>
      </div>
    </div>
  );
};

export default GeneratorLookupTable;
