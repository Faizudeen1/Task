const options = document.querySelectorAll(".option");
const total = document.getElementById("total");

const prices = {
    1: "$10.00 USD",
    2: "$18.00 USD",
    3: "$24.00 USD"
};

options.forEach(option => {
    option.addEventListener("click", () => {
        options.forEach(o => o.classList.remove("active"));
        option.classList.add("active");

        const value = option.querySelector("input").value;
        total.textContent = prices[value];
    });
});
