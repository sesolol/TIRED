const { createClient } = supabase;

const supabaseClient = createClient(
    "https://metrzhuqafrtaqyihjut.supabase.co",
    "sb_publishable_GOjlz69NAE4ehknuIm0QCA_ISONCY1d"

);

const status = document.getElementById("connection-status");
const emergencyButton= document.getElementById("trigger-emergency");
const resetButton = document.getElementById("reset-demo");

// connevt realtime

const adminChannel = supabaseClient
      .channel("lifesaver-demo")
      .subscribe((connectionStatus) => {

        console.log("Admin connection:", connectionStatus);

        if (connectionStatus === "SUBSCRIBED") {
            status.textContent = "connected";
        }

        if (connectionStatus === "CHANNEL_ERROR") {
            status.textContent = "Error u gotta fix it ahahahaahhahahahahahaha"
        }
      });

    // emerejadamdaldallldaalmd

    emergencyButton.addEventListener("click", async ()=> {

        await adminChannel.send({
            type: "broadcast",
            event: "emergency",
            payload:{}
        });
        console.log("emergency sent");
    });

    // reset IM ALMOST DONE

    resetButton.addEventListener("click", async () => {

        await adminChannel.send({
            type:"broadcast",
            event:"reset",
            payload: {}
        });

        console.log("Reset command sent.")
    });

    // PLEASE GOD TELL ME IM DONE
    