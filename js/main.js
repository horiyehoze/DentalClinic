//======================================================
// main.js
//======================================================

// Sticky Header

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>80){

header.style.background="#ffffff";

header.style.boxShadow="0 10px 30px rgba(0,0,0,.08)";

}else{

header.style.background="rgba(255,255,255,.95)";

header.style.boxShadow="0 5px 20px rgba(0,0,0,.08)";

}

});

//======================================================
// Counter Animation
//======================================================

const counters=document.querySelectorAll(".stat h3");

const speed=200;

const runCounter=()=>{

counters.forEach(counter=>{

const update=()=>{

const target=Number(counter.innerText.replace("+",""));

const current=Number(counter.getAttribute("data-count"))||0;

const increment=Math.ceil(target/speed);

if(current<target){

const next=Math.min(current+increment,target);

counter.setAttribute("data-count",next);

counter.innerText="+"+next;

requestAnimationFrame(update);

}

}

update();

});

}

const statSection=document.querySelector(".statistics");

let started=false;

window.addEventListener("scroll",()=>{

if(!statSection)return;

const top=statSection.offsetTop-400;

if(window.scrollY>=top && !started){

started=true;

runCounter();

}

});

//======================================================
// Fade Animation
//======================================================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".card").forEach(el=>{

el.classList.add("fade-up");

observer.observe(el);

});

document.querySelectorAll(".doctor").forEach(el=>{

el.classList.add("zoom");

observer.observe(el);

});

document.querySelectorAll(".service").forEach(el=>{

el.classList.add("fade-up");

observer.observe(el);

});

document.querySelectorAll(".why-card").forEach(el=>{

el.classList.add("fade-up");

observer.observe(el);

});

document.querySelectorAll(".testimonial").forEach(el=>{

el.classList.add("left");

observer.observe(el);

});

//======================================================
// Smooth Scroll
//======================================================

document.querySelectorAll("a[href^='#']").forEach(link=>{

link.addEventListener("click",function(e){

const target=document.querySelector(this.getAttribute("href"));

if(target){

e.preventDefault();

target.scrollIntoView({

behavior:"smooth"

});

}

});

});





//======================================================
// Doctor Button
//======================================================

document.querySelectorAll(".doctor a").forEach(btn=>{

btn.onclick=function(e){

e.preventDefault();

alert("صفحه اختصاصی پزشک در ادامه پروژه ساخته خواهد شد.");

}

});

//======================================================
// Footer Year
//======================================================

const year=new Date().getFullYear();

const copy=document.querySelector(".copyright p");

if(copy){

copy.innerHTML="© "+year+" تمامی حقوق این سامانه محفوظ است.";

}


//======================================================
// Mobile Menu
//======================================================

const nav = document.querySelector("nav");
const logo = document.querySelector(".logo");

if (nav && logo) {

    const menu = document.createElement("div");

    menu.innerHTML = '<i class="fa-solid fa-bars"></i>';
    menu.className = "mobile-menu";

    logo.after(menu);

    menu.onclick = function () {
        nav.classList.toggle("active");
    };

}
const appointmentForm = document.querySelector(".appointment-form");

if (appointmentForm) {

    appointmentForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = appointmentForm.querySelectorAll("input,select,textarea");

        const appointment = {
            fullname: inputs[0].value,
            phone: inputs[1].value,
            nationalCode: inputs[2].value,
            doctor: inputs[3].value,
            date: inputs[4].value,
            time: inputs[5].value,
            treatment: inputs[6].value,
            description: inputs[7].value
        };

        const appointments =
            JSON.parse(localStorage.getItem("appointments")) || [];
if (
    appointment.fullname === "" ||
    appointment.phone === "" ||
    appointment.nationalCode === "" ||
    appointment.date === "" ||
    appointment.time === ""
) {
    alert("لطفاً تمام فیلدهای ضروری را تکمیل کنید.");
    return;
}
const duplicate = appointments.find(item =>

    item.doctor === appointment.doctor &&
    item.date === appointment.date &&
    item.time === appointment.time

);

if (duplicate) {

    alert("این ساعت قبلاً برای این پزشک رزرو شده است.");

    return;

}
        appointments.push(appointment);

        localStorage.setItem(
            "appointments",
            JSON.stringify(appointments)
        );

        alert("نوبت با موفقیت ثبت شد ✅");

        appointmentForm.reset();

    });

}


