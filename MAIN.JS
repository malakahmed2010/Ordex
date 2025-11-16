  const choice = document.getElementById("choice");
const restaurantForm = document.getElementById("restaurant-form");
const restaurantLogin = document.getElementById("restaurant-login");
const userRegister = document.getElementById("user-register");
const userLogin = document.getElementById("user-login");
const dashboard = document.getElementById("dashboard");
const restaurantDashboard = document.getElementById("restaurant-dashboard");
const admin = document.getElementById("admin");
const toast = document.getElementById("toast");

const restaurantLoginBtn = document.getElementById("restaurantLoginBtn");
const restaurantRegisterBtn = document.getElementById("restaurantRegisterBtn");
const userLoginBtn = document.getElementById("userLoginBtn");
const userRegisterBtn = document.getElementById("userRegisterBtn");

function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

function initializeDefaultAccounts() {
  const defaultRestaurant = {
    name: "مطعم التجربة",
    email: "restaurant@test.com",
    password: "123456",
    phone: "0512345678",
    menu: [
      {
        id: 1,
        name: "سلطة صحية",
        price: "25",
        description: "سلطة طازجة مع الخضروات الموسمية",
        suitableFor: ["diabetes", "cholesterol", "hypertension", "all"]
      },
      {
        id: 2,
        name: "صدر دجاج مشوي",
        price: "45",
        description: "صدر دجاج مشوي بالأعشاب الطبيعية",
        suitableFor: ["diabetes", "cholesterol", "all"]
      },
      {
        id: 3,
        name: "سمك مشوي",
        price: "55",
        description: "سمك طازج مشوي مع الليمون",
        suitableFor: ["cholesterol", "hypertension", "all"]
      }
    ]
  };

  const defaultUser = {
    name: "مستخدم تجريبي",
    email: "user@test.com",
    password: "123456",
    phone: "0598765432"
  };

  if (!localStorage.getItem("defaultRestaurantCreated")) {
    const allRestaurants = JSON.parse(localStorage.getItem("allRestaurants") || "[]");
    if (!allRestaurants.find(r => r.email === defaultRestaurant.email)) {
      allRestaurants.push(defaultRestaurant);
      localStorage.setItem("allRestaurants", JSON.stringify(allRestaurants));
    }
    localStorage.setItem("defaultRestaurantCreated", "true");
  }

  if (!localStorage.getItem("defaultUserCreated")) {
    localStorage.setItem("defaultUserCreated", "true");
  }
}

initializeDefaultAccounts();

restaurantLoginBtn.addEventListener("click", () => showSection("restaurant-login"));
restaurantRegisterBtn.addEventListener("click", () => showSection("restaurant-form"));
userLoginBtn.addEventListener("click", () => showSection("user-login"));
userRegisterBtn.addEventListener("click", () => showSection("user-register"));


document.querySelectorAll(".link-back").forEach(btn => {
  btn.addEventListener("click", () => showSection("choice"));
});


document.getElementById("cancelRestaurant").addEventListener("click", () => showSection("choice"));
document.getElementById("cancelRestaurantLogin").addEventListener("click", () => showSection("choice"));
document.getElementById("cancelUser").addEventListener("click", () => showSection("choice"));

document.getElementById("frmRestaurantLogin")?.addEventListener("submit", e => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const email = formData.get("email");
  const password = formData.get("password");

  if (email === "restaurant@test.com" && password === "123456") {
    const allRestaurants = JSON.parse(localStorage.getItem("allRestaurants") || "[]");
    const restaurant = allRestaurants.find(r => r.email === email);
    if (restaurant) {
      localStorage.setItem("restaurant", JSON.stringify(restaurant));
      showToast("تم تسجيل الدخول بنجاح! 🎉");
      showRestaurantDashboard();
    }
  } else {
    const allRestaurants = JSON.parse(localStorage.getItem("allRestaurants") || "[]");
    const restaurant = allRestaurants.find(r => r.email === email);
    if (restaurant) {
      localStorage.setItem("restaurant", JSON.stringify(restaurant));
      showToast("تم تسجيل الدخول بنجاح! 🎉");
      showRestaurantDashboard();
    } else {
      showToast("خطأ: البريد الإلكتروني أو كلمة المرور غير صحيحة ❌");
    }
  }
});

document.getElementById("frmRestaurant").addEventListener("submit", e => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const restaurant = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    password: "123456",
    menu: []
  };

  localStorage.setItem("restaurant", JSON.stringify(restaurant));

  const allRestaurants = JSON.parse(localStorage.getItem("allRestaurants") || "[]");
  allRestaurants.push(restaurant);
  localStorage.setItem("allRestaurants", JSON.stringify(allRestaurants));

  showToast("تم تسجيل المطعم بنجاح! ✅");
  showRestaurantDashboard();
});


