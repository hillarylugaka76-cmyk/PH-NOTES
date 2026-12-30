const DOCUMENTS = [
  {
    "title": "BLS Assignments \u2014 Group A and B",
    "category": "Basic Life Support & Emergency Care",
    "type": "Assignment",
    "pages": 6,
    "size": 215711,
    "file": "documents/assigments-bls-group-a-and-b.pdf"
  },
  {
    "title": "1. Introduction to Basic Life Support Slide",
    "category": "Basic Life Support & Emergency Care",
    "type": "Notes",
    "pages": 43,
    "size": 3622057,
    "file": "documents/1-introduction-to-basic-life-support-slide.pdf"
  },
  {
    "title": "2. Airway and Breathing Emergency",
    "category": "Basic Life Support & Emergency Care",
    "type": "Notes",
    "pages": 37,
    "size": 1367143,
    "file": "documents/2-airway-and-breathing-emercency-copy.pdf"
  },
  {
    "title": "3. Cardiovascular emergencies and CPR",
    "category": "Basic Life Support & Emergency Care",
    "type": "Notes",
    "pages": 36,
    "size": 2100001,
    "file": "documents/3-cardiovascular-emergencies-and-cpr.pdf"
  },
  {
    "title": "3.Bls Algorithms Step BY Step",
    "category": "Basic Life Support & Emergency Care",
    "type": "Notes",
    "pages": 3,
    "size": 229661,
    "file": "documents/3-bls-algorithms-step-by-step.pdf"
  },
  {
    "title": "4. Wounds and Bleeding",
    "category": "Basic Life Support & Emergency Care",
    "type": "Notes",
    "pages": 91,
    "size": 4669210,
    "file": "documents/4-wounds-and-bleeding.pdf"
  },
  {
    "title": "5 Bone and Joint Injuries",
    "category": "Basic Life Support & Emergency Care",
    "type": "Notes",
    "pages": 41,
    "size": 1842546,
    "file": "documents/5-bone-and-joint-injuries.pdf"
  },
  {
    "title": "6 Other Emergencies",
    "category": "Basic Life Support & Emergency Care",
    "type": "Notes",
    "pages": 22,
    "size": 1365937,
    "file": "documents/6-other-emergencies.pdf"
  },
  {
    "title": "Basic Life Support",
    "category": "Basic Life Support & Emergency Care",
    "type": "Notes",
    "pages": 53,
    "size": 539760,
    "file": "documents/basic-life-support.pdf"
  },
  {
    "title": "Basic Life support and emergency care notes",
    "category": "Basic Life Support & Emergency Care",
    "type": "Notes",
    "pages": 63,
    "size": 1129347,
    "file": "documents/basic-life-support-and-emergency-care-notes.pdf"
  },
  {
    "title": "Updated Basic Life Support",
    "category": "Basic Life Support & Emergency Care",
    "type": "Notes",
    "pages": 38,
    "size": 681166,
    "file": "documents/updated-basic-life-support.pdf"
  },
  {
    "title": "Public Health Year 1 Timetable",
    "category": "General",
    "type": "Timetable",
    "pages": 1,
    "size": 34263,
    "file": "documents/public-health-year-1-timetable.pdf"
  },
  {
    "title": "HEH 100 Course Description",
    "category": "HEH 100 Foundations of Environmental Health",
    "type": "Course guide",
    "pages": 2,
    "size": 71844,
    "file": "documents/heh-100-course-description.pdf"
  },
  {
    "title": "HEH 100 Course Outline & Reference Material",
    "category": "HEH 100 Foundations of Environmental Health",
    "type": "Course guide",
    "pages": 3,
    "size": 119637,
    "file": "documents/heh-100-course-outline-an-referance-material.pdf"
  },
  {
    "title": "Environmental health administration and legislation",
    "category": "HEH 100 Foundations of Environmental Health",
    "type": "Notes",
    "pages": 3,
    "size": 82602,
    "file": "documents/environmental-health-administration-and-legislation.pdf"
  },
  {
    "title": "HEH 100 foundation of environment",
    "category": "HEH 100 Foundations of Environmental Health",
    "type": "Notes",
    "pages": 157,
    "size": 1937190,
    "file": "documents/heh-100-foundation-of-environment.pdf"
  },
  {
    "title": "Lesson 1 Introduction",
    "category": "HEH 100 Foundations of Environmental Health",
    "type": "Notes",
    "pages": 5,
    "size": 69765,
    "file": "documents/lesson-1-introduction.pdf"
  },
  {
    "title": "Lesson 2 Environmental Hazards",
    "category": "HEH 100 Foundations of Environmental Health",
    "type": "Notes",
    "pages": 6,
    "size": 106617,
    "file": "documents/lesson-2-environmental-hazards.pdf"
  },
  {
    "title": "Lesson 3 \u2014 Environmental Pollution: Noise & Water",
    "category": "HEH 100 Foundations of Environmental Health",
    "type": "Notes",
    "pages": 7,
    "size": 87955,
    "file": "documents/lesson-3-environmental-pollution-noise-polution.pdf"
  },
  {
    "title": "Lesson 4 Air Pollution",
    "category": "HEH 100 Foundations of Environmental Health",
    "type": "Notes",
    "pages": 11,
    "size": 241472,
    "file": "documents/lesson-4-air-pollution.pdf"
  },
  {
    "title": "Lesson 6 Emerging issues in Environmental health",
    "category": "HEH 100 Foundations of Environmental Health",
    "type": "Notes",
    "pages": 17,
    "size": 198076,
    "file": "documents/lesson-6-emerging-issues-in-environmental-health.pdf"
  },
  {
    "title": "Lesson 7 Environmental health management strategies",
    "category": "HEH 100 Foundations of Environmental Health",
    "type": "Notes",
    "pages": 3,
    "size": 71792,
    "file": "documents/lesson-7-environmental-health-management-strategies.pdf"
  },
  {
    "title": "Principles of pollution prevention",
    "category": "HEH 100 Foundations of Environmental Health",
    "type": "Notes",
    "pages": 2,
    "size": 32903,
    "file": "documents/principles-of-pollution-prevention.pdf"
  },
  {
    "title": "HEH 106 Laboratory Methods Student Notes",
    "category": "HEH 106 Laboratory Methods",
    "type": "Notes",
    "pages": 79,
    "size": 1620480,
    "file": "documents/heh106-lab-methods-st-notes-2.pdf"
  },
  {
    "title": "LAB Methods \u2014 David Aron",
    "category": "HEH 106 Laboratory Methods",
    "type": "Notes",
    "pages": 6,
    "size": 2685652,
    "file": "documents/lab-methods-david-aron.pdf"
  },
  {
    "title": "HEH 106 past papers \u2014 John Statesman",
    "category": "HEH 106 Laboratory Methods",
    "type": "Past papers",
    "pages": 11,
    "size": 3091405,
    "file": "documents/heh-106-past-papers-john-statesman.pdf"
  },
  {
    "title": "HEH 106 Laboratory Methods Report \u2014 Kelvin Karisa Charo",
    "category": "HEH 106 Laboratory Methods",
    "type": "Report",
    "pages": 3,
    "size": 1241625,
    "file": "documents/heh-106-laboratory-methods-of-environmental-health.pdf"
  },
  {
    "title": "Laboratory Report",
    "category": "HEH 106 Laboratory Methods",
    "type": "Report",
    "pages": 8,
    "size": 11694,
    "file": "documents/laboratory-report.pdf"
  },
  {
    "title": "Biostatistics Past Papers \u2014 John Statesman",
    "category": "HSU 100 Biostatistics",
    "type": "Past papers",
    "pages": 16,
    "size": 9588419,
    "file": "documents/biostatistics-past-papers-john-statesman.pdf"
  },
  {
    "title": "HSU 100 past papers \u2014 John Statesman",
    "category": "HSU 100 Biostatistics",
    "type": "Past papers",
    "pages": 8,
    "size": 2384377,
    "file": "documents/hsu-100-past-papers-john-statesman.pdf"
  },
  {
    "title": "PPH 102 Course Outline 17 1 2023",
    "category": "PPH 102 Biostatistics",
    "type": "Course guide",
    "pages": 2,
    "size": 72560,
    "file": "documents/pph-102-course-outline-17-1-2023.pdf"
  },
  {
    "title": "PPH 102 Lesson 2 \u2014 Data Presentation",
    "category": "PPH 102 Biostatistics",
    "type": "Notes",
    "pages": 21,
    "size": 1115276,
    "file": "documents/pph-102-notes-lesson.pdf"
  },
  {
    "title": "PPH 102 Lesson 3 \u2014 Measures of Central Tendency",
    "category": "PPH 102 Biostatistics",
    "type": "Notes",
    "pages": 18,
    "size": 973339,
    "file": "documents/pph-102-notes-lesson-2.pdf"
  },
  {
    "title": "PPH 102 Lesson 8 \u2014 Hypothesis Testing",
    "category": "PPH 102 Biostatistics",
    "type": "Notes",
    "pages": 23,
    "size": 1124145,
    "file": "documents/pph-102notes-lesson.pdf"
  },
  {
    "title": "PPH 102 Notes Lesson 1",
    "category": "PPH 102 Biostatistics",
    "type": "Notes",
    "pages": 11,
    "size": 1154678,
    "file": "documents/pph-102-notes-lesson-1.pdf"
  },
  {
    "title": "PPH 102 Notes Lesson 10 Updated 1",
    "category": "PPH 102 Biostatistics",
    "type": "Notes",
    "pages": 33,
    "size": 1397722,
    "file": "documents/pph-102-notes-lesson-10-updated-1.pdf"
  },
  {
    "title": "PPH 102 Notes Lesson 4 Updated Slide",
    "category": "PPH 102 Biostatistics",
    "type": "Notes",
    "pages": 29,
    "size": 481181,
    "file": "documents/pph-102-notes-lesson-4-updated-slide.pdf"
  },
  {
    "title": "PPH 102 Notes Lesson 5 Updatedpptx 1",
    "category": "PPH 102 Biostatistics",
    "type": "Notes",
    "pages": 63,
    "size": 1863062,
    "file": "documents/pph-102-notes-lesson-5-updatedpptx-1.pdf"
  },
  {
    "title": "PPH 102 Notes Lesson 6 Updated",
    "category": "PPH 102 Biostatistics",
    "type": "Notes",
    "pages": 47,
    "size": 1969240,
    "file": "documents/pph-102-notes-lesson-6-updated.pdf"
  },
  {
    "title": "PPH 102 Notes Lesson 7",
    "category": "PPH 102 Biostatistics",
    "type": "Notes",
    "pages": 44,
    "size": 1631161,
    "file": "documents/pph-102-notes-lesson-7.pdf"
  },
  {
    "title": "PPH 102 Notes Lesson 9A",
    "category": "PPH 102 Biostatistics",
    "type": "Notes",
    "pages": 25,
    "size": 1866695,
    "file": "documents/pph-102-notes-lesson-9a.pdf"
  },
  {
    "title": "PPH 102 Notes Lesson 9B Updated",
    "category": "PPH 102 Biostatistics",
    "type": "Notes",
    "pages": 16,
    "size": 1185977,
    "file": "documents/pph-102-notes-lesson-9b-updated.pdf"
  },
  {
    "title": "PPH 102 \u2014 David Aron",
    "category": "PPH 102 Biostatistics",
    "type": "Notes",
    "pages": 1,
    "size": 261601,
    "file": "documents/pph-102-by-david.pdf"
  },
  {
    "title": "PPH 102 \u2014 John Statesman",
    "category": "PPH 102 Biostatistics",
    "type": "Notes",
    "pages": 34,
    "size": 617621,
    "file": "documents/pph-102-john-statesman.pdf"
  },
  {
    "title": "PPH 102 past papers \u2014 John Statesman",
    "category": "PPH 102 Biostatistics",
    "type": "Past papers",
    "pages": 15,
    "size": 9612942,
    "file": "documents/pph-102-past-papers-john-statesman.pdf"
  },
  {
    "title": "Chi-Square Table",
    "category": "PPH 102 Biostatistics",
    "type": "Reference",
    "pages": 3,
    "size": 288177,
    "file": "documents/chi-square-table.pdf"
  },
  {
    "title": "PPH 110 Lesson 1B \u2014 Definition of Concepts",
    "category": "PPH 110 Health Promotion & Advocacy",
    "type": "Notes",
    "pages": 23,
    "size": 312013,
    "file": "documents/pph-110-lesson-1b-definition-of-concepts.pdf"
  },
  {
    "title": "PPH 110 Lesson 2 \u2014 Assessing Health Needs",
    "category": "PPH 110 Health Promotion & Advocacy",
    "type": "Notes",
    "pages": 67,
    "size": 858126,
    "file": "documents/pph-110-lesson-2-assessing-health-needs.pdf"
  },
  {
    "title": "PPH 110 Lesson 2. social ecological determinants",
    "category": "PPH 110 Health Promotion & Advocacy",
    "type": "Notes",
    "pages": 12,
    "size": 223455,
    "file": "documents/pph-110-lesson-2-social-ecological-determinants.pdf"
  },
  {
    "title": "PPH 110 Lesson 3 \u2014 Message & Materials Development",
    "category": "PPH 110 Health Promotion & Advocacy",
    "type": "Notes",
    "pages": 15,
    "size": 111549,
    "file": "documents/pph-110-lesson-3-message-materials-development.pdf"
  },
  {
    "title": "PPH 110 Lesson 3. theories models and approaches",
    "category": "PPH 110 Health Promotion & Advocacy",
    "type": "Notes",
    "pages": 14,
    "size": 238535,
    "file": "documents/pph-110-lesson-3-theories-models-and-approaches.pdf"
  },
  {
    "title": "PPH 110 Lesson 4 \u2014 Behaviour Change Communication Methods",
    "category": "PPH 110 Health Promotion & Advocacy",
    "type": "Notes",
    "pages": 30,
    "size": 1239648,
    "file": "documents/pph-110-lesson-4-behaviour-change-communication-methods.pdf"
  },
  {
    "title": "PPH 110 Lesson 4. Intervention mapping",
    "category": "PPH 110 Health Promotion & Advocacy",
    "type": "Notes",
    "pages": 9,
    "size": 298668,
    "file": "documents/pph-110-lesson-4-intervention-mapping.pdf"
  },
  {
    "title": "PPH 110 Lesson 5. Monitoring and evaluation",
    "category": "PPH 110 Health Promotion & Advocacy",
    "type": "Notes",
    "pages": 14,
    "size": 233292,
    "file": "documents/pph-110-lesson-5-monitoring-and-evaluation.pdf"
  },
  {
    "title": "PPH 110 Lesson 7. Health Communication",
    "category": "PPH 110 Health Promotion & Advocacy",
    "type": "Notes",
    "pages": 11,
    "size": 212451,
    "file": "documents/pph-110-lesson-7-health-communication.pdf"
  },
  {
    "title": "PPH 110 \u2014 David Aron",
    "category": "PPH 110 Health Promotion & Advocacy",
    "type": "Notes",
    "pages": 1,
    "size": 248183,
    "file": "documents/pph-110-by-david.pdf"
  },
  {
    "title": "PPH 110 \u2014 John Statesman",
    "category": "PPH 110 Health Promotion & Advocacy",
    "type": "Notes",
    "pages": 1,
    "size": 569841,
    "file": "documents/pph-110-john-statesman.pdf"
  },
  {
    "title": "UCU 110 Project Guidelines",
    "category": "UCU 110 Communication & Collaboration",
    "type": "Course guide",
    "pages": 9,
    "size": 355993,
    "file": "documents/ucu-110-project-guidelines.pdf"
  },
  {
    "title": "UCU 110 Module Revised Facilitators Copy",
    "category": "UCU 110 Communication & Collaboration",
    "type": "Module",
    "pages": 141,
    "size": 1912207,
    "file": "documents/ucu-110-module-revised-facilitators-copy.pdf"
  },
  {
    "title": "UCU 100/110 Past Paper \u2014 1st Semester 2024/2025",
    "category": "UCU 110 Communication & Collaboration",
    "type": "Past paper",
    "pages": 3,
    "size": 2325132,
    "file": "documents/ucu-100-110-past-paper-1st-semester-2024-2025.pdf"
  },
  {
    "title": "UCU 110 Past Paper \u2014 1st Semester 2022/2023",
    "category": "UCU 110 Communication & Collaboration",
    "type": "Past paper",
    "pages": 3,
    "size": 2139274,
    "file": "documents/ucu-110-past-paper-1st-semester-2022-2023.pdf"
  },
  {
    "title": "UCU 110 Past Paper \u2014 2nd Semester 2023/2024",
    "category": "UCU 110 Communication & Collaboration",
    "type": "Past paper",
    "pages": 3,
    "size": 2265619,
    "file": "documents/ucu-110-past-paper-2nd-semester-2023-2024.pdf"
  },
  {
    "title": "UCU 110 Past paper \u2014 John Statesman",
    "category": "UCU 110 Communication & Collaboration",
    "type": "Past papers",
    "pages": 4,
    "size": 2696357,
    "file": "documents/ucu-110-past-paper-john-statesman.pdf"
  },
  {
    "title": "UCU 111 Critical Thinking Problem Solving Module By Mr.Njenga Francis",
    "category": "UCU 111 Critical Thinking & Problem Solving",
    "type": "Module",
    "pages": 121,
    "size": 2702890,
    "file": "documents/ucu-111-critical-thinking-problem-solving-module-by-mr-njenga-francis.pdf"
  },
  {
    "title": "UCU 111 PP \u2014 Ashley Wanjiku Spas",
    "category": "UCU 111 Critical Thinking & Problem Solving",
    "type": "Past papers",
    "pages": 1,
    "size": 280660,
    "file": "documents/ucu-111-pp-ashley-wanjiku-spas.pdf"
  },
  {
    "title": "UCU 111 PP \u2014 Ashley Wanjiku Spas",
    "category": "UCU 111 Critical Thinking & Problem Solving",
    "type": "Past papers",
    "pages": 1,
    "size": 473315,
    "file": "documents/ucu-111-pp-ashley-wanjiku-spas-2.pdf"
  },
  {
    "title": "UCU 111 Past Paper \u2014 John Statesman",
    "category": "UCU 111 Critical Thinking & Problem Solving",
    "type": "Past papers",
    "pages": 1,
    "size": 37492,
    "file": "documents/ucu-111-past-paper-john-statesman.pdf"
  },
  {
    "title": "UCU 111 Past Papers \u2014 Christopher",
    "category": "UCU 111 Critical Thinking & Problem Solving",
    "type": "Past papers",
    "pages": 1,
    "size": 332145,
    "file": "documents/ucu-111-past-papers-christopher.pdf"
  }
];
const grid=document.querySelector('#grid'),search=document.querySelector('#search'),category=document.querySelector('#category'),type=document.querySelector('#type'),resultText=document.querySelector('#resultText'),empty=document.querySelector('#empty');
const reader=document.querySelector('#reader'),readerFrame=document.querySelector('#readerFrame'),readerTitle=document.querySelector('#readerTitle'),readerDownload=document.querySelector('#readerDownload');
const categories=[...new Set(DOCUMENTS.map(d=>d.category))].sort(),types=[...new Set(DOCUMENTS.map(d=>d.type))].sort();
categories.forEach(v=>category.add(new Option(v,v)));types.forEach(v=>type.add(new Option(v,v)));
document.querySelector('#docCount').textContent=DOCUMENTS.length;document.querySelector('#unitCount').textContent=categories.length;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
const size=n=>n>=1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';
function render(){
 const q=search.value.trim().toLowerCase();
 const items=DOCUMENTS.filter(d=>(!category.value||d.category===category.value)&&(!type.value||d.type===type.value)&&(!q||`${d.title} ${d.category} ${d.type}`.toLowerCase().includes(q)));
 resultText.textContent=`Showing ${items.length} of ${DOCUMENTS.length} documents`;
 empty.hidden=items.length>0;
 grid.innerHTML=items.map(d=>`<article class="card"><div class="badges"><span class="badge">${esc(d.category)}</span><span class="badge type">${esc(d.type)}</span></div><h2>${esc(d.title)}</h2><p class="meta">${d.pages||'—'} pages · ${size(d.size)} · PDF</p><div class="actions"><button class="button" data-read="${esc(d.file)}" data-title="${esc(d.title)}">Read PDF</button><a class="button secondary" href="${esc(d.file)}" download>Download</a></div></article>`).join('');
 grid.querySelectorAll('[data-read]').forEach(b=>b.addEventListener('click',()=>openReader(b.dataset.read,b.dataset.title)));
}
function openReader(file,title){readerTitle.textContent=title;readerFrame.src=file;readerDownload.href=file;reader.hidden=false;document.body.style.overflow='hidden';}
function closeReader(){reader.hidden=true;readerFrame.src='about:blank';document.body.style.overflow='';}
document.querySelector('#closeReader').addEventListener('click',closeReader);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!reader.hidden)closeReader();});
[search,category,type].forEach(el=>el.addEventListener('input',render));render();
