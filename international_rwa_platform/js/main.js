// International RWA Platform JavaScript
// Author: MiniMax Agent
// Date: 2025-11-20

class RWAPlatform {
    constructor() {
        this.initializeApp();
        this.setupEventListeners();
        this.startPriceUpdates();
        this.initAnimations();
    }

    initializeApp() {
        console.log('🌍 Initializing International RWA Platform...');
        
        // Initialize platform data
        this.platformData = {
            markets: {
                middleEast: { size: '$800B', countries: 3, growth: '+15%' },
                southeastAsia: { size: '$1.2T', countries: 3, growth: '+12%' },
                africa: { size: '$500B', countries: 3, growth: '+18%' }
            },
            assets: {
                'BGT-Global': { price: 1847.50, change: 0.8, currency: 'USD' },
                'BINR-USD': { price: 1.000, change: 0.0, currency: 'USD' },
                'BINR-AED': { price: 3.672, change: 0.0, currency: 'AED' },
                'BINR-SGD': { price: 1.345, change: 0.0, currency: 'SGD' },
                'BINR-MYR': { price: 4.520, change: 0.0, currency: 'MYR' }
            },
            trading: {
                volume: 1250000000,
                transactions: 8945,
                uptime: 99.9,
                users: 125000
            }
        };

        // Regional compliance status
        this.complianceStatus = {
            singapore: { status: 'Approved', license: 'MAS Payment Service License' },
            uae: { status: 'Pending', license: 'SAMA VASP License' },
            malaysia: { status: 'In Progress', license: 'Bank Negara Digital Asset License' },
            southAfrica: { status: 'Planning', license: 'FSCA Virtual Asset License' }
        };

        // Update initial display
        this.updateDisplay();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', this.handleNavigation.bind(this));
        });

        // Buttons
        document.querySelectorAll('.btn-primary').forEach(btn => {
            btn.addEventListener('click', this.handlePrimaryAction.bind(this));
        });

        document.querySelectorAll('.btn-secondary').forEach(btn => {
            btn.addEventListener('click', this.handleSecondaryAction.bind(this));
        });

        document.querySelectorAll('.btn-outline').forEach(btn => {
            btn.addEventListener('click', this.handleOutlineAction.bind(this));
        });

        // Language selector
        const languageSelector = document.querySelector('.language-selector');
        if (languageSelector) {
            languageSelector.addEventListener('change', this.handleLanguageChange.bind(this));
        }

        // Scroll effects
        window.addEventListener('scroll', this.handleScroll.bind(this));

        // Market status updates
        this.setupMarketUpdates();
    }

    handleNavigation(event) {
        event.preventDefault();
        const target = event.currentTarget.getAttribute('href');
        
        if (target.startsWith('#')) {
            const element = document.querySelector(target);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }

    handlePrimaryAction(event) {
        const buttonText = event.currentTarget.textContent.trim();
        
        switch(buttonText) {
            case 'Launch Platform':
                this.launchPlatformDemo();
                break;
            case 'Start Trading':
                this.initiateTradingDemo();
                break;
            case 'Choose Pro':
            case 'Contact Sales':
                this.contactSales();
                break;
            case 'Schedule Consultation':
                this.scheduleConsultation();
                break;
            default:
                this.launchPlatformDemo();
        }
    }

    handleSecondaryAction(event) {
        const buttonText = event.currentTarget.textContent.trim();
        
        switch(buttonText) {
            case 'Watch Demo':
                this.showPlatformDemo();
                break;
            case 'Download Whitepaper':
                this.downloadWhitepaper();
                break;
            default:
                this.showPlatformDemo();
        }
    }

    handleOutlineAction(event) {
        const buttonText = event.currentTarget.textContent.trim();
        
        switch(buttonText) {
            case 'Learn More':
                this.showFeatureDetails(event.currentTarget);
                break;
            case 'Get Started':
                this.startStarterOnboarding();
                break;
            default:
                this.showFeatureDetails(event.currentTarget);
        }
    }

    handleLanguageChange(event) {
        const language = event.target.value;
        this.updateLanguage(language);
    }

    handleScroll() {
        const scrollY = window.scrollY;
        const header = document.querySelector('.header');
        
        // Header background opacity
        if (scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }

        // Animate elements on scroll
        this.animateOnScroll();
    }

    launchPlatformDemo() {
        this.showModal({
            title: '🚀 Platform Demo',
            content: this.createDemoContent(),
            actions: [
                { text: 'Start Trading Demo', action: () => this.initiateTradingDemo(), primary: true },
                { text: 'View Features', action: () => this.showFeatures(), secondary: true },
                { text: 'Close', action: () => this.closeModal(), secondary: true }
            ]
        });
    }

    initiateTradingDemo() {
        const tradingDemo = `
            <div class="trading-demo">
                <h3>📈 Live Trading Demo</h3>
                <div class="demo-controls">
                    <select id="assetSelect">
                        <option value="BGT-Global">BGT-Global (Gold Token)</option>
                        <option value="BINR-USD">BINR-USD (USD Stablecoin)</option>
                        <option value="BINR-AED">BINR-AED (AED Stablecoin)</option>
                        <option value="BINR-SGD">BINR-SGD (SGD Stablecoin)</option>
                    </select>
                    <input type="number" id="amountInput" placeholder="Amount" min="0.01" step="0.01">
                    <select id="currencySelect">
                        <option value="USD">USD</option>
                        <option value="AED">AED</option>
                        <option value="SGD">SGD</option>
                        <option value="MYR">MYR</option>
                    </select>
                </div>
                <div class="demo-info">
                    <div class="current-price">
                        <span>Current Price: </span>
                        <span id="currentPrice">Loading...</span>
                    </div>
                    <div class="demo-fees">
                        <small>Transaction Fee: 0.1% | Settlement: Instant</small>
                    </div>
                </div>
                <div class="demo-actions">
                    <button class="btn-primary" onclick="rwaPlatform.executeTrade('buy')">Buy</button>
                    <button class="btn-secondary" onclick="rwaPlatform.executeTrade('sell')">Sell</button>
                </div>
                <div id="tradeResult" class="trade-result" style="display: none;"></div>
            </div>
        `;
        
        this.showModal({
            title: '💰 Trading Platform Demo',
            content: tradingDemo,
            actions: [
                { text: 'Execute Trade', action: () => this.executeTradeDemo(), primary: true },
                { text: 'View Market Data', action: () => this.showMarketData(), secondary: true },
                { text: 'Close', action: () => this.closeModal(), secondary: true }
            ]
        });

        // Update demo with current prices
        this.updateDemoPrices();
    }

    executeTrade(direction) {
        const asset = document.getElementById('assetSelect').value;
        const amount = document.getElementById('amountInput').value;
        const currency = document.getElementById('currencySelect').value;

        if (!amount || amount <= 0) {
            this.showNotification('Please enter a valid amount', 'error');
            return;
        }

        const price = this.platformData.assets[asset]?.price || 0;
        const totalValue = (price * parseFloat(amount)).toFixed(2);
        const fee = (totalValue * 0.001).toFixed(2);
        
        const result = `
            <div class="trade-success">
                <h4>✅ Trade Executed Successfully!</h4>
                <p><strong>Direction:</strong> ${direction.toUpperCase()}</p>
                <p><strong>Asset:</strong> ${asset}</p>
                <p><strong>Amount:</strong> ${amount} ${currency}</p>
                <p><strong>Total Value:</strong> $${totalValue} USD</p>
                <p><strong>Fee:</strong> $${fee} USD</p>
                <p><strong>Net Amount:</strong> $${(totalValue - fee).toFixed(2)} USD</p>
                <div class="trade-timestamp">
                    <small>Executed at: ${new Date().toLocaleString()}</small>
                </div>
            </div>
        `;

        document.getElementById('tradeResult').innerHTML = result;
        document.getElementById('tradeResult').style.display = 'block';
        
        this.showNotification('Trade executed successfully!', 'success');
    }

    showFeatureDetails(button) {
        const featureCard = button.closest('.feature-card');
        const featureTitle = featureCard.querySelector('h3').textContent;
        
        const featureDetails = this.getFeatureDetails(featureTitle);
        
        this.showModal({
            title: `🔍 ${featureTitle}`,
            content: featureDetails,
            actions: [
                { text: 'Request Demo', action: () => this.requestFeatureDemo(featureTitle), primary: true },
                { text: 'View Documentation', action: () => this.showDocumentation(featureTitle), secondary: true },
                { text: 'Close', action: () => this.closeModal(), secondary: true }
            ]
        });
    }

    getFeatureDetails(title) {
        const features = {
            'Tokenized Gold System': `
                <div class="feature-details">
                    <h4>🌟 Cross-Border Gold Tokenization</h4>
                    <ul>
                        <li><strong>Real-time Pricing:</strong> Live LBMA gold prices updated every second</li>
                        <li><strong>Fractional Ownership:</strong> Invest from as little as $10 in gold</li>
                        <li><strong>Global Vault Network:</strong> Secure storage in Singapore, Dubai, London</li>
                        <li><strong>Instant Redemption:</strong> Convert tokens to physical gold in 24 hours</li>
                        <li><strong>Islamic Finance Compliance:</strong> Sharia-certified gold backing</li>
                        <li><strong>Multi-currency Support:</strong> Trade in USD, AED, SGD, MYR</li>
                    </ul>
                    <div class="feature-stats">
                        <div class="stat"><span>99.99%</span><small>Purity Verification</small></div>
                        <div class="stat"><span>24/7</span><small>Trading Available</small></div>
                        <div class="stat"><span>0.5%</span><small>Transaction Fee</small></div>
                    </div>
                </div>
            `,
            'Multi-Currency Stablecoins': `
                <div class="feature-details">
                    <h4>💰 Regulated Stablecoin Ecosystem</h4>
                    <ul>
                        <li><strong>1:1 Currency Backing:</strong> Fully collateralized with government securities</li>
                        <li><strong>Instant Settlement:</strong> Cross-border transfers in under 2 seconds</li>
                        <li><strong>Banking Integration:</strong> Direct integration with regional banks</li>
                        <li><strong>Regulatory Compliance:</strong> Full compliance with MAS, SAMA, BNM</li>
                        <li><strong>Interest Bearing:</strong> Earn 2-4% APY on stablecoin holdings</li>
                        <li><strong>Programmable Money:</strong> Smart contract automation</li>
                    </ul>
                    <div class="supported-currencies">
                        <h5>Supported Currencies:</h5>
                        <div class="currency-list">
                            <span>USD</span><span>AED</span><span>SGD</span><span>MYR</span>
                            <span>EUR</span><span>GBP</span><span>JPY</span><span>AUD</span>
                        </div>
                    </div>
                </div>
            `,
            'Enterprise Wallet System': `
                <div class="feature-details">
                    <h4>🔐 Institutional-Grade Security</h4>
                    <ul>
                        <li><strong>Multi-signature Security:</strong> 2-of-3, 3-of-5, 5-of-7 signature schemes</li>
                        <li><strong>Hardware Wallet Support:</strong> Ledger, Trezor integration</li>
                        <li><strong>Role-based Access:</strong> Granular permission controls</li>
                        <li><strong>Audit Trails:</strong> Complete transaction history</li>
                        <li><strong>API Integration:</strong> RESTful APIs for easy integration</li>
                        <li><strong>Compliance Automation:</strong> Auto AML/KYC compliance</li>
                    </ul>
                    <div class="security-features">
                        <h5>Security Features:</h5>
                        <div class="feature-grid">
                            <div>✅ Biometric Authentication</div>
                            <div>✅ Social Recovery</div>
                            <div>✅ Cold Storage Integration</div>
                            <div>✅ Insurance Coverage</div>
                        </div>
                    </div>
                </div>
            `,
            'Private Blockchain Network': `
                <div class="feature-details">
                    <h4>⛓️ High-Performance Blockchain Infrastructure</h4>
                    <ul>
                        <li><strong>High Throughput:</strong> 1,000+ transactions per second</li>
                        <li><strong>Fast Confirmation:</strong> Sub-2 second finality</li>
                        <li><strong>Cross-chain Bridges:</strong> Connect to Ethereum, Polygon, BSC</li>
                        <li><strong>Smart Contracts:</strong> Pre-built templates for common use cases</li>
                        <li><strong>Validator Network:</strong> Decentralized validator set</li>
                        <li><strong>Governance:</strong> On-chain voting and proposals</li>
                    </ul>
                    <div class="network-stats">
                        <div class="stat"><span>1000+</span><small>TPS Capacity</small></div>
                        <div class="stat"><span>&lt;2s</span><small>Block Time</small></div>
                        <div class="stat"><span>99.9%</span><small>Uptime SLA</small></div>
                    </div>
                </div>
            `,
            'Global Vault System': `
                <div class="feature-details">
                    <h4>🏦 International Vault Network</h4>
                    <ul>
                        <li><strong>Global Coverage:</strong> 15+ secure vault locations worldwide</li>
                        <li><strong>Real-time Tracking:</strong> 24/7 inventory monitoring</li>
                        <li><strong>Lloyd's Insurance:</strong> Comprehensive insurance coverage</li>
                        <li><strong>Multi-jurisdiction:</strong> Compliance in all operating regions</li>
                        <li><strong>Audit Ready:</strong> Complete documentation and reporting</li>
                        <li><strong>Cross-border Movement:</strong> Seamless international transfers</li>
                    </ul>
                    <div class="vault-locations">
                        <h5>Vault Locations:</h5>
                        <div class="location-grid">
                            <div>🇸🇬 Singapore</div>
                            <div>🇦🇪 Dubai</div>
                            <div>🇬🇧 London</div>
                            <div>🇨🇭 Zurich</div>
                            <div>🇺🇸 New York</div>
                            <div>🇭🇰 Hong Kong</div>
                        </div>
                    </div>
                </div>
            `,
            'Regulatory Compliance': `
                <div class="feature-details">
                    <h4>📋 Multi-Jurisdiction Compliance Framework</h4>
                    <ul>
                        <li><strong>Singapore (MAS):</strong> Payment Service License compliance</li>
                        <li><strong>UAE (SAMA):</strong> Virtual Asset Service Provider license</li>
                        <li><strong>Malaysia (BNM):</strong> Digital Asset Exchange regulations</li>
                        <li><strong>Islamic Finance:</strong> Sharia compliance certification</li>
                        <li><strong>AML/KYC:</strong> Automated compliance screening</li>
                        <li><strong>Audit Ready:</strong> Complete regulatory reporting</li>
                    </ul>
                    <div class="compliance-status">
                        <h5>Current Status:</h5>
                        <div class="status-grid">
                            <div class="status approved">✅ Singapore - Approved</div>
                            <div class="status pending">🟡 UAE - Pending</div>
                            <div class="status progress">🔄 Malaysia - In Progress</div>
                            <div class="status planning">📅 South Africa - Planning</div>
                        </div>
                    </div>
                </div>
            `
        };

        return features[title] || '<p>Feature details not available.</p>';
    }

    showMarketData() {
        const marketData = `
            <div class="market-data">
                <h3>📊 Real-Time Market Data</h3>
                <div class="market-grid">
                    <div class="market-item">
                        <h4>Gold (BGT-Global)</h4>
                        <span class="price">$1,847.50</span>
                        <span class="change positive">+0.8%</span>
                        <small>24h Volume: $125.4M</small>
                    </div>
                    <div class="market-item">
                        <h4>USD Stablecoin</h4>
                        <span class="price">$1.000</span>
                        <span class="change neutral">0.0%</span>
                        <small>Circulation: $2.1B</small>
                    </div>
                    <div class="market-item">
                        <h4>AED Stablecoin</h4>
                        <span class="price">AED 3.672</span>
                        <span class="change neutral">0.0%</span>
                        <small>Circulation: AED 850M</small>
                    </div>
                    <div class="market-item">
                        <h4>SGD Stablecoin</h4>
                        <span class="price">SGD 1.345</span>
                        <span class="change neutral">0.0%</span>
                        <small>Circulation: SGD 420M</small>
                    </div>
                </div>
                <div class="market-stats">
                    <div class="stat-item">
                        <h4>Total Volume</h4>
                        <span>$1.25B</span>
                        <small>Last 24h</small>
                    </div>
                    <div class="stat-item">
                        <h4>Active Users</h4>
                        <span>125,000</span>
                        <small>Registered</small>
                    </div>
                    <div class="stat-item">
                        <h4>Uptime</h4>
                        <span>99.9%</span>
                        <small>Last 30 days</small>
                    </div>
                </div>
            </div>
        `;

        this.updateModalContent(marketData);
    }

    startPriceUpdates() {
        // Update prices every 5 seconds
        setInterval(() => {
            this.updateAssetPrices();
        }, 5000);

        // Update market stats every 10 seconds
        setInterval(() => {
            this.updateMarketStats();
        }, 10000);
    }

    updateAssetPrices() {
        // Simulate price changes
        Object.keys(this.platformData.assets).forEach(asset => {
            const currentPrice = this.platformData.assets[asset].price;
            const change = (Math.random() - 0.5) * 0.02; // ±1% change
            this.platformData.assets[asset].price = currentPrice * (1 + change);
            
            // Update display if element exists
            const priceElement = document.querySelector(`[data-asset="${asset}"] .price`);
            if (priceElement) {
                priceElement.textContent = this.formatPrice(this.platformData.assets[asset].price);
            }
        });

        // Update hero dashboard prices
        this.updateDashboardPrices();
    }

    updateDashboardPrices() {
        const dashboard = document.querySelector('.platform-dashboard');
        if (!dashboard) return;

        const assetCards = dashboard.querySelectorAll('.asset-card');
        assetCards.forEach(card => {
            const assetName = card.querySelector('h4').textContent;
            const priceElement = card.querySelector('.price');
            
            if (this.platformData.assets[assetName]) {
                const price = this.platformData.assets[assetName].price;
                priceElement.textContent = this.formatPrice(price);
            }
        });
    }

    updateMarketStats() {
        // Simulate volume changes
        const currentVolume = this.platformData.trading.volume;
        const change = (Math.random() - 0.5) * 0.05; // ±2.5% change
        this.platformData.trading.volume = currentVolume * (1 + change);
    }

    updateDisplay() {
        this.updateDashboardPrices();
        this.updateComplianceStatus();
        this.updateMarketIndicators();
    }

    updateComplianceStatus() {
        const statusCards = document.querySelectorAll('.compliance-status');
        statusCards.forEach((card, index) => {
            const marketKey = Object.keys(this.complianceStatus)[index];
            if (marketKey && this.complianceStatus[marketKey]) {
                const status = this.complianceStatus[marketKey];
                card.innerHTML = `
                    <div class="status ${status.status.toLowerCase().replace(' ', '-')}">
                        ${this.getStatusIcon(status.status)} ${status.status}
                    </div>
                    <small>${status.license}</small>
                `;
            }
        });
    }

    getStatusIcon(status) {
        switch(status.toLowerCase()) {
            case 'approved': return '✅';
            case 'pending': return '🟡';
            case 'in progress': return '🔄';
            case 'planning': return '📅';
            default: return '❓';
        }
    }

    updateMarketIndicators() {
        const indicators = document.querySelectorAll('.market-indicators .indicator');
        indicators.forEach(indicator => {
            const change = (Math.random() - 0.5) * 6; // ±3% change
            const changePercent = change.toFixed(1);
            indicator.textContent = `${change >= 0 ? '+' : ''}${changePercent}%`;
            indicator.className = `indicator ${change >= 0 ? 'positive' : 'negative'}`;
        });
    }

    formatPrice(price) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(price);
    }

    setupMarketUpdates() {
        // Add hover effects to market cards
        document.querySelectorAll('.market-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.highlightMarket(card);
            });
            
            card.addEventListener('mouseleave', () => {
                this.removeHighlight(card);
            });
        });
    }

    highlightMarket(card) {
        card.style.transform = 'translateY(-5px) scale(1.02)';
        card.style.boxShadow = '0 20px 50px rgba(37, 99, 235, 0.2)';
    }

    removeHighlight(card) {
        card.style.transform = 'translateY(0) scale(1)';
        card.style.boxShadow = '';
    }

    initAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe all cards and sections
        document.querySelectorAll('.feature-card, .market-card, .pricing-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    animateOnScroll() {
        // Parallax effect for hero section
        const hero = document.querySelector('.hero');
        if (hero) {
            const scrolled = window.pageYOffset;
            hero.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    }

    // Modal System
    showModal(config) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${config.title}</h3>
                    <button class="modal-close" onclick="rwaPlatform.closeModal()">&times;</button>
                </div>
                <div class="modal-body">
                    ${config.content}
                </div>
                <div class="modal-actions">
                    ${config.actions.map((action, index) => 
                        `<button class="${action.primary ? 'btn-primary' : 'btn-secondary'}" 
                                onclick="rwaPlatform.handleModalAction('${action.text}', '${action.action}')">
                            ${action.text}
                        </button>`
                    ).join('')}
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        
        // Add modal styles
        this.addModalStyles();
    }

    closeModal() {
        const modal = document.querySelector('.modal-overlay');
        if (modal) {
            modal.remove();
        }
    }

    updateModalContent(content) {
        const modalBody = document.querySelector('.modal-body');
        if (modalBody) {
            modalBody.innerHTML = content;
        }
    }

    addModalStyles() {
        if (!document.querySelector('#modal-styles')) {
            const style = document.createElement('style');
            style.id = 'modal-styles';
            style.textContent = `
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.8);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                    animation: fadeIn 0.3s ease;
                }
                
                .modal-content {
                    background: white;
                    border-radius: 1rem;
                    max-width: 600px;
                    width: 90%;
                    max-height: 90vh;
                    overflow-y: auto;
                    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
                }
                
                .modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 2rem 2rem 1rem;
                    border-bottom: 1px solid #e5e7eb;
                }
                
                .modal-header h3 {
                    font-size: 1.5rem;
                    font-weight: 600;
                    color: #111827;
                }
                
                .modal-close {
                    background: none;
                    border: none;
                    font-size: 2rem;
                    color: #6b7280;
                    cursor: pointer;
                    padding: 0;
                    width: 2rem;
                    height: 2rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    transition: all 0.2s;
                }
                
                .modal-close:hover {
                    background: #f3f4f6;
                    color: #374151;
                }
                
                .modal-body {
                    padding: 2rem;
                }
                
                .modal-actions {
                    display: flex;
                    gap: 1rem;
                    padding: 1rem 2rem 2rem;
                    border-top: 1px solid #e5e7eb;
                    justify-content: flex-end;
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Notification System
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()">&times;</button>
            </div>
        `;

        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);

        // Add notification styles
        this.addNotificationStyles();
    }

    addNotificationStyles() {
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    background: white;
                    border-radius: 0.5rem;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                    padding: 1rem;
                    z-index: 10001;
                    animation: slideIn 0.3s ease;
                    border-left: 4px solid #2563eb;
                }
                
                .notification.success {
                    border-left-color: #059669;
                }
                
                .notification.error {
                    border-left-color: #dc2626;
                }
                
                .notification.warning {
                    border-left-color: #d97706;
                }
                
                .notification-content {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 1rem;
                }
                
                .notification-content button {
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    color: #6b7280;
                    cursor: pointer;
                    padding: 0;
                }
                
                @keyframes slideIn {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Contact and Sales Functions
    contactSales() {
        const contactForm = `
            <div class="contact-form">
                <h4>🚀 Ready to Get Started?</h4>
                <p>Fill out the form below and our team will contact you within 24 hours.</p>
                <form id="salesForm">
                    <input type="text" placeholder="Company Name" required>
                    <input type="text" placeholder="Contact Person" required>
                    <input type="email" placeholder="Email Address" required>
                    <input type="tel" placeholder="Phone Number" required>
                    <select required>
                        <option value="">Select Service Interest</option>
                        <option value="gold-tokenization">Gold Tokenization</option>
                        <option value="stablecoin">Stablecoin System</option>
                        <option value="wallet">Wallet System</option>
                        <option value="blockchain">Private Blockchain</option>
                        <option value="vault">Vault System</option>
                        <option value="consultancy">Consultancy</option>
                        <option value="full-ecosystem">Full Ecosystem</option>
                    </select>
                    <textarea placeholder="Tell us about your requirements..." rows="4"></textarea>
                    <button type="submit" class="btn-primary">Submit Inquiry</button>
                </form>
            </div>
        `;

        this.showModal({
            title: '💼 Enterprise Sales Contact',
            content: contactForm,
            actions: [
                { text: 'Schedule Call', action: () => this.scheduleSalesCall(), primary: true },
                { text: 'Download Brochure', action: () => this.downloadBrochure(), secondary: true },
                { text: 'Close', action: () => this.closeModal(), secondary: true }
            ]
        });

        // Handle form submission
        document.getElementById('salesForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitSalesInquiry(e);
        });
    }

    submitSalesInquiry(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        
        // Simulate form submission
        this.showNotification('Sales inquiry submitted successfully! We will contact you within 24 hours.', 'success');
        this.closeModal();
    }

    scheduleConsultation() {
        const consultationForm = `
            <div class="consultation-form">
                <h4>📅 Schedule Free Consultation</h4>
                <p>Book a 30-minute consultation with our blockchain experts to discuss your tokenization needs.</p>
                <form id="consultationForm">
                    <input type="text" placeholder="Your Name" required>
                    <input type="email" placeholder="Email Address" required>
                    <select required>
                        <option value="">Select Consultation Type</option>
                        <option value="strategy">Strategy Consultation</option>
                        <option value="technical">Technical Discussion</option>
                        <option value="compliance">Regulatory Guidance</option>
                        <option value="pricing">Pricing & Licensing</option>
                    </select>
                    <input type="datetime-local" required>
                    <select required>
                        <option value="">Preferred Time Zone</option>
                        <option value="SGT">Singapore (SGT)</option>
                        <option value="GST">Gulf Standard Time (GST)</option>
                        <option value="MYT">Malaysia Time (MYT)</option>
                        <option value="SAST">South Africa Time (SAST)</option>
                        <option value="UTC">UTC</option>
                    </select>
                    <textarea placeholder="What would you like to discuss?" rows="4" required></textarea>
                    <button type="submit" class="btn-primary">Book Consultation</button>
                </form>
            </div>
        `;

        this.showModal({
            title: '🎯 Free Consultation Booking',
            content: consultationForm,
            actions: [
                { text: 'Book Now', action: () => {}, primary: true },
                { text: 'View Availability', action: () => this.viewAvailability(), secondary: true },
                { text: 'Close', action: () => this.closeModal(), secondary: true }
            ]
        });

        // Handle form submission
        document.getElementById('consultationForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.bookConsultation(e);
        });
    }

    bookConsultation(event) {
        event.preventDefault();
        this.showNotification('Consultation booked successfully! Confirmation email sent.', 'success');
        this.closeModal();
    }

    downloadWhitepaper() {
        // Simulate whitepaper download
        this.showNotification('Whitepaper download started...', 'success');
        
        // In a real implementation, this would trigger an actual download
        setTimeout(() => {
            this.showNotification('Whitepaper downloaded successfully!', 'success');
        }, 2000);
    }

    downloadBrochure() {
        this.showNotification('Brochure download started...', 'success');
    }

    // Demo and Educational Functions
    createDemoContent() {
        return `
            <div class="platform-demo">
                <h4>🌍 Platform Overview</h4>
                <div class="demo-sections">
                    <div class="demo-section">
                        <h5>📊 Trading Platform</h5>
                        <p>Real-time trading with instant settlement across multiple asset classes.</p>
                        <button class="btn-outline" onclick="rwaPlatform.initiateTradingDemo()">Try Trading Demo</button>
                    </div>
                    <div class="demo-section">
                        <h5>💰 Multi-Currency Support</h5>
                        <p>Trade in USD, AED, SGD, MYR with full regulatory compliance.</p>
                        <button class="btn-outline" onclick="rwaPlatform.showCurrencyDemo()">View Currencies</button>
                    </div>
                    <div class="demo-section">
                        <h5>🔐 Security Features</h5>
                        <p>Enterprise-grade security with multi-signature wallets and audit trails.</p>
                        <button class="btn-outline" onclick="rwaPlatform.showSecurityDemo()">Security Demo</button>
                    </div>
                    <div class="demo-section">
                        <h5>📈 Market Data</h5>
                        <p>Live market data and analytics for informed decision making.</p>
                        <button class="btn-outline" onclick="rwaPlatform.showMarketData()">View Markets</button>
                    </div>
                </div>
            </div>
        `;
    }

    showCurrencyDemo() {
        const currencyDemo = `
            <div class="currency-demo">
                <h4>💱 Supported Currencies</h4>
                <div class="currency-grid">
                    <div class="currency-item">
                        <h5>🇺🇸 USD</h5>
                        <p>US Dollar</p>
                        <small>Primary trading currency</small>
                    </div>
                    <div class="currency-item">
                        <h5>🇦🇪 AED</h5>
                        <p>UAE Dirham</p>
                        <small>Middle East hub</small>
                    </div>
                    <div class="currency-item">
                        <h5>🇸🇬 SGD</h5>
                        <p>Singapore Dollar</p>
                        <small>ASEAN gateway</small>
                    </div>
                    <div class="currency-item">
                        <h5>🇲🇾 MYR</h5>
                        <p>Malaysian Ringgit</p>
                        <small>Regional expansion</small>
                    </div>
                </div>
            </div>
        `;

        this.updateModalContent(currencyDemo);
    }

    showSecurityDemo() {
        const securityDemo = `
            <div class="security-demo">
                <h4>🔐 Security Architecture</h4>
                <div class="security-features">
                    <div class="security-level">
                        <h5>Multi-Signature Wallets</h5>
                        <p>2-of-3, 3-of-5, 5-of-7 signature schemes for maximum security</p>
                        <div class="security-visual">
                            <div class="signature-scheme">2-of-3</div>
                            <div class="signature-scheme">3-of-5</div>
                            <div class="signature-scheme">5-of-7</div>
                        </div>
                    </div>
                    <div class="security-level">
                        <h5>Hardware Integration</h5>
                        <p>Support for Ledger, Trezor, and custom HSM solutions</p>
                        <div class="hardware-icons">
                            <span>💳 Ledger</span>
                            <span>🔐 Trezor</span>
                            <span>🏦 HSM</span>
                        </div>
                    </div>
                    <div class="security-level">
                        <h5>Insurance Coverage</h5>
                        <p>Comprehensive Lloyd's of London insurance up to $1B</p>
                    </div>
                </div>
            </div>
        `;

        this.updateModalContent(securityDemo);
    }

    executeTradeDemo() {
        // This would open the trading interface
        this.closeModal();
        this.initiateTradingDemo();
    }

    showFeatures() {
        // Scroll to features section
        document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
        this.closeModal();
    }

    requestFeatureDemo(featureTitle) {
        this.showNotification(`Demo request submitted for ${featureTitle}`, 'success');
        this.closeModal();
    }

    showDocumentation(featureTitle) {
        this.showNotification(`Documentation for ${featureTitle} will open in a new tab`, 'info');
        // In real implementation, this would open actual documentation
    }

    viewAvailability() {
        const availability = `
            <div class="availability-calendar">
                <h4>📅 Available Time Slots</h4>
                <p>Next 7 days availability for consultation calls:</p>
                <div class="time-slots">
                    <div class="day-slot">
                        <h5>Tomorrow</h5>
                        <div class="time-options">
                            <span>09:00 SGT</span>
                            <span>14:00 SGT</span>
                            <span>16:00 SGT</span>
                        </div>
                    </div>
                    <div class="day-slot">
                        <h5>Day After</h5>
                        <div class="time-options">
                            <span>10:00 GST</span>
                            <span>15:00 GST</span>
                        </div>
                    </div>
                    <div class="day-slot">
                        <h5>This Week</h5>
                        <div class="time-options">
                            <span>Multiple slots available</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.updateModalContent(availability);
    }

    scheduleSalesCall() {
        this.showNotification('Sales call scheduled! Calendar invitation sent.', 'success');
        this.closeModal();
    }

    updateLanguage(language) {
        const translations = {
            en: {
                'Global RWA Platform': 'Global RWA Platform',
                'Tokenize Real-World Assets for Global Markets': 'Tokenize Real-World Assets for Global Markets',
                'Learn More': 'Learn More',
                'Get Started': 'Get Started'
            },
            ar: {
                'Global RWA Platform': 'منصة الأصول العالمية',
                'Tokenize Real-World Assets for Global Markets': 'تمكين الأصول العالمية للأسواق العالمية',
                'Learn More': 'اعرف المزيد',
                'Get Started': 'ابدأ الآن'
            },
            zh: {
                'Global RWA Platform': '全球RWA平台',
                'Tokenize Real-World Assets for Global Markets': '为全球市场代币化现实世界资产',
                'Learn More': '了解更多',
                'Get Started': '开始使用'
            },
            ms: {
                'Global RWA Platform': 'Platform RWA Global',
                'Tokenize Real-World Assets for Global Markets': 'Tokenisasi Aset Dunia Nyata untuk Pasaran Global',
                'Learn More': 'Ketahui Lebih Lanjut',
                'Get Started': 'Mula Sekarang'
            }
        };

        const currentTranslation = translations[language] || translations.en;
        
        // Update visible text (simplified example)
        Object.keys(currentTranslation).forEach(key => {
            const elements = document.querySelectorAll(`[data-translate="${key}"]`);
            elements.forEach(el => el.textContent = currentTranslation[key]);
        });

        this.showNotification(`Language changed to ${language.toUpperCase()}`, 'success');
    }
}

// Initialize the platform when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.rwaPlatform = new RWAPlatform();
    console.log('🌍 International RWA Platform initialized successfully!');
});

// Export for testing purposes
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RWAPlatform;
}