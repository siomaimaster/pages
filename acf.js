var playerElement = document.getElementById("player");
    var p2pConfig = {
        // logLevel: 'debug',
        live: true,        // set to false in VOD mode
        announceLocation: 'hk',        // if using Hongkong tracker
        strictSegmentId: true,
        // Other p2pConfig options provided by CDNBye
    }
    if (!P2pEngineHls.isMSESupported()) {
        // use ServiceWorker based p2p engine if hls.js is not supported
        new P2pEngineHls(p2pConfig)
    }
	var servs = ["nondrm.mystreamingserver.live/livecf/mainsabong"]; // Comment this out if not Multi Source
	var serv = servs[Math.floor(Math.random() * servs.length)]; // Comment this out if not Multi Source
	
  var currentSourceIndex = 0;
  var sources = [
    'https://' + serv + '/chunklist.m3u8',
	"https://nondrm.mystreamingserver.live/livecf/mainsabong/chunklist.m3u8",
  ];

  function initializePlayer(source) {
    var player = new Clappr.Player({
      source: source,
      height: '100%',
      width: '100%',
      autoPlay: true,
      plugins: [SwarmCloudClapprPlugin],
      playback: {
				playInline: true,
                hlsjsConfig: {
                    maxBufferSize: 0,       // Highly recommended setting in live mode
                    maxBufferLength: 10,     // Highly recommended setting in live mode
                    liveSyncDurationCount: 3,   // Highly recommended setting in live mode
                    // Other hlsjsConfig options provided by hls.js
                    p2pConfig
                }
            },
             mimeType: "application/x-mpegURL"
    });
    player.attachTo(playerElement);
    
    player.on(Clappr.Events.PLAYER_ERROR, function() {
      // Switch to the next source on error (lag detected)
      currentSourceIndex = (currentSourceIndex + 1) % sources.length;
      player.load(sources[currentSourceIndex]);
    });
    
    document.addEventListener('keydown', function(event) {
      if (event.key === 'F12') {
        player.pause();
      }
    });

    document.addEventListener('contextmenu', function(event) {
      event.preventDefault();
    });

    // Remove the 'allowfullscreen' attribute from the player element
    playerElement.removeAttribute('allowfullscreen');
    
    var videoElement = playerElement.getElementsByTagName('video')[0];
    videoElement.setAttribute('playsinline', '');
  }

  // Initialize the player with the first source
  initializePlayer(sources[currentSourceIndex]);
