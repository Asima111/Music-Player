  const songs = [
            { title: 'Morning Breeze', artist: ' ', src: 'audio/cat1-song1.mp3', img: 'images/download 3.jpeg', cat: 'punjabi' },
            { title: 'Sunrise Drive', artist: ' ', src: 'audio/cat1-song2.mp3', img: 'images/download 4 (1).jpeg ', cat: 'punjabi' },
            { title: 'A Quiet Walk', artist: ' ', src: 'audio/cat1-song3.mp3', img: 'images/download 4 (3).jpeg ', cat: 'punjabi' },
            { title: 'Mellow Night', artist: '', src: 'audio/cat1-song4.mp3', img: 'images/images (9).jpeg ', cat: 'punjabi' },
            { title: 'Soft Rain', artist: ' ', src: 'audio/cat1-song5.mp3', img: 'images/images (8).jpeg ', cat: 'punjabi' },
            { title: 'Pop Spark', artist: ' ', src: 'audio/cat2-song1.mp3', img: 'images/images (7).jpeg ', cat: 'Pop' },
            { title: 'Dance Beat', artist: ' ', src: 'audio/cat2-song2.mp3', img: 'images/images (6).jpeg ', cat: 'Pop' },
            { title: 'Light Mood', artist: ' ', src: 'audio/cat2-song3.mp3', img: 'images/images (5).jpeg ', cat: 'Pop' },
            { title: 'Groove Time', artist: ' ', src: 'audio/cat2-song4.mp3', img: 'images/images (4).jpeg ', cat: 'Pop' },
            { title: 'City Night', artist: ' ', src: 'audio/cat2-song5.mp3', img: 'images/images (3).jpeg ', cat: 'Pop' },
            { title: 'Rock Blast', artist: ' ', src: 'audio/cat3-song1.mp3', img: 'images/images (2).jpeg ', cat: 'Rock' },
            { title: 'Guitar Hero', artist: ' ', src: 'audio/cat3-song2.mp3', img: 'images/images (1).jpeg ', cat: 'Rock' },
            { title: 'Thunder', artist: ' ', src: 'audio/cat3-song3.mp3', img: 'images/download2.jpg ', cat: 'Rock' },
            { title: 'Loud Crowd', artist: ' ', src: 'audio/cat3-song4.mp3', img: 'images/download1.jpg ', cat: 'Rock' },
            { title: 'Power Jam', artist: ' ', src: 'audio/cat3-song5.mp3', img: 'images/download 14.jpeg ', cat: 'Rock' },
            { title: 'Smooth Sax', artist: ' ', src: 'audio/cat4-song1.mp3', img: 'images/download 13.jpeg ', cat: 'Jazz' },
            { title: 'Blue Mood', artist: ' ', src: 'audio/cat4-song2.mp3', img: 'images/download 12.jpeg ', cat: 'Jazz' },
            { title: 'Midnight Jazz', artist: ' ', src: 'audio/cat4-song3.mp3', img: 'images/download 11.jpeg ', cat: 'Jazz' },
            { title: 'Swing Time', artist: ' ', src: 'audio/cat4-song4.mp3', img: 'images/download 10.jpeg ', cat: 'Jazz' },
            { title: 'Cafe Vibe', artist: ' ', src: 'audio/cat4-song5.mp3', img: 'images/download 9.jpeg', cat: 'Jazz' },
            { title: 'Piano Peace', artist: ' ', src: 'audio/cat5-song1.mp3', img: 'images/download 8.jpeg', cat: 'Classical' },
            { title: 'Symphony', artist: ' ', src: 'audio/cat5-song2.mp3', img: 'images/download 7.jpeg', cat: 'Classical' },
            { title: 'Violin Soul', artist: ' ', src: 'audio/cat5-song3.mp3', img: 'images/download 6.jpeg', cat: 'Classical' },
            { title: 'Opera Night', artist: ' ', src: 'audio/cat5-song4.mp3', img: 'images/download 5.jpeg', cat: 'Classical' },
            { title: 'Calm Waves', artist: ' ', src: 'audio/cat5-song5.mp3', img: 'images/download 4.jpeg', cat: 'Classical' }
        ];

        const categories = ['All', ...new Set(songs.map(s => s.cat))];
        const categorySelect = document.getElementById('categorySelect');
        const searchInput = document.getElementById('search');
        const searchBtn = document.getElementById('searchBtn');
        const songList = document.getElementById('songList');
        const cover = document.getElementById('cover');
        const nowNode = document.getElementById('now');
        const artistNode = document.getElementById('artist');

        const audio = document.getElementById('audio');
        const playBtn = document.getElementById('play');
        const prevBtn = document.getElementById('prev');
        const nextBtn = document.getElementById('next');
        const seek = document.getElementById('seek');
        const timeNode = document.getElementById('time');
        const volume = document.getElementById('volume');
        const loopBtn = document.getElementById('loop');

        let filtered = [...songs];
        let activeCat = 'All';
        let currentIndex = 0;

        function renderCategories() {
            categorySelect.innerHTML = categories.map(c => `<option value="${c}">${c}</option>`).join('');
        }

        function renderSongs() {
            songList.innerHTML = '';
            filtered.forEach((s, idx) => {
                const div = document.createElement('div');
                div.className = 'song-item';
                div.innerHTML = `<img src="${s.img}"><div class="song-meta"><h4>${s.title}</h4><p>${s.artist}</p></div>`;
                div.onclick = () => playIndex(idx);
                songList.appendChild(div);
            });
        }

        function applyFilter() {
            const q = searchInput.value.toLowerCase();
            filtered = songs.filter(s => {
                const matchCat = activeCat === 'All' || s.cat === activeCat;
                const matchQ = !q || s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q);
                return matchCat && matchQ;
            });
            renderSongs();
        }

        function playIndex(idx) {
            currentIndex = idx;
            const s = filtered[currentIndex];
            audio.src = s.src;
            cover.src = s.img;
            nowNode.textContent = s.title;
            artistNode.textContent = s.artist;
            audio.play().catch(() => console.log('Provide real mp3'));
            playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        }

        playBtn.onclick = () => {
            if (audio.paused) {
                audio.play();
                playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            } else {
                audio.pause();
                playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            }
        };

        prevBtn.onclick = () => {
            if (filtered.length) {
                currentIndex = (currentIndex - 1 + filtered.length) % filtered.length;
                playIndex(currentIndex);
            }
        };

        nextBtn.onclick = () => {
            if (filtered.length) {
                currentIndex = (currentIndex + 1) % filtered.length;
                playIndex(currentIndex);
            }
        };

        audio.ontimeupdate = () => {
            if (audio.duration) {
                seek.value = (audio.currentTime / audio.duration) * 100;
                timeNode.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
            }
        };

        seek.oninput = () => {
            if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
        };

        volume.oninput = () => { audio.volume = volume.value; };

        loopBtn.onclick = () => {
            audio.loop = !audio.loop;
            loopBtn.style.opacity = audio.loop ? '1' : '0.6';
        };

        function formatTime(sec) {
            sec = Math.floor(sec || 0);
            const m = Math.floor(sec / 60), s = sec % 60;
            return `${m}:${s < 10 ? '0' + s : s}`;
        }

        categorySelect.onchange = (e) => {
            activeCat = e.target.value;
            applyFilter();
        };

        searchInput.oninput = applyFilter;

  
        searchInput.addEventListener('keydown', e => {
            if (e.key === 'Enter') {
                e.preventDefault();
                applyFilter();
                if (filtered.length > 0) playIndex(0);
            }
        });

  
        searchBtn.addEventListener('click', () => {
            applyFilter();
            if (filtered.length > 0) playIndex(0);
        });

        renderCategories();
        applyFilter();
