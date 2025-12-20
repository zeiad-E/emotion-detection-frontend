import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AudioRecorder } from 'react-audio-voice-recorder';
import EmotionChart from './EmotionChart';
import styles from './DemoStyle.module.css';
import { UploadCloud, Mic, RefreshCw, FileAudio, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

// --- مساعدات التقسيم والمعالجة (Resampling & Chunking) ---
const processAudioChunks = async (blob, chunkSize = 5, overlap = 2) => {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const arrayBuffer = await blob.arrayBuffer();
  const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
  
  // Resample to 16kHz for Hubert
  const sampleRate = 16000;
  const offlineCtx = new OfflineAudioContext(1, audioBuffer.duration * sampleRate, sampleRate);
  const source = offlineCtx.createBufferSource();
  source.buffer = audioBuffer;
  source.connect(offlineCtx.destination);
  source.start();
  
  const resampledBuffer = await offlineCtx.startRendering();
  const duration = resampledBuffer.duration;
  const chunks = [];
  
  let start = 0;
  while (start < duration) {
    let end = Math.min(start + chunkSize, duration);
    const chunkLength = Math.round((end - start) * sampleRate);
    const chunkBuffer = audioCtx.createBuffer(1, chunkLength, sampleRate);
    chunkBuffer.copyToChannel(resampledBuffer.getChannelData(0).slice(start * sampleRate, end * sampleRate), 0);
    
    const wavBlob = bufferToWave(chunkBuffer, chunkLength);
    chunks.push({ blob: wavBlob, timeLabel: `${start.toFixed(1)}s` });

    if (end >= duration - 0.1) break;
    start += (chunkSize - overlap);
  }
  return chunks;
};

function bufferToWave(abuffer, len) {
  const numOfChan = abuffer.numberOfChannels;
  const length = len * numOfChan * 2 + 44;
  const buffer = new ArrayBuffer(length);
  const view = new DataView(buffer);
  let pos = 0;
  const setUint32 = (data) => { view.setUint32(pos, data, true); pos += 4; };
  const setUint16 = (data) => { view.setUint16(pos, data, true); pos += 2; };

  setUint32(0x46464952); setUint32(length - 8); setUint32(0x45564157);
  setUint32(0x20746d66); setUint32(16); setUint16(1); setUint16(numOfChan);
  setUint32(abuffer.sampleRate); setUint32(abuffer.sampleRate * 2 * numOfChan);
  setUint16(numOfChan * 2); setUint16(16); setUint32(0x61746164);
  setUint32(length - pos - 4);

  for (let i = 0; i < len; i++) {
    for (let channel = 0; channel < numOfChan; channel++) {
      let sample = Math.max(-1, Math.min(1, abuffer.getChannelData(channel)[i]));
      view.setInt16(pos, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true);
      pos += 2;
    }
  }
  return new Blob([buffer], { type: 'audio/wav' });
}

export default function Demo() {
  const [activeTab, setActiveTab] = useState('record');
  const [audioFile, setAudioFile] = useState(null); // يحمل الـ Blob الخام الآن
  const [audioUrl, setAudioUrl] = useState('');
  const [fileName, setFileName] = useState('No file selected');
  const [result, setResult] = useState(null); // للمتوسط (الـ Bar Chart)
  const [timelineData, setTimelineData] = useState([]); // للـ Line Chart
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [batchFiles, setBatchFiles] = useState([]);

  useEffect(() => {
    fetchBatchFiles();
  }, []);

  const fetchBatchFiles = async () => {
    try {
      const res = await axios.get('https://zeiade-echo-mind-backend.hf.space/list_batch');
      setBatchFiles(res.data.files || []);
    } catch (err) { console.error("Batch fetch failed"); }
  };

  const handleRecordingComplete = (blob) => {
    if (blob.size < 1000) {
      setError("Recording too short. Please speak longer.");
      return;
    }
    setAudioFile(blob);
    setAudioUrl(URL.createObjectURL(blob));
    setFileName("Live Recording.wav");
    setResult(null);
    setTimelineData([]);
    setError('');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAudioFile(file);
    setAudioUrl(URL.createObjectURL(file));
    setFileName(file.name);
    setResult(null);
    setTimelineData([]);
    setError('');
  };

  const handleSubmit = async () => {
    if (!audioFile) return;
    setLoading(true);
    setError('');
    setTimelineData([]);

    try {
      const chunks = await processAudioChunks(audioFile);
      const chunkResponses = [];

      for (const chunk of chunks) {
        const formData = new FormData();
        formData.append('file', chunk.blob, `chunk_${chunk.timeLabel}.wav`);
        const res = await axios.post('https://zeiade-echo-mind-backend.hf.space/predict', formData);
        chunkResponses.push({ time: chunk.timeLabel, ...res.data });
      }

      setTimelineData(chunkResponses);
      
      // حساب المتوسط لعرضه في الـ Bar Chart القديم
      const emotions = Object.keys(chunkResponses[0]).filter(k => k !== 'time');
      const avg = {};
      emotions.forEach(emo => {
        const sum = chunkResponses.reduce((acc, curr) => acc + curr[emo], 0);
        avg[emo] = parseFloat((sum / chunkResponses.length).toFixed(4));
      });
      setResult(avg);

    } catch (err) {
      setError(err.response?.data?.error || "Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  const predictFromBatch = async (fileId) => {
    setLoading(true);
    setResult(null);
    setTimelineData([]);
    try {
      const res = await axios.get(`https://zeiade-echo-mind-backend.hf.space/predict_batch/${fileId}`);
      setResult(res.data.emotions);
    } catch {
      setError("Failed to fetch batch prediction.");
    } finally {
      setLoading(false);
    }
  };

  const getTopEmotion = () => {
    if (!result) return null;
    const entries = Object.entries(result).filter(([k]) => k !== 'time');
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0];
  };

  const topEmotionData = getTopEmotion();

  return (
    <div className={styles.pageContainer}>
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>Live Demo</div>
          <h1 className={styles.heroTitle}>Test <span className={styles.textGradient}>EmoQuira</span> Live</h1>
          <p className={styles.heroSubtitle}>
            Record your voice, upload a file, or select a sample. 
            Experience our 90% accurate Hubert + LoRA model in real-time.
          </p>
        </div>
      </section>

      <div className={styles.demoContainer}>
        <div className={styles.glassCard}>
          <div className={styles.tabs}>
            <button className={`${styles.tab} ${activeTab === 'record' ? styles.activeTab : ''}`} onClick={() => setActiveTab('record')}>
              <Mic size={18} /> Record Voice
            </button>
            <button className={`${styles.tab} ${activeTab === 'upload' ? styles.activeTab : ''}`} onClick={() => setActiveTab('upload')}>
              <UploadCloud size={18} /> Upload File
            </button>
            <button className={`${styles.tab} ${activeTab === 'batch' ? styles.activeTab : ''}`} onClick={() => setActiveTab('batch')}>
              <FileAudio size={18} /> Batch Test
            </button>
          </div>

          <div className={styles.cardBody}>
            {activeTab === 'record' && (
              <div className={styles.tabContent}>
                <p className={styles.instruction}>Click the microphone to start recording (Now supports any duration).</p>
                <div className={styles.recorderWrapper}>
                   <AudioRecorder onRecordingComplete={handleRecordingComplete} showVisualizer={true} />
                </div>
              </div>
            )}

            {activeTab === 'upload' && (
              <div className={styles.tabContent}>
                <label className={styles.dropZone}>
                  <input type="file" hidden accept="audio/*,video/*" onChange={handleFileUpload} />
                  <UploadCloud size={48} className={styles.uploadIcon} />
                  <span className={styles.dropText}>Click to upload audio or video</span>
                  <span className={styles.dropSubtext}>Supported: WAV, MP3, MP4, MKV</span>
                </label>
              </div>
            )}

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

            {audioUrl && activeTab !== 'batch' && (
              <div className={styles.previewBox}>
                <p className={styles.fileName}>{fileName}</p>
                <audio controls src={audioUrl} className={styles.audioPlayer} />
              </div>
            )}

            {error && <div className={styles.errorAlert}>{error}</div>}

            {activeTab !== 'batch' && audioFile && (
              <button className={styles.analyzeBtn} onClick={handleSubmit} disabled={loading}>
                {loading ? 'Processing Segments...' : 'Start Full Analysis'}
              </button>
            )}

            {loading && (
              <div className={styles.loaderContainer}>
                <div className={styles.spinner}></div>
                <p>Analyzing audio segments (5s chunks)...</p>
              </div>
            )}
          </div>
        </div>

        {result && (
          <div className={styles.resultsWrapper}>
            <div className={`${styles.glassCard} ${styles.resultCard}`}>
              <div className={styles.resultHeader}>
                <span className={styles.resultLabel}><Activity size={14}/> Overall Emotion (Average)</span>
                {topEmotionData && (
                  <h2 className={styles.topEmotion}>
                    {topEmotionData[0]} <span className={styles.confidence}> {Math.round(topEmotionData[1] * 100)}%</span>
                  </h2>
                )}
              </div>
              <div className={styles.chartWrapper}>
                <EmotionChart data={result} />
              </div>
            </div>

            {timelineData.length > 1 && (
              <div className={`${styles.glassCard} ${styles.resultCard}`} style={{ marginTop: '20px' }}>
                <div className={styles.resultHeader}>
                  <span className={styles.resultLabel}>Emotion Timeline</span>
                </div>
                <div style={{ width: '100%', height: 300, marginTop: '20px' }}>
                  <ResponsiveContainer>
                    <LineChart data={timelineData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="time" stroke="#6B7280" />
                      <YAxis stroke="#6B7280" />
                      <Tooltip contentStyle={{ backgroundColor: '#161b26', border: '1px solid #374151' }} />
                      <Legend />
                      <Line type="monotone" dataKey="happy" stroke="#8B5CF6" strokeWidth={3} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="angry" stroke="#EF4444" strokeWidth={2} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="sad" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="neutral" stroke="#9CA3AF" strokeWidth={2} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}