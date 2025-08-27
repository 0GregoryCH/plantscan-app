// proceso.js - Funcionalidad para la aplicación PlantScan

document.addEventListener('DOMContentLoaded', function() {
    // Inicialización de la aplicación
    
    // Manejo del formulario de nueva planta
    const plantForm = document.getElementById('new-plant-form');
    if (plantForm) {
        plantForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const plantName = document.getElementById('plant-name').value;
            const plantType = document.getElementById('plant-type').value;
            const plantDate = document.getElementById('plant-date').value;
            const plantNotes = document.getElementById('plant-notes').value;
            
            // Aquí normalmente enviaríamos los datos a un servidor
            console.log('Nueva planta:', { plantName, plantType, plantDate, plantNotes });
            
            // Mensaje de confirmación
            alert(`¡${plantName} ha sido agregada a tu colección!`);
            
            // Redirigir a la página principal
            window.location.href = 'menu.html';
        });
    }
    
    // Simular datos de plantas (en una app real estos vendrían de una API)
    const plantsData = [
        { name: 'Chester', type: 'Monstera', needsAttention: true },
        { name: 'Johan', type: 'Palm', needsAttention: true, badge: '☀️ Luz solar' },
        { name: 'Domi', type: 'Ficus Robusta', needsAttention: true, badge: '💧 Regado agua' },
        { name: 'Khaled', type: 'Rubber plant', needsAttention: false },
        { name: 'Bobby', type: 'ZZ plant', needsAttention: false },
        { name: 'Miriam', type: 'Calathea', needsAttention: false },
        { name: 'Mickey', type: 'Sucroilent', needsAttention: false }
    ];
    
    // Podríamos usar estos datos para generar dinámicamente las tarjetas de plantas
    // En una implementación completa, esto reemplazaría el HTML estático
    
    // Funcionalidad de búsqueda
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            console.log('Buscando:', searchTerm);
            // En una implementación completa, aquí filtraríamos y mostraríamos resultados
        });
    }
    
    // Navegación entre páginas
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Quitar la clase active de todos los items
            navItems.forEach(navItem => navItem.classList.remove('active'));
            // Agregar la clase active al item clickeado
            this.classList.add('active');
        });
    });
    
    // Funcionalidad para agregar a mis plantas desde la página de detalle
    const addToMyPlantsBtn = document.querySelector('.add-to-my-plants');
    if (addToMyPlantsBtn) {
        addToMyPlantsBtn.addEventListener('click', function() {
            alert('Philodendron agregada a tus plantas');
            window.location.href = 'menu.html';
        });
    }
});