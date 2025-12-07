const slidesEl = document.getElementById('slides');
const dotsContainer = document.getElementById('dots');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');


let current = 0;
const total = slidesEl.children.length;
let interval = null;
const AUTOPLAY = 3000;


function goTo(index){
if(index < 0) index = total - 1;
if(index >= total) index = 0;
current = index;
slidesEl.style.transform = `translateX(-${100 * current}%)`;
updateDots();
}


function next(){ goTo(current + 1); }
function prev(){ goTo(current - 1); }


function createDots(){
for(let i=0; i<total; i++){
const d = document.createElement('div');
d.className = 'dot';
d.dataset.index = i;
d.onclick = () => { goTo(i); restartAutoplay(); };
dotsContainer.appendChild(d);
}
updateDots();
}


function updateDots(){
document.querySelectorAll('.dot').forEach((d,i)=>{
d.classList.toggle('active', i===current);
});
}


function autoplay(){
    stopAutoplay(); // evita intervalos duplicados
    interval = setInterval(next, AUTOPLAY);
}
function stopAutoplay(){ clearInterval(interval); }
function restartAutoplay(){ stopAutoplay(); autoplay(); }


prevBtn.onclick = () => { prev(); restartAutoplay(); };
nextBtn.onclick = () => { next(); restartAutoplay(); };


const carousel = document.getElementById('carousel');
carousel.addEventListener('mouseenter', stopAutoplay);
carousel.addEventListener('mouseleave', restartAutoplay);




createDots();
goTo(0);
autoplay();











/*-----------------------------------------------*/
/*                 Submenús                      */
/*-----------------------------------------------*/
// Obtener todos los botones que abren submenús
const toggles = document.querySelectorAll('.segundoSubMenu-toggle');

toggles.forEach(toggle => {
toggle.addEventListener('click', function (e) {
    e.preventDefault(); // Prevenir navegación

    const submenu = toggle.nextElementSibling;

    // Cerrar otros submenús
    document.querySelectorAll('.segundoSubMenu').forEach(menu => {
        if (menu !== submenu) {
            menu.classList.remove('show-segundoSubMenu');
        }
    });

        // Alternar visibilidad del submenú actual
        submenu.classList.toggle('show-segundoSubMenu');
    });
});

// Cierra los submenús si se hace clic fuera del <nav>
document.addEventListener('click', function (e) {
    if (!e.target.closest('nav')) {
        document.querySelectorAll('.segundoSubMenu').forEach(menu => {
            menu.classList.remove('show-segundoSubMenu');
        });
    }
});

















// script.js - comportamiento: toggles y accesibilidad básica
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const searchBtn = document.getElementById('searchBtn');
  const searchForm = document.getElementById('searchForm');
  const dropdownToggles = document.querySelectorAll('.has-dropdown > .dropdown-toggle');
  const profileBtn = document.getElementById('profileBtn');

  // Toggle menú móvil
  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('nav-open');
  });

  // Toggle búsqueda
  searchBtn.addEventListener('click', (e) => {
    const shown = searchForm.classList.toggle('show-search');
    searchForm.setAttribute('aria-hidden', String(!shown));
    // focus al input si se muestra
    if (shown) searchForm.querySelector('input').focus();
  });

  // Dropdowns (Servicios, perfil)
  dropdownToggles.forEach(btn => {
    const wrapper = btn.parentElement;
    const drop = wrapper.querySelector('.dropdown');
    btn.addEventListener('click', (e) => {
      const open = wrapper.classList.toggle('show-dropdown');
      btn.setAttribute('aria-expanded', String(open));
      // cerrar otros dropdowns
      document.querySelectorAll('.has-dropdown').forEach(h => {
        if (h !== wrapper) {
          h.classList.remove('show-dropdown');
          const t = h.querySelector('.dropdown-toggle');
          if (t) t.setAttribute('aria-expanded', 'false');
        }
      });
    });
  });

  // Profile (si hay)
  if (profileBtn) {
    const profileWrap = profileBtn.parentElement;
    profileBtn.addEventListener('click', () => {
      const open = profileWrap.classList.toggle('show-dropdown');
      profileBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Cerrar dropdowns al click fuera
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.has-dropdown')) {
      document.querySelectorAll('.has-dropdown').forEach(h => {
        h.classList.remove('show-dropdown');
        const t = h.querySelector('.dropdown-toggle, .profile-btn');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // Cerrar con ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      nav.classList.remove('nav-open');
      burger.setAttribute('aria-expanded','false');
      document.querySelectorAll('.has-dropdown').forEach(h => {
        h.classList.remove('show-dropdown');
      });
      searchForm.classList.remove('show-search');
      searchForm.setAttribute('aria-hidden','true');
    }
  });
});