export const skills = {
  frontend: [
    { name: "React", level: 90 },
    { name: "Next JS", level: 85 },
    { name: "Tailwind CSS", level: 88 },
    { name: "JavaScript", level: 92 },
    { name: "HTML5", level: 95 },
    { name: "CSS3", level: 90 }
  ],
  backend: [
    { name: "Node.js", level: 85 },
    { name: "Express", level: 80 },
    { name: "NestJS", level: 75 },
    { name: "Python", level: 78 }
  ],
  database: [
    { name: "MongoDB", level: 85 },
    { name: "MySQL", level: 80 },
    { name: "PostgreSQL", level: 75 }
  ],
  tools: [
    { name: "Git", level: 88 },
    { name: "Docker", level: 70 },
    { name: "AWS", level: 65 },
    { name: "VS Code", level: 95 }
  ]
};

export const allSkills = [
  ...skills.frontend,
  ...skills.backend,
  ...skills.database,
  ...skills.tools
];