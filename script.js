

const videos = [
    { id: "v1", videoSrc: "[https://www.w3schools.com/html/mov_bbb.mp4](https://www.w3schools.com/html/mov_bbb.mp4)", title: "Majestic Wildlife of the African Savanna 4K", author: "NatGeo Nature", views: "3.4M", time: "1 week ago", duration: "12:45" },
    { id: "v2", videoSrc: "[https://media.w3.org/2010/05/sintel/trailer.mp4](https://media.w3.org/2010/05/sintel/trailer.mp4)", title: "Bohemian Rhapsody - Queen (Official Video)", author: "Queen Official", views: "1.6B", time: "14 years ago", duration: "5:59" },
    { id: "v3", videoSrc: "[https://www.w3schools.com/html/mov_bbb.mp4](https://www.w3schools.com/html/mov_bbb.mp4)", title: "Luis Fonsi - Despacito ft. Daddy Yankee", author: "Luis Fonsi", views: "8B", time: "6 years ago", duration: "4:41" },
    { id: "v4", videoSrc: "[https://media.w3.org/2010/05/sintel/trailer.mp4](https://media.w3.org/2010/05/sintel/trailer.mp4)", title: "Beautiful Birds of the Amazon Rainforest", author: "Earth Focus", views: "800K", time: "3 days ago", duration: "8:20" },
    { id: "v5", videoSrc: "[https://www.w3schools.com/html/mov_bbb.mp4](https://www.w3schools.com/html/mov_bbb.mp4)", title: "Ed Sheeran - Shape of You (Official Video)", author: "Ed Sheeran", views: "5.9B", time: "6 years ago", duration: "4:23" },
    { id: "v6", videoSrc: "[https://media.w3.org/2010/05/sintel/trailer.mp4](https://media.w3.org/2010/05/sintel/trailer.mp4)", title: "Top 10 Web Dev Trends 2026", author: "Code Academy", views: "1M", time: "2 days ago", duration: "15:30" },
    { id: "v7", videoSrc: "[https://www.w3schools.com/html/mov_bbb.mp4](https://www.w3schools.com/html/mov_bbb.mp4)", title: "Nature Relaxation 4K - Peaceful Rivers", author: "Earth Scenes", views: "500K", time: "1 week ago", duration: "3:00:10" },
    { id: "v8", videoSrc: "[https://media.w3.org/2010/05/sintel/trailer.mp4](https://media.w3.org/2010/05/sintel/trailer.mp4)", title: "Bruno Mars - The Lazy Song", author: "Bruno Mars", views: "2.4B", time: "12 years ago", duration: "3:28" },
    { id: "v9", videoSrc: "[https://www.w3schools.com/html/mov_bbb.mp4](https://www.w3schools.com/html/mov_bbb.mp4)", title: "Mark Ronson - Uptown Funk ft. Bruno Mars", author: "Mark Ronson", views: "4.8B", time: "8 years ago", duration: "4:30" },
    { id: "v10", videoSrc: "[https://media.w3.org/2010/05/sintel/trailer.mp4](https://media.w3.org/2010/05/sintel/trailer.mp4)", title: "Maroon 5 - Sugar", author: "Maroon 5", views: "3.8B", time: "8 years ago", duration: "5:01" }
];

