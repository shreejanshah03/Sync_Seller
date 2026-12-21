
const pageContent = document.getElementById("pageContent");
const breadcrumb = document.getElementById("breadcrumb");

let currentPage = "dashboard";

let products = [
  { id: "PRD001", name: "Wireless Headphones", category: "Electronics", price: 2999, stock: 45 },
  { id: "PRD002", name: "Smart Fitness Watch", category: "Electronics", price: 4999, stock: 8 },
  { id: "PRD003", name: "Cotton T-Shirt", category: "Fashion", price: 799, stock: 120 },
  { id: "PRD004", name: "Water Bottle", category: "Accessories", price: 599, stock: 5 }
];

let orders = [
  { id: "ORD001", customer: "Rahul Sharma", product: "Wireless Headphones", platform: "Amazon", amount: 2999, status: "Delivered" },
  { id: "ORD002", customer: "Priya Patel", product: "Smart Fitness Watch", platform: "Flipkart", amount: 4999, status: "Processing" },
  { id: "ORD003", customer: "Amit Kumar", product: "Cotton T-Shirt", platform: "Shopify", amount: 799, status: "Pending" },
  { id: "ORD004", customer: "Sneha Reddy", product: "Water Bottle", platform: "Amazon", amount: 599, status: "Shipped" }
];

let messages = [
  { name: "Rahul Sharma", platform: "Amazon", text: "When will my order arrive?", unread: true },
  { name: "Priya Patel", platform: "Flipkart", text: "Can I change my delivery address?", unread: true },
  { name: "Amit Kumar", platform: "Shopify", text: "Thank you for the quick delivery!", unread: false }
];

let platforms = [
  { name: "Amazon", letter: "A", connected: true },
  { name: "Flipkart", letter: "F", connected: true },
  { name: "Shopify", letter: "S", connected: false }
];

function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}

function heading(title, subtitle, button = "") {
  return `
    <div class="page-heading">
      <div>
        <h1>${title}</h1>
        <p>${subtitle}</p>
      </div>
      ${button}
    </div>
  `;
}

function stat(label, value, icon, note) {
  return `
    <div class="card stat-card">
      <div>
        <p>${label}</p>
        <h2>${value}</h2>
        <small>${note}</small>
      </div>
      <div class="stat-icon"><i data-lucide="${icon}"></i></div>
    </div>
  `;
}

function statusBadge(status) {
  const classes = {
    Delivered: "success",
    Processing: "info",
    Pending: "warning",
    Shipped: "success",
    Cancelled: "danger"
  };

  return `<span class="status ${classes[status] || "info"}">${status}</span>`;
}

// DASHBOARD

function renderDashboard() {
  return `
    ${heading(
      "Dashboard",
      "Welcome back! Here's what's happening with your store today."
    )}

    <div class="stats-grid">
      ${stat("Total Products", products.length, "package", "Your product catalogue")}
      ${stat("Total Orders", orders.length, "shopping-cart", "Across all platforms")}
      ${stat("Total Inventory", products.reduce((sum, p) => sum + p.stock, 0), "boxes", "Available units")}
      ${stat("Unread Messages", messages.filter(m => m.unread).length, "message-square", "Customer enquiries")}
    </div>

    <div class="content-grid">
      <div class="card">
        <div class="card-title">
          <h3>Recent Orders</h3>
          <a href="#orders">View all</a>
        </div>
        ${orderTable(orders.slice(0, 4))}
      </div>

      <div class="card">
        <div class="card-title">
          <h3>Platform Connections</h3>
          <a href="#platforms">Manage</a>
        </div>
        <div class="platform-list">
          ${platforms.map(p => `
            <div class="platform-item">
              <div class="platform-logo">${p.letter}</div>
              <div class="platform-info">
                <strong>${p.name}</strong>
                <small>${p.connected ? "Connected" : "Not connected"}</small>
              </div>
              ${statusBadge(p.connected ? "Delivered" : "Pending")}
            </div>
          `).join("")}
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">
        <h3>Low Stock Products</h3>
        <a href="#inventory">View inventory</a>
      </div>
      ${productTable(products.filter(p => p.stock <= 10))}
    </div>
  `;
}

// PRODUCTS