//=====================================
// Login Form
//=====================================

const loginForm=document.querySelector(".login-form");

if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();

alert("در نسخه نهایی، احراز هویت کاربران و ورود به پنل اختصاصی انجام خواهد شد.");

});

}
//=====================================
// Register Form
//=====================================

const registerForm=document.querySelector(".register-form");

if(registerForm){

registerForm.addEventListener("submit",function(e){

e.preventDefault();

alert("ثبت نام با موفقیت انجام شد. در نسخه نهایی اطلاعات در دیتابیس ذخیره و حساب کاربری ایجاد می‌شود.");

});

}
//=====================================
// Dashboard Cards
//=====================================

const quickCards=document.querySelectorAll(".quick-card");

quickCards.forEach(card=>{

card.addEventListener("click",()=>{

alert("این بخش در نسخه نهایی به ماژول مربوطه متصل خواهد شد.");

});

});
//=====================================
// Doctor Dashboard
//=====================================

const doctorCards=document.querySelectorAll(".dash-card");

doctorCards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-8px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0)";

});

});
//=====================================
// Secretary Dashboard
//=====================================

const secretaryCards=document.querySelectorAll(".secretary-card");

secretaryCards.forEach(card=>{

card.addEventListener("click",()=>{

alert("این بخش در نسخه نهایی به ماژول مربوطه متصل خواهد شد.");

});

});
//=====================================
// Admin Dashboard
//=====================================

const adminCards=document.querySelectorAll(".quick-card");

adminCards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.background="#0d6efd";
card.style.color="#fff";

});

card.addEventListener("mouseleave",()=>{

card.style.background="#fff";
card.style.color="#000";

});

});
//================================
// Appointment Management
//================================

document.querySelectorAll(".edit-btn").forEach(btn=>{

btn.onclick=function(){

alert("ویرایش نوبت");

}

});

document.querySelectorAll(".delete-btn").forEach(btn=>{

btn.onclick=function(){

if(confirm("آیا از لغو این نوبت مطمئن هستید؟")){

alert("نوبت لغو شد");

}

}

});
//=====================================
// Services Page
//=====================================

document.querySelectorAll(".service-item").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.boxShadow="0 20px 40px rgba(13,110,253,.2)";

});

card.addEventListener("mouseleave",()=>{

card.style.boxShadow="0 10px 25px rgba(0,0,0,.08)";

});

});
//=====================================
// Contact Form
//=====================================

const contactForm=document.querySelector(".contact-form form");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

alert("پیام شما با موفقیت ارسال شد.");

});

}
//=====================================
// Profile Page
//=====================================

const profileForm=document.querySelector(".profile-form");

if(profileForm){

profileForm.addEventListener("submit",function(e){

e.preventDefault();

alert("اطلاعات پروفایل با موفقیت ذخیره شد.");

});

}
//=====================================
// Patient Management
//=====================================

document.querySelectorAll(".view-btn").forEach(btn=>{

btn.addEventListener("click",()=>{

alert("پرونده بیمار باز خواهد شد.");

});

});

document.querySelectorAll(".edit-btn").forEach(btn=>{

btn.addEventListener("click",()=>{

alert("ویرایش اطلاعات بیمار");

});

});

document.querySelectorAll(".delete-btn").forEach(btn=>{

btn.addEventListener("click",()=>{

if(confirm("آیا از حذف بیمار مطمئن هستید؟")){

alert("بیمار حذف شد.");

}

});

});
//=====================================
// Doctor Management
//=====================================

const doctorButtons=document.querySelectorAll(".doctor-table button");

doctorButtons.forEach(button=>{

button.addEventListener("click",function(){

alert(this.innerText);

});

});
//=====================================
// Treatment Management
//=====================================

document.querySelectorAll(".treatment-table button").forEach(button=>{

button.addEventListener("click",function(){

alert(this.innerText);

});

});
//=====================================
// Finance Page
//=====================================

document.querySelectorAll(".print-btn").forEach(button=>{

button.addEventListener("click",()=>{

window.print();

});

});
//=====================================
// Reports Page
//=====================================

const excelBtn=document.querySelector(".excel-btn");

