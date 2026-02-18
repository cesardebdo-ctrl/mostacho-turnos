import { useEffect, useState } from "react";
import { collection, addDoc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

const generateTimeSlots = (dateString) => {
  if (!dateString) return [];

  const [year, month, day] = dateString.split("-");
  const date = new Date(year, month - 1, day);
  const dayOfWeek = date.getDay();

  let ranges = [];
  if (dayOfWeek === 0) return [];

  if (dayOfWeek === 1) ranges = [{ start: 16, end: 19 }];
  if (dayOfWeek >= 2 && dayOfWeek <= 6)
    ranges = [
      { start: 9, end: 12 },
      { start: 16, end: 19 },
    ];

  const slots = [];
  ranges.forEach((range) => {
    for (let hour = range.start; hour < range.end; hour++) {
      slots.push(`${hour.toString().padStart(2, "0")}:00`);
      slots.push(`${hour.toString().padStart(2, "0")}:30`);
    }
  });

  return slots;
};

export default function BookingPanel() {
  const [barbers, setBarbers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState(""); // 📱 Estado para teléfono
  const [selectedBarber, setSelectedBarber] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  // 🔥 Traer barberos activos
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "barbers"), (snapshot) => {
      const data = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((barber) => barber.active);
      setBarbers(data);
    });
    return () => unsubscribe();
  }, []);

  // 🔥 Traer reservas
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "bookings"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setBookings(data);
    });
    return () => unsubscribe();
  }, []);

  const timeSlots = generateTimeSlots(selectedDate);
  const now = new Date();
  const isToday =
    selectedDate ===
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
      now.getDate()
    ).padStart(2, "0")}`;

  const bookedTimes = bookings
    .filter(
      (booking) =>
        booking.date === selectedDate && booking.barber === selectedBarber
    )
    .map((booking) => booking.time);

  const handleBooking = async () => {
    if (
      !clientName ||
      !clientPhone || // validación del teléfono
      !selectedBarber ||
      !selectedService ||
      !selectedDate ||
      !selectedTime
    ) {
      alert("Completá todos los campos");
      return;
    }

    await addDoc(collection(db, "bookings"), {
      clientName,
      clientPhone, // guardamos el teléfono
      barber: selectedBarber,
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
      createdAt: new Date(),
    });

    alert("Reserva confirmada 💈🔥");

    // Limpiar campos
    setClientName("");
    setClientPhone("");
    setSelectedBarber("");
    setSelectedService("");
    setSelectedDate("");
    setSelectedTime("");
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center p-6">
      <div className="bg-zinc-900 p-10 rounded-3xl w-full max-w-2xl shadow-2xl border border-zinc-800">
        <h1 className="text-4xl font-bold text-amber-400 mb-8 text-center">
          Reservar Turno
        </h1>

        {/* Nombre */}
        <input
          type="text"
          placeholder="Tu nombre"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          className="w-full p-3 mb-6 bg-zinc-800 rounded-lg"
        />

        {/* Teléfono */}
        <input
          type="tel"
          placeholder="Tu número de teléfono"
          value={clientPhone}
          onChange={(e) => setClientPhone(e.target.value)}
          className="w-full p-3 mb-6 bg-zinc-800 rounded-lg"
        />

        {/* Barbero */}
        <select
          value={selectedBarber}
          onChange={(e) => setSelectedBarber(e.target.value)}
          className="w-full p-3 mb-6 bg-zinc-800 rounded-lg"
        >
          <option value="">Seleccionar barbero</option>
          {barbers.map((barber) => (
            <option key={barber.id} value={barber.name}>
              {barber.name}
            </option>
          ))}
        </select>

        {/* Servicio */}
        <select
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
          className="w-full p-3 mb-6 bg-zinc-800 rounded-lg"
        >
          <option value="">Seleccionar servicio</option>
          <option value="Corte">Corte</option>
          <option value="Corte + Barba">Corte + Barba</option>
        </select>

        {/* Fecha */}
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => {
            setSelectedDate(e.target.value);
            setSelectedTime("");
          }}
          className="w-full p-3 mb-6 bg-zinc-800 rounded-lg"
        />

        {/* Horarios */}
        {selectedDate && timeSlots.length > 0 ? (
          <div className="grid grid-cols-3 gap-3 mb-6">
            {timeSlots.map((time) => {
              const isBooked = bookedTimes.includes(time);
              let isPast = false;

              if (isToday) {
                const [hour, minute] = time.split(":").map(Number);
                const slotTime = new Date();
                slotTime.setHours(hour, minute, 0, 0);
                if (slotTime <= now) isPast = true;
              }

              const isDisabled = isBooked || isPast;

              return (
                <button
                  key={time}
                  disabled={isDisabled}
                  onClick={() => setSelectedTime(time)}
                  className={`p-3 rounded-lg transition ${
                    isDisabled
                      ? "bg-red-800 cursor-not-allowed opacity-50"
                      : selectedTime === time
                      ? "bg-amber-500 text-black"
                      : "bg-zinc-800 hover:bg-amber-600"
                  }`}
                >
                  {time}
                </button>
              );
            })}
          </div>
        ) : selectedDate ? (
          <p className="text-red-500 mb-6 text-center">
            No hay horarios disponibles ese día
          </p>
        ) : null}

        {/* Confirmar reserva */}
        <button
          onClick={handleBooking}
          className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold p-4 rounded-xl transition"
        >
          Confirmar Reserva
        </button>
      </div>
    </div>
  );
}
