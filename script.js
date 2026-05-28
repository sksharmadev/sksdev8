let currentSpeech = "";

function calculateAge(){

    const dob = document.getElementById("dob").value;

    if(!dob){

        alert("Please select your birth date");
        return;
    }

    updateAge();

    setInterval(updateAge,1000);

    confetti({
        particleCount:200,
        spread:120
    });

}

function updateAge(){

    const dob = document.getElementById("dob").value;

    const birthDate = new Date(dob);
    const now = new Date();

    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();

    if(days < 0){

        months--;

        days += new Date(
            now.getFullYear(),
            now.getMonth(),
            0
        ).getDate();

    }

    if(months < 0){

        years--;
        months += 12;

    }

    const diff = now - birthDate;

    const totalDays = Math.floor(diff / (1000*60*60*24));
    const totalHours = Math.floor(diff / (1000*60*60));
    const totalMinutes = Math.floor(diff / (1000*60));
    const totalSeconds = Math.floor(diff / 1000);

    const zodiac = getZodiac(
        birthDate.getDate(),
        birthDate.getMonth()+1
    );

    const weekdays = [
        "Sunday","Monday","Tuesday",
        "Wednesday","Thursday",
        "Friday","Saturday"
    ];

    const bornDay = weekdays[birthDate.getDay()];

    let nextBirthday = new Date(
        now.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
    );

    if(nextBirthday < now){

        nextBirthday.setFullYear(now.getFullYear()+1);

    }

    const birthdayDiff = nextBirthday - now;

    const birthdayDays = Math.ceil(
        birthdayDiff / (1000*60*60*24)
    );

    document.getElementById("cards").innerHTML = `

        <div class="card">
            <h2>${years}</h2>
            <p>Years</p>
        </div>

        <div class="card">
            <h2>${months}</h2>
            <p>Months</p>
        </div>

        <div class="card">
            <h2>${days}</h2>
            <p>Days</p>
        </div>

        <div class="card">
            <h2>${totalDays}</h2>
            <p>Total Days</p>
        </div>

        <div class="card">
            <h2>${totalHours}</h2>
            <p>Hours</p>
        </div>

        <div class="card">
            <h2>${totalMinutes}</h2>
            <p>Minutes</p>
        </div>

        <div class="card">
            <h2>${totalSeconds}</h2>
            <p>Seconds</p>
        </div>

        <div class="card">
            <h2>${zodiac}</h2>
            <p>Zodiac</p>
        </div>

    `;

    document.getElementById("extra").innerHTML = `

        🎉 Born on <b>${bornDay}</b><br>

        🎂 Next Birthday in <b>${birthdayDays}</b> Days<br>

        ❤️ Estimated Heartbeats:
        <b>${(totalMinutes*80).toLocaleString()}</b>

    `;

    const progress = Math.min((years/100)*100,100);

    document.getElementById("progress").style.width =
    progress + "%";

    currentSpeech =
    `You are ${years} years ${months} months and ${days} days old`;

}

function getZodiac(day,month){

    if((month==1&&day>=20)||(month==2&&day<=18)) return "♒ Aquarius";
    if((month==2&&day>=19)||(month==3&&day<=20)) return "♓ Pisces";
    if((month==3&&day>=21)||(month==4&&day<=19)) return "♈ Aries";
    if((month==4&&day>=20)||(month==5&&day<=20)) return "♉ Taurus";
    if((month==5&&day>=21)||(month==6&&day<=20)) return "♊ Gemini";
    if((month==6&&day>=21)||(month==7&&day<=22)) return "♋ Cancer";
    if((month==7&&day>=23)||(month==8&&day<=22)) return "♌ Leo";
    if((month==8&&day>=23)||(month==9&&day<=22)) return "♍ Virgo";
    if((month==9&&day>=23)||(month==10&&day<=22)) return "♎ Libra";
    if((month==10&&day>=23)||(month==11&&day<=21)) return "♏ Scorpio";
    if((month==11&&day>=22)||(month==12&&day<=21)) return "♐ Sagittarius";

    return "♑ Capricorn";
}

function toggleTheme(){

    document.body.classList.toggle("light");

}

function speakAge(){

    if(currentSpeech === "") return;

    const speech =
    new SpeechSynthesisUtterance(currentSpeech);

    speech.rate = 1;

    speech.pitch = 1;

    window.speechSynthesis.speak(speech);

}

function downloadCard(){

    html2canvas(document.querySelector("#capture"))
    .then(canvas=>{

        const link =
        document.createElement("a");

        link.download = "age-calculator.png";

        link.href = canvas.toDataURL();

        link.click();

    });

}