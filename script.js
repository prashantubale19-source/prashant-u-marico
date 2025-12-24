
function calculate() {
  const mfgDate = document.getElementById("mfgDate").value;
  const days = parseInt(document.getElementById("days").value);
  const mrp = parseFloat(document.getElementById("mrp").value);
  const gram = parseFloat(document.getElementById("gram").value);

  if (!mfgDate || !days || !mrp || !gram) {
    alert("Please fill all fields");
    return;
  }

  // Expiry Date Calculation
  const date = new Date(mfgDate);
  date.setDate(date.getDate() + days);

  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  const expiryDate = `${dd}/${mm}/${yyyy}`;

  // USP Calculation
  const usp = (mrp / gram).toFixed(2);

  document.getElementById("expiry").innerText = expiryDate;
  document.getElementById("usp").innerText = usp;
  document.getElementById("output").style.display = "block";
}
