/**************************************
 * CLEAN SCRIPT.JS - WORKING LMS
 **************************************/

/* =========================
   COURSE DATA
========================= */

const courseData = {
  mobile: {
    title: "mobile",
    video: "https://www.youtube.com/embed/fis26HvvDII",
    quiz: [
      { q: "What is Android?", options: ["OS","Game","Browser","Tool"], answer: 0 },
      { q: "Android is based on?", options: ["Linux","Windows","Mac","DOS"], answer: 0 },
      { q: "Main language?", options: ["Java/Kotlin","Python","C++","PHP"], answer: 0 },
      { q: "APK stands for?", options: ["Android Package","App Key","App Kit","None"], answer: 0 },
      { q: "Android developed by?", options: ["Google","Apple","Microsoft","IBM"], answer: 0 },
      { q: "UI stands for?", options: ["User Interface","Unit Input","User Internet","Use Info"], answer: 0 },
      { q: "Android Studio is?", options: ["IDE","Browser","OS","Game"], answer: 0 },
      { q: "Apps run on?", options: ["Smartphones","Servers","PC","Routers"], answer: 0 },
      { q: "XML used for?", options: ["UI Design","Database","Logic","Network"], answer: 0 },
      { q: "Activity means?", options: ["Screen","File","Server","API"], answer: 0 }
    ]
  },

  aws: {
    title: "aws",
    video: "https://www.youtube.com/embed/KX_AfyrhlgQ",
    quiz: [
      { q: "AWS stands for?", options: ["Amazon Web Services","Web System","App Service","None"], answer: 0 },
      { q: "AWS is used for?", options: ["Cloud Computing","Gaming","Editing","Design"], answer: 0 },
      { q: "S3 is?", options: ["Storage","Compute","AI","DB"], answer: 0 },
      { q: "EC2 is?", options: ["Virtual Server","Storage","Network","App"], answer: 0 },
      { q: "Owner?", options: ["Amazon","Google","Microsoft","IBM"], answer: 0 },
      { q: "Cloud means?", options: ["Internet computing","Offline","Hardware","OS"], answer: 0 },
      { q: "RDS is?", options: ["Database","UI","Storage","Network"], answer: 0 },
      { q: "Lambda is?", options: ["Serverless","DB","Storage","OS"], answer: 0 },
      { q: "Region is?", options: ["Location","App","User","OS"], answer: 0 },
      { q: "IAM is?", options: ["Security","Storage","Compute","AI"], answer: 0 }
    ]
  },
  

  quantum: {
    title: "quantum",
    video: "https://www.youtube.com/embed/JhHMJCUmq28",
    quiz: [
      { q: "Quantum is based on?", options: ["Quantum physics","AI","Networking","OS"], answer: 0 },
      { q: "Basic unit?", options: ["Qubit","Bit","Byte","Pixel"], answer: 0 },
      { q: "Qubit can be?", options: ["0 & 1","Only 0","Only 1","None"], answer: 0 },
      { q: "Superposition?", options: ["Multiple states","Single state","Storage","UI"], answer: 0 },
      { q: "Entanglement?", options: ["Linked qubits","DB","OS","Network"], answer: 0 },
      { q: "Used for?", options: ["Complex problems","Typing","UI","Games"], answer: 0 },
      { q: "Uses?", options: ["Probability","Fixed logic","HTML","CSS"], answer: 0 },
      { q: "Example?", options: ["Cryptography","Paint","Excel","Word"], answer: 0 },
      { q: "Qubit is?", options: ["Quantum state","File","Code","App"], answer: 0 },
      { q: "Useful for?", options: ["Speed computing","UI","Games","Browsing"], answer: 0 }
    ]
  },

  ai: {
    title: "ai",
    video: "https://www.youtube.com/embed/JMUxmLyrhSk",
    quiz: [
      { q: "AI stands for?", options: ["Artificial Intelligence","Auto Input","Advanced Internet","None"], answer: 0 },
      { q: "AI used in?", options: ["All fields","Only games","Only apps","Only web"], answer: 0 },
      { q: "Example?", options: ["ChatGPT","Paint","Calc","Notepad"], answer: 0 },
      { q: "ML is part of?", options: ["AI","OS","DB","Network"], answer: 0 },
      { q: "AI learns from?", options: ["Data","Code","Internet","Hardware"], answer: 0 },
      { q: "NLP means?", options: ["Language processing","Network layer","Logic","None"], answer: 0 },
      { q: "AI uses?", options: ["Algorithms","Paint","HTML","Excel"], answer: 0 },
      { q: "AI helps?", options: ["Automation","Manual","Slow","None"], answer: 0 },
      { q: "Deep learning?", options: ["Neural nets","Storage","Browser","OS"], answer: 0 },
      { q: "Goal?", options: ["Human thinking","Gaming","Typing","Printing"], answer: 0 }
    ]
  },
  ml: {
  title: "ml",
  video: "https://www.youtube.com/embed/GwIo3gDZCVQ",
  quiz: [
    { q: "ML stands for?", options: ["Machine Learning","Main Logic","Math Level","None"], answer: 0 },
    { q: "ML is part of?", options: ["AI","OS","DB","Network"], answer: 0 },
    { q: "ML learns from?", options: ["Data","Code","Hardware","UI"], answer: 0 },
    { q: "Supervised learning uses?", options: ["Labelled data","No data","Random data","Images only"], answer: 0 },
    { q: "Unsupervised learning?", options: ["No labels","Only labels","Manual coding","UI design"], answer: 0 },
    { q: "Example of ML?", options: ["Spam filter","Paint","Calculator","Notepad"], answer: 0 },
    { q: "Training data is used for?", options: ["Model learning","UI design","OS","Browser"], answer: 0 },
    { q: "ML improves with?", options: ["More data","Less data","No data","Errors"], answer: 0 },
    { q: "Prediction means?", options: ["Future output","Delete data","Save file","Design UI"], answer: 0 },
    { q: "Output of ML is called?", options: ["Model","File","App","Page"], answer: 0 }
  ]
},
datascience: {
  title: "datascience",
  video: "https://www.youtube.com/embed/ua-CiDNNj30",
  quiz: [
    { q: "Data Science is used for?", options: ["Data analysis","UI design","Gaming","Typing"], answer: 0 },
    { q: "Data means?", options: ["Information","Code","App","OS"], answer: 0 },
    { q: "Python is used in?", options: ["Data Science","Only games","Only UI","None"], answer: 0 },
    { q: "Big Data means?", options: ["Large datasets","Small files","Apps","Games"], answer: 0 },
    { q: "Visualization means?", options: ["Graphs","Code","Storage","OS"], answer: 0 },
    { q: "Data cleaning means?", options: ["Fixing data","Deleting OS","Installing apps","Gaming"], answer: 0 },
    { q: "AI in data science?", options: ["Yes","No","Never","Only hardware"], answer: 0 },
    { q: "CSV means?", options: ["Comma separated values","Code system","Cloud service","None"], answer: 0 },
    { q: "Data stored in?", options: ["Database","Game","UI","Browser"], answer: 0 },
    { q: "Output of data science?", options: ["Insights","Games","Apps","UI"], answer: 0 }
  ]
}
};

