// 1. Production Simulation Data Matrix
const products = [
    { id: "p1", name: "Quantum-X Wireless Headset", basePrice: 149.99, compPrice: 145.00, icon: "🎧", trend: [149, 147, 142, 146, 145] },
    { id: "p2", name: "AeroVibe Chrono Smartwatch", basePrice: 299.99, compPrice: 310.00, icon: "⌚", trend: [290, 295, 305, 312, 310] },
    { id: "p3", name: "ApexMechanical Glow Keyboard", basePrice: 189.99, compPrice: 172.50, icon: "⌨️", trend: [189, 185, 180, 175, 172.5] },
    { id: "p4", name: "HexBlast Ergonomic Laser Mouse", basePrice: 79.99, compPrice: 82.00, icon: "🖱️", trend: [75, 78, 80, 84, 82] }
];

let cartCounter = 0;

// 2. DOM Elements Mapping
const productContainer = document.getElementById('product-container');
const demandSelect = document.getElementById('demand-level');
const competitorSelect = document.getElementById('competitor-level');
const cartCountEl = document.getElementById('cart-count');
const liveLogger = document.getElementById('live-logger');

// 3. Dynamic Realtime Data Stream logger logic
function appendLog(message, type = 'system') {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const logEntry = document.createElement('div');
    logEntry.className = `log-entry ${type}`;
    logEntry.innerText = `[${timestamp}] ${message}`;
    
    liveLogger.appendChild(logEntry);
    liveLogger.scrollTop = liveLogger.scrollHeight;
}

// 4. Algorithm Calculation Engine (Matrix Math Logic)
function processDynamicAlgorithm(product, demand, competitorMode) {
    let price = product.basePrice;
    let label = "Optimized Base";
    let statusClass = "normal";

    // Factor Step 1: Evaluate Market Velocity Multipliers
    if (demand === 'high') {
        price *= 1.18;
        label = "Surge Feed Peak (+18%)";
        statusClass = "surge";
    } else if (demand === 'extreme') {
        price *= 1.35;
        label = "Scarcity Spike Vector (+35%)";
        statusClass = "surge";
    } else if (demand === 'low') {
        price *= 0.85;
        label = "Market Clearance (-15%)";
        statusClass = "match";
    }

    // Factor Step 2: Competition Scraping Guard System Integration
    if (competitorMode === 'undercut') {
        if (product.compPrice < price) {
            price = product.compPrice - 1.50; // Dynamic drop to secure the buy box
            label = "Shield Match Active";
            statusClass = "match";
        }
    } else if (competitorMode === 'high-price') {
        price += 12.00; // Margin recovery mode injection
        label = "Margin Boost Auto";
        statusClass = "normal";
    }

    return {
        calculatedPrice: price.toFixed(2),
        tagLabel: label,
        statusClass: statusClass
    };
}

// 5. Dynamic SVG Inline Sparkline Generator Component
function generateSparklineSVG(historyArray, nextValue) {
    const points = [...historyArray, parseFloat(nextValue)];
    const width = 280;
    const height = 40;
    
    const min = Math.min(...points) * 0.95;
    const max = Math.max(...points) * 1.05;
    
    let svgCoords = points.map((val, index) => {
        const x = (index / (points.length - 1)) * width;
        const y = height - ((val - min) / (max - min)) * height;
        return `${x},${y}`;
    }).join(' ');

    return `
        <svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" style="overflow:visible;">
            <polyline fill="none" stroke="var(--accent-primary)" stroke-width="2" points="${svgCoords}" />
            <circle cx="${width}" cy="${height - ((nextValue - min) / (max - min)) * height}" r="4" fill="var(--accent-success)" />
        </svg>
    `;
}

// 6. Enterprise UI Pipeline Thread Renderer
function executeRenderEngine() {
    const demand = demandSelect.value;
    const competitorMode = competitorSelect.value;
    
    productContainer.innerHTML = "";
    
    products.forEach(product => {
        const analytics = processDynamicAlgorithm(product, demand, competitorMode);
        const cardFragment = document.createElement('div');
        cardFragment.className = 'product-card';
        
        cardFragment.innerHTML = `
            <div>
                <div class="card-top">
                    <div class="prod-icon">${product.icon}</div>
                    <span class="status-badge ${analytics.statusClass}">${analytics.tagLabel}</span>
                </div>
                <h3 class="prod-name">${product.name}</h3>
                
                <div class="pricing-metrics">
                    <div>
                        <span class="metric-lbl">Our Managed Price</span>
                        <span class="val-current" id="price-${product.id}">$${analytics.calculatedPrice}</span>
                    </div>
                    <div>
                        <span class="metric-lbl">Competitor Scraping</span>
                        <span class="val-comp">$${product.compPrice.toFixed(2)}</span>
                    </div>
                </div>

                <div class="sparkline-box">
                    <p>Dynamic Price Trend Graph Vectors (Live Mode)</p>
                    ${generateSparklineSVG(product.trend, analytics.calculatedPrice)}
                </div>
            </div>
            
            <button class="action-btn" onclick="fireCartTrigger()">Deploy Allocation Order</button>
        `;
        
        productContainer.appendChild(cardFragment);
    });
}

// 7. Interactive Event Listeners and Notification Dispatches
function handleControlVariablesMutation(event) {
    const sourceIdentifier = event.target.id;
    const currentSelection = event.target.options[event.target.selectedIndex].text;
    
    appendLog(`System detected alteration on config field [${sourceIdentifier}]: Modulating to "${currentSelection}"`, 'surge');
    executeRenderEngine();
}

window.fireCartTrigger = function() {
    cartCounter++;
    cartCountEl.innerText = cartCounter;
    appendLog(`Transaction item validation cleared. Allocation loaded to system queue.`, 'match');
};

demandSelect.addEventListener('change', handleControlVariablesMutation);
competitorSelect.addEventListener('change', handleControlVariablesMutation);

// Initial application boot routine execution
appendLog("Sourcing database configuration matrices... Component initialization loop success.", "system");
executeRenderEngine();