if(excelBtn){

excelBtn.addEventListener("click",()=>{

alert("در نسخه نهایی فایل Excel تولید خواهد شد.");

});

}

const pdfBtn=document.querySelector(".pdf-btn");

if(pdfBtn){

pdfBtn.addEventListener("click",()=>{

alert("در نسخه نهایی فایل PDF تولید خواهد شد.");

});

}
//=====================================
// Settings Page
//=====================================

const settingsForm=document.querySelector(".settings-form");

if(settingsForm){

settingsForm.addEventListener("submit",function(e){

e.preventDefault();

alert("تنظیمات با موفقیت ذخیره شد.");

});

}
//=====================================
// Radiology Page
//=====================================

document.querySelectorAll(".download-btn").forEach(btn=>{

btn.addEventListener("click",()=>{

alert("دانلود تصویر در نسخه نهایی فعال خواهد شد.");

});

});

document.querySelectorAll(".xray-card .view-btn").forEach(btn=>{

btn.addEventListener("click",()=>{

alert("نمایش تصویر در اندازه بزرگ.");

});

});
//=====================================
// Prescription Page
//=====================================

const prescriptionForm=document.querySelector(".prescription-form");

if(prescriptionForm){

prescriptionForm.addEventListener("submit",function(e){

e.preventDefault();

alert("نسخه با موفقیت ذخیره شد.");

});

}
//=====================================
// SMS Page
//=====================================

const smsForm=document.querySelector(".sms-form");

if(smsForm){

smsForm.addEventListener("submit",function(e){

e.preventDefault();

alert("پیامک با موفقیت ارسال شد.");

});

}
//=====================================
// Payment Page
//=====================================

const paymentForm=document.querySelector(".payment-form");

if(paymentForm){

paymentForm.addEventListener("submit",function(e){

e.preventDefault();

alert("پرداخت با موفقیت ثبت شد.");

});

}
//=====================================
// Insurance Page
//=====================================

const insuranceForm=document.querySelector(".insurance-form");

if(insuranceForm){

insuranceForm.addEventListener("submit",function(e){

e.preventDefault();

alert("اطلاعات بیمه با موفقیت ثبت شد.");

});

}
//=====================================
// Patient File
//=====================================

document.querySelectorAll(".patient-actions button").forEach(button=>{

button.addEventListener("click",function(){

alert(this.innerText);

});

});
//=====================================
// Medical History
//=====================================

const historySearch=document.querySelector(".history-filter .primary-btn");

if(historySearch){

historySearch.addEventListener("click",()=>{

alert("فیلتر سوابق درمان اعمال شد.");

});

}
//=====================================
// Gallery
//=====================================

document.querySelectorAll(".gallery-card .view-btn").forEach(button=>{

button.addEventListener("click",()=>{

alert("نمایش تصویر در نسخه نهایی فعال می‌شود.");

});

});
//=====================================
// Blog Page
//=====================================

document.querySelectorAll(".blog-card .view-btn").forEach(button=>{

button.addEventListener("click",()=>{

alert("ویرایش مقاله");

});

});
//=====================================
// FAQ Page
//=====================================

document.querySelectorAll(".faq-question").forEach(question=>{

question.addEventListener("click",()=>{

question.parentElement.classList.toggle("active");

});

});
//=====================================
// AI Assistant
//=====================================

const sendAI=document.getElementById("sendAI");

if(sendAI){

sendAI.addEventListener("click",()=>{

alert("در نسخه نهایی این بخش به ChatGPT API متصل خواهد شد.");

});

}
//=====================================
// Notifications
//=====================================

document.querySelectorAll(".notification-card").forEach(card=>{

card.addEventListener("click",()=>{

card.style.opacity=".6";

});

});
//=====================================
// Activity Log
//=====================================

const activitySearch=document.querySelector(".activity-table");

if(activitySearch){

console.log("Activity Log Loaded");

}
//=====================================
// Backup Page
//=====================================

const backupBtn=document.querySelector(".backup-btn");

if(backupBtn){

backupBtn.addEventListener("click",()=>{

alert("نسخه پشتیبان با موفقیت ایجاد شد.");

});

}

const restoreBtn=document.querySelector(".restore-btn");

