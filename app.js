// GSAP Registration
gsap.registerPlugin(ScrollTrigger);

// Global Variables
const INQUIRY_SHEET_URL = 'YOUR_INQUIRY_GOOGLE_SHEET_URL_HERE';
const CONTACT_SHEET_URL = 'YOUR_CONTACT_GOOGLE_SHEET_URL_HERE';

// Navigation
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');
const brokerBtn = document.getElementById('brokerBtn');
const brokerIconBtn = document.getElementById('brokerIconBtn');
const brokerDropdown = document.getElementById('brokerDropdown');

// Hamburger Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

// Broker Dropdown Toggle (Desktop)
brokerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    brokerDropdown.classList.toggle('active');
});

// Broker Dropdown Toggle (Mobile)
brokerIconBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    brokerDropdown.classList.toggle('active');
});

// Close dropdown when clicking outside
document.addEventListener('click', () => {
    brokerDropdown.classList.remove('active');
});

brokerDropdown.addEventListener('click', (e) => {
    e.stopPropagation();
});

// Broker Button Shake Animation
setInterval(() => {
    brokerBtn.classList.add('shake');
    setTimeout(() => {
        brokerBtn.classList.remove('shake');
    }, 500);
}, 2000);

// Inquiry Form Popup
const inquiryBtn = document.getElementById('inquiryBtn');
const inquiryPopup = document.getElementById('inquiryPopup');
const closeInquiry = document.getElementById('closeInquiry');
const inquiryForm = document.getElementById('inquiryForm');

inquiryBtn.addEventListener('click', () => {
    inquiryPopup.classList.add('active');
    gsap.from('.popup-form', {
        scale: 0.5,
        opacity: 0,
        duration: 0.5,
        ease: 'back.out(1.7)'
    });
});

closeInquiry.addEventListener('click', () => {
    inquiryPopup.classList.remove('active');
});

inquiryPopup.addEventListener('click', (e) => {
    if (e.target === inquiryPopup) {
        inquiryPopup.classList.remove('active');
    }
});

// Inquiry Form Submission
inquiryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(inquiryForm);
    const data = {
        Name: formData.get('name'),
        Mobile: formData.get('mobile'),
        Email: formData.get('email'),
        Service: formData.get('service'),
        Message: formData.get('message'),
        Timestamp: new Date().toLocaleString()
    };
    
    try {
        await submitToGoogleSheets(INQUIRY_SHEET_URL, data);
        alert('Thank you! Your inquiry has been submitted successfully.');
        inquiryForm.reset();
        inquiryPopup.classList.remove('active');
    } catch (error) {
        console.error('Error submitting form:', error);
        alert('There was an error submitting your inquiry. Please try again.');
    }
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = {
        Name: formData.get('name'),
        Mobile: formData.get('mobile'),
        Email: formData.get('email'),
        Message: formData.get('message'),
        Timestamp: new Date().toLocaleString()
    };
    
    try {
        await submitToGoogleSheets(CONTACT_SHEET_URL, data);
        alert('Thank you! Your message has been sent successfully.');
        contactForm.reset();
    } catch (error) {
        console.error('Error submitting form:', error);
        alert('There was an error sending your message. Please try again.');
    }
});

// Google Sheets Submission Function
async function submitToGoogleSheets(url, data) {
    // Note: The URL should be the web app URL from your Google Apps Script deployment
    const response = await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    });
    return response;
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all FAQs
        faqItems.forEach(faq => faq.classList.remove('active'));
        
        // Open clicked FAQ if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Modal Functions
function openModal(type) {
    const modal = document.getElementById(`${type}Modal`);
    modal.classList.add('active');
    gsap.from(`#${type}Modal .modal-content`, {
        scale: 0.5,
        opacity: 0,
        duration: 0.5,
        ease: 'back.out(1.7)'
    });
}

function closeModal(type) {
    const modal = document.getElementById(`${type}Modal`);
    modal.classList.remove('active');
}

