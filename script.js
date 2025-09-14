document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    preloader.classList.add('fade-out');
    document.body.classList.add('loaded');
  });

  const links = document.querySelectorAll('a[data-page]');
  const pages = document.querySelectorAll(".page");
  function animateCards(page) {
    const cards = page.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
      card.style.animationDelay = `${index * 100}ms`;
    });
  }
  function handleLinkClick(event) {
    const link = event.currentTarget;
    const targetId = link.getAttribute("data-page");
    const targetPage = document.getElementById(targetId);
    if (targetPage) {
      pages.forEach(p => p.classList.remove("active"));
      targetPage.classList.add("active");
      links.forEach(l => l.classList.remove("active-link"));
      document.querySelectorAll(`a[data-page="${targetId}"]`).forEach(l => l.classList.add('active-link'));
      animateCards(targetPage);
    }
  }
  links.forEach(link => {
    link.addEventListener("click", handleLinkClick);
  });
  const initialPage = document.querySelector('.page.active');
  if (initialPage) {
    animateCards(initialPage);
  }

  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase();
    const activePage = document.querySelector('.page.active');
    if (activePage && activePage.id !== 'home') {
      const products = activePage.querySelectorAll('.product-card');
      const noResultsMessage = activePage.querySelector('.no-results-message');
      let foundProducts = 0;
      products.forEach(product => {
        const title = product.querySelector('h3').textContent.toLowerCase();
        if (title.includes(searchTerm)) {
          product.style.display = 'flex';
          foundProducts++;
        } else {
          product.style.display = 'none';
        }
      });
      if (noResultsMessage) {
        noResultsMessage.style.display = foundProducts === 0 ? 'block' : 'none';
      }
    }
  });

  const modal = document.getElementById("myModal");
  const modalImg = document.getElementById("modalImage");
  window.openModal = function(src) {
    modal.style.display = "block";
    modalImg.src = src;
  }
  window.closeModal = function() {
    modal.style.display = "none";
  }
  window.onclick = function(event) {
    if (event.target == modal) {
      closeModal();
    }
  }
});