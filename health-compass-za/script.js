// Health Insurance Data for South African Providers
const insuranceData = {
    discovery: {
        name: "Discovery Health",
        logo: "D",
        rating: "★★★★★",
        overview: {
            founded: "1992",
            members: "2.8 million+",
            hospitalNetwork: "400+ hospitals nationwide",
            description: "Discovery Health is South Africa's largest private health insurance provider, known for its innovative Vitality wellness program."
        },
        plans: [
            { name: "Coastal Core", price: "R2,500 - R3,500/month", coverage: "Essential hospital cover with day-to-day benefits" },
            { name: "Priority", price: "R4,500 - R6,500/month", coverage: "Comprehensive cover with extensive day-to-day benefits" },
            { name: "Executive", price: "R7,000 - R12,000/month", coverage: "Premium cover with unlimited benefits" },
            { name: "Classic", price: "R3,500 - R5,000/month", coverage: "Balanced cover for families" }
        ],
        pros: [
            "Largest hospital network in South Africa",
            "Vitality wellness rewards program",
            "Excellent customer service",
            "Comprehensive chronic disease management",
            "International cover options"
        ],
        cons: [
            "Higher premiums compared to some competitors",
            "Complex plan structures",
            "Vitality requirements can be demanding",
            "Waiting periods for certain procedures"
        ],
        reviews: [
            { name: "Sarah M.", rating: "★★★★★", text: "Discovery has been fantastic. The Vitality program motivates me to stay healthy, and their hospital network is extensive. Claims are processed quickly." },
            { name: "John D.", rating: "★★★★☆", text: "Great coverage but quite expensive. The wellness program is excellent though, and I've saved money on gym and groceries." },
            { name: "Thandi N.", rating: "★★★★★", text: "Best decision I made. Their chronic disease management is top-notch and saved my mother's life with quick approvals." }
        ]
    },
    momentum: {
        name: "Momentum Health",
        logo: "M",
        rating: "★★★★☆",
        overview: {
            founded: "1990",
            members: "1.2 million+",
            hospitalNetwork: "300+ hospitals nationwide",
            description: "Momentum Health offers competitive rates with strong value-for-money options and the Multiply rewards program."
        },
        plans: [
            { name: "Ingwe", price: "R1,800 - R2,800/month", coverage: "Affordable hospital plan with basic day-to-day" },
            { name: "Summit", price: "R3,500 - R5,500/month", coverage: "Mid-tier comprehensive cover" },
            { name: "Custom", price: "R5,000 - R9,000/month", coverage: "Tailored premium cover" },
            { name: "Incentive", price: "R2,500 - R4,000/month", coverage: "Hospital plan with savings account" }
        ],
        pros: [
            "More affordable than major competitors",
            "Multiply wellness program with rewards",
            "Good value for money",
            "Flexible plan options",
            "Strong day-to-day benefits on higher plans"
        ],
        cons: [
            "Smaller hospital network than Discovery",
            "Customer service can be slow",
            "Limited international cover",
            "Chronic medication lists more restricted"
        ],
        reviews: [
            { name: "Peter K.", rating: "★★★★☆", text: "Great value for money. I've been with them for 5 years and happy with the coverage. Multiply rewards are a nice bonus." },
            { name: "Linda B.", rating: "★★★☆☆", text: "Good coverage but claim processing can be slow. Had to wait 3 weeks for reimbursement once." },
            { name: "David S.", rating: "★★★★★", text: "Perfect for our family. Affordable premiums and the coverage is comprehensive enough for our needs." }
        ]
    },
    bonitas: {
        name: "Bonitas Medical Fund",
        logo: "B",
        rating: "★★★★☆",
        overview: {
            founded: "1982",
            members: "800,000+",
            hospitalNetwork: "250+ hospitals nationwide",
            description: "Bonitas is a not-for-profit medical scheme offering excellent value with transparent pricing and member-focused benefits."
        },
        plans: [
            { name: "BonCap", price: "R1,500 - R2,200/month", coverage: "Essential hospital cover" },
            { name: "Standard", price: "R2,800 - R4,200/month", coverage: "Comprehensive day-to-day benefits" },
            { name: "Primary", price: "R3,500 - R5,500/month", coverage: "Enhanced network cover" },
            { name: "Select", price: "R5,000 - R8,000/month", coverage: "Premium comprehensive cover" }
        ],
        pros: [
            "Not-for-profit structure benefits members",
            "Transparent and simple pricing",
            "Good chronic disease management",
            "Strong preventative care programs",
            "Competitive rates"
        ],
        cons: [
            "Smaller network than top two providers",
            "Limited wellness programs",
            "Fewer international benefits",
            "Technology platform not as advanced"
        ],
        reviews: [
            { name: "Nomsa P.", rating: "★★★★☆", text: "Honest and straightforward medical aid. No hidden costs and claims are fair. Very happy with the service." },
            { name: "Michael R.", rating: "★★★★☆", text: "Good value option. Not as fancy as Discovery but covers everything we need at a better price." },
            { name: "Jane W.", rating: "★★★★★", text: "Switched from a more expensive scheme and haven't looked back. Bonitas delivers what they promise." }
        ]
    },
    medshield: {
        name: "Medshield Medical Scheme",
        logo: "MS",
        rating: "★★★★☆",
        overview: {
            founded: "1968",
            members: "400,000+",
            hospitalNetwork: "200+ hospitals nationwide",
            description: "Medshield is South Africa's third-largest open medical scheme, offering affordable options with good hospital networks."
        },
        plans: [
            { name: "MediValue", price: "R1,600 - R2,400/month", coverage: "Basic hospital plan" },
            { name: "MediCore", price: "R2,800 - R4,000/month", coverage: "Hospital plan with day-to-day savings" },
            { name: "MediPlus", price: "R4,500 - R6,500/month", coverage: "Comprehensive with full benefits" },
            { name: "MediElite", price: "R6,000 - R9,500/month", coverage: "Premium unlimited cover" }
        ],
        pros: [
            "Affordable entry-level options",
            "Long-standing reputation",
            "Good geographical spread",
            "Simple plan structures",
            "Responsive customer service"
        ],
        cons: [
            "Limited wellness programs",
            "Smaller provider network",
            "Basic technology platform",
            "Fewer specialized services"
        ],
        reviews: [
            { name: "Anton V.", rating: "★★★★☆", text: "Reliable and affordable. Been with them for over 10 years. Simple plans that work well." },
            { name: "Precious M.", rating: "★★★☆☆", text: "Decent coverage but wish they had more modern features like apps and online services." },
            { name: "Robert H.", rating: "★★★★★", text: "Best value for money. No frills but solid coverage when you need it." }
        ]
    },
    gems: {
        name: "GEMS (Government Employees Medical Scheme)",
        logo: "G",
        rating: "★★★★☆",
        overview: {
            founded: "2005",
            members: "1.8 million+",
            hospitalNetwork: "350+ hospitals nationwide",
            description: "GEMS is Africa's largest medical scheme, exclusively for government employees and their families."
        },
        plans: [
            { name: "Beryl", price: "R1,200 - R1,800/month", coverage: "Entry-level government employee plan" },
            { name: "Emerald", price: "R2,500 - R3,800/month", coverage: "Standard comprehensive cover" },
            { name: "Ruby", price: "R3,500 - R5,200/month", coverage: "Enhanced benefits" },
            { name: "Sapphire", price: "R4,500 - R7,000/month", coverage: "Premium comprehensive cover" }
        ],
        pros: [
            "Largest medical scheme in Africa",
            "Subsidized rates for government employees",
            "Extensive hospital network",
            "Strong chronic disease management",
            "Comprehensive maternity benefits"
        ],
        cons: [
            "Only for government employees",
            "Can have bureaucratic processes",
            "Limited private hospital access on lower plans",
            "Technology could be more modern"
        ],
        reviews: [
            { name: "Tshepo L.", rating: "★★★★☆", text: "Great value for government employees. The subsidies make healthcare very affordable for my family." },
            { name: "Mary S.", rating: "★★★★☆", text: "Good coverage but sometimes the admin can be slow. Overall satisfied with the benefits." },
            { name: "James K.", rating: "★★★★★", text: "Excellent chronic medication program. My diabetes medication is well covered and always available." }
        ]
    },
    compcare: {
        name: "CompCare Wellness Medical Scheme",
        logo: "CC",
        rating: "★★★★☆",
        overview: {
            founded: "1994",
            members: "350,000+",
            hospitalNetwork: "220+ hospitals nationwide",
            description: "CompCare focuses on comprehensive wellness programs and preventative care alongside solid medical coverage."
        },
        plans: [
            { name: "Network", price: "R2,200 - R3,200/month", coverage: "Network hospital cover" },
            { name: "Essential", price: "R3,500 - R5,000/month", coverage: "Comprehensive day-to-day" },
            { name: "Optimum", price: "R5,500 - R8,000/month", coverage: "Enhanced comprehensive cover" },
            { name: "Elite", price: "R7,000 - R11,000/month", coverage: "Premium unlimited benefits" }
        ],
        pros: [
            "Strong focus on wellness and prevention",
            "Good chronic disease management",
            "Competitive pricing",
            "Flexible hospital networks",
            "Proactive health management"
        ],
        cons: [
            "Medium-sized hospital network",
            "Less brand recognition",
            "Limited international cover",
            "Fewer tech features"
        ],
        reviews: [
            { name: "Susan G.", rating: "★★★★★", text: "Love their wellness approach. They really care about keeping you healthy, not just paying claims." },
            { name: "Patrick N.", rating: "★★★★☆", text: "Good coverage and reasonable prices. The preventative programs have helped our whole family." },
            { name: "Rachel T.", rating: "★★★☆☆", text: "Decent scheme but wish they had more hospitals in rural areas. Urban coverage is good though." }
        ]
    }
};