// Blog Functions
const blogContent = {
    forex: {
        title: 'Understanding Forex Market Trends',
        content: `
            <h3>Introduction to Forex Trading</h3>
            <p>The foreign exchange (Forex) market is the largest and most liquid financial market in the world, with a daily trading volume exceeding $6 trillion. Understanding forex trends is crucial for successful trading.</p>
            
            <h3>Key Factors Affecting Forex</h3>
            <ul>
                <li>Economic indicators and data releases</li>
                <li>Central bank policies and interest rates</li>
                <li>Geopolitical events and market sentiment</li>
                <li>Technical analysis and chart patterns</li>
            </ul>
            
            <h3>Trading Strategies</h3>
            <p>At OnlyyLive, we employ a combination of fundamental and technical analysis to identify high-probability trading opportunities. Our AI-powered systems analyze multiple timeframes and currency pairs simultaneously.</p>
            
            <h3>Risk Management</h3>
            <p>Proper risk management is essential in forex trading. We recommend risking no more than 1-2% of your capital per trade and always using stop-loss orders.</p>
        `
    },
    crypto: {
        title: 'Cryptocurrency Investment Guide',
        content: `
            <h3>The Crypto Revolution</h3>
            <p>Cryptocurrencies have transformed the financial landscape, offering decentralized, transparent, and secure digital assets. Bitcoin, Ethereum, and thousands of altcoins present unique investment opportunities.</p>
            
            <h3>Investment Strategies</h3>
            <ul>
                <li>Long-term holding (HODLing)</li>
                <li>Dollar-cost averaging (DCA)</li>
                <li>Active trading and swing trading</li>
                <li>Staking and yield farming</li>
            </ul>
            
            <h3>Market Analysis</h3>
            <p>Our team combines on-chain analytics, technical indicators, and market sentiment analysis to provide comprehensive crypto insights. We track wallet movements, exchange flows, and developer activity.</p>
            
            <h3>Security Best Practices</h3>
            <p>Always use hardware wallets for long-term storage, enable two-factor authentication, and never share your private keys. OnlyyLive prioritizes security in all crypto operations.</p>
        `
    },
    ai: {
        title: 'AI in Trading: The Future',
        content: `
            <h3>The AI Revolution in Finance</h3>
            <p>Artificial Intelligence and Machine Learning are revolutionizing trading strategies, enabling faster analysis, pattern recognition, and decision-making that surpasses human capabilities.</p>
            
            <h3>AI Applications in Trading</h3>
            <ul>
                <li>Predictive analytics and forecasting</li>
                <li>Algorithmic trading and execution</li>
                <li>Sentiment analysis from news and social media</li>
                <li>Risk assessment and portfolio optimization</li>
            </ul>
            
            <h3>OnlyyLive AI Systems</h3>
            <p>Our proprietary AI systems analyze millions of data points across multiple markets, identifying correlations and opportunities invisible to traditional analysis. We combine neural networks with deep learning models.</p>
            
            <h3>Human + AI Synergy</h3>
            <p>While AI provides powerful analytical capabilities, human expertise remains crucial for strategy development, risk management, and adapting to unprecedented market conditions.</p>
        `
    },
    technical: {
        title: 'Technical Analysis Mastery',
        content: `
            <h3>The Art and Science of Technical Analysis</h3>
            <p>Technical analysis involves studying price charts, patterns, and indicators to forecast future market movements. It's a cornerstone of successful trading across all asset classes.</p>
            
            <h3>Essential Chart Patterns</h3>
            <ul>
                <li>Head and Shoulders, Double Tops/Bottoms</li>
                <li>Triangles, Flags, and Pennants</li>
                <li>Support and Resistance levels</li>
                <li>Trend lines and channels</li>
            </ul>
            
            <h3>Key Technical Indicators</h3>
            <p>We utilize a comprehensive suite of indicators including Moving Averages, RSI, MACD, Bollinger Bands, Fibonacci retracements, and Volume analysis to confirm trading signals.</p>
            
            <h3>Multi-Timeframe Analysis</h3>
            <p>OnlyyLive employs multi-timeframe analysis, examining charts from monthly to intraday periods to identify trends, entry points, and exit strategies with higher probability success rates.</p>
        `
    },
    risk: {
        title: 'Risk Management Essentials',
        content: `
            <h3>The Foundation of Trading Success</h3>
            <p>Risk management is the most important aspect of trading. It's not about how much you can make, but how much you can afford to lose while staying in the game.</p>
            
            <h3>Core Risk Management Principles</h3>
            <ul>
                <li>Never risk more than 1-2% per trade</li>
                <li>Use stop-loss orders on every position</li>
                <li>Diversify across assets and strategies</li>
                <li>Maintain proper position sizing</li>
            </ul>
            
            <h3>Portfolio Risk Assessment</h3>
            <p>OnlyyLive conducts comprehensive risk assessments, analyzing correlation between assets, market exposure, and potential drawdown scenarios. We stress-test portfolios against historical events.</p>
            
            <h3>Psychological Discipline</h3>
            <p>Emotional control is crucial. We help clients develop trading plans, set realistic goals, and maintain discipline even during volatile market conditions.</p>
        `
    },
    global: {
        title: 'Global Market Insights',
        content: `
            <h3>Understanding Global Markets</h3>
            <p>Global financial markets are interconnected ecosystems influenced by economic data, central bank policies, geopolitical events, and market sentiment across different time zones.</p>
            
            <h3>Key Market Drivers</h3>
            <ul>
                <li>GDP growth and economic indicators</li>
                <li>Interest rate decisions and monetary policy</li>
                <li>Trade relations and geopolitical tensions</li>
                <li>Currency movements and commodity prices</li>
            </ul>
            
            <h3>Regional Market Analysis</h3>
            <p>OnlyyLive provides coverage of major markets including the US, Europe, Asia-Pacific, and emerging markets. We track indices, bonds, commodities, and currencies across all regions.</p>
            
            <h3>Macroeconomic Trends</h3>
            <p>Our research desk monitors inflation trends, employment data, manufacturing indices, and consumer sentiment to identify macro trends that drive long-term market movements.</p>
        `
    }
};

