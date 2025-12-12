import { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Typography, Box, Paper, LinearProgress, Alert, Stack, Chip } from '@mui/material';
import { AudioRecorder } from 'react-audio-voice-recorder';
import EmotionChart from './EmotionChart.tsx';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import SendIcon from '@mui/icons-material/Send';

// This is the magic function: converts any browser blob → proper 16kHz WAV
const convertToWav16k = async (blob: Blob): Promise<File> => {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;

    audio.onloadedmetadata = () => {
      const duration = audio.duration;
      const offlineCtx = new OfflineAudioContext(1, 16000 * duration, 16000);
      const source = offlineCtx.createBufferSource();
      const reader = new FileReader();

      reader.onload = async () => {
        const arrayBuffer = reader.result as ArrayBuffer;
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

// Helper: converts AudioBuffer → WAV blob
function bufferToWave(abuffer: AudioBuffer, len: number) {
  const numOfChan = abuffer.numberOfChannels;
  const length = len * numOfChan * 2 + 44;
  const buffer = new ArrayBuffer(length);
  const view = new DataView(buffer);
  const channels = [];
  let sample;
  let offset = 0;
  let pos = 0;

  // write WAV header
  setUint32(0x46464952);                         // "RIFF"
  setUint32(length - 8);                         // file length - 8
  setUint32(0x45564157);                         // "WAVE"
  setUint32(0x20746d66);                         // "fmt " chunk
  setUint32(16);                                 // length = 16
  setUint16(1);                                  // PCM
  setUint16(numOfChan);
  setUint32(abuffer.sampleRate);
  setUint32(abuffer.sampleRate * 2 * numOfChan);
  setUint16(numOfChan * 2);
  setUint16(16);
  setUint32(0x61746164);                         // "data" chunk
  setUint32(length - pos - 4);

  for (let i = 0; i < abuffer.numberOfChannels; i++)
    channels.push(abuffer.getChannelData(i));

  while (pos < length) {
    for (let i = 0; i < numOfChan; i++) {
      sample = Math.max(-1, Math.min(1, channels[i][offset]));
      sample = (sample < 0 ? sample * 0x8000 : sample * 0x7FFF) | 0;
      view.setInt16(pos, sample, true);
      pos += 2;
    }
    offset++;
  }

  function setUint16(data: number) { view.setUint16(pos, data, true); pos += 2; }
  function setUint32(data: number) { view.setUint32(pos, data, true); pos += 4; }

  return new Blob([buffer], { type: 'audio/wav' });
}

export default function Demo() {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string>('');
  const [fileName, setFileName] = useState<string>('No file selected');
  const [result, setResult] = useState<Record<string, number> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [batchFiles, setBatchFiles] = useState<any[]>([]);

  useEffect(() => {
    fetchBatchFiles();
  }, []);

  const fetchBatchFiles = async () => {
    try {
      const res = await axios.get('https://zeiade-echo-mind-backend.hf.space/list_batch');
      setBatchFiles(res.data.files);
    } catch (err) { }
  };

  const handleRecordingComplete = async (blob: Blob) => {
    if (blob.size < 1000) {
      setError("Recording too short");
      return;
    }
    setLoading(true);
    try {
      const wavFile = await convertToWav16k(blob);
      setAudioFile(wavFile);
      const url = URL.createObjectURL(wavFile);
      setAudioUrl(url);
      setFileName("Live Recording.wav");
      setResult(null);
      setError('');
    } catch (e) {
      setError("Failed to convert recording");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e: any) => {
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
    } catch (err: any) {
      setError(err.response?.data?.error || "Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  const predictFromBatch = async (fileId: string) => {
    setLoading(true);
    setResult(null);
    try {
      const res = await axios.get(`https://zeiade-echo-mind-backend.hf.space/predict_batch/${fileId}`);
      setResult(res.data.emotions);
    } catch {
      setError("Failed");
    } finally {
      setLoading(false);
    }
  };

  const topEmotion = result ? Object.entries(result)[0] : null;

  return (
    <Box textAlign="center" maxWidth={900} mx="auto" py={4}>
      <Typography variant="h3" sx={{ mb: 4, fontWeight: 'bold', color: '#60a5fa' }}>
        Speech Emotion Recognition
      </Typography>

      <Paper sx={{ p: 5, mb: 4, background: '#1e293b', borderRadius: 3 }}>
        <Typography variant="h5" gutterBottom>Record or Upload</Typography>

        <Box sx={{ my: 4 }}>
          <AudioRecorder
            onRecordingComplete={handleRecordingComplete}
            downloadOnSavePress={false}
            showVisualizer={true}
          />
        </Box>

        <Button variant="outlined" component="label" startIcon={<UploadFileIcon />}>
          Upload File
          <input type="file" hidden accept="audio/*,video/*" onChange={handleFileUpload} />
        </Button>

        {audioUrl && (
          <Box mt={4}>
            <Typography variant="h6">{fileName}</Typography>
            <audio controls src={audioUrl} style={{ width: '100%', maxWidth: 500, marginTop: 10 }} />
          </Box>
        )}
      </Paper>

      {audioFile && (
        <Button
          variant="contained"
          size="large"
          startIcon={<SendIcon />}
          onClick={handleSubmit}
          disabled={loading}
          sx={{ mb: 4, px: 8, py: 2 }}
        >
          {loading ? 'Analyzing...' : 'Detect Emotion'}
        </Button>
      )}

      {/* Batch section same as before */}
      <Paper sx={{ p: 4, background: '#1e293b', borderRadius: 3 }}>
        <Typography variant="h6">Batch Test</Typography>
        <Button variant="outlined" component="label" size="small">
          Upload Multiple
          <input type="file" hidden multiple onChange={async (e) => {
            const files = Array.from(e.target.files || []);
            const fd = new FormData();
            files.forEach(f => fd.append('files', f as File));
            await axios.post('https://zeiade-echo-mind-backend.hf.space/upload_batch', fd);
            fetchBatchFiles();
          }} />
        </Button>
        <Stack direction="row" flexWrap="wrap" gap={1} mt={2} justifyContent="center">
          {batchFiles.map(f => (
            <Chip key={f.id} label={f.name} onClick={() => predictFromBatch(f.id)} color="primary" variant="outlined" sx={{ cursor: 'pointer' }} />
          ))}
        </Stack>
      </Paper>

      {loading && <LinearProgress sx={{ my: 4 }} />}
      {error && <Alert severity="error" sx={{ my: 3 }}>{error}</Alert>}

      {result && (
        <Paper sx={{ p: 6, mt: 4, background: '#1e293b', borderRadius: 3 }}>
          <Typography variant="h4" gutterBottom>Result</Typography>
          <Typography variant="h2" sx={{ color: '#60a5fa', fontWeight: 'bold' }}>
            {/* {topEmotion?.[0].toUpperCase()} ({(topEmotion?.[1] * 100).toFixed(1)}%) */}
          </Typography>
          <EmotionChart data={result} />
        </Paper>
      )}
    </Box>
  );
}