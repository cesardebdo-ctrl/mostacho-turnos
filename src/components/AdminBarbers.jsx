import ScheduleEditor from "./ScheduleEditor";
import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";

export default function AdminBarbers() {
  const [barbers, setBarbers] = useState([]);
  const [newBarber, setNewBarber] = useState("");

  // 🔥 Horario por defecto automático
  const defaultSchedule = {
    monday: { enabled: true, ranges: [{ start: 16, end: 19 }] },
    tuesday: {
      enabled: true,
      ranges: [
        { start: 9, end: 12 },
        { start: 16, end: 19 },
      ],
    },
    wednesday: {
      enabled: true,
      ranges: [
        { start: 9, end: 12 },
        { start: 16, end: 19 },
      ],
    },
    thursday: {
      enabled: true,
      ranges: [
        { start: 9, end: 12 },
        { start: 16, end: 19 },
      ],
    },
    friday: {
      enabled: true,
      ranges: [
        { start: 9, end: 12 },
        { start: 16, end: 19 },
      ],
    },
    saturday: {
      enabled: true,
      ranges: [
        { start: 9, end: 12 },
        { start: 16, end: 19 },
      ],
    },
    sunday: { enabled: false, ranges: [] },
  };

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "barbers"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setBarbers(data);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleAddBarber = async () => {
    if (!newBarber.trim()) return;

    await addDoc(collection(db, "barbers"), {
      name: newBarber,
      active: true,
      createdAt: new Date(),
      schedule: defaultSchedule, // 🔥 automático
    });

    setNewBarber("");
  };

  const toggleActive = async (id, currentStatus) => {
    await updateDoc(doc(db, "barbers", id), {
      active: !currentStatus,
    });
  };

  const deleteBarber = async (id) => {
    if (window.confirm("¿Eliminar barbero?")) {
      await deleteDoc(doc(db, "barbers", id));
    }
  };

  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold text-amber-400 mb-6">
        Gestión de Barberos
      </h2>

      <div className="flex gap-4 mb-8">
        <input
          type="text"
          placeholder="Nuevo barbero"
          value={newBarber}
          onChange={(e) => setNewBarber(e.target.value)}
          className="p-3 bg-zinc-800 rounded-lg w-64"
        />

        <button
          onClick={handleAddBarber}
          className="bg-amber-500 hover:bg-amber-600 px-6 rounded-lg text-black font-semibold"
        >
          Agregar
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {barbers.map((barber) => (
          <div
            key={barber.id}
            className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800"
          >
            <h3 className="text-xl font-semibold text-white">
              {barber.name}
            </h3>

            <p
              className={`mt-2 text-sm ${
                barber.active
                  ? "text-green-400"
                  : "text-red-400"
              }`}
            >
              {barber.active ? "Activo" : "Inactivo"}
            </p>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() =>
                  toggleActive(barber.id, barber.active)
                }
                className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg text-sm"
              >
                Activar / Desactivar
              </button>

              <button
                onClick={() => deleteBarber(barber.id)}
                className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg text-sm"
              >
                Eliminar
              </button>
            </div>
            <ScheduleEditor barber={barber} />

          </div>
        ))}
      </div>
    </div>
  );
}
