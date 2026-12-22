function isValidIntegerInRange(value) {
  const trimmed = String(value ?? "").trim();
  if (!/^\d+$/.test(trimmed)) {
    return false;
  }
  const num = parseInt(trimmed, 10);
  return num >= 1 && num <= 1000;
}

function calculateTravelCost(fareInput, daysInput) {
  const fareText = String(fareInput ?? "").trim();
  const daysText = String(daysInput ?? "").trim();

  if (fareText === "" || daysText === "") {
    return { ok: false, message: "กรุณากรอกข้อมูลให้ครบทั้ง 2 ช่อง" };
  }

  if (!isValidIntegerInRange(fareText)) {
    return { ok: false, message: "ค่าโดยสารต้องเป็นจำนวนเต็ม 1 - 1,000 บาท" };
  }

  if (!isValidIntegerInRange(daysText)) {
    return { ok: false, message: "จำนวนวันต้องเป็นจำนวนเต็ม 1 - 1,000 วัน" };
  }

  const fare = parseInt(fareText, 10);
  const days = parseInt(daysText, 10);
  const total = fare * days * 2;

  return { ok: true, total: total };
}
