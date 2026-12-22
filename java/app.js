console.log(document.getElementById("emergency-screen"))

const { createClient } = supabase;

const supabaseClient = createClient(
    "https://metrzhuqafrtaqyihjut.supabase.co",
    "sb_publishable_GOjlz69NAE4ehknuIm0QCA_ISONCY1d"

);
 console.log("supabase connected");


const heartRate = document.getElementById("heart-rate");
const stressLevel = document.getElementById("stress");
const hormoneStatus = document.getElementById("hormones");

const navigationButtons = document.querySelectorAll(".bottom-nav button")
const emergencyScreenElement = document.getElementById("emergency-screen")
const countdownDisplay = document.getElementById("emergency-countdown")
const okayButton = document.getElementById("im-okay-button")
//kiki do you love me? i be riding so you never ever leave from beside me, cuz i want you and i need you and im down for you

let currentScreen= "home";
let emergencyActive = false;
let countdown = 10;
let countdownInterval = null;
let countdownTimeout = null;

// readings

let readings = {
    heartRate: 82,
    stress: "High",
    hormones: "Normal",
};
//v u pdaye
function updateDashboard() {

    if (heartRate) {
        heartRate.textContent = readings.heartRate
    }

    if (stressLevel) {stressLevel.textContent = readings.stress;}

    if (hormoneStatus) {hormoneStatus.textContent = readings.hormones;}
}

function simulateReadings(){

    if (emergencyActive) return;

    readings.heartRate = Math.floor(Math.random() * 15) + 75

    updateDashboard();

}

// setup to update every FIVE seconds

setInterval(simulateReadings, 5000)

navigationButtons.forEach(button => {

    button.addEventListener("click", () => {
        const tab = button.dataset.tab || button.textContent.trim().toLowerCase();

        openScreen(tab);

    });

});

function openScreen(screen) {

    currentScreen = screen;

    navigationButtons.forEach(button => {

        const tab = button.dataset.tab ||

            button.textContent.trim().toLowerCase();

        button.classList.toggle(

            "active",

            tab === screen

        );

    });

    console.log("Current screen:", screen);

    // connect actual screen content here



}

// EMERGENCY MODE

function triggerEmergency() {

    if (emergencyActive) return;

    emergencyActive = true;
    countdown = 10

    readings.heartRate = 125;

    readings.stress = "High";

    updateDashboard();

    emergencyScreenElement.classList.add("active");

    countdownDisplay.textContent = countdown;
    okayButton.disabled = false

    countdownInterval = setInterval(() => {
        countdown --;

        countdownDisplay.textContent = countdown;

        if (countdown <= 0) {
            finishEmergency();
        }
    }, 1000);


// im (not) okay im tired :(

function cancelEmergency(){
 
     if (!emergencyActive) return;
     
     clearInterval(countdownInterval);

     okayButton.disabled = true;

     countdownTimeout = setTimeout(() => {resetDemo();}, 1500);
}

//countdonw 

function finishEmergency() {

    clearInterval(countdownInterval);

    countdownDisplay.textContent ="Siri is calling Emergency Services."

    okayButton.disabled = true

}

okayButton.addEventListener("click", cancelEmergency);

}

// reset

function resetDemo() {
  
    clearInterval(countdownInterval);
    clearTimeout(countdownTimeout);

    emergencyActive = false;
    countdown = 10

    readings.heartRate = 82;

    readings.stress = "High";

    readings.hormones = "Normal";

    let currentScreen="home"


    openScreen("home");

    updateDashboard();

    console.log("reset ted");

}

// INITIALIZE 

updateDashboard();

console.log("LifeSaver in");
        
// adminindaindinadianfinoewnnweffknowklnekflfewklnnDSNFJSAKFNASIOUFNQFSSCEINFIWNFIN\

const adminChannel = supabaseClient
     .channel("lifesaver-demo")
     .on(
        "broadcast",
        { event: "emergency" },

        ()=> {
            triggerEmergency();
        }
     )
     .on("broadcast",
        { event: "reset" },
        () => {
            resetDemo();
        }
     )

     .subscribe((status) => {console.log("Realtime Status:", status);

     });
