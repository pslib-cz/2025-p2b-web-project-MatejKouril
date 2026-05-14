document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const hamburger = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle icon between hamburger and close
            const icon = hamburger.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }

    // Render Data if containers exist
    renderMoons();
    renderMonsters();
    renderLoot();

    // Add fade-in animation to main elements that don't have it explicitly
    const fadeElements = document.querySelectorAll('.card, .lore-section, .hero-content');
    fadeElements.forEach((el, index) => {
        el.classList.add('fade-in');
        // Stagger animations slightly up to 4 delays
        if (!el.classList.contains('delay-1') && !el.classList.contains('delay-2') && !el.classList.contains('delay-3') && !el.classList.contains('delay-4')) {
            const delay = (index % 4) + 1;
            el.classList.add(`delay-${delay}`);
        }
    });

    // Highlight current page in navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = document.querySelectorAll('.nav-link');
    
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPage) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
});

function renderMoons() {
    const container = document.getElementById('moons-container');
    if (!container || typeof moonsData === 'undefined') return;
    
    let html = '';
    moonsData.forEach(moon => {
        let badgeClass = moon.difficulty === 'Easy' ? 'badge-easy' : (moon.difficulty === 'Medium' ? 'badge-medium' : 'badge-hard');
        
        html += `
        <div class="card fade-in">
            <div class="card-img">
                <i class="fa-solid ${moon.icon}"></i>
            </div>
            <div class="card-content">
                <span class="badge ${badgeClass}">${moon.difficulty}</span>
                <h3 class="card-title">${moon.name}</h3>
                <p class="card-body">${moon.desc}</p>
                
                <div class="card-stats">
                    <div class="stat-item">
                        <span class="stat-label">Facility</span>
                        <span class="stat-value">${moon.facility}%</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Mansion</span>
                        <span class="stat-value">${moon.mansion}%</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Mines</span>
                        <span class="stat-value">${moon.mines}%</span>
                    </div>
                </div>
            </div>
        </div>`;
    });
    container.innerHTML = html;
}

function renderMonsters() {
    const container = document.getElementById('monsters-container');
    if (!container || typeof monstersData === 'undefined') return;
    
    let html = '';
    monstersData.forEach(monster => {
        let badgeClass = monster.type === 'Outside' ? 'badge-neutral' : 'badge-hard';
        
        html += `
        <div class="card fade-in">
            <div class="card-img" style="color: ${monster.type === 'Outside' ? '#A0A0A0' : '#640D14'};">
                <i class="fa-solid ${monster.icon}"></i>
            </div>
            <div class="card-content">
                <span class="badge ${badgeClass}">${monster.type}</span>
                <h3 class="card-title">${monster.name}</h3>
                <p class="card-body">${monster.desc}</p>
            </div>
        </div>`;
    });
    container.innerHTML = html;
}

function renderLoot() {
    const container = document.getElementById('loot-container');
    if (!container || typeof lootData === 'undefined') return;
    
    let html = `
    <div class="table-responsive fade-in">
        <table class="data-table">
            <thead>
                <tr>
                    <th>Item Name</th>
                    <th>Rarity</th>
                    <th>Value Range</th>
                    <th>Spawn Chance</th>
                    <th>Best Moon</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    lootData.forEach(item => {
        let badgeClass = item.rarity === 'Common' ? 'badge-neutral' : (item.rarity === 'Uncommon' ? 'badge-easy' : 'badge-medium');
        if (item.rarity === 'Rare') badgeClass = 'badge-medium';
        
        html += `
                <tr>
                    <td data-label="Item Name"><strong>${item.name}</strong></td>
                    <td data-label="Rarity"><span class="badge ${badgeClass}" style="margin-bottom: 0;">${item.rarity}</span></td>
                    <td data-label="Value Range">${item.value}</td>
                    <td data-label="Spawn Chance">${item.spawn_chance}</td>
                    <td data-label="Best Moon">${item.best_moon}</td>
                </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
    </div>`;
    
    container.innerHTML = html;
}
