// 🧠 E-commerce AI Chatbot Sales Page - Interactive Frontend Logic

function selectPackage(packageName) {
    const select = document.getElementById('shop-package');
    if (select) {
        select.value = packageName;
    }
    
    // Smooth scroll to register section
    const registerSec = document.getElementById('register');
    if (registerSec) {
        registerSec.scrollIntoView({ behavior: 'smooth' });
    }
}

async function handleFormSubmit(event) {
    event.preventDefault();
    
    const submitBtn = event.target.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '⏳ กำลังประมวลผลข้อมูล...';
    submitBtn.disabled = true;

    const owner = document.getElementById('shop-owner').value;
    const name = document.getElementById('shop-name').value;
    const tel = document.getElementById('shop-tel').value;
    const platform = document.getElementById('shop-platform').value;
    const packageVal = document.getElementById('shop-package').value;
    
    const leadData = {
        owner,
        name,
        tel,
        platform,
        packageVal
    };

    console.log("📝 Sending New Lead to Server:", leadData);
    
    try {
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(leadData)
        });
        
        const result = await response.json();
        if (response.ok && result.success) {
            console.log("✅ Registration saved and Telegram notified!");
        } else {
            console.error("⚠️ Failed to notify Telegram:", result.error);
        }
    } catch (err) {
        console.error("❌ Network error during registration:", err);
    } finally {
        // Smooth transition to success box anyway to avoid blocking the user
        const form = document.getElementById('lead-form');
        const successBox = document.getElementById('success-box');
        
        form.style.display = 'none';
        successBox.style.display = 'block';
    }
}

