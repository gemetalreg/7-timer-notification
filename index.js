const notifier = require("node-notifier");

// Ваш текущий код таймера
const args = process.argv.slice(2);
const timeStr = args.length > 0 ? args.join(" ") : "";
const totalMs = parseTime(timeStr);

if (totalMs > 0) {
  console.log(`Таймер запущен на ${timeStr}. Ожидайте...`);
} else {
  console.log("Запущен таймер без указания времени, сработает немедленно.");
}

// Запуск таймера
setTimeout(() => {
  console.log(`Время истекло! (${timeStr || "без времени"})`);

  // Отправка системного уведомления с звуком
  notifier.notify({
    title: "Таймер",
    message: "Время истекло!",
    sound: true, // Включает звук уведомления
  });
}, totalMs);