document.getElementById("frmUser").addEventListener("submit", e => {
  e.preventDefault();
  const name = e.target.name.value;
  const email = e.target.email.value;
  localStorage.setItem("user", JSON.stringify({ name, email }));
  showDashboard();
});

document.getElementById("frmLogin").addEventListener("submit", e => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const email = formData.get("email");
  const password = formData.get("password");

  if (email === "user@test.com" && password === "123456") {
    const user = {
      name: "مستخدم تجريبي",
      email: "user@test.com"
    };
    localStorage.setItem("user", JSON.stringify(user));
    showToast("تم تسجيل الدخول بنجاح! 🎉");
    showDashboard();
  } else {
    showToast("خطأ: البريد الإلكتروني أو كلمة المرور غير صحيحة ❌");
  }
});


document.getElementById("toRegister").addEventListener("click", () => showSection("user-register"));

function showDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user) {
    document.getElementById("dashUserName").textContent = user.name;
    document.getElementById("dashUserEmail").textContent = user.email;
    renderRestaurants();
  }
  showSection("dashboard");
}


document.getElementById("logout").addEventListener("click", () => {
  localStorage.removeItem("user");
  showSection("choice");
});


document.getElementById("shareLocation").addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      showToast("تم مشاركة موقعك بنجاح 📍");
    }, () => showToast("حدث خطأ أثناء تحديد الموقع"));
  } else {
    showToast("المتصفح لا يدعم الموقع الجغرافي");
  }
});


function showToast(msg) {
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3000);
}

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");

const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateThemeIcon(newTheme);

  showToast(newTheme === "dark" ? "تم التبديل للوضع الليلي 🌙" : "تم التبديل للوضع النهاري ☀️");
});

function updateThemeIcon(theme) {
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
}

function showRestaurantDashboard() {
  const restaurant = JSON.parse(localStorage.getItem("restaurant"));
  if (restaurant) {
    document.getElementById("restaurantName").textContent = `🏪 ${restaurant.name}`;
    document.getElementById("restaurantEmail").textContent = restaurant.email;
    renderMenuItems();
    renderOrders();
  }
  showSection("restaurant-dashboard");
}

document.getElementById("logoutRestaurant")?.addEventListener("click", () => {
  showSection("choice");
});

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;

    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    document.getElementById(`${tab}-tab`).classList.add("active");
  });
});

document.getElementById("addMenuItemForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const formData = new FormData(e.target);

  const suitableFor = Array.from(e.target.querySelectorAll('input[name="suitableFor"]:checked'))
    .map(cb => cb.value);

  const menuItem = {
    id: Date.now(),
    name: formData.get("itemName"),
    price: formData.get("price"),
    description: formData.get("description"),
    suitableFor: suitableFor
  };

  const restaurant = JSON.parse(localStorage.getItem("restaurant"));
  restaurant.menu.push(menuItem);
  localStorage.setItem("restaurant", JSON.stringify(restaurant));

  const allRestaurants = JSON.parse(localStorage.getItem("allRestaurants") || "[]");
  const existingIndex = allRestaurants.findIndex(r => r.email === restaurant.email);
  if (existingIndex >= 0) {
    allRestaurants[existingIndex] = restaurant;
  } else {
    allRestaurants.push(restaurant);
  }
  localStorage.setItem("allRestaurants", JSON.stringify(allRestaurants));

  e.target.reset();
  e.target.querySelector('input[value="all"]').checked = true;
  renderMenuItems();
  showToast("تم إضافة الوجبة للمنيو ✨");
});

