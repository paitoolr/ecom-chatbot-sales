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

function handleFormSubmit(event) {
    event.preventDefault();
    
    const owner = document.getElementById('shop-owner').value;
    const name = document.getElementById('shop-name').value;
    const tel = document.getElementById('shop-tel').value;
    const platform = document.getElementById('shop-platform').value;
    const packageVal = document.getElementById('shop-package').value;
    
    console.log("📝 New Lead Form Registered:", {
        owner,
        name,
        tel,
        platform,
        packageVal,
        time: new Date().toLocaleString()
    });
    
    // Smooth transition
    const form = document.getElementById('lead-form');
    const successBox = document.getElementById('success-box');
    
    form.style.display = 'none';
    successBox.style.display = 'block';
}