if(restoreBtn){

restoreBtn.addEventListener("click",()=>{

alert("بازیابی اطلاعات در نسخه نهایی انجام خواهد شد.");

});

}
//=====================================
// Global Search
//=====================================

const globalSearch=document.getElementById("globalSearch");

if(globalSearch){

globalSearch.addEventListener("click",()=>{

alert("جستجو انجام شد.");

});

}

//=====================================
// Load Doctors From JSON
//=====================================

const doctorContainer = document.getElementById("doctorContainer");

if (doctorContainer) {

    fetch("../data/doctors.json")
        .then(response => response.json())
        .then(doctors => {

            doctorContainer.innerHTML = "";

            doctors.forEach(doctor => {

                doctorContainer.innerHTML += `
                    <div class="doctor-card">
                    <img src="${doctor.image}" alt="${doctor.name}">
                        <div class="doctor-info">

                            <h3>${doctor.name}</h3>

                            <p>${doctor.specialty}</p>

                            <p><i class="fa-solid fa-phone"></i> ${doctor.phone}</p>

                            <p><i class="fa-solid fa-envelope"></i> ${doctor.email}</p>

                            <p>اتاق ${doctor.room}</p>

                            <div class="doctor-buttons">
                               <a href="doctor-profile.html?doctor=${encodeURIComponent(doctor.name)}" class="view-btn">
    مشاهده
</a>
                                <button class="edit-btn">ویرایش</button>
                            </div>

                        </div>

                    </div>
                `;

            });

        })
        .catch(error => {

            console.log(error);
            doctorContainer.innerHTML = "<h2>خطا در بارگذاری پزشکان</h2>";

        });

}



//=====================================
// Patients List
//=====================================

const patientContainer = document.getElementById("patientContainer");


if(patientContainer){


let defaultPatients = [];


fetch("../data/patients.json")

.then(response=>response.json())

.then(data=>{


defaultPatients = data;


let savedPatients = JSON.parse(localStorage.getItem("patients")) || [];


let allPatients = [...defaultPatients,...savedPatients];


showPatients(allPatients);



});



function showPatients(patients){


patientContainer.innerHTML="";


patients.forEach(patient=>{


patientContainer.innerHTML += `


<div class="patient-card">


<div class="patient-avatar">

<i class="fa-solid fa-user"></i>

</div>



<div class="patient-info">


<h3>

${patient.name}

</h3>



<p>

کد ملی: ${patient.nationalCode}

</p>



<p>

موبایل: ${patient.phone}

</p>



<p>

جنسیت: ${patient.gender}

</p>



<p>

پزشک: ${patient.doctor}

</p>



<p>

آخرین مراجعه: ${patient.lastVisit}

</p>



<div class="patient-buttons">
<div class="patient-buttons">


<button class="view-btn" onclick="openPatientFile(${patient.id})">

<i class="fa-solid fa-file-medical"></i>

پرونده

</button>


<button class="edit-btn">

ویرایش

</button>


<button class="delete-btn">

حذف

</button>


</div>


<button class="view-btn" onclick="openPatientFile(${patient.id})">

<i class="fa-solid fa-file-medical"></i>

پرونده

</button>


<button class="delete-btn" onclick="deletePatient(${patient.id})">

حذف

</button>


</div>



</div>


</div>


`;


});


}


}


//=====================================
// Delete Patient
//=====================================


function deletePatient(id){


let patients = JSON.parse(localStorage.getItem("patients")) || [];


patients = patients.filter(patient=>patient.id != id);


localStorage.setItem("patients",JSON.stringify(patients));


location.reload();


}
//=====================================
// Add Patient
//=====================================


const savePatient = document.getElementById("savePatient");


if(savePatient){


savePatient.addEventListener("click",()=>{


let patient={


id:Date.now(),


name:document.getElementById("name").value,


nationalCode:document.getElementById("nationalCode").value,


phone:document.getElementById("phone").value,


gender:document.getElementById("gender").value,


doctor:document.getElementById("doctor").value,


lastVisit:document.getElementById("lastVisit").value


};



let patients = JSON.parse(localStorage.getItem("patients")) || [];



patients.push(patient);



localStorage.setItem("patients",JSON.stringify(patients));



alert("بیمار با موفقیت ثبت شد");



window.location.href="patient-management.html";



});


}
//=====================================
// Patient File
//=====================================

