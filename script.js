const year= document.querySelector("#year");
year.textContent=new Date().getFullYear();

 // Love Calculator
const form = document.querySelector(".contact-form");

const maleName = document.getElementById("male-name");

const femaleName = document.getElementById("female-name");

const result = document.getElementById("result");

form.addEventListener("submit", function(event) {
    event.preventDefault();


    // 2. Getting names
    const male = maleName.value.trim();
    const female = femaleName.value.trim();

    if (male === "" || female === "") {
        result.textContent = "Please enter both names.";
        return;
    }

    // 3. Generate a random love percentage
    const loveScore = Math.floor(Math.random() * 101);


    // 4. Display the result
    let message="";

    if (loveScore >= 80&& loveScore<=100) {
         message = "Perfect match! ❤️";

    } else if (loveScore >= 60&& loveScore<=79) {
        message = "Beautiful love birds! 💕";

    } else if (loveScore >= 40&& loveScore<=59) {
        message = "There might be something special! 💗";

    } else {
        message = "Keep spreading the love! 💖";
    }
    result.style.display = "block";
result.textContent = `${male} ❤️ ${female}: ${loveScore}%- ${message}. 
Best wishes in your love life👍👍`;

});