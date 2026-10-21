export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: "certification" | "hackathon" | "award" | "leadership";
  link?: string;
  credentialId?: string;
}

export const achievements: Achievement[] = [
  {
    id: "edufabrica-aiml",
    title: "AI, Machine Learning & Data Science Certification Program",
    issuer: "Edufabrica in association with Pravega, IISc Bangalore",
    date: "2024",
    type: "certification",
  },
  {
    id: "hackerrank-ps",
    title: "Problem Solving (Intermediate)",
    issuer: "HackerRank",
    date: "2024",
    type: "certification",
    link: "https://www.hackerrank.com/certificates/a5aeff5b974",
    credentialId: "a5aeff5b974",
  },
  {
    id: "aws-ec2",
    title: "Amazon EC2",
    issuer: "AWS Training & Certification",
    date: "2024",
    type: "certification",
  },
  {
    id: "aws-vpc",
    title: "Amazon Virtual Private Cloud (VPC)",
    issuer: "AWS Training & Certification",
    date: "2024",
    type: "certification",
  },
  {
    id: "internshala-vapt",
    title: "Ethical Hacking — Vulnerability Assessment and Penetration Testing (VAPT)",
    issuer: "Internshala",
    date: "2024",
    type: "certification",
    credentialId: "61629E9B-B52F-E9D8-0365-F9BA66EA7CD6",
  },
];
