import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AudioRecorder } from 'react-audio-voice-recorder';
import EmotionChart from './EmotionChart';
import styles from './DemoStyle.module.css';
import { UploadCloud, Mic, Play, RefreshCw, FileAudio } from 'lucide-react';

// --- LOGIC HELPERS (Keeping your original logic) ---
const convertToWav16k = async (blob) => {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    audio.onloadedmetadata = () => {
      const duration = audio.duration;
      const offlineCtx = new OfflineAudioContext(1, 16000 * duration, 16000);
      const source = offlineCtx.createBufferSource();
      const reader = new FileReader();

      reader.onload = async () => {
        const arrayBuffer = reader.result;
        const audioBuffer = await offlineCtx.decodeAudioData(arrayBuffer);
        source.buffer = audioBuffer;
        source.connect(offlineCtx.destination);
        source.start(0);

        offlineCtx.startRendering().then((renderedBuffer) => {
          const wavBlob = bufferToWave(renderedBuffer, renderedBuffer.length);
          const wavFile = new File([wavBlob], "recording.wav", { type: "audio/wav" });
          resolve(wavFile);
        });
      };
      reader.readAsArrayBuffer(blob);
    };
    audio.src = url;
  });
};

function bufferToWave(abuffer, len) {
  const numOfChan = abuffer.numberOfChannels;
  const length = len * numOfChan * 2 + 44;
  const buffer = new ArrayBuffer(length);
  const view = new DataView(buffer);
  const channels = [];
  let sample;
  let offset = 0;
  let pos = 0;

  function setUint16(data) { view.setUint16(pos, data, true); pos += 2; }
  function setUint32(data) { view.setUint32(pos, data, true); pos += 4; }

  setUint32(0x46464952); // "RIFF"
  setUint32(length - 8);
  setUint32(0x45564157); // "WAVE"
  setUint32(0x20746d66); // "fmt "
  setUint32(16);
  setUint16(1);
  setUint16(numOfChan);
  setUint32(abuffer.sampleRate);
  setUint32(abuffer.sampleRate * 2 * numOfChan);
  setUint16(numOfChan * 2);
  setUint16(16);
  setUint32(0x61746164); // "data"
  setUint32(length - pos - 4);

  for (let i = 0; i < abuffer.numberOfChannels; i++) channels.push(abuffer.getChannelData(i));

  while (pos < length) {
    for (let i = 0; i < numOfChan; i++) {
      sample = Math.max(-1, Math.min(1, channels[i][offset]));
      sample = (sample < 0 ? sample * 0x8000 : sample * 0x7FFF) | 0;
      view.setInt16(pos, sample, true);
      pos += 2;
    }
    offset++;
  }
  return new Blob([buffer], { type: 'audio/wav' });
}

