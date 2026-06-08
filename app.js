const glass = document.querySelectorAll('.glass');

let storage = null;

glass.forEach(function (singleGlass) {
    singleGlass.addEventListener("click", function () {
        const currentInnerDiv = this.querySelector('div');

        if (storage === null) {
            if (currentInnerDiv.textContent.trim() !== "") {
                storage = currentInnerDiv;
                this.style.opacity = "0.5"; // Efek visual saat dipilih
            }
        } else {

            if (currentInnerDiv.textContent.trim() === "") {
                currentInnerDiv.textContent = storage.textContent;
                currentInnerDiv.className = storage.className;

                storage.textContent = "";
                storage.className = "";
            }

            storage.parentElement.style.opacity = "1";
            storage = null;
        }
    });
});