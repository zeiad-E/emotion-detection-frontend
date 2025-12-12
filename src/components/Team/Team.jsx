import React from 'react';
import styles from './TeamStyle.module.css';
import { Github, Linkedin, Mail } from 'lucide-react';
import zeiadImg from './zeiad.jpg'
import ahmedIsmaelImg from './AhmedIsmael.jpg'
import adhamImg from './adham.jpg'
const teamMembers = [
  {
    name: "Zeiad Emad",
    role: "Full Stack Developer & AI Architect",
    // Placeholder image: Replace with your actual photo URL
    image: zeiadImg,
    skills: ["React.js", "Flask", "Python", "System Architecture", "Vercel"],
    bio: "The visionary behind EmoQuira. Responsible for the core idea, implementing the AI pipeline, and building the entire full-stack web infrastructure.",
    color: styles.glowBlue
  },
  {
    name: "Ahmed Ismail",
    role: "Lead AI Engineer",
    image: ahmedIsmaelImg,
    skills: ["PyTorch", "HuBERT", "Transformers", "Model Fine-tuning"],
    bio: "The architect of accuracy. Successfully implemented the pretrained HuBERT model and fine-tuned it to achieve the project's peak performance.",
    color: styles.glowPurple
  },
  {
    name: "Adham Khaled",
    role: "ML Consultant & Researcher",
    image: adhamImg,
    skills: ["RNN / LSTM", "Deep Learning", "Data Strategy", "Research"],
    bio: "The initiator. Pioneered early research with RNNs and LSTMs, and provided the strategic vision to expand the dataset for better generalization.",
    color: styles.glowCyan
  },
  {
    name: "Ahmed Nasser",
    role: "Data Engineer",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    skills: ["Pandas", "Data Augmentation", "Preprocessing", "Dataset Fusion"],
    bio: "The foundation builder. Managed complex data preparations and successfully integrated multiple datasets (RAVDESS, TESS, CREMA-D) into a unified corpus.",
    color: styles.glowGreen
  }
];

const Team = () => {
  return (
    <div className={styles.container}>
      
      {/* --- Hero Section --- */}
      <section className={styles.hero}>
        <h1 className={styles.title}>
          The Minds Behind <span className={styles.brandName}>EmoQuira</span>
        </h1>
        <p className={styles.subtitle}>
          A synergy of engineering, research, and development. We are the architects bridging the gap between human emotion and machine intelligence.
        </p>
      </section>

      {/* --- Team Grid --- */}
      <div className={styles.gridContainer}>
        {teamMembers.map((member, index) => (
          <div key={index} className={`${styles.card} ${member.color}`}>
            
            <div className={styles.cardHeader}>
              <div className={styles.imageWrapper}>
                <img src={member.image} alt={member.name} className={styles.avatar} />
              </div>
              <div className={styles.identity}>
                <h3 className={styles.name}>{member.name}</h3>
                <div className={styles.roleTag}>{member.role}</div>
              </div>
            </div>

            {/* Skills Section */}
            <div className={styles.skillsContainer}>
              {member.skills.map((skill, idx) => (
                <span key={idx} className={styles.skillBadge}>{skill}</span>
              ))}
            </div>
            
            <p className={styles.bio}>{member.bio}</p>
            
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink}><Github size={20} /></a>
              <a href="#" className={styles.socialLink}><Linkedin size={20} /></a>
              <a href="#" className={styles.socialLink}><Mail size={20} /></a>
            </div>
          </div>
        ))}
      </div>

      <footer className={styles.footer}>
        <p>Built as part of our Final Project in Deep learing course © 2025</p>
      </footer>

    </div>
  );
};

export default Team;