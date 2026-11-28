
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PackagePlus,
  User,
  Phone,
  MapPin,
  Weight,
  Calendar,
  CheckCircle,
} from "lucide-react";

function BookShipment() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    sender: "",
    senderPhone: "",
    senderAddress: "",
    receiver: "",
    receiverPhone: "",
    receiverAddress: "",
    packageType: "Electronics",
    weight: "",
    pickupDate: "",
    instructions: "",
  });

  const [success, setSuccess] = useState("");

  const updateField = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const shipmentId = `SD${Date.now().toString().slice(-6)}`;

    const newShipment = {
      id: shipmentId,
      sender: form.sender,
      receiver: form.receiver,
      currentLocation: form.senderAddress,
      status: "PENDING",
      bookingDate: new Date().toISOString().split("T")[0],
      packageType: form.packageType,
      weight: `${form.weight} kg`,
      estimatedDelivery: form.pickupDate,
      senderPhone: form.senderPhone,
      receiverPhone: form.receiverPhone,
      senderAddress: form.senderAddress,
      receiverAddress: form.receiverAddress,
      instructions: form.instructions,
    };

    const existingShipments = JSON.parse(
      localStorage.getItem("swiftShipments") || "[]"
    );

    localStorage.setItem(
      "swiftShipments",
      JSON.stringify([...existingShipments, newShipment])
    );

    const notifications = JSON.parse(
      localStorage.getItem("swiftNotifications") || "[]"
    );

    localStorage.setItem(
      "swiftNotifications",
      JSON.stringify([
        {
          id: Date.now(),
          title: "Shipment Booked",
          message: `Your shipment ${shipmentId} has been booked successfully.`,
          time: "Just now",
          type: "booking",
          isRead: false,
        },
        ...notifications,
      ])
    );

    setSuccess(shipmentId);

    setForm({
      sender: "",
      senderPhone: "",
      senderAddress: "",
      receiver: "",
      receiverPhone: "",
      receiverAddress: "",
      packageType: "Electronics",
      weight: "",
      pickupDate: "",
      instructions: "",
    });
  };

  const inputClass =
    "w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="max-w-5xl mx-auto space-y-6">

      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Book a Shipment
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Enter sender and receiver details to schedule a delivery.
        </p>
      </div>

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
          <div className="flex items-center gap-3 text-emerald-700">
            <CheckCircle size={26} />
            <div>
              <h3 className="font-bold">Shipment booked successfully!</h3>
              <p className="text-sm mt-1">
                Your Shipment ID: <strong>{success}</strong>
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate(`/tracking?id=${success}`)}
            className="mt-4 bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-emerald-700"
          >
            Track Shipment
          </button>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm space-y-7"
      >

        <section>
          <div className="flex items-center gap-2 mb-5">
            <User className="text-blue-600" />
            <h3 className="font-bold text-slate-900">Sender Details</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-2">Sender Name</label>
              <input name="sender" value={form.sender} onChange={updateField} required placeholder="Enter sender name" className={inputClass} />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Sender Phone</label>
              <input name="senderPhone" type="tel" pattern="[0-9]{10}" maxLength="10" value={form.senderPhone} onChange={updateField} required placeholder="10-digit phone number" className={inputClass} />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Sender Address</label>
              <textarea name="senderAddress" value={form.senderAddress} onChange={updateField} required rows="3" placeholder="Enter complete pickup address" className={inputClass} />
            </div>
          </div>
        </section>

        <hr className="border-slate-100" />

        <section>
          <div className="flex items-center gap-2 mb-5">
            <MapPin className="text-blue-600" />
            <h3 className="font-bold text-slate-900">Receiver Details</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-2">Receiver Name</label>
              <input name="receiver" value={form.receiver} onChange={updateField} required placeholder="Enter receiver name" className={inputClass} />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Receiver Phone</label>
              <input name="receiverPhone" type="tel" pattern="[0-9]{10}" maxLength="10" value={form.receiverPhone} onChange={updateField} required placeholder="10-digit phone number" className={inputClass} />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Receiver Address</label>
              <textarea name="receiverAddress" value={form.receiverAddress} onChange={updateField} required rows="3" placeholder="Enter complete delivery address" className={inputClass} />
            </div>
          </div>
        </section>

        <hr className="border-slate-100" />

        <section>
          <div className="flex items-center gap-2 mb-5">
            <PackagePlus className="text-blue-600" />
            <h3 className="font-bold text-slate-900">Package Details</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-2">Package Type</label>
              <select name="packageType" value={form.packageType} onChange={updateField} className={inputClass}>
                <option>Electronics</option>
                <option>Documents</option>
                <option>Clothing</option>
                <option>Food Items</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Package Weight (kg)</label>
              <input name="weight" type="number" min="0.1" step="0.1" value={form.weight} onChange={updateField} required placeholder="Example: 2.5" className={inputClass} />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Pickup Date</label>
              <input name="pickupDate" type="date" min={new Date().toISOString().split("T")[0]} value={form.pickupDate} onChange={updateField} required className={inputClass} />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Special Instructions</label>
              <input name="instructions" value={form.instructions} onChange={updateField} placeholder="Optional instructions" className={inputClass} />
            </div>
          </div>
        </section>

        <button
          type="submit"
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
        >
          Book Shipment
        </button>

      </form>
    </div>
  );
}

export default BookShipment;