// Current state variables
let currentCompany = null;
let currentTab = 'overview';

// Haskell-inspired functional programming for data analysis
const haskellAnalysis = {
    // Pure function to calculate value score
    calculateValueScore: (company) => {
        const data = insuranceData[company];
        const memberCount = parseInt(data.overview.members.replace(/[^0-9]/g, ''));
        const hospitalCount = parseInt(data.overview.hospitalNetwork.replace(/[^0-9]/g, ''));
        const planCount = data.plans.length;
        const avgRating = data.rating.split('★').length - 1;
        
        // Haskell-style function composition
        const normalize = (val, max) => val / max;
        const weight = (val, w) => val * w;
        
        const memberScore = weight(normalize(memberCount, 3000000), 0.3);
        const hospitalScore = weight(normalize(hospitalCount, 400), 0.25);
        const planScore = weight(normalize(planCount, 5), 0.2);
        const ratingScore = weight(normalize(avgRating, 5), 0.25);
        
        return (memberScore + hospitalScore + planScore + ratingScore) * 100;
    },

    // Haskell-inspired pattern matching for recommendations
    getRecommendation: (score) => {
        if (score >= 80) return "Highly Recommended - Premium Choice";
        if (score >= 65) return "Recommended - Excellent Value";
        if (score >= 50) return "Good Option - Solid Coverage";
        return "Consider - Basic Coverage";
    },

    // Higher-order function for filtering plans by price
    filterPlansByBudget: (company, maxBudget) => {
        const plans = insuranceData[company].plans;
        return plans.filter(plan => {
            const priceRange = plan.price.match(/R(\d+,?\d*)/g);
            if (!priceRange) return false;
            const minPrice = parseInt(priceRange[0].replace(/[^0-9]/g, ''));
            return minPrice <= maxBudget;
        });
    }
};