function productTable(list) {
  if (!list.length) {
    return `<div class="empty-state">No products found.</div>`;
  }

  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>PRODUCT ID</th>
            <th>PRODUCT NAME</th>
            <th>CATEGORY</th>
            <th>PRICE</th>
            <th>STOCK</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(p => `
            <tr>
              <td>${p.id}</td>
              <td><strong>${p.name}</strong></td>
              <td>${p.category}</td>
              <td>${money(p.price)}</td>
              <td><strong>${p.stock} units</strong></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderProducts() {
  return `
    ${heading(
      "Products",
      "Manage your product catalogue from one place.",
      `<button class="primary-btn" onclick="addProduct()"><i data-lucide="plus"></i> Add Product</button>`
    )}

    <div class="card">
      <div class="toolbar">
        <input class="search-input" id="productSearch" placeholder="Search products..." oninput="filterProducts()">
      </div>
      <div id="productTable">${productTable(products)}</div>
    </div>
  `;
}

function filterProducts() {
  const query = document.getElementById("productSearch").value.toLowerCase();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query) ||
    p.id.toLowerCase().includes(query)
  );

  document.getElementById("productTable").innerHTML = productTable(filtered);
}

function addProduct() {
  const name = prompt("Enter product name:");
  if (!name || !name.trim()) return;

  const price = Number(prompt("Enter product price:"));
  if (!Number.isFinite(price) || price <= 0) {
    showToast("Please enter a valid price.");
    return;
  }

  const stock = Number(prompt("Enter available stock:"));
  if (!Number.isInteger(stock) || stock < 0) {
    showToast("Please enter a valid stock quantity.");
    return;
  }

  products.push({
    id: "PRD" + String(Date.now()).slice(-5),
    name: name.trim(),
    category: "General",
    price,
    stock
  });

  render();
  showToast("Product added successfully!");
}

// INVENTORY

function renderInventory() {
  const total = products.reduce((sum, p) => sum + p.stock, 0);
  const low = products.filter(p => p.stock <= 10);

  return `
    ${heading("Inventory", "Track stock levels and identify low-stock products.")}

    <div class="stats-grid">
      ${stat("Total Units", total, "boxes", "Across all products")}
      ${stat("Low Stock Items", low.length, "alert-triangle", "Needs attention")}
      ${stat("Out of Stock", products.filter(p => p.stock === 0).length, "package-x", "Unavailable products")}
      ${stat("Product Types", products.length, "package", "In catalogue")}
    </div>

    <div class="card">
      <div class="card-title">
        <h3>Inventory Overview</h3>
        <button class="secondary-btn" onclick="showToast('Inventory refreshed!')">
          <i data-lucide="refresh-cw"></i> Refresh
        </button>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>PRODUCT</th>
              <th>CATEGORY</th>
              <th>AVAILABLE STOCK</th>
              <th>STOCK STATUS</th>
            </tr>
          </thead>
          <tbody>
            ${products.map(p => `
              <tr>
                <td><strong>${p.name}</strong></td>
                <td>${p.category}</td>
                <td>${p.stock} units</td>
                <td>
                  ${p.stock === 0
                    ? '<span class="status danger">Out of Stock</span>'
                    : p.stock <= 10
                      ? '<span class="status warning">Low Stock</span>'
                      : '<span class="status success">In Stock</span>'}
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ORDERS

function orderTable(list) {
  if (!list.length) {
    return `<div class="empty-state">No orders available.</div>`;
  }

  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ORDER ID</th>
            <th>CUSTOMER</th>
            <th>PRODUCT</th>
            <th>PLATFORM</th>
            <th>AMOUNT</th>
            <th>STATUS</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(o => `
            <tr>
              <td>${o.id}</td>
              <td>${o.customer}</td>
              <td>${o.product}</td>
              <td>${o.platform}</td>
              <td>${money(o.amount)}</td>
              <td>${statusBadge(o.status)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderOrders() {
  return `
    ${heading("Orders", "View and manage customer orders across marketplaces.")}

    <div class="stats-grid">
      ${stat("Total Orders", orders.length, "shopping-cart", "All marketplace orders")}
      ${stat("Pending", orders.filter(o => o.status === "Pending").length, "clock", "Awaiting processing")}
      ${stat("Processing", orders.filter(o => o.status === "Processing").length, "package", "Being prepared")}
      ${stat("Delivered", orders.filter(o => o.status === "Delivered").length, "check-circle", "Successfully delivered")}
    </div>

    <div class="card">
      <div class="card-title">
        <h3>All Orders</h3>
        <button class="secondary-btn" onclick="showToast('Orders refreshed!')">
          <i data-lucide="refresh-cw"></i> Refresh
        </button>
      </div>
      ${orderTable(orders)}
    </div>
  `;
}

// INBOX

let selectedMessage = 0;

function renderInbox() {
  return `
    ${heading("Inbox", "Manage customer conversations from different platforms.")}

    <div class="card inbox-layout">
      <div class="message-list">
        ${messages.map((m, i) => `
          <button class="message-person ${selectedMessage === i ? "selected" : ""}"
            onclick="selectMessage(${i})">
            <div class="avatar">${m.name.charAt(0)}</div>
            <div>
              <strong>${m.name}</strong>
              <small>${m.platform} · ${m.text}</small>
            </div>
          </button>
        `).join("")}
      </div>

      <div class="message-view" id="messageView">
        ${messageConversation()}
      </div>
    </div>
  `;
}

function messageConversation() {
  const m = messages[selectedMessage];

  if (!m) return `<div class="empty-state">Select a conversation.</div>`;

  return `
    <div>
      <strong>${m.name}</strong>
      <p style="color:#7d8796;font-size:11px;margin-top:5px">${m.platform} customer</p>
    </div>

    <div class="chat-bubble">${m.text}</div>
    <div class="chat-bubble mine">Hello ${m.name.split(" ")[0]}, thank you for contacting our store. How can we help you?</div>

    <form class="reply-form" onsubmit="sendReply(event)">
      <input id="replyInput" placeholder="Type your reply..." required>
      <button class="primary-btn" type="submit">
        <i data-lucide="send"></i> Send
      </button>
    </form>
  `;
}

function selectMessage(index) {
  selectedMessage = index;
  messages[index].unread = false;
  render();
}

function sendReply(event) {
  event.preventDefault();
  const input = document.getElementById("replyInput");

  if (!input.value.trim()) return;

  const bubble = document.createElement("div");
  bubble.className = "chat-bubble mine";
  bubble.textContent = input.value.trim();

  const form = document.querySelector(".reply-form");
  form.before(bubble);
  input.value = "";

  showToast("Reply added to demo conversation.");
}

// PLATFORMS / SYNC STATUS

function renderPlatforms() {
  return `
    ${heading("Platform / Sync Status", "Manage marketplace connections and product synchronization.")}

    <div class="stats-grid">
      ${stat("Total Platforms", platforms.length, "globe", "Available integrations")}
      ${stat("Connected", platforms.filter(p => p.connected).length, "check-circle", "Active connections")}
      ${stat("Disconnected", platforms.filter(p => !p.connected).length, "unlink", "Awaiting connection")}
      ${stat("Sync Status", "Demo", "refresh-cw", "Simulated workspace")}
    </div>

    <div class="card">
      <div class="card-title">
        <h3>Marketplace Connections</h3>
        <button class="secondary-btn" onclick="showToast('Connection status refreshed!')">
          <i data-lucide="refresh-cw"></i> Refresh
        </button>
      </div>

      <div class="platform-list">
        ${platforms.map((p, i) => `
          <div class="platform-item">
            <div class="platform-logo">${p.letter}</div>
            <div class="platform-info">
              <strong>${p.name}</strong>
              <small>${p.connected ? "Connected to seller workspace" : "Not connected"}</small>
            </div>
            ${p.connected
              ? '<span class="status success">Connected</span>'
              : '<span class="status warning">Disconnected</span>'}
            <button onclick="togglePlatform(${i})">
              ${p.connected ? "Disconnect" : "Connect"}
            </button>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="card" style="margin-top:18px">
      <div class="card-title">
        <h3>Product Synchronization</h3>
        <span class="status info">Demo Mode</span>
      </div>
      <p style="color:#7d8796;font-size:12px;line-height:1.8">
        Synchronization is represented as a frontend prototype.
        Connect your approved marketplace accounts to enable real integrations.
      </p>
      <button class="primary-btn" style="margin-top:16px" onclick="syncProducts()">
        <i data-lucide="refresh-cw"></i> Sync Products
      </button>
    </div>
  `;
}

function togglePlatform(index) {
  platforms[index].connected = !platforms[index].connected;
  render();
  showToast(platforms[index].name + " connection status updated.");
}

function syncProducts() {
  showToast("Demo sync completed. No marketplace API was called.");
}

// NAVIGATION

function render() {
  const page = location.hash.replace("#", "") || "dashboard";

  const pages = {
    dashboard: renderDashboard,
    products: renderProducts,
    inventory: renderInventory,
    orders: renderOrders,
    inbox: renderInbox,
    platforms: renderPlatforms
  };

  currentPage = pages[page] ? page : "dashboard";

  pageContent.innerHTML = pages[currentPage]();

  const titles = {
    dashboard: "Dashboard",
    products: "Products",
    inventory: "Inventory",
    orders: "Orders",
    inbox: "Inbox",
    platforms: "Platform / Sync Status"
  };

  breadcrumb.textContent = titles[currentPage];

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === currentPage);
  });

  document.getElementById("messageBadge").textContent =
    messages.filter(m => m.unread).length;

  if (window.lucide) {
    lucide.createIcons();
  }

  document.getElementById("sidebar").classList.remove("open");
}

window.addEventListener("hashchange", render);

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

render();
