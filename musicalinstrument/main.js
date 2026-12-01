
let keyDisplay = document.querySelector(".key-display");
let synth;

async function playSound(event) {

    // Start the audio system
    await Tone.start();

    // Create the synthesizer
    if (!synth) {
        synth = new Tone.MonoSynth().toDestination();
    }

    // Store the key that was pressed
    let key = event.key.toLowerCase();

    // Display the pressed key
    keyDisplay.textContent = key.toUpperCase();

    // Play different notes
    if (key === "a") {
        synth.triggerAttackRelease("C4", "8n");
    }

    else if (key === "b") {
        synth.triggerAttackRelease("D4", "8n");
    }

    else if (key === "c") {
        synth.triggerAttackRelease("E4", "8n");
    }

    else if (key === "d") {
        synth.triggerAttackRelease("G4", "8n");
    }
}

// Listen for keyboard input
document.addEventListener("keydown", playSound);