// Initialize the application
function initializeApp() {
    const grid = document.getElementById('insuranceGrid');
    
    // Populate insurance cards
    Object.keys(insuranceData).forEach(key => {
        const company = insuranceData[key];
        const card = document.createElement('div');
        card.className = 'insurance-card';
        card.onclick = () => showDetails(key);
        card.innerHTML = `
            <h3>${company.name}</h3>
            <p>${company.rating}</p>
            <p>${company.overview.members} members</p>
        `;
        grid.appendChild(card);
    });

    // Search functionality
    document.getElementById('searchInput').addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.insurance-card');
        
        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = text.includes(searchTerm) ? 'block' : 'none';
        });
    });
}

// Show detailed view for selected company
function showDetails(company) {
    currentCompany = company;
    const data = insuranceData[company];
    
    document.getElementById('searchSection').style.display = 'none';
    document.getElementById('detailsSection').style.display = 'block';
    
    // Update company header
    document.getElementById('companyHeader').innerHTML = `
        <div class="company-logo">${data.logo}</div>
        <div class="company-info">
            <h2>${data.name}</h2>
            <div class="rating">${data.rating}</div>
        </div>
    `;
    
    switchTab('overview');
}

// Return to search view
function showSearch() {
    document.getElementById('searchSection').style.display = 'block';
    document.getElementById('detailsSection').style.display = 'none';
}

