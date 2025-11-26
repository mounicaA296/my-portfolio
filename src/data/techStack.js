export const techStack = {
  frontend: [
    { name: 'React', logo: '/tech-logos/react-logo.png', level: 90 },
    { name: 'TypeScript', logo: '/tech-logos/typescript-logo.png', level: 85 },
    { name: 'JavaScript', logo: '/tech-logos/javascript-logo.png', level: 88 },
    { name: 'Next.js', logo: '/tech-logos/nextjs-logo.png', level: 82 },
    { name: 'Tailwind CSS', logo: '/tech-logos/tailwind-logo.png', level: 87 },
    { name: 'HTML5', logo: '/tech-logos/html5-logo.png', level: 95 },
    { name: 'CSS3', logo: '/tech-logos/css3-logo.png', level: 90 }
  ],
  backend: [
    { name: 'Node.js', logo: '/tech-logos/nodejs-logo.png', level: 88 },
    { name: 'Python', logo: '/tech-logos/python-logo.png', level: 85 },
    { name: 'Express.js', logo: '/tech-logos/express-logo.png', level: 82 },
    { name: 'MongoDB', logo: '/tech-logos/mongodb-logo.png', level: 80 },
    { name: 'PostgreSQL', logo: '/tech-logos/postgresql-logo.png', level: 78 },
    { name: 'GraphQL', logo: '/tech-logos/graphql-logo.png', level: 75 },
    { name: 'Redis', logo: '/tech-logos/redis-logo.png', level: 72 }
  ],
  tools: [
    { name: 'Git', logo: '/tech-logos/git-logo.png', level: 90 },
    { name: 'Docker', logo: '/tech-logos/docker-logo.png', level: 75 },
    { name: 'AWS', logo: '/tech-logos/aws-logo.png', level: 70 },
    { name: 'Figma', logo: '/tech-logos/figma-logo.png', level: 80 },
    { name: 'VS Code', logo: '/tech-logos/vscode-logo.png', level: 95 },
    { name: 'Jest', logo: '/tech-logos/jest-logo.png', level: 78 },
    { name: 'Webpack', logo: '/tech-logos/webpack-logo.png', level: 72 }
  ]
};

export const allTech = [
  ...techStack.frontend,
  ...techStack.backend,
  ...techStack.tools
];