const songs = [
    { id: 1, title: "Blinding Lights", artist: "The Weeknd", album: "After Hours", dur: "5:26", audioSrc: "[https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3](https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3)" },
    { id: 2, title: "Shape of You", artist: "Ed Sheeran", album: "Divide", dur: "7:05", audioSrc: "[https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3](https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3)" },
    { id: 3, title: "Dance Monkey", artist: "Tones and I", album: "The Kids Are Coming", dur: "5:44", audioSrc: "[https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3](https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3)" },
    { id: 4, title: "Rockstar", artist: "Post Malone ft. 21 Savage", album: "Beerbongs", dur: "5:02", audioSrc: "[https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3](https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3)" },
    { id: 5, title: "Someone You Loved", artist: "Lewis Capaldi", album: "Divinely Uninspired", dur: "3:02", audioSrc: "" }, 
    { id: 6, title: "Sunflower", artist: "Post Malone", album: "Spider-Man", dur: "2:38", audioSrc: "" },
    { id: 7, title: "One Dance", artist: "Drake", album: "Views", dur: "2:54", audioSrc: "" },
    { id: 8, title: "Closer", artist: "The Chainsmokers", album: "Collage", dur: "4:04", audioSrc: "" },
    { id: 9, title: "Believer", artist: "Imagine Dragons", album: "Evolve", dur: "3:24", audioSrc: "" },
    { id: 10, title: "Perfect", artist: "Ed Sheeran", album: "Divide", dur: "4:23", audioSrc: "" }
];

// --- CORE NAVIGATION & VIEWS ---
let currentMode = 'video'; 

function showView(viewName) {
    document.getElementById('video-view').style.display = 'none';
    document.getElementById('music-view').style.display = 'none';
    document.getElementById('profile-view').style.display = 'none';

    if (viewName === 'profile') {
        document.getElementById('profile-view').style.display = 'block';
        startTechCanvas(); 
    } else {
        document.getElementById(viewName + '-view').style.display = 'block';
        currentMode = viewName;
        updateBodyClass();
    }
}

function toggleMode() {
    currentMode = currentMode === 'video' ? 'music' : 'video';
    showView(currentMode);
}

function updateBodyClass() {
    if (currentMode === 'music') {
        document.body.classList.add('music-mode');
        if (isPlaying || document.getElementById('player-left-info').innerHTML !== "") {
            document.getElementById('bottom-player').style.display = 'flex';
        }
    } else {
        document.body.classList.remove('music-mode');
        document.getElementById('bottom-player').style.display = 'none';
    }
}

// --- RENDER CONTENT ---
function loadContent() {
    document.getElementById('video-grid').innerHTML = videos.map(vid => `
        <div class="vid-list" onclick="openVideo('${vid.videoSrc}')">
            <div class="thumbnail-wrapper">
                <img src="[https://picsum.photos/seed/$](https://picsum.photos/seed/$){vid.id}/400/225" alt="Thumbnail" class="thumbnail">
                <span class="vid-duration">${vid.duration}</span>
            </div>
            <div class="vid-info">
                <img src="[https://ui-avatars.com/api/?name=$](https://ui-avatars.com/api/?name=$){vid.author.replace(' ', '+')}&background=random">
                <div class="vid-text">
                    <h3>${vid.title}</h3>
                    <p>${vid.author}</p>
                    <p>${vid.views} views • ${vid.time}</p>
                </div>
            </div>
        </div>
    `).join('');

    apply3DTiltEffect();

    document.getElementById('song-list').innerHTML = songs.map((song, index) => `
        <div class="song-item" id="song-item-${index}" onclick="playSong(${index})">
            <div class="song-left">
                <div class="song-number">${index + 1}</div>
                <i class="fas fa-chart-bar play-indicator"></i>
                <img src="[https://picsum.photos/seed/song$](https://picsum.photos/seed/song$){song.id}/100/100" alt="Cover">
                <div class="song-info">
                    <h4>${song.title}</h4>
                    <p>${song.artist}</p>
                </div>
            </div>
            <div class="song-album">${song.album}</div>
            <div class="song-duration">${song.dur}</div>
        </div>
    `).join('');
}

function apply3DTiltEffect() {
    const cards = document.querySelectorAll('.vid-list');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -10; 
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.animationPlayState = 'paused';
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.animationPlayState = 'running';
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });
}

