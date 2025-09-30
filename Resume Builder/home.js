// Handle resume generation
document.getElementById("resumeForm").addEventListener("submit", function (event) {
  event.preventDefault();

  // 🔹 Collect all form field values
  let name = document.getElementById("name").value;
  let jobTitle = document.getElementById("jobTitle").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;
  let linkedin = document.getElementById("linkedin").value;
  let github = document.getElementById("github").value;
  let education = document.getElementById("education").value;
  let experience = document.getElementById("experience").value;
  let skills = document.getElementById("skills").value.split(",");
  let projects = document.getElementById("projects").value;
  let certifications = document.getElementById("certifications").value;
  let languages = document.getElementById("languages").value.split(",");
  let hobbies = document.getElementById("hobbies").value.split(",");
  let dob = document.getElementById("dob").value;
  let photoFile = document.getElementById("photo").files[0];

  // 🔹 Function to build the resume preview
  function buildResume(photoUrl) {
    // let resume = `
    //   <div style="text-align:center; margin-bottom:20px;">
    //     ${photoUrl ? `<img src="${photoUrl}" alt="Profile Photo" style="width:120px;height:120px;border-radius:50%;object-fit:cover;margin-bottom:10px;">` : ""}
    //     <h2>${name}</h2>
    //     ${jobTitle ? `<h4 style="color:gray;margin-top:-10px;">${jobTitle}</h4>` : ""}
    //     <p><b>Email:</b> ${email} | <b>Phone:</b> ${phone}</p>
    //     ${address ? `<p><b>Address:</b> ${address}</p>` : ""}
    //     ${linkedin ? `<p><b>LinkedIn:</b> <a href="${linkedin}" target="_blank">${linkedin}</a></p>` : ""}
    //     ${github ? `<p><b>GitHub:</b> <a href="${github}" target="_blank">${github}</a></p>` : ""}
    //     ${dob ? `<p><b>Date of Birth:</b> ${dob}</p>` : ""}
    //   </div>

    //   ${education ? `<h3>Education</h3><p>${education}</p>` : ""}
    //   ${experience ? `<h3>Experience</h3><p>${experience}</p>` : ""}

    //   ${skills.length && skills[0].trim() !== "" ? `
    //     <h3>Skills</h3>
    //     <ul>${skills.map(skill => `<li>${skill.trim()}</li>`).join("")}</ul>
    //   ` : ""}

    //   ${projects ? `<h3>Projects</h3><p>${projects}</p>` : ""}
    //   ${certifications ? `<h3>Certifications</h3><p>${certifications}</p>` : ""}

    //   ${languages.length && languages[0].trim() !== "" ? `
    //     <h3>Languages</h3>
    //     <ul>${languages.map(lang => `<li>${lang.trim()}</li>`).join("")}</ul>
    //   ` : ""}

    //   ${hobbies.length && hobbies[0].trim() !== "" ? `
    //     <h3>Hobbies</h3>
    //     <ul>${hobbies.map(hobby => `<li>${hobby.trim()}</li>`).join("")}</ul>
    //   ` : ""}
    // `;

    // 🔹 Display the generated resume
   
   
//     let resume = `
//   <style>
//     body { font-family: 'Arial', sans-serif; color: #333; }
//     .resume-container {
//       max-width: 800px;
//       margin: 0 auto;
//       background: #ffffff;
//       border-radius: 10px;
//       padding: 30px;
//       box-shadow: 0 4px 12px rgba(0,0,0,0.1);
//     }
//     .header {
//       text-align: center;
//       border-bottom: 2px solid #0077b6;
//       padding-bottom: 20px;
//       margin-bottom: 25px;
//     }
//     .header img {
//       width: 130px; height: 130px;
//       border-radius: 50%;
//       object-fit: cover;
//       margin-bottom: 15px;
//       border: 4px solid #0077b6;
//     }
//     .header h2 {
//       margin: 5px 0;
//       font-size: 28px;
//       color: #023e8a;
//     }
//     .header h4 {
//       font-size: 18px;
//       font-weight: 400;
//       color: #6c757d;
//       margin-top: -5px;
//     }
//     .info p {
//       font-size: 14px;
//       margin: 4px 0;
//     }
//     h3 {
//       margin-top: 25px;
//       color: #0077b6;
//       border-bottom: 1px solid #ddd;
//       padding-bottom: 6px;
//       font-size: 20px;
//       text-transform: uppercase;
//       letter-spacing: 1px;
//     }
//     ul {
//       list-style: none;
//       padding: 0;
//       margin: 10px 0;
//     }
//     ul li {
//       background: #f8f9fa;
//       margin: 5px 0;
//       padding: 6px 12px;
//       border-left: 4px solid #0077b6;
//       border-radius: 4px;
//       font-size: 14px;
//     }
//     a { color: #0077b6; text-decoration: none; }
//     a:hover { text-decoration: underline; }
//   </style>

//   <div class="resume-container">
//     <div class="header">
//       ${photoUrl ? `<img src="${photoUrl}" alt="Profile Photo">` : ""}
//       <h2>${name}</h2>
//       ${jobTitle ? `<h4>${jobTitle}</h4>` : ""}
//       <div class="info">
//         <p><b>Email:</b> ${email} | <b>Phone:</b> ${phone}</p>
//         ${address ? `<p><b>Address:</b> ${address}</p>` : ""}
//         ${linkedin ? `<p><b>LinkedIn:</b> <a href="${linkedin}" target="_blank">${linkedin}</a></p>` : ""}
//         ${github ? `<p><b>GitHub:</b> <a href="${github}" target="_blank">${github}</a></p>` : ""}
//         ${dob ? `<p><b>Date of Birth:</b> ${dob}</p>` : ""}
//       </div>
//     </div>

//     ${education ? `<h3>Education</h3><p>${education}</p>` : ""}
//     ${experience ? `<h3>Experience</h3><p>${experience}</p>` : ""}

//     ${skills.length && skills[0].trim() !== "" ? `
//       <h3>Skills</h3>
//       <ul>${skills.map(skill => `<li>${skill.trim()}</li>`).join("")}</ul>
//     ` : ""}

//     ${projects ? `<h3>Projects</h3><p>${projects}</p>` : ""}
//     ${certifications ? `<h3>Certifications</h3><p>${certifications}</p>` : ""}

//     ${languages.length && languages[0].trim() !== "" ? `
//       <h3>Languages</h3>
//       <ul>${languages.map(lang => `<li>${lang.trim()}</li>`).join("")}</ul>
//     ` : ""}

//     ${hobbies.length && hobbies[0].trim() !== "" ? `
//       <h3>Hobbies</h3>
//       <ul>${hobbies.map(hobby => `<li>${hobby.trim()}</li>`).join("")}</ul>
//     ` : ""}
//   </div>
// `;


// let resume = `
//   <style>
//     body { font-family: 'Arial', sans-serif; color: #333; }
//     .resume-container {
//       max-width: 900px;
//       margin: 0 auto;
//       background: #fff;
//       border-radius: 10px;
//       overflow: hidden;
//       box-shadow: 0 4px 12px rgba(0,0,0,0.1);
//       display: grid;
//       grid-template-columns: 30% 70%;
//       min-height: 100%;
//     }

//     /* -------- Left Column -------- */
//     .left-column {
//       background: #023e8a;
//       color: #fff;
//       padding: 25px;
//       display: flex;
//       flex-direction: column;
//       align-items: center;
//     }
//     .left-column img {
//       width: 130px; height: 130px;
//       border-radius: 50%;
//       object-fit: cover;
//       margin-bottom: 15px;
//       border: 4px solid #fff;
//       box-shadow: 0 0 10px rgba(255,255,255,0.5);
//     }
//     .left-column h2 {
//       margin: 5px 0;
//       font-size: 22px;
//       text-align: center;
//     }
//     .left-column h4 {
//       font-size: 15px;
//       font-weight: 400;
//       color: #dceefb;
//       text-align: center;
//       margin-top: -5px;
//     }
//     .left-column p, .left-column a {
//       font-size: 13px;
//       line-height: 1.4;
//       color: #e0f2ff;
//       text-align: center;
//       margin: 4px 0;
//       word-wrap: break-word;
//     }
//     .left-column a { text-decoration: none; color: #ffd166; }
//     .left-column a:hover { text-decoration: underline; }

//     .section-title {
//       margin-top: 20px;
//       padding-bottom: 4px;
//       font-size: 16px;
//       font-weight: bold;
//       border-bottom: 1px solid rgba(255,255,255,0.3);
//       width: 100%;
//       text-align: left;
//       letter-spacing: 0.5px;
//     }
//     .left-column ul {
//       list-style: none;
//       padding: 0;
//       margin: 10px 0;
//       width: 100%;
//     }
//     .left-column ul li {
//       margin: 5px 0;
//       padding: 4px 6px;
//       background: rgba(255,255,255,0.1);
//       border-radius: 4px;
//       font-size: 13px;
//     }

//     /* -------- Right Column -------- */
//     .right-column {
//       padding: 30px;
//     }
//     .right-column h3 {
//       margin-top: 15px;
//       font-size: 18px;
//       color: #0077b6;
//       border-bottom: 1px solid #ddd;
//       padding-bottom: 4px;
//       text-transform: uppercase;
//       letter-spacing: 0.5px;
//     }
//     .right-column p {
//       font-size: 14px;
//       margin: 6px 0;
//       line-height: 1.5;
//     }
//   </style>

//   <div class="resume-container">

//     <!-- Left Column -->
//     <div class="left-column">
//       ${photoUrl ? `<img src="${photoUrl}" alt="Profile Photo">` : ""}
//       <h2>${name}</h2>
//       ${jobTitle ? `<h4>${jobTitle}</h4>` : ""}
//       <p><b>Email:</b> ${email}</p>
//       <p><b>Phone:</b> ${phone}</p>
//       ${address ? `<p><b>Address:</b> ${address}</p>` : ""}
//       ${linkedin ? `<p><b>LinkedIn:</b><br><a href="${linkedin}" target="_blank">${linkedin}</a></p>` : ""}
//       ${github ? `<p><b>GitHub:</b><br><a href="${github}" target="_blank">${github}</a></p>` : ""}
//       ${dob ? `<p><b>DOB:</b> ${dob}</p>` : ""}

//       ${skills.length && skills[0].trim() !== "" ? `
//         <div>
//           <h4 class="section-title">Skills</h4>
//           <ul>${skills.map(skill => `<li>${skill.trim()}</li>`).join("")}</ul>
//         </div>
//       ` : ""}

//       ${languages.length && languages[0].trim() !== "" ? `
//         <div>
//           <h4 class="section-title">Languages</h4>
//           <ul>${languages.map(lang => `<li>${lang.trim()}</li>`).join("")}</ul>
//         </div>
//       ` : ""}

//       ${hobbies.length && hobbies[0].trim() !== "" ? `
//         <div>
//           <h4 class="section-title">Hobbies</h4>
//           <ul>${hobbies.map(hobby => `<li>${hobby.trim()}</li>`).join("")}</ul>
//         </div>
//       ` : ""}
//     </div>

//     <!-- Right Column -->
//     <div class="right-column">
//       ${education ? `<h3>Education</h3><p>${education}</p>` : ""}
//       ${experience ? `<h3>Experience</h3><p>${experience}</p>` : ""}
//       ${projects ? `<h3>Projects</h3><p>${projects}</p>` : ""}
//       ${certifications ? `<h3>Certifications</h3><p>${certifications}</p>` : ""}
//     </div>

//   </div>
// `;
   

let resume = `
  <style>
    body { font-family: 'Arial', sans-serif; color: #333; }
    .resume-container {
      max-width: 900px;
      margin: 0 auto;
      background: #fff;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      display: grid;
      grid-template-columns: 30% 70%;
      min-height: 100%;
    }

    /* -------- Left Column -------- */
    .left-column {
      background: linear-gradient(180deg, #012a4a, #01497c);
      color: #fff;
      padding: 30px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .left-column img {
      width: 140px; height: 140px;
      border-radius: 50%;
      object-fit: cover;
      margin-bottom: 18px;
      border: 4px solid #fff;
      box-shadow: 0 0 10px rgba(255,255,255,0.5);
    }
    .left-column h2 {
      margin: 5px 0;
      font-size: 24px;
      font-weight: 700;
      text-align: center;
      letter-spacing: 0.5px;
    }
    // .left-column h4 {
    //   font-size: 16px;
    //   font-weight: 500;
    //   color: #dceefb;
    //   text-align: center;
    //   margin-top: -5px;
    //   margin-bottom: 10px;
    //   font-style: italic;
    // }
    .left-column p, .left-column a {
      font-size: 14px;
      line-height: 1.5;
      color: #e0f2ff;
      text-align: center;
      margin: 4px 0;
      word-wrap: break-word;
    }
    .left-column a { text-decoration: none; color: #ffd166; font-weight: 500; }
    .left-column a:hover { text-decoration: underline; }

    .section-title {
      margin-top: 25px;
      margin-bottom: 6px;
      font-size: 17px;
      text-transform: uppercase;
      border-bottom: 2px solid rgba(255,255,255,0.5);
      width: 100%;
      padding-bottom: 5px;
      letter-spacing: 0.5px;
    }

    /* Bullet style lists */
    .left-column ul {
      list-style: disc;
      padding-left: 20px;
      margin: 8px 0;
      width: 100%;
    }
    .left-column ul li {
      margin-bottom: 6px;
      font-size: 14px;
      line-height: 1.4;
      color: #f1f5f9;
    }

    /* -------- Right Column -------- */
    .right-column {
      padding: 30px;
    }
    .right-column h3 {
      margin-top: 18px;
      font-size: 19px;
      font-weight: 700;
      color: #0077b6;
      border-bottom: 2px solid #ddd;
      padding-bottom: 4px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .right-column p {
      font-size: 14px;
      margin: 6px 0;
      line-height: 1.6;
    }
  </style>

  <div class="resume-container">

    <!-- Left Column -->
    <div class="left-column">
      ${photoUrl ? `<img src="${photoUrl}" alt="Profile Photo">` : ""}
      <h2>${name}</h2>
      ${jobTitle ? `<h4>${jobTitle}</h4>` : ""}
      <p><b>Email:</b> ${email}</p>
      <p><b>Phone:</b> ${phone}</p>
      ${address ? `<p><b>Address:</b> ${address}</p>` : ""}
      ${linkedin ? `<p><b>LinkedIn:</b><br><a href="${linkedin}" target="_blank">${linkedin}</a></p>` : ""}
      ${github ? `<p><b>GitHub:</b><br><a href="${github}" target="_blank">${github}</a></p>` : ""}
      ${dob ? `<p><b>DOB:</b> ${dob}</p>` : ""}

      ${skills.length && skills[0].trim() !== "" ? `
        <div>
          <h4 class="section-title left-heading">Skills</h4>
          <ul>${skills.map(skill => `<li>${skill.trim()}</li>`).join("")}</ul>
        </div>
      ` : ""}

      ${languages.length && languages[0].trim() !== "" ? `
        <div>
          <h4 class="section-title left-heading">Languages</h4>
          <ul>${languages.map(lang => `<li>${lang.trim()}</li>`).join("")}</ul>
        </div>
      ` : ""}

      ${hobbies.length && hobbies[0].trim() !== "" ? `
        <div>
          <h4 class="section-title left-heading">Hobbies</h4>
          <ul>${hobbies.map(hobby => `<li>${hobby.trim()}</li>`).join("")}</ul>
        </div>
      ` : ""}
    </div>

    <!-- Right Column -->
    <div class="right-column">
      ${education ? `<h3>Education</h3><p>${education}</p>` : ""}
      ${experience ? `<h3>Experience</h3><p>${experience}</p>` : ""}
      ${projects ? `<h3>Projects</h3><p>${projects}</p>` : ""}
      ${certifications ? `<h3>Certifications</h3><p>${certifications}</p>` : ""}
    </div>

  </div>
`;


    document.getElementById("resumeOutput").innerHTML = resume;

    // 🔹 Show the PDF download button
    document.getElementById("download-pdf").style.display = "block";
    document.getElementById("download-pdf").setAttribute("data-filename", name);
  }

  // 🔹 If photo is uploaded → Convert to base64
  if (photoFile) {
    const reader = new FileReader();
    reader.onload = function (e) {
      buildResume(e.target.result);
    };
    reader.readAsDataURL(photoFile);
  } else {
    buildResume(null);
  }
});

// 🔹 PDF Generation
document.getElementById('download-pdf').addEventListener('click', generatePDF);

function generatePDF() {
  const element = document.querySelector('#resumeOutput');
  const name = document.getElementById("download-pdf").getAttribute("data-filename") || "resume";

  const options = {
    filename: `${name}-resume.pdf`,        // ✅ dynamic filename
    margin: 10,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, scrollY: 0 },
    jsPDF: { unit: 'pt', format: 'a4', orientation: 'portrait' },
  };

  html2pdf().set(options).from(element).save();
}