function renderMenuItems() {
  const restaurant = JSON.parse(localStorage.getItem("restaurant"));
  const container = document.getElementById("menuItemsList");

  if (!restaurant || !restaurant.menu || restaurant.menu.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🍽️</div>
        <p>لا يوجد عناصر في المنيو حتى الآن</p>
        <p>ابدأ بإضافة وجباتك أعلاه</p>
      </div>
    `;
    return;
  }

  container.innerHTML = restaurant.menu.map(item => {
    const tags = item.suitableFor.map(tag => {
      const tagNames = {
        'diabetes': 'مرضى السكر',
        'cholesterol': 'الكوليسترول',
        'hypertension': 'ضغط الدم',
        'all': 'الكل'
      };
      return `<span class="menu-tag">${tagNames[tag] || tag}</span>`;
    }).join('');

    return `
      <div class="menu-item">
        <div class="menu-item-header">
          <h4 class="menu-item-name">${item.name}</h4>
          <span class="menu-item-price">${item.price} ر.س</span>
        </div>
        <p class="menu-item-description">${item.description || 'لا يوجد وصف'}</p>
        <div class="menu-item-tags">${tags}</div>
        <div class="menu-item-actions">
          <button class="btn btn-small ghost" onclick="deleteMenuItem(${item.id})">🗑️ حذف</button>
        </div>
      </div>
    `;
  }).join('');
}

function deleteMenuItem(id) {
  const restaurant = JSON.parse(localStorage.getItem("restaurant"));
  restaurant.menu = restaurant.menu.filter(item => item.id !== id);
  localStorage.setItem("restaurant", JSON.stringify(restaurant));

  const allRestaurants = JSON.parse(localStorage.getItem("allRestaurants") || "[]");
  const existingIndex = allRestaurants.findIndex(r => r.email === restaurant.email);
  if (existingIndex >= 0) {
    allRestaurants[existingIndex] = restaurant;
  }
  localStorage.setItem("allRestaurants", JSON.stringify(allRestaurants));

  renderMenuItems();
  showToast("تم حذف الوجبة ❌");
}

function renderOrders() {
  const restaurant = JSON.parse(localStorage.getItem("restaurant"));
  const allOrders = JSON.parse(localStorage.getItem("orders") || "[]");
  const restaurantOrders = allOrders.filter(order => order.restaurantEmail === restaurant.email);

  const container = document.getElementById("ordersList");

  if (restaurantOrders.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🛒</div>
        <p>لا توجد طلبات حتى الآن</p>
      </div>
    `;
    return;
  }

  container.innerHTML = restaurantOrders.map(order => `
    <div class="order-item">
      <div class="order-header">
        <strong>📦 طلب من ${order.userName}</strong>
        <span class="order-status status-pending">قيد الانتظار</span>
      </div>
      <p><strong>الوجبة:</strong> ${order.itemName}</p>
      <p><strong>السعر:</strong> ${order.price} ر.س</p>
      <p><strong>الوقت:</strong> ${new Date(order.timestamp).toLocaleString('ar-SA')}</p>
    </div>
  `).join('');
}

function renderRestaurants() {
  const allRestaurants = JSON.parse(localStorage.getItem("allRestaurants") || "[]");
  const container = document.getElementById("restaurantsList");
  const activeFilter = document.querySelector('.chip.active')?.dataset.key || 'all';

  if (allRestaurants.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🏪</div>
        <p>لا توجد مطاعم متاحة حالياً</p>
      </div>
    `;
    return;
  }

  container.innerHTML = allRestaurants.map(restaurant => {
    let filteredMenu = restaurant.menu || [];

    if (activeFilter !== 'all') {
      filteredMenu = filteredMenu.filter(item => 
        item.suitableFor.includes(activeFilter) || item.suitableFor.includes('all')
      );
    }

    if (filteredMenu.length === 0) return '';

    const menuHTML = filteredMenu.map(item => `
      <div class="menu-item">
        <div class="menu-item-header">
          <h4 class="menu-item-name">${item.name}</h4>
          <span class="menu-item-price">${item.price} ر.س</span>
        </div>
        <p class="menu-item-description">${item.description || ''}</p>
        <button class="btn primary btn-small" onclick="orderItem('${restaurant.email}', '${restaurant.name}', ${item.id})">
          🛒 اطلب الآن
        </button>
      </div>
    `).join('');

    return `
      <div class="restaurant-card">
        <div class="restaurant-header">
          <h3 class="restaurant-name">🏪 ${restaurant.name}</h3>
        </div>
        <div class="restaurant-menu">${menuHTML}</div>
      </div>
    `;
  }).join('');
}

document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    renderRestaurants();
  });
});

function orderItem(restaurantEmail, restaurantName, itemId) {
  const user = JSON.parse(localStorage.getItem("user"));
  const allRestaurants = JSON.parse(localStorage.getItem("allRestaurants") || "[]");
  const restaurant = allRestaurants.find(r => r.email === restaurantEmail);
  const item = restaurant.menu.find(i => i.id === itemId);

  const order = {
    id: Date.now(),
    restaurantEmail: restaurantEmail,
    restaurantName: restaurantName,
    userName: user.name,
    userEmail: user.email,
    itemName: item.name,
    price: item.price,
    timestamp: Date.now()
  };

  const orders = JSON.parse(localStorage.getItem("orders") || "[]");
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  showToast(`تم طلب ${item.name} من ${restaurantName} بنجاح! 🎉`);
}