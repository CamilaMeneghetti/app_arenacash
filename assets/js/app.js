document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) lucide.createIcons();

  const riskCheckbox = document.getElementById("risk-checkbox");
  const investBtn = document.getElementById("invest-btn");
  if (riskCheckbox && investBtn) {
    const sync = () => {
      investBtn.classList.toggle("is-disabled", !riskCheckbox.checked);
    };
    riskCheckbox.addEventListener("change", sync);
    sync();
  }

  const amountInput = document.getElementById("amount-input");
  const summaryAmount = document.getElementById("summary-amount");
  const chips = document.querySelectorAll(".chip");
  const balance = 100;

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("chip--active"));
      chip.classList.add("chip--active");
      const val = chip.dataset.amount;
      if (amountInput) amountInput.value = Number(val).toFixed(2).replace(".", ",");
      if (summaryAmount) summaryAmount.textContent = "R$ " + Number(val).toFixed(2).replace(".", ",");
    });
  });

  if (amountInput && summaryAmount) {
    amountInput.addEventListener("input", () => {
      const raw = amountInput.value.replace(/[^0-9,]/g, "").replace(",", ".");
      const num = parseFloat(raw) || 0;
      summaryAmount.textContent = "R$ " + num.toFixed(2).replace(".", ",");
    });
  }

  const confirmBtn = document.getElementById("confirm-btn");
  if (confirmBtn && amountInput) {
    confirmBtn.addEventListener("click", (e) => {
      const raw = amountInput.value.replace(/[^0-9,]/g, "").replace(",", ".");
      const num = parseFloat(raw) || 0;
      if (num <= 0 || num > balance) {
        e.preventDefault();
        alert("Valor invalido. Saldo disponivel: R$ 100,00");
      }
    });
  }
});