// --- MAIN COMPONENT ---
export default function Demo() {
  const [activeTab, setActiveTab] = useState('record'); // 'record', 'upload', 'batch'
  const [audioFile, setAudioFile] = useState(null);
  const [audioUrl, setAudioUrl] = useState('');
  const [fileName, setFileName] = useState('No file selected');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [batchFiles, setBatchFiles] = useState([]);

  useEffect(() => {
    fetchBatchFiles();
  }, []);

  const fetchBatchFiles = async () => {
    try {
      const res = await axios.get('https://zeiade-echo-mind-backend.hf.space/list_batch');
    //   const res = await axios.get('http://localhost:5000/list_batch');
      setBatchFiles(res.data.files || []);
    } catch (err) { }
  };

  const handleRecordingComplete = async (blob) => {
    if (blob.size < 1000) {
      setError("Recording too short. Please speak longer.");
      return;
    }
    setLoading(true);
    try {
      const wavFile = await convertToWav16k(blob);
      setAudioFile(wavFile);
      setAudioUrl(URL.createObjectURL(wavFile));
      setFileName("Live Recording.wav");
      setResult(null);
      setError('');
    } catch (e) {
      setError("Failed to process recording.");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAudioFile(file);
    setAudioUrl(URL.createObjectURL(file));
    setFileName(file.name);
    setResult(null);
    setError('');
  };

  const handleSubmit = async () => {
    if (!audioFile) return;
    setLoading(true);
    setError('');
    const formData = new FormData();
    formData.append('file', audioFile, fileName);

    try {
      const res = await axios.post('https://zeiade-echo-mind-backend.hf.space/predict', formData);
    //   const res = await axios.post('http://localhost:5000/predict', formData);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  const predictFromBatch = async (fileId) => {
    setLoading(true);
    setResult(null);
    try {
      const res = await axios.get(`https://zeiade-echo-mind-backend.hf.space/predict_batch/${fileId}`);
    //   const res = await axios.get(`http://localhost:5000/predict_batch/${fileId}`);
      setResult(res.data.emotions);
    } catch {
      setError("Failed to fetch batch prediction.");
    } finally {
      setLoading(false);
    }
  };

  // Calculate top emotion for display
  const getTopEmotion = () => {
    if (!result) return null;
    const entries = Object.entries(result);
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0];
  };

  const topEmotionData = getTopEmotion();

  return (
    <div className={styles.pageContainer}>
      
      {/* Hero Header */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>Live Demo</div>
          <h1 className={styles.heroTitle}>Test <span className={styles.textGradient}>EchoMind</span> Live</h1>
          <p className={styles.heroSubtitle}>
            Record your voice, upload a file, or select a sample. 
            Experience our 90% accurate Hubert + LoRA model in real-time.
          </p>
        </div>
      </section>

      <div className={styles.demoContainer}>
        
        {/* --- MAIN CONTROL CARD --- */}
        <div className={styles.glassCard}>
          
          {/* Tabs */}
          <div className={styles.tabs}>
            <button 
              className={`${styles.tab} ${activeTab === 'record' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('record')}
            >
              <Mic size={18} /> Record Voice
            </button>
            <button 
              className={`${styles.tab} ${activeTab === 'upload' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('upload')}
            >
              <UploadCloud size={18} /> Upload File
            </button>
            <button 
              className={`${styles.tab} ${activeTab === 'batch' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('batch')}
            >
              <FileAudio size={18} /> Batch Test
            </button>
          </div>

          <div className={styles.cardBody}>
            
            {/* TAB 1: RECORD */}
            {activeTab === 'record' && (
              <div className={styles.tabContent}>
                <p className={styles.instruction}>Click the microphone to start recording (Max 5s).</p>
                <div className={styles.recorderWrapper}>
                    {/* Note: The AudioRecorder style is handled via CSS overrides or props if supported */}
                   <AudioRecorder 
                     onRecordingComplete={handleRecordingComplete}
                     showVisualizer={true}
                     classes={{
                        AudioRecorderClass: styles.audioRecorderOverride
                     }}
                   />
                </div>
                {audioUrl && (
                  <div className={styles.previewBox}>
                    <p className={styles.fileName}>{fileName}</p>
                    <audio controls src={audioUrl} className={styles.audioPlayer} />
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: UPLOAD */}
            {activeTab === 'upload' && (
              <div className={styles.tabContent}>
                <label className={styles.dropZone}>
                  <input type="file" hidden accept="audio/*,video/*" onChange={handleFileUpload} />
                  <UploadCloud size={48} className={styles.uploadIcon} />
                  <span className={styles.dropText}>Click to upload audio or video</span>
                  <span className={styles.dropSubtext}>Supported: WAV, MP3, MP4</span>
                </label>
                {audioUrl && (
                  <div className={styles.previewBox}>
                    <p className={styles.fileName}>{fileName}</p>
                    <audio controls src={audioUrl} className={styles.audioPlayer} />
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: BATCH */}
            {activeTab === 'batch' && (
              <div className={styles.tabContent}>
                <div className={styles.batchActions}>
                  <label className={styles.uploadBtnSmall}>
                    <UploadCloud size={16} /> Upload Batch
                    <input type="file" hidden multiple onChange={async (e) => {
                      const files = Array.from(e.target.files || []);
                      const fd = new FormData();
                      files.forEach(f => fd.append('files', f));
                      await axios.post('https://zeiade-echo-mind-backend.hf.space/upload_batch', fd);
                    //   await axios.post('http://localhost:5000/upload_batch', fd);
                      fetchBatchFiles();
                    }} />
                  </label>
                  <button onClick={fetchBatchFiles} className={styles.iconBtn}>
                    <RefreshCw size={16} />
                  </button>
                </div>
                
                <div className={styles.chipGrid}>
                  {batchFiles.length === 0 && <p className={styles.emptyText}>No batch files found.</p>}
                  {batchFiles.map(f => (
                    <button key={f.id} className={styles.chip} onClick={() => predictFromBatch(f.id)}>
                      <FileAudio size={14} /> {f.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ERROR ALERT */}
            {error && <div className={styles.errorAlert}>{error}</div>}

            {/* ANALYZE BUTTON (Only for Record/Upload tabs) */}
            {activeTab !== 'batch' && audioFile && (
              <button 
                className={styles.analyzeBtn} 
                onClick={handleSubmit} 
                disabled={loading}
              >
                {loading ? 'Processing...' : 'Detect Emotion'}
              </button>
            )}

            {loading && (
              <div className={styles.loaderContainer}>
                <div className={styles.spinner}></div>
                <p>Analyzing audio spectrum...</p>
              </div>
            )}

          </div>
        </div>

        {/* --- RESULTS SECTION --- */}
        {result && (
          <div className={`${styles.glassCard} ${styles.resultCard}`}>
            <div className={styles.resultHeader}>
              <span className={styles.resultLabel}>Detected Emotion</span>
              {topEmotionData && (
                <h2 className={styles.topEmotion}>
                  {topEmotionData[0]} 
                  <span className={styles.confidence}> {Math.round(topEmotionData[1] * 100)}%</span>
                </h2>
              )}
            </div>
            
            <div className={styles.chartWrapper}>
              <EmotionChart data={result} />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}