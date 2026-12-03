const T={en:{n1:"About",n2:"Experience",n3:"Projects",n4:"Stack",n5:"Contact",
av:"Open to PFE · 4–6 months · from 02/2027",hl:"Software engineering student focused on backend systems, data and DevOps.",
intro:"Final-year student at IIT with five internships in full-stack, data and QA. I build asynchronous services, data pipelines and the Docker and CI/CD setup around them.",
b1:"Explore my work",b2:"Contact me",cv:"Download CV",
pd:"Where my internships and projects overlap.",
ab:"I’m in the final year of the engineering degree at IIT, after a bachelor’s in Computer Science in Sfax. My first internship was in test automation. Since then I have built microservices with Spring Boot, Django REST services with background workers, and a data platform that runs scraping jobs concurrently. What interests me most sits behind the interface: asynchronous processing, data pipelines, containers and pipelines that deploy reliably. I start from the problem and how it can fail, then choose the simplest architecture that holds up.",
skd:"Grouped by where I have used each tool: internships first, then coursework.",
edu:"Education",e1:"Engineering degree in Computer Science",e2:"Bachelor’s in Computer Science",e1s:"Institut International de Technologie (IIT) · 09/2024 – 06/2027 (expected)",e2s:"Institut Supérieur d’Informatique et de Multimédia de Sfax · 09/2021 – 06/2024",cert:"Certificates",lg:"Languages",fr:"French",en:"English",fl:"Fluent",
ch:"Is your team looking for a PFE intern? Let’s talk.",cs:"Available for a 4 to 6-month PFE from February 2027. Send me a message and I’ll get back to you.",ph:"Phone",wr:"Write to me",cp:"Copy email",cd:"Email copied",
pl:["Problem","Structure","Built","Technical highlight"],ac:"Academic project",
pil:[["Data","Scraping, cleaning, validating and consolidating medical datasets with Python, Pandas and DuckDB.","Playwright · BeautifulSoup"],["Backend","Spring Boot and Django REST services, microservices, and heavy work moved to background workers.","Celery · Redis"],["Automation","Test automation, n8n workflows and an Odoo HR integration.","Katalon · n8n"],["Delivery","Docker containers and Jenkins or GitLab CI/CD pipelines.","Docker · Jenkins"]]},
fr:{n1:"À propos",n2:"Expérience",n3:"Projets",n4:"Stack",n5:"Contact",
av:"Disponible PFE · 4 à 6 mois · dès 02/2027",hl:"Étudiant ingénieur en informatique, orienté backend, data et DevOps.",
intro:"Étudiant en dernière année à l’IIT, avec cinq stages en full-stack, data et QA. Je développe des services asynchrones, des pipelines de données et l’outillage Docker et CI/CD qui les accompagne.",
b1:"Voir mes réalisations",b2:"Me contacter",cv:"Télécharger mon CV",
pd:"Là où mes stages et mes projets se rejoignent.",
ab:"Je suis en dernière année du cycle ingénieur à l’IIT, après une licence en informatique à Sfax. Mon premier stage portait sur l’automatisation de tests. Depuis, j’ai développé des microservices avec Spring Boot, des services Django REST avec des workers en arrière-plan, et une plateforme de données qui exécute des scripts de scraping en parallèle. Ce qui m’intéresse le plus se trouve derrière l’interface : traitement asynchrone, pipelines de données, conteneurs et pipelines de déploiement fiables. Je pars du problème et de ses modes de défaillance, puis je choisis l’architecture la plus simple qui tienne.",
skd:"Classé selon l’endroit où j’ai utilisé chaque outil : stages d’abord, puis projets académiques.",
edu:"Formation",e1:"Diplôme National d’Ingénieur en Génie Informatique",e2:"Licence en sciences de l’informatique",e1s:"Institut International de Technologie (IIT) · 09/2024 – 06/2027 (prévu)",e2s:"Institut Supérieur d’Informatique et de Multimédia de Sfax · 09/2021 – 06/2024",cert:"Certifications",lg:"Langues",fr:"Français",en:"Anglais",fl:"Courant",
ch:"Votre équipe cherche un stagiaire PFE ? Parlons-en.",cs:"Disponible pour un PFE de 4 à 6 mois à partir de février 2027. Écrivez-moi, je vous répondrai.",ph:"Téléphone",wr:"M’écrire",cp:"Copier l’e-mail",cd:"E-mail copié",
pl:["Problème","Structure","Réalisé","Point technique"],ac:"Projet académique",
pil:[["Data","Scraping, nettoyage, validation et consolidation de données médicales avec Python, Pandas et DuckDB.","Playwright · BeautifulSoup"],["Backend","Services Spring Boot et Django REST, microservices, traitements lourds déportés vers des workers.","Celery · Redis"],["Automatisation","Automatisation de tests, workflows n8n et intégration d’un module RH Odoo.","Katalon · n8n"],["Livraison","Conteneurs Docker et pipelines CI/CD Jenkins ou GitLab.","Docker · Jenkins"]]}};
const JOBS=[
{d:"07/2026 – 08/2026",o:"Intellitech",k:{en:"Data platform",fr:"Plateforme data"},t:{en:"Full-Stack Developer & Data Engineer Intern",fr:"Stagiaire développeur Full-Stack & Data Engineer"},
c:{en:"A web platform for managing and visualizing medical data, including concurrent execution of scraping scripts.",fr:"Une plateforme web de gestion et de visualisation de données médicales, avec exécution concurrente de scripts de scraping."},
b:{en:["Designed and built the web interface for managing and visualizing the data.","Implemented an asynchronous architecture (Celery, Redis) to run and process scraping scripts concurrently.","Containerized the solution with Docker and set up a Jenkins CI/CD pipeline."],fr:["Conception et développement de l’interface web de gestion et de visualisation des données.","Mise en place d’une architecture asynchrone (Celery, Redis) pour exécuter et traiter les scripts de scraping en parallèle.","Conteneurisation avec Docker et mise en place d’un pipeline CI/CD avec Jenkins."]},
s:["Python","React","DuckDB","Celery","Redis","Docker","Jenkins"]},
{d:"03/2026 – 05/2026",o:"Yuma",k:{en:"Skills analytics",fr:"Analyse de compétences"},t:{en:"Full-Stack Developer Intern",fr:"Stagiaire développeur Full-Stack"},
c:{en:"A platform that automates the evaluation and analysis of student skills, built in an Agile Scrum team.",fr:"Une plateforme qui automatise l’évaluation et l’analyse des compétences des étudiants, développée en équipe Agile Scrum."},
b:{en:["Developed the full-stack application with Django REST, React and PostgreSQL.","Ran heavy processing as background tasks with Celery and Redis instead of inside the request cycle."],fr:["Développement de l’application full-stack avec Django REST, React et PostgreSQL.","Exécution des traitements lourds en tâches d’arrière-plan avec Celery et Redis, hors du cycle de requête."]},
s:["Django REST","React","PostgreSQL","Celery","Redis","Agile Scrum"]},
{d:"07/2025 – 08/2025",o:"Intellitech",k:{en:"Data collection",fr:"Collecte de données"},t:{en:"Web Scraping Intern",fr:"Stagiaire Web Scraping"},
c:{en:"Collecting medical data from several sources to support decision-making analysis.",fr:"Collecte de données médicales issues de plusieurs sources pour l’aide à la décision."},
b:{en:["Automated multi-source data collection with Playwright and BeautifulSoup.","Cleaned, validated and consolidated the datasets with Pandas and DuckDB."],fr:["Automatisation de la collecte multi-sources avec Playwright et BeautifulSoup.","Nettoyage, validation et consolidation des jeux de données avec Pandas et DuckDB."]},
s:["Python","Playwright","BeautifulSoup","Pandas","DuckDB"]},
{d:"01/2024 – 05/2024",o:"My Partner ISC",k:{en:"Microservices",fr:"Microservices"},t:{en:"Full-Stack Developer Intern",fr:"Stagiaire développeur Full-Stack"},
c:{en:"A modular onboarding solution built on a microservices architecture.",fr:"Une solution d’onboarding modulaire reposant sur une architecture microservices."},
b:{en:["Developed the services in Java and Spring Boot with MySQL, and the front end in React and TypeScript using a micro-frontend approach.","Set up containerization with Docker and a GitLab CI/CD pipeline."],fr:["Développement des services en Java et Spring Boot avec MySQL, et du front en React et TypeScript selon une approche micro-frontends.","Mise en place de la conteneurisation avec Docker et d’un pipeline CI/CD GitLab."]},
s:["Java","Spring Boot","React","TypeScript","Micro-frontends","MySQL","Docker","GitLab"]},
{d:"06/2023 – 07/2023",o:"Intellitech",k:{en:"QA automation",fr:"Automatisation QA"},t:{en:"Web Application Testing Automation Intern",fr:"Stagiaire en automatisation de tests web"},
c:{en:"Improving the reliability of a web application through automated testing.",fr:"Amélioration de la fiabilité d’une application web grâce à l’automatisation des tests."},
b:{en:["Wrote automated test scripts with Katalon Studio (Groovy).","Produced quality reports, contributing to a reduction in anomalies (not quantified)."],fr:["Écriture de scripts de test automatisés avec Katalon Studio (Groovy).","Production de rapports qualité, ayant contribué à réduire les anomalies (non chiffré)."]},
s:["Katalon Studio","Groovy"]}];
const PJ=[
{n:"ShopFlow",ac:1,f:["Angular","Spring Boot","PostgreSQL"],q:{
en:["A multi-role online store: customers, sellers and admins each need their own space and permissions.","Angular front end, Spring Boot REST API, PostgreSQL database.","JWT authentication, role-based access control on the API, a real-time cart and stock updates on each order.","Keeping stock consistent as orders come in, and tuning the heaviest SQL queries."],
fr:["Une boutique en ligne multi-rôles : clients, vendeurs et administrateurs ont chacun leur espace et leurs droits.","Front Angular, API REST Spring Boot, base PostgreSQL.","Authentification JWT, contrôle d’accès par rôle sur l’API, panier en temps réel et mise à jour des stocks à chaque commande.","Garder des stocks cohérents à mesure que les commandes arrivent, et optimiser les requêtes SQL les plus lourdes."]},s:["Angular","Spring Boot","PostgreSQL","JWT","Firebase"]},
{n:"HR × Odoo × n8n",ac:1,f:["Odoo HR module","n8n workflows"],q:{
en:["Routine HR steps need manual follow-up between people and systems.","A custom Odoo HR module connected to n8n workflows. Odoo is the system of record; n8n orchestrates.","The HR module and the n8n flows triggered by Odoo events, which notify the right people and keep data in sync.","Separating business data (Odoo) from automation logic (n8n), so workflows can change without touching the module."],
fr:["Les étapes RH courantes demandent un suivi manuel entre les personnes et les systèmes.","Un module RH Odoo sur mesure relié à des workflows n8n. Odoo est la source de vérité, n8n orchestre.","Le module RH et les flux n8n déclenchés par les événements Odoo, qui préviennent les bonnes personnes et synchronisent les données.","Séparer les données métier (Odoo) de la logique d’automatisation (n8n), pour faire évoluer les workflows sans toucher au module."]},s:["Odoo","n8n"]},
{n:"MedScan",ac:1,f:["Flutter app","AI analysis"],q:{
en:["Scanning a medical document or image and getting an AI analysis of it from a phone.","Flutter client for capture and display; an AI model performs the analysis.","The cross-platform Flutter app: capture and results display.","Keeping the analysis outside the client, so the app stays light and the model can evolve separately."],
fr:["Scanner un document ou une image médicale et en obtenir une analyse par IA depuis un téléphone.","Client Flutter pour la capture et l’affichage ; un modèle d’IA réalise l’analyse.","L’application Flutter multiplateforme : capture et affichage des résultats.","Garder l’analyse hors du client, pour que l’application reste légère et que le modèle évolue séparément."]},s:["Flutter","AI"]},
{n:"Paint-like graph editor",ac:1,f:["Spring Boot","Design patterns"],q:{
en:["A Paint-style drawing tool that needs grouped shapes, undo/redo and interchangeable drawing tools.","Shapes as objects on a canvas, with a Spring Boot backend.","The drawing editor: shapes, canvas and drawing tools.","Each requirement maps to a pattern: Composite for grouped shapes, Command for undo/redo, Strategy for tools, Observer for view refresh."],
fr:["Un outil de dessin de type Paint qui exige des formes groupées, annuler/rétablir et des outils de dessin interchangeables.","Des formes sous forme d’objets sur un canvas, avec un backend Spring Boot.","L’éditeur de dessin : formes, canvas et outils de dessin.","Chaque besoin correspond à un pattern : Composite pour les formes groupées, Command pour annuler/rétablir, Strategy pour les outils, Observer pour rafraîchir la vue."]},s:["Spring Boot","Design patterns"]}];
const SK=[[{en:"Backend",fr:"Backend"},{en:"Used in internships",fr:"Utilisé en stage"},["Java","Spring Boot","Python","Django REST","Celery","Microservices"]],
[{en:"Frontend",fr:"Frontend"},{en:"Used in internships",fr:"Utilisé en stage"},["React","TypeScript","JavaScript","Micro-frontends"]],
[{en:"Data & storage",fr:"Data & stockage"},{en:"Used in internships",fr:"Utilisé en stage"},["PostgreSQL","MySQL","DuckDB","Redis","Pandas","Playwright","BeautifulSoup"]],
[{en:"DevOps & quality",fr:"DevOps & qualité"},{en:"Used in internships",fr:"Utilisé en stage"},["Docker","Jenkins","GitLab CI/CD","Git","GitHub","Katalon Studio","Groovy","Agile (Scrum)"]],
[{en:"Academic projects",fr:"Projets académiques"},{en:"Used in coursework",fr:"Utilisé en cours"},["Angular","JWT","Firebase","Flutter","Odoo","n8n","Design patterns"]]];
const tg=a=>'<ul class="tg">'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const LINES=[["$ whoami","omar masmoudi, software engineering student"],["$ focus","backend · full-stack · data · devops"],["$ stack","java spring-boot python react docker jenkins"],["$ status","open to PFE, 4–6 months, from 02/2027"]];
let tmr=[];
function term(){tmr.forEach(clearTimeout);tmr=[];const el=document.getElementById('term');el.innerHTML='';
 const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 LINES.forEach((r,i)=>{const s=document.createElement('span');s.className='l';s.innerHTML='<span class="c">'+r[0]+'</span><br><span class="k">›</span> '+r[1];el.appendChild(s);if(!rm){s.style.display='none';tmr.push(setTimeout(()=>s.style.display='block',350*(i+1)))}});
 const c=document.createElement('span');c.className='cur';el.appendChild(c)}
