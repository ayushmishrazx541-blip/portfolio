import {
  Atom,
  Boxes,
  Braces,
  CodeXml,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Palette,
  Server,
  SquareCode,
  Terminal,
  Wrench,
  Workflow,
  PanelsTopLeft,
} from 'lucide-react'

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Building structured, responsive interfaces for the browser.',
    icon: PanelsTopLeft,
    skills: [
      { name: 'HTML', icon: CodeXml },
      { name: 'CSS', icon: Palette },
      { name: 'JavaScript', icon: Braces },
      { name: 'React.js', icon: Atom },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Creating server-side logic and simple APIs with Node tooling.',
    icon: Boxes,
    skills: [
      { name: 'Node.js', icon: Server },
      { name: 'Express.js', icon: Workflow },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Working with document-based data storage.',
    icon: Database,
    skills: [{ name: 'MongoDB', icon: Database }],
  },
  {
    id: 'programming',
    title: 'Programming',
    description: 'Practising fundamentals across a few general-purpose languages.',
    icon: Terminal,
    skills: [
      { name: 'C', icon: FileCode2 },
      { name: 'C++', icon: FileCode2 },
      { name: 'Java', icon: FileCode2 },
      { name: 'Python', icon: FileCode2 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Everyday tools for version control and development.',
    icon: Wrench,
    skills: [
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: Github },
      { name: 'VS Code', icon: SquareCode },
    ],
  },
]