let animationId;
function startTechCanvas() {
    const canvas = document.getElementById('techCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;

    let particles = [];
    const particleCount = window.innerWidth < 768 ? 40 : 100;

    for(let i=0; i<particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 1.5,
            vy: (Math.random() - 0.5) * 1.5
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const pColor = 'rgba(255, 0, 0, 0.7)';
        const lColor = 'rgba(255, 0, 0, 0.2)';

        particles.forEach(p => {
            p.x += p.vx; p.y += p.vy;
            if(p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if(p.y < 0 || p.y > canvas.height) p.vy *= -1;
            
            ctx.fillStyle = pColor;
            ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI*2); ctx.fill();
        });

        ctx.strokeStyle = lColor;
        ctx.lineWidth = 1;
        for(let i=0; i<particles.length; i++) {
            for(let j=i+1; j<particles.length; j++) {
                let dx = particles[i].x - particles[j].x;
                let dy = particles[i].y - particles[j].y;
                if(dx*dx + dy*dy < 15000) { 
                    ctx.beginPath(); 
                    ctx.moveTo(particles[i].x, particles[i].y); 
                    ctx.lineTo(particles[j].x, particles[j].y); 
                    ctx.stroke();
                }
            }
        }
        animationId = requestAnimationFrame(draw);
    }
    
    cancelAnimationFrame(animationId); 
    draw();
}

window.addEventListener('resize', () => {
    if(document.getElementById('profile-view').style.display === 'block') startTechCanvas();
});


// --- REAL AUDIO & VIDEO LOGIC ---
let isPlaying = false, currentSongIndex = 0;
const audioPlayer = new Audio();

function openVideo(videoSrc) {
    if(isPlaying) togglePlayPause(); 
    document.getElementById('videoPlayerOverlay').style.display = "flex";
    
    document.getElementById('playerContainer').innerHTML = `
        <video width="100%" autoplay controls style="border-radius: 8px 8px 0 0; display: block; background: #000;">
            <source src="${videoSrc}" type="video/mp4">
            Your browser does not support HTML video.
        </video>
    `;
}

function closeVideo() {
    document.getElementById('videoPlayerOverlay').style.display = "none";
    document.getElementById('playerContainer').innerHTML = "";
}

function playSong(index) {
    currentSongIndex = index; const song = songs[index];
    document.getElementById('bottom-player').style.display = 'flex';
    document.getElementById('player-left-info').innerHTML = `<img src="https://picsum.photos/seed/song${song.id}/100/100"><div><h4>${song.title}</h4><p>${song.artist}</p></div>`;
    document.querySelectorAll('.song-item').forEach(el => el.classList.remove('active'));
    document.getElementById(`song-item-${index}`).classList.add('active');
    
    audioPlayer.src = song.audioSrc || "[https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3](https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3)"; 
    audioPlayer.play();
    isPlaying = true; 
    
    document.getElementById('total-time').innerText = song.dur;
    updatePlayPauseButton(); 
}

function togglePlayPause() {
    if(document.getElementById('player-left-info').innerHTML === "") return playSong(0);
    
    if (isPlaying) {
        audioPlayer.pause();
    } else {
        audioPlayer.play();
    }
    
    isPlaying = !isPlaying; 
    updatePlayPauseButton();
}

function updatePlayPauseButton() {
    const btn = document.getElementById('main-play-btn');
    btn.innerHTML = isPlaying ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
    isPlaying ? btn.classList.add('playing') : btn.classList.remove('playing');
}

function nextSong() { playSong((currentSongIndex + 1) % songs.length); }
function prevSong() { playSong((currentSongIndex - 1 + songs.length) % songs.length); }

audioPlayer.addEventListener('timeupdate', () => {
    if (audioPlayer.duration) {
        let currSecs = Math.floor(audioPlayer.currentTime);
        document.getElementById('curr-time').innerText = `${Math.floor(currSecs/60)}:${(currSecs%60).toString().padStart(2, '0')}`;
        document.getElementById('progress-fill').style.width = `${(audioPlayer.currentTime / audioPlayer.duration) * 100}%`;
    }
});

audioPlayer.addEventListener('ended', nextSong);

document.getElementById('music-progress-bar').addEventListener('click', (e) => {
    const rect = e.target.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = clickX / width;
    audioPlayer.currentTime = percentage * audioPlayer.duration;
});

// Initialize App
loadContent();