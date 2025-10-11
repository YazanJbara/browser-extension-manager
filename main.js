const gridContainer = document.querySelector('.grid-container');

const themeSwitcher =document.querySelector(".dark-light")

themeSwitcher.addEventListener('click', function () {
  if (themeSwitcher.src.includes('icon-sun.svg')) {
    themeSwitcher.src = 'assets/images/icon-moon.svg';
  } else {
    themeSwitcher.src = 'assets/images/icon-sun.svg';
  }
});
 

fetch('./data.json')
  .then(res => res.json())
  .then(data => {
    // build one big string of all cards
    
    const cardsHTML = data
      .map(
        card => `
       <div class="card" data-active="${card.isActive}">
          <div class="card-top">
            <img class="card-img" src="${card.logo}" alt="${card.name}" />
            <div class="card-info">
              <h2 class="card-title">${card.name}</h2>
              <p class="card-desc">${card.description}</p>
            </div>
          </div>
          <div class="card-bottom">
            <button id="removeBtn">Remove</button>
            <label class="switch">
              <input type="checkbox" ${card.isActive===true ? "checked" : ""} />
              <span class="slider round"></span>
            </label>
          </div>
        </div>
    `
      )
      .join('');

    gridContainer.insertAdjacentHTML('beforeend', cardsHTML);

    
  });
