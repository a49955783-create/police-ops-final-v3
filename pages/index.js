"use client";
import React, { useState, useEffect } from "react";
import UnitTable from "../components/UnitTable";
import Intro from "../components/Intro";

export default function Home() {
  const [units, setUnits] = useState([]);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleUpdate = (newUnits) => setUnits(newUnits);

  const handleMerge = () => {
    const merged = [...units];
    if (merged.length >= 2) {
      const lastTwo = merged.splice(-2);
      const mergedName = `${lastTwo[0]?.receiverName || ""} + ${lastTwo[1]?.receiverName || ""}`;
      const mergedCode = `${lastTwo[0]?.receiverCode || ""} + ${lastTwo[1]?.receiverCode || ""}`;
      merged.push({
        receiverName: mergedName.trim(),
        receiverCode: mergedCode.trim(),
        status: "مشتركة",
        location: "",
      });
      setUnits(merged);
    }
  };

  const handleReplace = () => setUnits([]);

  const handleExtract = () => {
    const text = units
      .map(
        (u) =>
          `${u.receiverName || ""} ${u.receiverCode || ""} ${u.status ? "(" + u.status + ")" : ""} ${
            u.location ? "- (" + u.location + ")" : ""
          }`
      )
      .join("\n");
    alert("📋 تم استخراج النص:\n\n" + text);
  };

  if (showIntro) return <Intro />;

  return (
    <main
      className="min-h-screen bg-cover bg-center text-white"
      style={{ backgroundImage: "url('/background-police.png')" }}
    >
      <div className="backdrop-blur-md bg-black/50 min-h-screen flex flex-col items-center justify-start p-6">
        <header className="flex items-center gap-3 mb-8">
          <img src="/logo-police.png" alt="Police Logo" className="w-14 h-14 object-contain" />
          <h1 className="text-3xl font-bold text-blue-400">تحديث مركز العمليات للشرطة</h1>
        </header>

        <div className="w-full max-w-6xl">
          <UnitTable
            units={units}
            onUpdate={handleUpdate}
            onMerge={handleMerge}
            onReplace={handleReplace}
            onExtract={handleExtract}
          />
        </div>
      </div>
    </main>
  );
}