function openBlog(blogType) {
    const modal = document.getElementById('blogModal');
    const content = document.getElementById('blogContent');
    const blog = blogContent[blogType];
    
    if (blog) {
        content.innerHTML = `
            <h2>${blog.title}</h2>
            ${blog.content}
        `;
        modal.classList.add('active');
        gsap.from('#blogModal .modal-content', {
            scale: 0.5,
            opacity: 0,
            duration: 0.5,
            ease: 'back.out(1.7)'
        });
    }
}

function closeBlogModal() {
    const modal = document.getElementById('blogModal');
    modal.classList.remove('active');
}

// Close modals when clicking outside
document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});

// GSAP Animations
gsap.from('.home-left', {
    opacity: 0,
    x: -100,
    duration: 1,
    delay: 0.3
});

gsap.from('.home-right', {
    opacity: 0,
    x: 100,
    duration: 1,
    delay: 0.3
});

// Scroll Trigger Animations
gsap.utils.toArray('.core-card').forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: index * 0.1
    });
});

gsap.utils.toArray('.service-card').forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: index * 0.1
    });
});

gsap.utils.toArray('.blog-card').forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        delay: index * 0.1
    });
});

gsap.utils.toArray('.gallery-item').forEach((item, index) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        scale: 0.8,
        duration: 0.5,
        delay: index * 0.05
    });
});

// Section Title Animations
gsap.utils.toArray('.section-title').forEach(title => {
    gsap.from(title, {
        scrollTrigger: {
            trigger: title,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 30,
        duration: 0.8
    });
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar Scroll Effect
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Console log for Google Sheets integration instructions
console.log(`
===========================================
GOOGLE SHEETS INTEGRATION INSTRUCTIONS
===========================================

1. Create two Google Sheets (one for Inquiry, one for Contact)

2. In each sheet, go to Extensions > Apps Script

3. Paste this code in the Apps Script editor:

-------------------------------------------
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // Get headers from first row or create them
    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    if (headers.length === 0 || headers[0] === '') {
      headers = Object.keys(data);
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    }
    
    // Prepare row data
    var rowData = headers.map(function(header) {
      return data[header] || '';
    });
    
    // Append data
    sheet.appendRow(rowData);
    
    return ContentService.createTextOutput(JSON.stringify({result: 'success'}));
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({result: 'error', error: error.toString()}));
  }
}
-------------------------------------------

4. Click 'Deploy' > 'New deployment'
5. Select 'Web app' as deployment type
6. Set 'Execute as' to 'Me'
7. Set 'Who has access' to 'Anyone'
8. Click 'Deploy' and copy the Web App URL

9. In app.js, replace:
   - INQUIRY_SHEET_URL with your inquiry form Web App URL
   - CONTACT_SHEET_URL with your contact form Web App URL

10. Test the forms to ensure data is being submitted

===========================================
`);