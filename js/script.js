const main = document.querySelector('.main');
const box = document.querySelector('.box');
const btn3 =document.querySelector('.btn3');
const btn2 = document.querySelector('.btn2');
const search = document.querySelector('.search');


let data = [];

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization:
      'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkYjQ3MGNhNzVlODg3ODdiZjYwYzBlOTA5MjY2ZTMxNiIsIm5iZiI6MTY5OTM0MDMyOS40OTYsInN1YiI6IjY1NDllMDI5NDFhNTYxMzM2Yjc5MzdjNyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.YT3YIdmPGfuWVEsrsxUwYFNMXxrM9asEna7BIwndMVw',
  },
};
fetch('https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc', options)
  .then(res => res.json())
  .then(res => {
    data = res.results;    
    renderFilms(data);
  })
  .catch(err => console.error(err));


function renderFilms(data) {
  box.innerHTML = '';        

  data.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500${item.backdrop_path}" />
      <div class="info">
        <h2>${item.original_title}</h2>
        <h5>Popularity: ${item.popularity}</h5>
        <h4>Date: ${item.release_date}</h4>
      </div>
    `;

    box.appendChild(card);
  });

  main.appendChild(box);
}


btn3.addEventListener('click', () => {
  const sortedByDate = [...data].sort((a, b) => {
    if (!a.release_date) return 1;
    if (!b.release_date) return -1;
    return new Date(a.release_date) - new Date(b.release_date);
  });

  renderFilms(sortedByDate);
});

search.addEventListener('input', () => {
    const value = search.value.toLowerCase();
    const searchFilms = data.filter(item =>
        item.original_title.toLowerCase().includes(value)
    );
    renderFilms(searchFilms);
});




btn2.addEventListener('click', () => {
  const sortedMovies = [...data].sort((a, b) => {
    return b.popularity - a.popularity; 
  });

  renderFilms(sortedMovies);
});
