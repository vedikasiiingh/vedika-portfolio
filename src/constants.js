// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import sqlLogo from './assets/tech_logo/sql.png';
import colabLogo from './assets/tech_logo/colab.png';
import aninexLogo from  './assets/experience_logo/aninex.png';
import digihotshotLogo from  './assets/experience_logo/digihotshot.png';
import smartkitLogo from './assets/project_logo/smartkit.png';
import jobportalLogo from './assets/project_logo/jobportal.png';
import manipalLogo from './assets/education_logo/manipal.png';
import rpsLogo from './assets/education_logo/rps.png';

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'SQL', logo: sqlLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Colab', logo: colabLogo },
    ],
  },
  {
    title: 'Coursework',
    skills: [
      { name: 'OOP' },
      { name: 'DSA' },
      { name: 'Machine Learning' },
      { name: 'NLP' },
      { name: 'DBMS' },
    ],
  },
];



export const ProjectsInfo = [
  {
    id: 0,
    title: "Smart Kit",
    description:
      "I built an AI-powered platform that brings together Google Gemini for text generation, ClipDrop for image creation, and Cloudinary for advanced image processing features such as background removal and object detection. The platform includes tiered subscriptions with usage tracking, gated features, and a community section where users can share their creations with like/unlike support.",
    image: smartkitLogo,
    tags: ["HTML", "TailwindCSS", "JavaScript", "React JS", "API", "Clerk", "Cloudinary", "PostgreSQL"],
    github: "https://github.com/vedikasiiingh/smart-kit",
  },
  {
    id: 1,
    title: "Job Portal",
    description:
      "I designed and built a job portal frontend where employers can post job openings and candidates can apply to them. To make job searching easier, I added a dynamic search feature with advanced filters, allowing users to find opportunities based on location, experience, and skills.",
    image: jobportalLogo,
    tags: ["React JS", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/vedikasiiingh/job-portal",
  }, 
];  

export const ExperiencesData = [
  {
    id: 0,
    img: aninexLogo,
    role: "Summer Intern",
    company: "Aninex Global Services",
    date: "June 2025 - Aug 2025",
    desc: "I worked on managing GitHub repositories where I set up workflows, handled team permissions, and connected CI/CD pipelines. I also fixed over fifteen important bugs in a production web app, which helped reduce issues for users.",
     skills:[
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Git",
      "Github",
     ],
  },
  {
    id: 1,
    img: digihotshotLogo,
    role: "Summer Intern",
    company: "Digi Hotshot",
    date: "May 2024 - July 2024",
    desc: "I developed responsive and pixel-perfect user interfaces using ReactJS, HTML, and CSS for client websites. I worked on improving the design and responsiveness to give users a smoother experience. I also collaborated with other teams to make sure the frontend worked well with the rest of the system. In addition, I focused on optimizing React components and reducing CSS/JS assets to make pages load faster.",
    skills: [
      "ReactJS",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
    ],
  },
];
export const EducationInfo = [
  {
    id: 0,
    img: manipalLogo,
    school: "Manipal University Jaipur",
    date: "Sept 2022 - July 2026",
    grade: "8.01 CGPA",
    desc: "I'm pursuing a Bachelor's degree (B.Tech) in Computer Science and Engineering with a specialization in AIML from Manipal University, Jaipur. During my time at Manipal, I have gained a strong foundation in programming, software development, and core computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which further enhanced my skills and knowledge. My experience at Manipal University has been instrumental in shaping my technical abilities and supporting my professional growth.",
    degree: "Bachelors of Technology in Computer Science and Engineering (specialization in AIML)",
  },
  {
    id: 1,
    img: rpsLogo,
    school: "Rishikesh Public School, Rishikesh",
    date: "Apr 2021 - March 2022",
    grade: "93.5%",
    desc: "I have completed my class 12 education from Rishikesh Public School, Rishikesh, under the ISC board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
    degree: "ISC(XII) - PCM with Computer Science",
  },
  {
    id: 2,
    img: rpsLogo,
    school: "Rishikesh Public School, Rishikesh",
    date: "Apr 2019 - March 2020",
    grade: "92.6%",
    desc: "I have completed my class 10 education from Rishikesh Public School, Rishikesh, under the ICSE board, where I studied Science with Computer.",
    degree: "CISCE(X), Science with Computer Application",
  },
];
