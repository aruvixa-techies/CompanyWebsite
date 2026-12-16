export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo: string; // e.g. '/team/member-name.jpg' placed inside /public/team/
  bio: string;
  linkedin?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'ganesh',
    name: 'Ganesh',
    role: 'Founder and Director',
    photo: '/team/Ganesh.PNG',
    bio: 'Leading Aruvixa Tech Solutions with a clear vision for practical, dependable and future-ready technology.',
  },
  {
    id: 'kavya',
    name: 'Kavya C.',
    role: 'Outreaching Manager',
    photo: '/team/Kavya.PNG',
    bio: 'Building strong relationships and creating meaningful connections with clients, partners and communities.',
  },
  {
    id: 'mukesh',
    name: 'Mukesh',
    role: 'Operations & Quality Assurance Manager',
    photo: '/team/Mukesh.PNG',
    bio: 'Driving operational excellence and ensuring consistent quality across projects and delivery processes.',
  },
  {
    id: 'vikram',
    name: 'Vikram',
    role: 'Technical Project Manager',
    photo: '/team/Vikram.PNG',
    bio: 'Guiding technical projects from planning through delivery while keeping teams aligned and outcomes on track.',
  },
  {
    id: 'sandeep',
    name: 'Sandeep',
    role: 'Technical Lead',
    photo: '/team/Sandeep.jpeg',
    bio: 'Leading technical direction, engineering standards and reliable implementation across our solutions.',
  },
  {
    id: 'suraj',
    name: 'Suraj',
    role: 'Project Technical Lead',
    photo: '/team/Suraj.PNG',
    bio: 'Supporting project delivery through hands-on technical leadership and collaborative engineering.',
  },
  {
    id: 'bharath',
    name: 'Bharath',
    role: 'Media Production Manager',
    photo: '/team/Bharath.PNG',
    bio: 'Creating polished visual and multimedia experiences that communicate ideas with clarity and impact.',
  },
  {
    id: 'sri-raghu-vasdhan',
    name: 'Sri Raghu Vasdhan',
    role: 'Social Media Manager',
    photo: '/team/Sri%20Raghu%20Vasdhan.PNG',
    bio: 'Managing digital communities and shaping engaging brand communication across social platforms.',
  },
  {
    id: 'sri-krishna',
    name: 'Sri Krishna',
    role: 'Software Developer & Outreach Executive',
    photo: '/team/Sri%20Krishna.PNG',
    bio: 'Combining software development with outreach to support products and build strong client relationships.',
  },
  {
    id: 'venkateshwaran',
    name: 'Venkateshwaran',
    role: 'Software Development Engineer',
    photo: '/team/Venkateshwaran.jpg',
    bio: 'Building reliable software with a focus on thoughtful implementation and useful user experiences.',
  },
  {
    id: 'abinaya',
    name: 'Abinaya EV',
    role: 'Software Development Engineer',
    photo: '/team/Abhinaya.PNG',
    bio: 'Developing dependable software solutions with a focus on clean implementation and great user experiences.',
  },
  {
    id: 'tarun',
    name: 'Tarun',
    role: 'Software Development Engineer',
    photo: '/team/Tarun.PNG',
    bio: 'Building scalable application features and contributing thoughtful solutions throughout the development lifecycle.',
  },
];
