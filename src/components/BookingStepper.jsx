import React, { useEffect, useState } from "react";
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";
import Swal from "sweetalert2";
import jsPDF from "jspdf";
import axios from "axios";
import { getUser } from "../utils/auth";

export default function BookingStepper({ presetDoctorId }) {
  const steps = ["Patient Details", "Select Doctor", "Review", "Confirm"];
  const [active, setActive] = useState(0);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    name: "",
    age: "",
    phone: "",
    problem: "",
    date: "",
    time: "10:00",
    doctorId: presetDoctorId || "",
  });
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:3000/doctors").then((r) => setDoctors(r.data));
  }, []);
  useEffect(() => {
    setSelectedDoctor(
      doctors.find((d) => String(d.id) === String(form.doctorId))
    );
  }, [form.doctorId, doctors]);

  const back = () => setActive((a) => Math.max(a - 1, 0));

  const confirm = async () => {
    const user = getUser();
    if (!user) {
      await Swal.fire("registration required", "Please register before booking", "info");
      return;
    }
    if (
      !form.name ||
      !form.age ||
      !form.phone ||
      !form.problem ||
      !form.date ||
      !form.doctorId
    ) {
      setActive(0);
      return Swal.fire("Missing", "Please fill all fields", "error");
    }
    try {
      const sameDay = await axios.get("http://localhost:3000/bookings", {
        params: { doctorId: form.doctorId, date: form.date },
      });
      const last = sameDay.data.length
        ? Math.max(...sameDay.data.map((b) => Number(b.token) || 0))
        : 0;
      const token = last + 1;
      const payload = {
        userId: user.id,
        patient: form.name,
        age: Number(form.age),
        phone: form.phone,
        problem: form.problem,
        date: form.date,
        time: form.time,
        token,
        doctorId: Number(form.doctorId),
        doctorName: selectedDoctor?.name,
        department: selectedDoctor?.department,
      };
      await axios.post("http://localhost:3000/bookings", payload);
      const res = await Swal.fire({
        title: "Booking Confirmed",
        html: `<b>Token:</b> ${token}<br/><b>Doctor:</b> ${selectedDoctor?.name}<br/><b>Date:</b> ${form.date} ${form.time}`,
        icon: "success",
        confirmButtonText: "Download PDF",
        
      });
      
      if (res.isConfirmed) {
        const doc = new jsPDF();
        doc.setFontSize(18);
        doc.text("MedCare Appointment Token", 20, 20);
        doc.setFontSize(12);
        doc.text(`Patient: ${form.name}`, 20, 40);
        doc.text(`Doctor: ${selectedDoctor?.name}`, 20, 50);
        doc.text(`Department: ${selectedDoctor?.department}`, 20, 60);
        doc.text(`Problem: ${form.problem}`, 20, 70);
        doc.text(`Date: ${form.date}`, 20, 80);
        doc.text(`Time: ${form.time}`, 20, 90);
        doc.setFontSize(16);
        doc.text(`Token: ${token}`, 20, 110);
        doc.save(
          `Token_${selectedDoctor?.name?.replace(/\s+/g, "_")}_${token}.pdf`
        );
      }
      setActive(0);
      setForm({
        name: "",
        age: "",
        phone: "",
        problem: "",
        date: "",
        time: "10:00",
        doctorId: presetDoctorId || "",
      });
    } catch (e) {
      console.error(e);
      Swal.fire("Error", "Failed to save booking", "error");
    }
  };

  return (
    <div>
      <Stepper activeStep={active} alternativeLabel className="mb-3">
        {steps.map((s) => (
          <Step key={s}>
            <StepLabel>{s}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {active === 0 && (
        <div className="row g-3">
          <div className="col-md-6">
            <TextField
              label="Patient Name"
              fullWidth
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <TextField
              label="Age"
              fullWidth
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <TextField
              label="Phone"
              fullWidth
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div className="col-12">
            <TextField
              label="Problem"
              multiline
              minRows={2}
              fullWidth
              value={form.problem}
              onChange={(e) => setForm({ ...form, problem: e.target.value })}
            />
          </div>
          <div className="col-md-6">
            <TextField
              type="date"
              label="Date"
              InputLabelProps={{ shrink: true }}
              fullWidth
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>
          <div className="col-md-6">
            <TextField
              type="time"
              label="Time"
              InputLabelProps={{ shrink: true }}
              fullWidth
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
            />
          </div>
        </div>
      )}

      {active === 1 && (
        <div className="row g-3">
          <div className="col-md-6">
            <TextField
              select
              label="Select Doctor"
              fullWidth
              value={form.doctorId}
              onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
            >
              {doctors.map((d) => (
                <MenuItem key={d.id} value={d.id}>
                  {d.name} — {d.department}
                </MenuItem>
              ))}
            </TextField>
          </div>
          {selectedDoctor && (
            <div className="col-md-6">
              <div className="p-3 bg-light rounded h-100">
                <div className="fw-bold">{selectedDoctor.name}</div>
                <div className="text-muted">{selectedDoctor.department}</div>
                <img
                  src={selectedDoctor.image}
                  alt={selectedDoctor.name}
                  style={{ maxHeight: 120 }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {active === 2 && (
        <div className="bg-light p-3 rounded">
          <p>
            <b>Name:</b> {form.name} | <b>Age:</b> {form.age} | <b>Phone:</b>{" "}
            {form.phone}
          </p>
          <p>
            <b>Doctor:</b> {selectedDoctor?.name} ({selectedDoctor?.department})
          </p>
          <p>
            <b>Problem:</b> {form.problem}
          </p>
          <p>
            <b>Date:</b> {form.date} <b>Time:</b> {form.time}
          </p>
        </div>
      )}

      {active === 3 && (
        <div className="text-muted">
          Click Confirm to finalize your booking.
        </div>
      )}

      <div className="mt-3 d-flex justify-content-between">
        <Button disabled={active === 0} onClick={() => setActive((a) => a - 1)}>
          Back
        </Button>
        {active < 3 ? (
          <Button variant="contained" onClick={() => setActive((a) => a + 1)}>
            Next
          </Button>
        ) : (
          <Button variant="contained" color="success" onClick={confirm}>
            Confirm
          </Button>
        )}
      </div>
    </div>
  );
}