const patientFile = document.getElementById("patientFile");


if(patientFile){


const params = new URLSearchParams(window.location.search);

const patientId = params.get("id");



let savedPatients = JSON.parse(localStorage.getItem("patients")) || [];



fetch("../data/patients.json")

.then(res=>res.json())

.then(defaultPatients=>{


let patients=[...defaultPatients,...savedPatients];


let patient=patients.find(p=>p.id==patientId);



if(!patient){

patientFile.innerHTML="<h2>بیمار پیدا نشد</h2>";

return;

}



let treatments=JSON.parse(localStorage.getItem("treatments")) || [];



let patientTreatments=treatments.filter(t=>t.patientId==patientId);



let treatmentHTML="";



if(patientTreatments.length==0){


treatmentHTML=`

<p>
هنوز درمانی ثبت نشده است.
</p>

`;



}else{


patientTreatments.forEach(t=>{


treatmentHTML+=`

<div class="treatment-item">


<h4>

${t.name}

</h4>


<p>
تاریخ: ${t.date}
</p>


<p>
هزینه: ${t.price} تومان
</p>


<p>
${t.description}
</p>


</div>

`;

});


}




patientFile.innerHTML=`


<div class="file-card">


<div class="patient-avatar">

<i class="fa-solid fa-user"></i>

</div>



<h2>

${patient.name}

</h2>



<p>
کد ملی: ${patient.nationalCode}
</p>


<p>
موبایل: ${patient.phone}
</p>


<p>
پزشک: ${patient.doctor}
</p>


<p>
آخرین مراجعه: ${patient.lastVisit}
</p>



<hr>



<h3>

سوابق درمان

</h3>



<div>

${treatmentHTML}

</div>



<br>


<button class="primary-btn" onclick="goToTreatment(${patient.id})">

افزودن درمان

</button>



</div>


`;



});


}



//=====================================
// Go To Treatment
//=====================================


function goToTreatment(id){


window.location.href="add-treatment.html?id="+id;


}
//=====================================
// Open Patient File
//=====================================

function openPatientFile(id){

window.location.href="patient-file.html?id="+id;

}
//=====================================
// Add Treatment
//=====================================

const saveTreatment=document.getElementById("saveTreatment");


if(saveTreatment){


saveTreatment.addEventListener("click",()=>{


let treatment={


id:Date.now(),
patientId:document.getElementById("patientId").value,

name:document.getElementById("treatmentName").value,

date:document.getElementById("treatmentDate").value,

price:document.getElementById("treatmentPrice").value,

description:document.getElementById("treatmentDescription").value


};



let treatments=JSON.parse(localStorage.getItem("treatments")) || [];


treatments.push(treatment);


localStorage.setItem("treatments",JSON.stringify(treatments));


alert("درمان ثبت شد");


window.location.href="patient-file.html";


});


}
//=====================================
// Treatment Patient ID
//=====================================

const treatmentPatientId=document.getElementById("patientId");


if(treatmentPatientId){


const params=new URLSearchParams(window.location.search);


treatmentPatientId.value=params.get("id");


}
//=====================================
// Open Patient File
//=====================================

function openPatientFile(id){

window.location.href="patient-file.html?id="+id;

}
const profileName=document.getElementById("doctorName");

if(profileName){

const params=new URLSearchParams(location.search);

const doctorName=params.get("name");

fetch("../data/doctors.json")
.then(r=>r.json())
.then(doctors=>{

const doctor=doctors.find(d=>d.name===doctorName);

if(!doctor) return;

document.getElementById("doctorImage").src=doctor.image;
document.getElementById("doctorName").innerText=doctor.name;
document.getElementById("doctorSpecialty").innerText=doctor.specialty;
document.getElementById("doctorPhone").innerText=doctor.phone;
document.getElementById("doctorEmail").innerText=doctor.email;

});

}
//=====================================
// Doctor Profile
//=====================================

const doctorNameElement = document.getElementById("doctorName");

