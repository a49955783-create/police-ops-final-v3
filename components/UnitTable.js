import React, { useState, useEffect } from "react";

export default function UnitTable({
  units = [],
  onUpdate,
  onExtract,
  onMerge,
  onReplace,
}) {
  // حماية من undefined أثناء build
  if (!units || !Array.isArray(units)) return null;

  const [localUnits, setLocalUnits] = useState(units);

  useEffect(() => {
    setLocalUnits(units);
  }, [units]);

  // إضافة سطر جديد
  const handleAddRow = () => {
    const newUnit = {
      receiverName: "",
      receiverCode: "",
      deputyName: "",
      deputyCode: "",
      periodManagerName: "",
      periodManagerCode: "",
      status: "",
      location: "",
    };
    setLocalUnits([...localUnits, newUnit]);
    onUpdate([...localUnits, newUnit]);
  };

  // تعديل البيانات في السطر
  const handleChange = (index, field, value) => {
    const updatedUnits = [...localUnits];
    updatedUnits[index] = { ...updatedUnits[index], [field]: value };
    setLocalUnits(updatedUnits);
    onUpdate(updatedUnits);
  };

  // استبدال الكل (رفع صورة / لصق)
  const handleReplace = () => {
    if (typeof onReplace === "function") onReplace();
  };

  // دمج سطرين (مشتركة)
  const handleMerge = () => {
    if (typeof onMerge === "function") onMerge();
  };

  // استخراج النص (مع تنظيف الرموز الغريبة)
  const handleExtract = () => {
    if (typeof onExtract === "function") onExtract();
  };

  return (
    <div className="w-full bg-white/10 backdrop-blur-md rounded-2xl shadow-lg p-4 border border-gray-700 text-white">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-bold text-blue-300">النموذج / الجدول</h2>
        <div className="flex gap-2">
          <button
            onClick={handleAddRow}
            className="bg-blue-600 hover:bg-blue-700 transition px-3 py-1 rounded-lg"
          >
            + إضافة سطر
          </button>
          <button
            onClick={handleMerge}
            className="bg-purple-600 hover:bg-purple-700 transition px-3 py-1 rounded-lg"
          >
            دمج
          </button>
          <button
            onClick={handleReplace}
            className="bg-yellow-500 hover:bg-yellow-600 transition px-3 py-1 rounded-lg"
          >
            استبدال
          </button>
          <button
            onClick={handleExtract}
            className="bg-green-600 hover:bg-green-700 transition px-3 py-1 rounded-lg"
          >
            استخراج النص
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-gray-200">
          <thead className="bg-gray-800 text-gray-100">
            <tr>
              <th className="p-2 text-center">الاسم</th>
              <th className="p-2 text-center">الكود</th>
              <th className="p-2 text-center">النائب</th>
              <th className="p-2 text-center">كود النائب</th>
              <th className="p-2 text-center">مسؤول الفترة</th>
              <th className="p-2 text-center">كوده</th>
              <th className="p-2 text-center">الحالة</th>
              <th className="p-2 text-center">الموقع</th>
            </tr>
          </thead>

          <tbody>
            {localUnits.map((unit, index) => (
              <tr key={index} className="hover:bg-gray-700/40">
                <td className="p-2 text-center">
                  <input
                    className="w-full text-center bg-transparent border-b border-gray-600 focus:outline-none"
                    value={unit?.receiverName || ""}
                    onChange={(e) =>
                      handleChange(index, "receiverName", e.target.value)
                    }
                    placeholder="الاسم"
                  />
                </td>

                <td className="p-2 text-center">
                  <input
                    className="w-full text-center bg-transparent border-b border-gray-600 focus:outline-none"
                    value={unit?.receiverCode || ""}
                    onChange={(e) =>
                      handleChange(index, "receiverCode", e.target.value)
                    }
                    placeholder="الكود"
                  />
                </td>

                <td className="p-2 text-center">
                  <input
                    className="w-full text-center bg-transparent border-b border-gray-600 focus:outline-none"
                    value={unit?.deputyName || ""}
                    onChange={(e) =>
                      handleChange(index, "deputyName", e.target.value)
                    }
                    placeholder="النائب"
                  />
                </td>

                <td className="p-2 text-center">
                  <input
                    className="w-full text-center bg-transparent border-b border-gray-600 focus:outline-none"
                    value={unit?.deputyCode || ""}
                    onChange={(e) =>
                      handleChange(index, "deputyCode", e.target.value)
                    }
                    placeholder="كود النائب"
                  />
                </td>

                <td className="p-2 text-center">
                  <input
                    className="w-full text-center bg-transparent border-b border-gray-600 focus:outline-none"
                    value={unit?.periodManagerName || ""}
                    onChange={(e) =>
                      handleChange(index, "periodManagerName", e.target.value)
                    }
                    placeholder="مسؤول الفترة"
                  />
                </td>

                <td className="p-2 text-center">
                  <input
                    className="w-full text-center bg-transparent border-b border-gray-600 focus:outline-none"
                    value={unit?.periodManagerCode || ""}
                    onChange={(e) =>
                      handleChange(index, "periodManagerCode", e.target.value)
                    }
                    placeholder="كوده"
                  />
                </td>

                <td className="p-2 text-center">
                  <input
                    className="w-full text-center bg-transparent border-b border-gray-600 focus:outline-none"
                    value={unit?.status || ""}
                    onChange={(e) =>
                      handleChange(index, "status", e.target.value)
                    }
                    placeholder="الحالة"
                  />
                </td>

                <td className="p-2 text-center">
                  <input
                    className="w-full text-center bg-transparent border-b border-gray-600 focus:outline-none"
                    value={unit?.location || ""}
                    onChange={(e) =>
                      handleChange(index, "location", e.target.value)
                    }
                    placeholder="الموقع"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
