// 1. MOUSE SPOTLIGHT
document.addEventListener('mousemove', (e) => {
    document.body.style.setProperty('--mouse-x', `${e.clientX}px`);
    document.body.style.setProperty('--mouse-y', `${e.clientY}px`);
});

// 2. SCROLL REVEAL
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal-el').forEach(el => observer.observe(el));

window.onload = () => {
    document.querySelectorAll('.intro-section .reveal-el').forEach(el => el.classList.add('active'));
};

// 3. FORM VALIDATION
let currentTab = 0;
const tabs = document.getElementsByClassName("tab");
document.getElementById("systemTimestamp").value = new Date().toISOString();
const today = new Date().toISOString().split('T')[0];
document.getElementById("dob").setAttribute('max', today);

showTab(currentTab);

function showTab(n) {
    tabs[n].style.display = "block";
    document.getElementById("prevBtn").style.visibility = n == 0 ? "hidden" : "visible";
    if (n == (tabs.length - 1)) {
        document.getElementById("nextBtn").innerHTML = "Submit";
    } else {
        document.getElementById("nextBtn").innerHTML = "Next";
    }
    updateProgressBar(n);
}

function nextPrev(n) {
    if (n == 1 && !validateForm()) return false;
    tabs[currentTab].style.display = "none";
    currentTab += n;
    if (currentTab >= tabs.length) {
        alert("🎉 Submission Successful!\nID: " + document.getElementById("systemTimestamp").value);
        location.reload();
        return false;
    }
    showTab(currentTab);
}

function validateForm() {
    let valid = true;
    const currentInputs = tabs[currentTab].querySelectorAll("input, select");
    currentInputs.forEach(input => {
        let errorMsg = getErrorMsg(input);
        if (errorMsg) errorMsg.style.display = "none";
        input.classList.remove("invalid", "valid");
        if (!input.checkValidity()) {
            input.classList.add("invalid");
            if (errorMsg) errorMsg.style.display = "block";
            valid = false;
        } else {
            if(input.type !== "checkbox" && input.type !== "radio") input.classList.add("valid");
        }
    });

    if (currentTab === 0) { 
        const nameInput = document.getElementById("fullname");
        const nameError = nameInput.parentElement.querySelector(".error-msg");
        if (nameInput.value.trim().length < 3) {
            nameInput.classList.add("invalid");
            if(nameError) nameError.style.display = "block";
            valid = false;
        }
    }

    if (currentTab === 1) { 
        const name = document.getElementById("fullname").value;
        const pass = document.getElementById("password");
        const confirm = document.getElementById("confirm_password");
        const passErr = document.getElementById("passErrorMsg");
        if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\W).{8,}$/.test(pass.value)) {
            pass.classList.add("invalid");
            passErr.innerText = "Min 8 chars, Upper, Lower & Special required.";
            passErr.style.display = "block";
            valid = false;
        } else if (containsName(name, pass.value)) {
            pass.classList.add("invalid");
            passErr.innerText = "Password cannot contain your name.";
            passErr.style.display = "block";
            valid = false;
        }
        if (pass.value !== confirm.value) {
            confirm.classList.add("invalid");
            confirm.parentElement.querySelector(".error-msg").style.display = "block";
            valid = false;
        }
    }
    return valid;
}

function getErrorMsg(input) {
    let parent = input.parentElement;
    if (parent.classList.contains("phone-wrapper")) parent = parent.parentElement;
    return parent.querySelector(".error-msg");
}

function containsName(name, pass) {
    if (!name) return false;
    const parts = name.trim().split(/\s+/);
    for (let p of parts) {
        if (p.length >= 3 && pass.toLowerCase().includes(p.toLowerCase())) return true;
    }
    return false;
}

function updateProgressBar(n) {
    const steps = document.getElementsByClassName("step");
    document.getElementById("progressFill").style.width = ((n / (steps.length - 1)) * 100) + "%";
    for (let i = 0; i < steps.length; i++) {
        steps[i].className = steps[i].className.replace(" active", "").replace(" finish", "");
        if (i < n) steps[i].className += " finish";
    }
    steps[n].className += " active";
}

// AUTO AGE CALCULATION
const dobInput = document.getElementById("dob");
const ageInput = document.getElementById("age");

dobInput.addEventListener("change", function() {
    const dobValue = this.value;
    if(!dobValue) return;

    const dobDate = new Date(dobValue);
    const todayDate = new Date();

    let age = todayDate.getFullYear() - dobDate.getFullYear();
    const monthDiff = todayDate.getMonth() - dobDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && todayDate.getDate() < dobDate.getDate())) {
        age--;
    }

    ageInput.value = age;

    const ageError = ageInput.parentElement.querySelector(".error-msg");
    ageInput.classList.remove("valid", "invalid");
    if(ageError) ageError.style.display = "none";

    if (age < 18 || age > 100) {
        ageInput.classList.add("invalid");
        if(ageError) {
            ageError.innerText = `Calculated age is ${age}. Must be 18-100.`;
            ageError.style.display = "block";
        }
    } else {
        ageInput.classList.add("valid");
    }
});