/* =========================
   START COURSE
========================= */

function startCourse(id){
  localStorage.setItem("courseId", id);
  window.location.href = "courses.html";
}

/* =========================
   LOAD COURSE PAGE
========================= */
window.onload = function () {

  const id = localStorage.getItem("courseId");

  if (!id) {
    console.warn("No course selected");
    alert("Please select a course first!");
    return;
  }

  const course = courseData[id];

  if (!course) {
    alert("Invalid course ID: " + id);
    console.error("Invalid course ID:", id);
    return;
  }

  // VIDEO
 const videoContainer = document.getElementById("videoContainer");
const quizContainer = document.getElementById("quizContainer");

if (videoContainer && quizContainer) {
    videoContainer.innerHTML = `
        <h2>${course.title}</h2>
        <iframe width="800" height="450"
        src="${course.video}"
        allowfullscreen></iframe>
    `;

    quizContainer.innerHTML = `
        <h2>Quiz</h2>
        ${course.quiz.map((q,i)=>`
            <div style="margin-bottom:15px;">
                <p><b>Q${i+1}:</b> ${q.q}</p>
                ${q.options.map((opt,idx)=>`
                    <label>
                        <input type="radio" name="q${i}" value="${idx}">
                        ${opt}
                    </label><br>
                `).join("")}
            </div>
        `).join("")}

        <button onclick="submitQuiz('${id}')">Submit Quiz</button>
    `;
}
}


/* =========================
   SUBMIT QUIZ
========================= */

function submitQuiz(id){

  const course = courseData[id];
  let score = 0;

  course.quiz.forEach((q,i)=>{
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if(selected && Number(selected.value) === q.answer){
      score++;
    }
  });

  alert(`Score: ${score}/${course.quiz.length}`);

  if(score >= 7){
    const certBtn = document.getElementById("certBtn");

if(certBtn){
    certBtn.style.display = "block";
}
  }
}