// Switch between tabs
function switchTab(tab) {
    currentTab = tab;
    const data = insuranceData[currentCompany];
    
    // Update tab buttons
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    
    const content = document.getElementById('tabContent');
    
    switch(tab) {
        case 'overview':
            content.innerHTML = `
                <div class="info-card">
                    <h3>📋 Company Overview</h3>
                    <ul>
                        <li><strong>Founded:</strong> ${data.overview.founded}</li>
                        <li><strong>Members:</strong> ${data.overview.members}</li>
                        <li><strong>Hospital Network:</strong> ${data.overview.hospitalNetwork}</li>
                        <li><strong>Description:</strong> ${data.overview.description}</li>
                    </ul>
                </div>
            `;
            break;
            
        case 'plans':
            content.innerHTML = `
                <div class="info-card">
                    <h3>💰 Available Plans</h3>
                    ${data.plans.map(plan => `
                        <div style="margin-bottom: 20px; padding: 15px; background: white; border-radius: 10px;">
                            <h4 style="color: #667eea; margin-bottom: 10px;">${plan.name}</h4>
                            <p><strong>Price:</strong> ${plan.price}</p>
                            <p><strong>Coverage:</strong> ${plan.coverage}</p>
                        </div>
                    `).join('')}
                </div>
            `;
            break;
            
        case 'comparison':
            content.innerHTML = `
                <div class="pros-cons">
                    <div class="pros">
                        <h3>✓ Advantages</h3>
                        <ul>
                            ${data.pros.map(pro => `<li>${pro}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="cons">
                        <h3>✗ Disadvantages</h3>
                        <ul>
                            ${data.cons.map(con => `<li>${con}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `;
            break;
            
        case 'reviews':
            content.innerHTML = `
                <div class="user-reviews">
                    <h3 style="color: #333; margin-bottom: 20px;">💬 What Other Users Are Saying</h3>
                    ${data.reviews.map(review => `
                        <div class="review-card">
                            <div class="review-header">
                                <span class="reviewer-name">${review.name}</span>
                                <span class="review-rating">${review.rating}</span>
                            </div>
                            <p class="review-text">${review.text}</p>
                        </div>
                    `).join('')}
                </div>
            `;
            break;
            
        case 'analysis':
            const valueScore = haskellAnalysis.calculateValueScore(currentCompany);
            const recommendation = haskellAnalysis.getRecommendation(valueScore);
            const affordablePlans = haskellAnalysis.filterPlansByBudget(currentCompany, 5000);
            
            content.innerHTML = `
                <div class="haskell-analysis">
                    <h3>🔬 Haskell-Powered Analysis</h3>
                    <p style="margin-bottom: 15px;">Using functional programming principles to analyze ${data.name}</p>
                    
                    <code>-- Pure function: Calculate value score
calculateValueScore :: Company -> Float
calculateValueScore company = 
    let memberScore = normalize members 3000000 * 0.3
        hospitalScore = normalize hospitals 400 * 0.25
        planScore = normalize plans 5 * 0.2
        ratingScore = normalize rating 5 * 0.25
    in (memberScore + hospitalScore + planScore + ratingScore) * 100

-- Result
valueScore = ${valueScore.toFixed(2)}
recommendation = "${recommendation}"</code>
                    
                    <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 10px; margin-top: 15px;">
                        <h4 style="margin-bottom: 10px;">Analysis Results:</h4>
                        <p><strong>Value Score:</strong> ${valueScore.toFixed(2)}/100</p>
                        <p><strong>Recommendation:</strong> ${recommendation}</p>
                        <p><strong>Plans Under R5,000:</strong> ${affordablePlans.length} options available</p>
                    </div>
                    
                    <code style="margin-top: 15px;">-- Pattern matching for budget filtering
filterByBudget :: Int -> [Plan] -> [Plan]
filterByBudget maxBudget = filter (\\plan -> minPrice plan <= maxBudget)

-- Affordable options for ${data.name}
affordablePlans = ${JSON.stringify(affordablePlans.map(p => p.name), null, 2)}</code>
                </div>
            `;
            break;
    }
    
    document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
    content.classList.add('active');
}

// Initialize app on page load
window.onload = initializeApp;