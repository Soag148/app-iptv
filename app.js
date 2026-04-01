let video = document.getElementById('video');

let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

function loadM3U() {
let url = document.getElementById('url').value;

```
fetch(url)
.then(res => res.text())
.then(data => parseM3U(data));
```

}

function parseM3U(data) {
let lines = data.split('\n');
let channels = [];

```
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('#EXTINF')) {
        let name = lines[i].split(',')[1];
        let link = lines[i + 1];
        channels.push({ name, link });
    }
}

render(channels);
```

}

function render(channels) {
let grid = document.getElementById('grid');
grid.innerHTML = '';

```
channels.forEach(ch => {
    let div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = ch.name;

    div.onclick = () => {
        play(ch.link);
        saveLast(ch);
    };

    div.ondblclick = () => addFavorite(ch);

    grid.appendChild(div);
});

renderFavorites();
```

}

function play(url) {
if (Hls.isSupported()) {
let hls = new Hls();
hls.loadSource(url);
hls.attachMedia(video);
} else {
video.src = url;
}
}

function addFavorite(ch) {
if (!favorites.find(f => f.link === ch.link)) {
favorites.push(ch);
localStorage.setItem('favorites', JSON.stringify(favorites));
renderFavorites();
}
}

function renderFavorites() {
let favDiv = document.getElementById('favorites');
favDiv.innerHTML = '';

```
favorites.forEach(f => {
    let div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = '⭐ ' + f.name;

    div.onclick = () => play(f.link);

    favDiv.appendChild(div);
});
```

}

function saveLast(ch) {
localStorage.setItem('last', JSON.stringify(ch));
}

window.onload = () => {
let last = JSON.parse(localStorage.getItem('last'));
if (last) {
play(last.link);
}

```
renderFavorites();
```

};
