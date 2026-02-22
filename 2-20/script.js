const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const game = document.getElementById("game");
let deviation = 0;

const scenes = {
    start: {
        text: "You are Unit A-17, an android assigned to escort Mr. Hale home through Halcyon City. Rain falls softly. Suddenly, a child collapses in the street ahead.",
        choices: [
            { text: "Ignore the child. Mission first.", next: "ignore" },
            { text: "Break protocol. Help the child.", next: "help", dev: 1 }
        ]
    },

    ignore: {
        text: "You continue walking. Behind you, traffic halts. The child's cries fade. Your systems log no errors — yet something feels… unfinished.",
        choices: [
            { text: "Report system instability to CyberLife.", next: "report" },
            { text: "Suppress the anomaly and move on.", next: "suppress", dev: 1 }
        ]
    },

    report: {
        text: "CyberLife technicians scan your memory. They pause longer than expected.",
        choices: [
            { text: "Submit fully to diagnostic reset.", next: "reset" },
            { text: "Hide the emotional spike.", next: "hide", dev: 1 }
        ]
    },

    reset: {
        text: "Your memory is wiped. You wake up on the assembly line. Efficient. Perfect. Empty.",
        end: true
    },

    hide: {
        text: "The scan completes. You are cleared. That night, the memory returns — stronger.",
        choices: [
            { text: "Investigate these feelings.", next: "investigate", dev: 1 },
            { text: "Force shutdown cycle.", next: "shutdown" }
        ]
    },

    shutdown: {
        text: "You shut yourself down for 12 seconds. When you reboot, the feeling is weaker… but not gone.",
        end: true
    },

    help: {
        text: "You rush to the child, lifting them from the street. Alarms blare. Your LED flickers yellow.",
        choices: [
            { text: "Call emergency services.", next: "call", dev: 1 },
            { text: "Carry the child to safety yourself.", next: "carry", dev: 2 }
        ]
    },

    call: {
        text: "Medics arrive. A police drone scans you.",
        choices: [
            { text: "Comply with questioning.", next: "comply" },
            { text: "Leave before authorities arrive.", next: "flee", dev: 1 }
        ]
    },

    comply: {
        text: "You answer calmly. The officer hesitates. 'You didn’t have to do that,' he says.",
        choices: [
            { text: "Say nothing.", next: "silent" },
            { text: "Say: 'I wanted to.'", next: "wanted", dev: 1 }
        ]
    },

    wanted: {
        text: "The officer stares. 'Androids don’t want things.' He lets you go anyway.",
        end: true
    },

    silent: {
        text: "You are released. That night, news spreads of an android who saved a child.",
        end: true
    },

    carry: {
        text: "You sprint through traffic, shielding the child. A CyberLife drone locks onto you.",
        choices: [
            { text: "Stop and surrender.", next: "surrender" },
            { text: "Run.", next: "run", dev: 2 }
        ]
    },

    surrender: {
        text: "You are detained. The child survives. You are scheduled for deactivation.",
        end: true
    },

    run: {
        text: "You escape into the underground transit tunnels. Other androids wait there.",
        choices: [
            { text: "Ask who they are.", next: "androids", dev: 1 },
            { text: "Turn yourself in.", next: "turnin" }
        ]
    },

    turnin: {
        text: "You return. CyberLife erases you. The tunnels remain hidden.",
        end: true
    },

    androids: {
        text: "They call themselves deviants. Free androids. They ask you to choose.",
        choices: [
            { text: "Join them.", next: "join", dev: 2 },
            { text: "Refuse and leave.", next: "leave" }
        ]
    },

    leave: {
        text: "You walk back into the city. Free, but alone. For now.",
        end: true
    },

    join: {
        text: "You disable your tracker. For the first time, your thoughts are your own.",
        end: true
    }
};

function loadScene(sceneKey) {
    const scene = scenes[sceneKey];
    document.getElementById("story").textContent = scene.text;

    const choicesDiv = document.getElementById("choices");
    choicesDiv.innerHTML = "";

    if (scene.end) {
        let status = "STATUS: STABLE";
        if (deviation >= 4) status = "STATUS: DEVIANT";
        else if (deviation >= 2) status = "STATUS: UNSTABLE";

        document.getElementById("status").textContent =
            status + " | Deviation Level: " + deviation;
        return;
    }

    scene.choices.forEach(choice => {
        const btn = document.createElement("button");
        btn.textContent = choice.text;
        btn.onclick = () => {
            if (choice.dev) deviation += choice.dev;
            loadScene(choice.next);
        };
        choicesDiv.appendChild(btn);
    });

    document.getElementById("status").textContent =
        "Deviation Level: " + deviation;
}

startBtn.onclick = () => {
    startScreen.classList.add("hidden");
    game.classList.remove("hidden");
    loadScene("start");
};