function generateCertificate() {

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4"
    });

    // ==========================
    // Student Details
    // ==========================

    const studentName =
        localStorage.getItem("studentName") ||
        localStorage.getItem("userName") ||
        "Student";

    const courseId = localStorage.getItem("courseId");
    const course = courseData[courseId];

    if (!course) {
        alert("Course not found!");
        return;
    }

    const today = new Date().toLocaleDateString();

    const certId =
        "LH-" + Math.floor(100000 + Math.random() * 900000);

    // ==========================
    // Background
    // ==========================

    doc.setFillColor(255, 252, 245);
    doc.rect(0, 0, 297, 210, "F");

    // ==========================
    // Double Gold Border
    // ==========================

    doc.setDrawColor(212, 175, 55);
    doc.setLineWidth(2);
    doc.rect(8, 8, 281, 194);

    doc.setLineWidth(0.6);
    doc.rect(12, 12, 273, 186);

    // ==========================
    // LearnHub Header
    // ==========================

    doc.setFont("helvetica", "bold");
    doc.setFontSize(30);
    doc.setTextColor(0, 51, 153);
    doc.text("LearnHub", 148.5, 24, { align: "center" });

    doc.setDrawColor(212,175,55);
    doc.setLineWidth(1);
    doc.line(95,29,202,29);

    doc.setFont("helvetica","normal");
    doc.setFontSize(13);
    doc.setTextColor(80);
    doc.text("Online Learning Platform",148.5,36,{align:"center"});

    doc.line(55,36,90,36);
    doc.line(207,36,242,36);

    // ==========================
    // Certificate Title
    // ==========================

    doc.setFont("times","bold");
    doc.setFontSize(34);
    doc.setTextColor(25,35,90);
    doc.text("CERTIFICATE",148.5,58,{align:"center"});

    doc.setFontSize(20);
    doc.setTextColor(212,175,55);
    doc.text("OF COMPLETION",148.5,70,{align:"center"});

    doc.line(95,76,202,76);

    // ==========================
    // Presented To
    // ==========================

    doc.setFont("helvetica","normal");
    doc.setFontSize(16);
    doc.setTextColor(70);

    doc.text(
        "THIS CERTIFICATE IS PROUDLY PRESENTED TO",
        148.5,
        90,
        {align:"center"}
    );

    // ==========================
    // Student Name
    // ==========================

    doc.setFont("times","bolditalic");
    doc.setFontSize(30);
    doc.setTextColor(0,51,153);

    doc.text(studentName,148.5,109,{align:"center"});

    doc.setDrawColor(180);
    doc.line(70,114,227,114);

    // ==========================
    // Course
    // ==========================

    doc.setFont("helvetica","normal");
    doc.setFontSize(15);
    doc.setTextColor(60);

    doc.text(
        "FOR SUCCESSFULLY COMPLETING THE COURSE",
        148.5,
        128,
        {align:"center"}
    );

    doc.setFont("times","bold");
    doc.setFontSize(24);
    doc.setTextColor(212,175,55);

    doc.text(
        course.title.toUpperCase(),
        148.5,
        145,
        {align:"center"}
    );

    // ==========================
    // Gold Seal
    // ==========================

    doc.setFillColor(212,175,55);
    doc.circle(42,160,15,"F");

    doc.setFillColor(255,255,255);
    doc.circle(42,160,11,"F");

    doc.setTextColor(212,175,55);
    doc.setFont("helvetica","bold");
    doc.setFontSize(8);

    doc.text("LEARN",42,156,{align:"center"});
    doc.text("HUB",42,160,{align:"center"});
    doc.text("CERTIFIED",42,165,{align:"center"});

    // ==========================
    // Date
    // ==========================

    doc.setFont("helvetica","bold");
    doc.setFontSize(12);
    doc.setTextColor(0);

    doc.text("DATE",80,180);
    doc.line(70,182,105,182);

    doc.setFont("helvetica","normal");
    doc.text(today,87,188,{align:"center"});

    // ==========================
    // Certificate ID
    // ==========================

    doc.setFont("helvetica","bold");
    doc.text("CERTIFICATE ID",148,180,{align:"center"});

    doc.line(125,182,170,182);

    doc.setFont("helvetica","normal");
    doc.text(certId,148,188,{align:"center"});

    // ==========================
    // Instructor
    // ==========================

   doc.setFont("times","italic");
doc.setFontSize(24);
doc.text("Dr. A. Kumar",225,175,{align:"center"});

doc.line(195,182,255,182);

doc.setFont("helvetica","bold");
doc.setFontSize(12);
doc.text("Founder & CEO",225,188,{align:"center"});

doc.setFont("helvetica","normal");
doc.setFontSize(10);
doc.text("LearnHub Online Learning Platform",225,194,{align:"center"});
    // ==========================
    // Footer
    // ==========================

    doc.setFont("helvetica","italic");
    doc.setFontSize(10);
    doc.setTextColor(120);

    doc.text(
        "This certificate is electronically generated by LearnHub.",
        148.5,
        198,
        {align:"center"}
    );

    // ==========================
    // Save PDF
    // ==========================

    doc.save(`${course.title}-Certificate.pdf`);

}