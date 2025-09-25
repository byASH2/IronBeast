// Переменные для корзины
let cart = [];
let cartCount = 0;

// Функция добавления товара в корзину
function addToCart(name, price) {
    cart.push({name: name, price: price});
    cartCount++;
    document.getElementById('cartCount').textContent = cartCount;
    
    // Анимация добавления в корзину
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = 'ДОБАВЛЕНО!';
    button.style.background = 'linear-gradient(45deg, #00ff00, #008800)';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = 'linear-gradient(45deg, #ff0000, #cc0000)';
    }, 1000);
}

// Функция открытия корзины
function toggleCart() {
    if (cart.length === 0) {
        alert('Корзина пуста');
        return;
    }
    
    displayCartModal();
}

// Функция отображения модального окна корзины
function displayCartModal() {
    const modal = document.getElementById('cartModal');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    // Очищаем содержимое
    cartItems.innerHTML = '';
    
    let total = 0;
    
    // Добавляем товары в корзину
    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price.toLocaleString()}₴ </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${index})">Удалить</button>
        `;
        cartItems.appendChild(cartItem);
        total += item.price;
    });
    
    cartTotal.innerHTML = `Общая сумма: ${total.toLocaleString()} ₴`;
    modal.style.display = 'block';
}

// Функция удаления товара из корзины
function removeFromCart(index) {
    cart.splice(index, 1);
    cartCount--;
    document.getElementById('cartCount').textContent = cartCount;
    
    if (cart.length === 0) {
        closeCart();
        return;
    }
    
    displayCartModal();
}

// Функция закрытия корзины
function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

// Функция отправки заказа
function submitOrder(event) {
    event.preventDefault();
    
    const form = document.getElementById('orderForm');
    const formData = new FormData(form);
    
    const orderData = {
        name: formData.get('customerName'),
        phone: formData.get('customerPhone'),
        email: formData.get('customerEmail'),
        address: formData.get('customerAddress'),
        comment: formData.get('customerComment'),
        items: cart,
        total: cart.reduce((sum, item) => sum + item.price, 0)
    };
    
    // Здесь бы отправлялись данные на сервер
    console.log('Данные заказа:', orderData);
    
    alert(`Спасибо за заказ, ${orderData.name}!\n\nВаш заказ на сумму ${orderData.total.toLocaleString()} ₴ принят в обработку.\n\nМы свяжемся с вами по телефону ${orderData.phone} в течение 15 минут для подтверждения деталей.\n\nВаш email: ${orderData.email}`);
    
    // Очищаем корзину и закрываем модальное окно
    cart = [];
    cartCount = 0;
    document.getElementById('cartCount').textContent = cartCount;
    closeCart();
    form.reset();
}

// Закрытие модального окна при клике вне его
window.onclick = function(event) {
    const modal = document.getElementById('cartModal');
    if (event.target === modal) {
        closeCart();
    }
}

// Плавная прокрутка для якорных ссылок
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Эффект параллакса для hero секции
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});