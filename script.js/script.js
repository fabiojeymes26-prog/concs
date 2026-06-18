// Array que vai guardar os itens do carrinho
let cart = [];

// Função para abrir/fechar a barra lateral do carrinho
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    sidebar.classList.toggle('active');
}

// Função para adicionar item ao carrinho
function addToCart(name, price) {
    // Adiciona o produto ao array
    cart.push({ name, price });
    
    // Atualiza a interface do usuário
    updateCartUI();
}

// Função para atualizar o HTML do carrinho
function updateCartUI() {
    // Atualiza o contador do ícone
    document.getElementById('cart-count').innerText = cart.length;

    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalContainer = document.getElementById('cart-total');

    // Se estiver vazio
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="padding: 20px; color: #777;">Seu carrinho está vazio.</p>';
        cartTotalContainer.innerText = 'R$ 0,00';
        return;
    }

    // Limpa o container antes de renderizar
    cartItemsContainer.innerHTML = '';
    let total = 0;

    // Renderiza cada item
    cart.forEach((item, index) => {
        total += item.price;
        
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <small>R$ ${item.price.toFixed(2).replace('.', ',')}</small>
            </div>
            <i class="fas fa-trash-alt" style="color: red; cursor: pointer;" onclick="removeFromCart(${index})"></i>
        `;
        cartItemsContainer.appendChild(itemElement);
    });

    // Atualiza o valor total
    cartTotalContainer.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// Função para remover item do carrinho
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Carrossel de Imagens
let currentSlideIndex = 0;

function moveSlide(n) {
    showSlide(currentSlideIndex += n);
}

function currentSlide(n) {
    showSlide(currentSlideIndex = n);
}

function showSlide(n) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Faz o carrossel looping
    if (n >= slides.length) {
        currentSlideIndex = 0;
    }
    if (n < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    // Remove classe active de todos os slides e indicadores
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // Adiciona classe active ao slide e indicador atual
    slides[currentSlideIndex].classList.add('active');
    indicators[currentSlideIndex].classList.add('active');

    
}