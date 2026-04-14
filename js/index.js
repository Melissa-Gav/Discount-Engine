function calculateDiscount() {
    let purchaseAmount = Number(document.getElementById("purchaseAmount").value);
    let hasCoupon = document.getElementById("hasCoupon").value === "true";
    let finalPrice = purchaseAmount;

    if (purchaseAmount > 100) {
        finalPrice = purchaseAmount * 0.8; // 20% descuento
    } else if (purchaseAmount > 50) {
        finalPrice = purchaseAmount * 0.9; // 10% descuento
    }

    if (hasCoupon) {
        finalPrice = finalPrice * 0.9; // descuento extra
    }

    document.getElementById("result").textContent =
        "Final price: $" + finalPrice.toFixed(2);
}