function render(l){const t=T[l];document.documentElement.lang=l;document.querySelectorAll('[data-cv]').forEach(a=>a.href=l==='fr'?'documents/CV_Omar_Masmoudi_FR.pdf':'documents/CV_Omar_Masmoudi.pdf');
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);
 document.getElementById('pil').innerHTML=t.pil.map(p=>'<div><h3>'+p[0]+'</h3><p>'+p[1]+'</p><span class="t">'+p[2]+'</span></div>').join('');
 document.getElementById('jobs').innerHTML=JOBS.map(j=>'<article class="job"><div class="m">'+j.d+'</div><div><span class="k">'+j.k[l]+'</span><p class="o">'+j.o+'</p><h3>'+j.t[l]+'</h3><p class="cx">'+j.c[l]+'</p><ul>'+j.b[l].map(x=>'<li>'+x+'</li>').join('')+'</ul>'+tg(j.s)+'</div></article>').join('');
 document.getElementById('pj').innerHTML=PJ.map(p=>'<article class="pc"><h3>'+p.n+'</h3><div class="fl" aria-hidden="true">'+p.f.map(x=>'<span>'+x+'</span>').join('<em>→</em>')+'</div>'+(p.ac?'<span class="ac">'+t.ac+'</span>':'')+'<dl>'+p.q[l].map((x,i)=>'<div><dt>'+t.pl[i]+'</dt><dd>'+x+'</dd></div>').join('')+'</dl>'+tg(p.s)+'</article>').join('');
 document.getElementById('sk').innerHTML=SK.map(s=>'<div><h3>'+s[0][l]+'</h3><small>'+s[1][l]+'</small>'+tg(s[2])+'</div>').join('');
 document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
 document.title='Omar Masmoudi — '+(l==='fr'?'Étudiant ingénieur en informatique':'Software Engineering Student');
 try{localStorage.setItem('lang',l)}catch(e){}}
let L=(navigator.language||'en').toLowerCase().startsWith('fr')?'fr':'en';
try{L=localStorage.getItem('lang')||L}catch(e){}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>render(b.dataset.l));
render(L);term();
const cb=document.getElementById('cp');cb.onclick=async()=>{try{await navigator.clipboard.writeText('masmoudi_omar@outlook.com');cb.textContent=T[document.documentElement.lang].cd;setTimeout(()=>cb.textContent=T[document.documentElement.lang].cp,2000)}catch(e){location.href='mailto:masmoudi_omar@outlook.com'}};
