import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Book, Server, Database, Cpu, Code, Layers, Terminal } from 'lucide-react';
import styles from './DocsStyle.module.css';

const Section = ({ id, title, icon: Icon, children }) => (
  <section id={id} className={styles.section}>
    <div className={styles.sectionHeader}>
      <Icon className={styles.icon} size={24} />
      <h2 className={styles.sectionTitle}>{title}</h2>
    </div>
    <div className={styles.content}>
      {children}
    </div>
  </section>
);

const Docs = () => {
  const [activeLink, setActiveLink] = useState('overview');

  const scrollTo = (id) => {
    setActiveLink(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className={styles.container}>
      
      {/* --- Sidebar Navigation --- */}
      <nav className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <span className={styles.brand}>EmoQuira <span className={styles.tag}>DOCS</span></span>
        </div>
        <ul className={styles.navList}>
          <li onClick={() => scrollTo('overview')} className={activeLink === 'overview' ? styles.active : ''}>Overview</li>
          <li onClick={() => scrollTo('dataset')} className={activeLink === 'dataset' ? styles.active : ''}>Dataset & Prep</li>
          <li onClick={() => scrollTo('model')} className={activeLink === 'model' ? styles.active : ''}>Model Architecture</li>
          <li onClick={() => scrollTo('results')} className={activeLink === 'results' ? styles.active : ''}>Performance Results</li>
          <li onClick={() => scrollTo('stack')} className={activeLink === 'stack' ? styles.active : ''}>Tech Stack</li>
          <li onClick={() => scrollTo('deployment')} className={activeLink === 'deployment' ? styles.active : ''}>Deployment & Hosting</li>
          <li onClick={() => scrollTo('api')} className={activeLink === 'api' ? styles.active : ''}>API Reference</li>
          <li onClick={() => scrollTo('conclusion')} className={activeLink === 'conclusion' ? styles.active : ''}>Conclusion</li>
        </ul>
      </nav>

      {/* --- Main Content Area --- */}
      <main className={styles.main}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          
          <h1 className={styles.pageTitle}>System Documentation</h1>
          <p className={styles.pageSubtitle}>
            Technical breakdown of the Speech Emotion Recognition system, including methodology, model training, and API usage.
          </p>

          <hr className={styles.divider} />

          {/* 1. OVERVIEW */}
          <Section id="overview" title="Introduction" icon={Book}>
            <p>
              This project presents a complete <strong>Speech Emotion Recognition (SER)</strong> system based on transformer audio models. 
              The objective is to classify human emotions directly from speech using a fine-tuned <strong>HuBERT Large</strong> model 
              [cite_start]enhanced with <strong>LoRA (Low-Rank Adaptation)</strong> for efficient training[cite: 8, 9].
            </p>
            <p>
              The system is designed to enable empathetic AI interactions, capable of detecting 6 core emotions: 
              <span className={styles.highlight}> Angry, Fearful, Happy, Sad, Neutral, Disgust</span>.
            </p>
          </Section>

          {/* 2. DATASET */}
          <Section id="dataset" title="Dataset & Preparation" icon={Database}>
            [cite_start]<p>Three widely used emotion recognition datasets were combined to create a diverse and robust training corpus[cite: 12]:</p>
            <ul className={styles.list}>
              <li><strong>RAVDESS:</strong> Acted speech samples annotated with emotion codes.</li>
              <li><strong>CREMA-D:</strong> Recordings with varied emotional intensity.</li>
              <li><strong>TESS:</strong> Emotional speech samples by two actors.</li>
            </ul>
            
            <h3 className={styles.subHeader}>Preprocessing Pipeline</h3>
            <div className={styles.codeBlock}>
              [cite_start]<p>All audio files underwent a rigorous standardization process[cite: 23]:</p>
              <ul>
                <li><strong>Resampling:</strong> Converted to 16 kHz to match HuBERT's pre-training.</li>
                <li><strong>Duration Control:</strong> Padded or truncated to a fixed length of 5 seconds.</li>
                <li><strong>Feature Extraction:</strong> Processed via Wav2Vec2 Feature Extractor.</li>
                [cite_start]<li><strong>Augmentation:</strong> Gaussian noise added during training to improve robustness[cite: 28].</li>
              </ul>
            </div>
          </Section>

          {/* 3. MODEL */}
          <Section id="model" title="Model Architecture" icon={Cpu}>
            <p>
              The core of the system is the pretrained <code>facebook/hubert-large-ls960-ft</code>, a transformer-based architecture 
              [cite_start]optimized for speech tasks[cite: 33].
            </p>
            <h3 className={styles.subHeader}>LoRA Fine-Tuning</h3>
            <p>
              [cite_start]To manage the massive computational cost of the Large model, we utilized <strong>Low-Rank Adaptation (LoRA)</strong>[cite: 35].
            </p>
            <div className={styles.gridBox}>
              <div className={styles.card}>
                <h4>Target Modules</h4>
                <p>q_proj, k_proj, v_proj, out_proj</p>
              </div>
              <div className={styles.card}>
                <h4>Hyperparameters</h4>
                <p>Rank (r): 32 <br/> Alpha: 64</p>
              </div>
              <div className={styles.card}>
                <h4>Training Config</h4>
                <p>Epochs: 20 <br/> LR: 3e-4 <br/> Precision: FP16</p>
              </div>
            </div>
          </Section>

          {/* 4. RESULTS */}
          <Section id="results" title="Performance Results" icon={Layers}>
            <p>
              [cite_start]The model achieved an overall accuracy of <strong>90%</strong> on the test set[cite: 87]. 
              Combining datasets allowed the model to generalize well across different speakers and intensities.
            </p>
            
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Emotion</th>
                  <th>Precision</th>
                  <th>Recall</th>
                  <th>F1-Score</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Fearful</td><td>0.90</td><td>0.83</td><td>0.86</td></tr>
                <tr><td>Happy</td><td>0.95</td><td>0.96</td><td>0.96</td></tr>
                <tr><td>Neutral</td><td>0.85</td><td>0.96</td><td>0.91</td></tr>
                <tr><td>Sad</td><td>0.81</td><td>0.82</td><td>0.81</td></tr>
                <tr><td>Angry</td><td>0.94</td><td>0.95</td><td>0.94</td></tr>
                <tr><td>Disgust</td><td>0.94</td><td>0.84</td><td>0.88</td></tr>
              </tbody>
            </table>
          </Section>

          {/* 5. TECH STACK */}
          <Section id="stack" title="Technology Stack" icon={Code}>
            <div className={styles.stackGrid}>
              <div className={styles.stackItem}>
                <span className={styles.stackLabel}>ML Core</span>
                <p>PyTorch, Transformers, PEFT, Librosa</p>
              </div>
              <div className={styles.stackItem}>
                <span className={styles.stackLabel}>Backend</span>
                <p>Flask (Python), Gunicorn, FFmpeg</p>
              </div>
              <div className={styles.stackItem}>
                <span className={styles.stackLabel}>Infrastructure</span>
                <p>Docker, Hugging Face Spaces (Cloud)</p>
              </div>
              <div className={styles.stackItem}>
                <span className={styles.stackLabel}>Frontend</span>
                <p>React.js, Axios, Vercel</p>
              </div>
            </div>
          </Section>

          {/* 6. DEPLOYMENT */}
          <Section id="deployment" title="Deployment & Hosting" icon={Server}>
            <p>
              Unlike the initial prototype which used Gradio, the final production system uses a fully decoupled 
              <strong> Client-Server Architecture</strong> to ensure scalability and flexibility.
            </p>
            
            <h3 className={styles.subHeader}>Backend (The Brain)</h3>
            <p>
              The AI model is containerized using <strong>Docker</strong> to handle dependencies like FFmpeg and PyTorch. 
              The Flask API is hosted on <strong>Hugging Face Spaces</strong>, utilizing their high-memory infrastructure (16GB RAM) 
              to load the HuBERT model efficiently.
            </p>

            <h3 className={styles.subHeader}>Frontend (The Face)</h3>
            <p>
              The user interface is built with <strong>React</strong> and hosted on <strong>Vercel</strong>'s Edge Network. 
              It communicates with the backend via RESTful HTTP requests, handling file uploads, audio recording, 
              and real-time state management.
            </p>
          </Section>

          {/* 7. API DOCS */}
          <Section id="api" title="API Reference" icon={Terminal}>
            <p>The backend exposes the following REST endpoints for integration:</p>
            
            <div className={styles.apiEndpoint}>
              <div className={styles.method}>POST</div>
              <div className={styles.url}>/predict</div>
            </div>
            <p className={styles.apiDesc}>
              Analyzes a single audio file and returns emotion probabilities.
              <br/><strong>Body:</strong> <code>form-data</code> with key <code>file</code> (audio/video).
            </p>

            <div className={styles.apiEndpoint}>
              <div className={styles.method}>POST</div>
              <div className={styles.url}>/upload_batch</div>
            </div>
            <p className={styles.apiDesc}>
              Uploads multiple files for later processing.
              <br/><strong>Body:</strong> <code>form-data</code> with key <code>files</code> (multiple).
            </p>

            <div className={styles.apiEndpoint}>
              <div className={styles.method}>GET</div>
              <div className={styles.url}>/list_batch</div>
            </div>
            <p className={styles.apiDesc}>Returns a JSON list of all uploaded files available for analysis.</p>

            <div className={styles.apiEndpoint}>
              <div className={styles.method}>GET</div>
              <div className={styles.url}>/predict_batch/&lt;file_id&gt;</div>
            </div>
            <p className={styles.apiDesc}>Runs the prediction model on a specific file stored on the server.</p>
          </Section>

          {/* 8. CONCLUSION */}
          <Section id="conclusion" title="Conclusion" icon={Book}>
            <h3 className={styles.subHeader}>8 Conclusion</h3>
            <p>
              This project demonstrates a complete SER system powered by a transformer-based model
              and efficient LoRA fine-tuning. By merging multiple datasets and performing consistent
              preprocessing, the model learned highly robust emotional representations.
              The final deployment using a Gradio backend and a React frontend on Vercel makes
              the model accessible for real-world interaction. The modular structure allows future
              enhancements, including support for additional languages, real-time streaming inference,
              and expanded emotion categories.
            </p>
          </Section>

        </motion.div>
      </main>
    </div>
  );
};

export default Docs;