const pages = {
  home: ['Your seller desk', 'Manage Amazon, Flipkart and Shopify in one place.', 'Choose a section from the menu to begin.'],
  products: ['Products', 'Your product list.', 'Not built yet.'],
  inventory: ['Inventory', 'Stock levels and low-stock alerts.', 'Not built yet.'],
  messages: ['Messages', 'Customer messages from all marketplaces.', 'Not built yet.'],
  marketplaces: ['Marketplaces', 'Simulated marketplace connections.', 'Not built yet.']
};

function showPage() {
  const id = pages[location.hash.slice(1)] ? location.hash.slice(1) : 'home';
  const [title, text, content] = pages[id];

  document.getElementById('title').textContent = title;
  document.getElementById('text').textContent = text;
  document.getElementById('content').textContent = content;
  document.title = title + ' | Sync Seller';

  document.querySelectorAll('nav a').forEach(link => {
    link.classList.toggle('active', link.hash === '#' + id);
  });
}

window.addEventListener('hashchange', showPage);
showPage();