// Handle resume generation
document.getElementById("resumeForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let education = document.getElementById("education").value;
  let experience = document.getElementById("experience").value;
  let skills = document.getElementById("skills").value.split(",");

  let resume = `
    <h2>${name}</h2>
    <p><b>Email:</b> ${email} | <b>Phone:</b> ${phone}</p>
    <h3>Education</h3>
    <p>${education}</p>
    <h3>Experience</h3>
    <p>${experience}</p>
    <h3>Skills</h3>
    <ul>${skills.map(skill => `<li>${skill.trim()}</li>`).join("")}</ul>
  `;

  document.getElementById("resumeOutput").innerHTML = resume;
  document.getElementById("downloadBtn").style.display = "block";
});

document.getElementById("downloadBtn").addEventListener("click", function() {
  let resumeElement = document.getElementById("resumeOutput");

  let opt = {
    margin: 0.5,
    filename: 'resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { 
      scale: 2, 
      backgroundColor: "#ffffff", // ✅ force white background
      useCORS: true 
    },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  };

  html2pdf().set(opt).from(resumeElement).save();
});
