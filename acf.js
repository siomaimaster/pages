var playerElement = document.getElementById("player");
var p2pConfig = { live: true, trackerZone: "hk", strictSegmentId: true, token: "cpwcatVSg" };
if (P2pEngineHls.isMSESupported()) {
    new P2pEngineHls(p2pConfig);
}
var currentSourceIndex = 0;
var sources = [];
fetch("../data1/stream-ultra.live_hls1.json?" + Date.now())
    .then((response) => {
        if (!response.ok) throw new Error("Network response was not ok");
        return response.json();
    })
    .then((data) => {
        sources = data["1"] || [];
        if (sources.length > 0) {
            currentSourceIndex = Math.floor(Math.random() * sources.length);
            initializePlayer(sources[currentSourceIndex].trim());
        } else {
            playerElement.innerHTML =
                "<div class='alert alert-danger'>No stream sources available for channel ID 1.</div>";
        }
    })
    .catch((err) => {
        console.error("❌ Failed to load sources:", err);
        playerElement.innerHTML = "<div class='alert alert-danger'>Failed to load stream sources.</div>";
    });
function initializePlayer(source) {
    var player = new Clappr.Player({
        parentId: "#player",
        source: source,
        height: "100%",
        width: "100%",
        autoPlay: true,
        plugins: [SwarmCloudClapprPlugin],
        playback: {
            playInline: true,
            hlsjsConfig: {
                maxBufferSize: 0,
                maxBufferLength: 10,
                liveSyncDuration: 3,
                liveMaxLatencyDuration: 8,
                liveDurationInfinity: true,
                backBufferLength: 90,
                startPosition: -2,
                maxFragLookUpTolerance: 0.9,
                nudgeMaxRetry: 5,
                p2pConfig,
            },
        },
        mediacontrol: { seekbar: "none", buttons: "#05f1f5" },
        mimeType: "application/x-mpegURL",
    });
    player.on(Clappr.Events.PLAYER_ERROR, function () {
        currentSourceIndex = (currentSourceIndex + 1) % sources.length;
        setTimeout(function () {
            player.load(sources[currentSourceIndex]);
        }, 1000);
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "F12") event.preventDefault();
    });
    document.addEventListener("contextmenu", function (event) {
        event.preventDefault();
    });
}
