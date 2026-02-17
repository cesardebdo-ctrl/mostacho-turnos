import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db, auth } from "../firebase";
import { signOut } from "firebase/auth";
import AdminBarbers from "./AdminBarbers";

export default function AdminPanel() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "bookings"),
      (snapshot) => {
        const data = snapshot.docs.map((docItem) => ({
          id: docItem.id,
          ...docItem.data(),
        }));
        setBookings(data);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleDeleteBooking = async (id) => {
    if (window.confirm("¿Eliminar esta reserva?")) {
      await deleteDoc(doc(db, "bookings", id));
    }
  };

  return (
    <div className="p-10">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold text-amber-400">
          Reservas Activas
        </h2>

        <button
          onClick={() => signOut(auth)}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
        >
          Cerrar sesión
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {bookings.length === 0 ? (
          <p className="text-zinc-400">
            No hay reservas todavía.
          </p>
        ) : (
          bookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800"
            >
              <p className="text-white font-semibold">
                {booking.clientName}
              </p>

              <p className="text-zinc-400">
                {booking.date} - {booking.time}
              </p>

              <p className="text-amber-400">
                {booking.service}
              </p>

              <p className="text-sm text-zinc-500">
                Barbero: {booking.barber}
              </p>

              <button
                onClick={() => handleDeleteBooking(booking.id)}
                className="mt-4 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm"
              >
                Eliminar reserva
              </button>
            </div>
          ))
        )}
      </div>

      <AdminBarbers />
    </div>
  );
}
