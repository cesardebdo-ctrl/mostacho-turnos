import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

const days = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

export default function ScheduleEditor({ barber }) {
  const [schedule, setSchedule] = useState(barber.schedule);

  const handleToggleDay = (day) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        enabled: !prev[day].enabled,
      },
    }));
  };

  const handleRangeChange = (day, index, field, value) => {
    const updated = { ...schedule };
    updated[day].ranges[index][field] = Number(value);
    setSchedule(updated);
  };

  const addRange = (day) => {
    const updated = { ...schedule };
    updated[day].ranges.push({ start: 9, end: 10 });
    setSchedule(updated);
  };

  const removeRange = (day, index) => {
    const updated = { ...schedule };
    updated[day].ranges.splice(index, 1);
    setSchedule(updated);
  };

  const saveSchedule = async () => {
    await updateDoc(doc(db, "barbers", barber.id), {
      schedule,
    });
    alert("Horario actualizado");
  };

  return (
    <div className="mt-4 bg-zinc-800 p-4 rounded-xl">
      {days.map((day) => (
        <div key={day} className="mb-4 border-b border-zinc-700 pb-4">
          <div className="flex justify-between items-center mb-2">
            <h4 className="capitalize text-amber-400">{day}</h4>

            <button
              onClick={() => handleToggleDay(day)}
              className={`px-3 py-1 rounded ${
                schedule[day]?.enabled
                  ? "bg-green-600"
                  : "bg-red-600"
              }`}
            >
              {schedule[day]?.enabled ? "Abierto" : "Cerrado"}
            </button>
          </div>

          {schedule[day]?.enabled &&
            schedule[day]?.ranges.map((range, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="number"
                  value={range.start}
                  onChange={(e) =>
                    handleRangeChange(
                      day,
                      index,
                      "start",
                      e.target.value
                    )
                  }
                  className="w-20 p-2 bg-zinc-900 rounded"
                  min="0"
                  max="23"
                />
                <span className="text-white self-center">a</span>
                <input
                  type="number"
                  value={range.end}
                  onChange={(e) =>
                    handleRangeChange(
                      day,
                      index,
                      "end",
                      e.target.value
                    )
                  }
                  className="w-20 p-2 bg-zinc-900 rounded"
                  min="0"
                  max="23"
                />
                <button
                  onClick={() => removeRange(day, index)}
                  className="bg-red-600 px-2 rounded"
                >
                  X
                </button>
              </div>
            ))}

          {schedule[day]?.enabled && (
            <button
              onClick={() => addRange(day)}
              className="bg-blue-600 px-3 py-1 rounded text-sm"
            >
              + Agregar rango
            </button>
          )}
        </div>
      ))}

      <button
        onClick={saveSchedule}
        className="mt-4 bg-amber-500 hover:bg-amber-600 px-6 py-2 rounded text-black font-semibold"
      >
        Guardar cambios
      </button>
    </div>
  );
}
