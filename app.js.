document.addEventListener("DOMContentLoaded", () => {
  const etFare = document.getElementById("etFare");
  const etDays = document.getElementById("etDays");
  const btnCalculate = document.getElementById("btnCalculate");
  const btnClear = document.getElementById("btnClear");
  const tvResult = document.getElementById("tvResult");
  const tvError = document.getElementById("tvError");

  btnCalculate.addEventListener("click", () => {
    const result = calculateTravelCost(etFare.value, etDays.value);

    if (!result.ok) {
      tvResult.textContent = "ผลลัพธ์: -";
      tvError.textContent = result.message;
      return;
    }

    tvError.textContent = "";
    const formattedTotal = result.total.toLocaleString("en-US");
    tvResult.textContent = `ค่าเดินทางรวม: ${formattedTotal} บาท`;
  });

  btnClear.addEventListener("click", () => {
    etFare.value = "";
    etDays.value = "";
    tvResult.textContent = "ผลลัพธ์: -";
    tvError.textContent = "";
    etFare.focus();
  });
});
