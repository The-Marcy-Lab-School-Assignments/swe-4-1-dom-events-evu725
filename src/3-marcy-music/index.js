const playlists = [
  {
    title: 'Chill Vibes',
    image: './img/playlist-chill.jpg',
    description: 'A playlist for chill vibes',
  },
  {
    title: 'Focus',
    image: './img/playlist-focus.jpg',
    description: 'A playlist for focus',
  },
  {
    title: 'Late Night',
    image: './img/playlist-late-night.jpg',
    description: 'A playlist for late night',
  },
  {
    title: 'Love Songs',
    image: './img/playlist-love.jpg',
    description: 'A playlist for love songs',
  },
  {
    title: 'Oldies',
    image: './img/playlist-oldies.jpg',
    description: 'A playlist for oldies',
  },
  {
    title: 'Sad',
    image: './img/playlist-sad.jpg',
    description: 'A playlist for sad songs',
  },
];

// Add your code here...

// get the parent element
const allPlaylists = document.querySelector('#playlists-grid');

// for each playlist, create -> modify -> append
playlists.forEach((playlist) => {
  const li = document.createElement('li');
  const img = document.createElement('img');
  const p = document.createElement('p');

  // add class
  li.className = 'playlist-card';

  // modify
  img.src = playlist.image;
  img.alt = playlist.title;
  p.textContent = playlist.title;

  // append the content to the li and li to the allPlaylists
  li.append(img, p);
  allPlaylists.append(li);

  // add event listener to playlist card
  const nowPlayingTitle = document.getElementById('now-playing-title');

  allPlaylists.addEventListener('click', (event) => {
    // find the li closest to the element that was clicked
    const clickedCard = event.target.closest('.playlist-card');
    if (!clickedCard) return;

  })
});
