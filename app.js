const gridSize = 10; // 10x10 grid
const cellSize = 30; // in pixels
const grid = document.getElementById("grid");
const colorPicker = document.getElementById("color-picker");

grid.style.display = "grid";
grid.style.gridTemplateColumns = `repeat(${gridSize}, ${cellSize}px)`;
grid.style.gridTemplateRows = `repeat(${gridSize}, ${cellSize}px)`;
grid.style.gap = "2px";

const colors = ["white", "red", "blue", "green", "yellow", "black"];
let selectedColor = "red";

// Generate color picker buttons
colors.forEach(color => {
  const btn = document.createElement("button");
  btn.style.backgroundColor = color;
  btn.style.width = "30px";
  btn.style.height = "30px";
  btn.style.marginRight = "5px";
  btn.onclick = () => {
    selectedColor = color;
  };
  colorPicker.appendChild(btn);
});

// Create pixel grid
for (let i = 0; i < gridSize * gridSize; i++) {
  const cell = document.createElement("div");
  cell.style.width = `${cellSize}px`;
  cell.style.height = `${cellSize}px`;
  cell.style.backgroundColor = "white";
  cell.style.border = "1px solid #ccc";
  cell.style.cursor = "pointer";

  cell.onclick = async () => {
    const success = await requestPiPayment();
    if (success) {
      cell.style.backgroundColor = selectedColor;
    }
  };

  grid.appendChild(cell);
}

// Pi Payment Integration
async function requestPiPayment() {
  const Pi = window.Pi;
  if (!Pi) {
    alert("Pi SDK not found. Please open this page in the Pi Browser.");
    return false;
  }

  try {
    const payment = await Pi.createPayment({
      amount: 0.01,
      memo: "Changing pixel color",
      metadata: { action: "color_pixel" },
    });

    payment.onReadyForServerApproval(() => {
      console.log("Ready for server approval (backend simulation needed)");
    });

    payment.onReadyForServerCompletion(() => {
      console.log("Ready for server completion (backend simulation needed)");
    });

    payment.onCancel(() => {
      alert("Payment canceled.");
    });

    payment.onError(error => {
      console.error("Payment error:", error);
      alert("Payment failed.");
    });

    return true;
  } catch (err) {
    console.error("Error initiating payment:", err);
    return false;
  }
}
