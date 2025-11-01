const gridContainer = document.querySelector('.grid-container');

function initializeApp() {
  fetchData().then(data => {
    renderData(data);
    activeState();
    filterActive();
    filterInActive(); 
    showAll();
  });
}

function fetchData() {
  return fetch('./data.json').then(res => res.json());
}

function createDataHTML(card) {
  return ` <div class="card" data-active="${card.isActive}">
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
           <input type="checkbox" ${card.isActive ? 'checked' : ''} />
           <span class="slider round"></span>
         </label>
       </div>
     </div>`;
}

function renderData(data) {
  const cardsHTML = data.map(card => createDataHTML(card)).join('');
  gridContainer.insertAdjacentHTML('beforeend', cardsHTML);
}

function activeState() {
  const inputs = document.querySelectorAll('.switch input[type="checkbox"]');
  inputs.forEach(input => {
    input.addEventListener('change', function () {
      const card = this.closest('.card');
      card.dataset.active = this.checked;
      input.toggleAttribute('checked')
    });
  });
}



// ! must be Generalized

function filterActive () {
  const allCards = document.querySelectorAll('.card')
  const activeBtn = document.getElementById('active')
  activeBtn.addEventListener('click',function() {
   allCards.forEach(card=> {
    if(card.dataset.active ==='true') {
      card.style.display = 'flex'
    } else {
      card.style.display='none'
    }
   })
  })
}

function filterInActive() {
  const allCards = document.querySelectorAll('.card');
  const inActiveBtn = document.getElementById('inActive');
  inActiveBtn.addEventListener('click', function () {
    allCards.forEach(card => {
      if (card.dataset.active === 'false') {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

function showAll () {
  const allCards = document.querySelectorAll('.card');
  const all = document.getElementById('all');
  all.addEventListener('click',function() {
    allCards.forEach(card=> {
      card.style.display='flex';
    })
  })
}

initializeApp();

// ? HTML
// <div class="card" data-active="${card.isActive}">
//     <div class="card-top">
//       <img class="card-img" src="${card.logo}" alt="${card.name}" />
//       <div class="card-info">
//         <h2 class="card-title">${card.name}</h2>
//         <p class="card-desc">${card.description}</p>
//       </div>
//     </div>
//     <div class="card-bottom">
//       <button id="removeBtn">Remove</button>
//       <label class="switch">
//         <input type="checkbox" ${card.isActive ? 'checked' : ''} />
//         <span class="slider round"></span>
//       </label>
//     </div>
//   </div>
