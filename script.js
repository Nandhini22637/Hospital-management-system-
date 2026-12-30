const API = "http://localhost:8080/api/patients";
const form = document.getElementById("patientForm");
const message = document.getElementById("message");
const list = document.getElementById("patientList");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const patient = {
    name: document.getElementById("name").value,
    age: Number(document.getElementById("age").value),
    phone: document.getElementById("phone").value
  };
  try {
    const response = await fetch(API, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patient)
    });
    if (!response.ok) throw new Error("Server error");
    message.textContent = "Patient registered successfully!";
    form.reset();
  } catch (error) {
    message.textContent = "Backend not connected. Start Java backend first.";
  }
});

document.getElementById("loadBtn").addEventListener("click", async () => {
  try {
    const response = await fetch(API);
    const patients = await response.json();
    list.innerHTML = "";
    patients.forEach(p => {
      const item = document.createElement("li");
      item.textContent = `${p.name} | Age: ${p.age} | Phone: ${p.phone}`;
      list.appendChild(item);
    });
  } catch (error) {
    message.textContent = "Could not load patients. Backend may be offline.";
  }
});