if (doctorNameElement) {

    const params = new URLSearchParams(window.location.search);
    const doctorName = decodeURIComponent(params.get("doctor"));

    fetch("../data/doctors.json")
        .then(res => res.json())
        .then(doctors => {

            const doctor = doctors.find(d => d.name.trim() === doctorName.trim());

            if (!doctor) {
                console.log("پزشک پیدا نشد:", doctorName);
                return;
            }

            document.getElementById("doctorImage").src = doctor.image;
            document.getElementById("doctorName").textContent = doctor.name;
            document.getElementById("doctorSpecialty").textContent = doctor.specialty;
            document.getElementById("doctorPhone").textContent = doctor.phone;
            document.getElementById("doctorEmail").textContent = doctor.email;
        document.getElementById("reserveBtn").href =
            `appointment.html?doctor=${encodeURIComponent(doctor.name)}`;
        })
        .catch(console.error);

}
//=====================================
// Secretary Dashboard
//=====================================

const appointmentTable = document.getElementById("appointmentTable");

if (appointmentTable) {

    const appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

   appointments.forEach((item,index)=>{

       appointmentTable.innerHTML += `

<tr>

<td>${item.fullname}</td>
<td>${item.doctor}</td>
<td>${item.date}</td>
<td>${item.time}</td>
<td>${item.treatment}</td>

<td>

<button class="edit-btn" onclick="editAppointment(${index})">
ویرایش
</button>

<button class="delete-btn" onclick="deleteAppointment(${index})">
حذف
</button>

</td>

</tr>

`;

    

    });

}
function deleteAppointment(index){

const appointments =
JSON.parse(localStorage.getItem("appointments")) || [];

appointments.splice(index,1);

localStorage.setItem(
"appointments",
JSON.stringify(appointments)
);

location.reload();

}
function editAppointment(index){

const appointments =
JSON.parse(localStorage.getItem("appointments")) || [];

const patient = prompt(
"نام بیمار",
appointments[index].fullname
);

if(patient==null) return;

appointments[index].fullname = patient;

localStorage.setItem(
"appointments",
JSON.stringify(appointments)
);

location.reload();

}
//=====================================
// Admin Dashboard
//=====================================

const patientCount = document.getElementById("patientCount");

if (patientCount) {

    const appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    const patients = [...new Set(
        appointments.map(item => item.nationalCode)
    )];

    document.getElementById("patientCount").innerText = patients.length;
    document.getElementById("appointmentCount").innerText = appointments.length;
    document.getElementById("doctorCount").innerText = 9;

}
//=====================================
// Search Doctor
//=====================================

const searchDoctor = document.getElementById("searchDoctor");

if (searchDoctor) {

    searchDoctor.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".doctor-card");

        cards.forEach(card => {

            card.style.display =
                card.innerText.toLowerCase().includes(value)
                ? ""
                : "none";

        });

    });

}
function printAppointment(index){

const appointments =
JSON.parse(localStorage.getItem("appointments")) || [];

const item = appointments[index];

const win = window.open("", "_blank");

win.document.write(`
<html dir="rtl">
<head>
<title>رسید نوبت</title>
<style>
body{
font-family:Tahoma;
padding:30px;
direction:rtl;
}
h2{
text-align:center;
}
p{
font-size:18px;
}
</style>
</head>

<body>

<h2>رسید رزرو نوبت</h2>

<p><strong>نام بیمار:</strong> ${item.fullname}</p>

<p><strong>پزشک:</strong> ${item.doctor}</p>

<p><strong>تاریخ:</strong> ${item.date}</p>

<p><strong>ساعت:</strong> ${item.time}</p>

<p><strong>نوع درمان:</strong> ${item.treatment}</p>

</body>
</html>
`);

win.print();

}
//=====================================
// Doctor Dashboard
//=====================================

const todayPatients = document.getElementById("todayPatients");

if (todayPatients) {

    const appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    todayPatients.innerText = appointments.length;

}
//=====================================
// Live Date & Time
//=====================================

const liveDateTime = document.getElementById("liveDateTime");

if (liveDateTime) {

    function updateClock() {

        const now = new Date();

        liveDateTime.innerText =
            now.toLocaleDateString("fa-IR") +
            " | " +
            now.toLocaleTimeString("fa-IR");

    }

    updateClock();

    setInterval(updateClock, 1000);

}
//=====================================
// Patient Counter
//=====================================

const patientCounter = document.getElementById("patientCounter");

if (patientCounter) {

    const appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    const patients = [...new Set(
        appointments.map(item => item.nationalCode)
    )];

    patientCounter.innerText = patients.length;

}