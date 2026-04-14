import express from 'express';
import fetch from 'node-fetch'; // Fallback
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { createClient } from 'pexels';
import ffmpeg from 'fluent-ffmpeg';
import ffmpegStatic from 'ffmpeg-static';

// Set FFmpeg absolute path explicitly so fluent-ffmpeg can find it
ffmpeg.setFfmpegPath(ffmpegStatic);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

router.post('/generate', async (req, res) => {
  const { prompt, duration } = req.body;
  const cost = 5;

  if (!prompt) return res.status(400).json({ error: 'Prompt is required' });

  try {
    const { GEMINI_API_KEY, PEXELS_API_KEY, ELEVENLABS_API_KEY, ELEVENLABS_VOICE_ID } = process.env;

    // Check mandatory keys
    if (!GEMINI_API_KEY) throw new Error('GEMINI_API_KEY missing in .env!');
    if (!PEXELS_API_KEY) throw new Error('PEXELS_API_KEY missing in .env!');
    if (!ELEVENLABS_API_KEY) throw new Error('ELEVENLABS_API_KEY missing in .env!');

    console.log(`[+] Starting Automated Faceless Video Pipeline for: "${prompt}"`);

    const publicVideosDir = path.join(__dirname, '../../public/videos');
    const tempDir = path.join(publicVideosDir, `temp_${Date.now()}`);
    if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });

    // =========================================================================
    // STEP 1: LLM DIRECTOR (Parse prompt into Script & Search Queries)
    // =========================================================================
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    console.log(`[1/5] Gemini Director Engineering Script...`);
    const directorPrompt = `You are an expert viral Youtube Shorts director. Write a fast-paced ${duration} second script based on: "${prompt}".
Respond strictly in a valid JSON array format, where each object represents a 3-5 second clip.
Format:
[
  { "text": "The voiceover narrator says this part of the script.", "searchQuery": "keyword to search on pexels stock video" },
  { "text": "Next part of the script.", "searchQuery": "different keyword" }
]
Do not return any markdown tags like \`\`\`json. Just the raw valid JSON array.`;

    const aiResult = await model.generateContent(directorPrompt);
    const rawJson = aiResult.response.text().trim().replace(/^```json/, '').replace(/```$/, '');
    const scenes = JSON.parse(rawJson);

    // =========================================================================
    // STEP 2: TTS (ElevenLabs Synthesize script)
    // =========================================================================
    console.log(`[2/5] ElevenLabs Synthesizing Voiceover...`);
    const fullScriptText = scenes.map(s => s.text).join(' ');
    
    const elResponse = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${ELEVENLABS_VOICE_ID || 'EXAVITQu4vr4xnSDxMaL'}`, {
        method: 'POST',
        headers: { 'xi-api-key': ELEVENLABS_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: fullScriptText, model_id: "eleven_multilingual_v2" })
    });

    if (!elResponse.ok) {
       let elErrText = "ElevenLabs API failed";
       try { const errObj = await elResponse.json(); elErrText = errObj.detail.message || JSON.stringify(errObj); } catch(e){}
       throw new Error(`ElevenLabs Error: ${elErrText}`);
    }
    
    const audioBuffer = await elResponse.arrayBuffer();
    const voiceoverPath = path.join(tempDir, 'voiceover.mp3');
    fs.writeFileSync(voiceoverPath, Buffer.from(audioBuffer));


    // =========================================================================
    // STEP 3: ASSET ACQUISITION (Download Pexels videos sequentially)
    // =========================================================================
    console.log(`[3/5] Pexels Agent Searching for B-Roll...`);
    const pexelsClient = createClient(PEXELS_API_KEY);
    const videoPaths = [];

    for (let i = 0; i < scenes.length; i++) {
        const query = scenes[i].searchQuery;
        const result = await pexelsClient.videos.search({ query, per_page: 1, orientation: 'portrait' });
        
        if (result && result.videos && result.videos.length > 0) {
            // Get HD quality link
            const videoFiles = result.videos[0].video_files;
            const hdVideo = videoFiles.find(f => f.quality === 'hd') || videoFiles[0];
            
            // Download the mp4 blob securely
            const vidRes = await fetch(hdVideo.link);
            const vidBuffer = await vidRes.arrayBuffer();
            const vp = path.join(tempDir, `clip_${i}.mp4`);
            fs.writeFileSync(vp, Buffer.from(vidBuffer));
            videoPaths.push(vp);
        } else {
            console.log(`[!] Pexels found no video for "${query}". Skipping segment.`);
        }
    }


    // =========================================================================
    // STEP 4: FFMPEG COMPILATION (Scale, Concatenate, Overlay Audio)
    // =========================================================================
    console.log(`[4/5] Node FFmpeg Engine Assembling Output...`);
    if (videoPaths.length === 0) throw new Error("Pexels failed to find any matching videos.");

    const finalFileName = `faceless_output_${Date.now()}.mp4`;
    const finalFilePath = path.join(publicVideosDir, finalFileName);
    
    // We create an FFmpeg command builder
    let command = ffmpeg();
    videoPaths.forEach(vp => {
      command = command.input(vp);
    });

    // Generate complex ffmpeg rendering filter sequence
    // Here we scale all videos to 1080x1920 to prevent crashes, then concatenate them.
    let filterGraph = '';
    const outputLabels = [];
    videoPaths.forEach((vp, index) => {
       filterGraph += `[${index}:v]scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,setsar=1/1,fps=30,format=yuv420p[v${index}];`;
       outputLabels.push(`[v${index}]`);
    });
    
    if (videoPaths.length > 1) {
       filterGraph += `${outputLabels.join('')}concat=n=${videoPaths.length}:v=1:a=0[outv]`;
    } else {
       filterGraph += `[v0]copy[outv]`; // pseudo-copy to not break map
    }

    await new Promise((resolve, reject) => {
        let commandOutput = command
          .complexFilter(videoPaths.length > 1 ? filterGraph : `[0:v]scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,setsar=1/1,fps=30,format=yuv420p[outv]`)
          .input(voiceoverPath) // the ElevenLabs audio track
          .outputOptions([
            '-y',              // Force overwrite without asking indefinitely
            '-map', '[outv]',  // use visual output from concatenator
            '-map', `${videoPaths.length}:a`, // use audio from the ElevenLabs file index
            '-c:v', 'libx264',
            '-preset', 'ultrafast', // Forces instant encoding (cuts time by 90%)
            '-threads', '0',        // Uses all available CPU cores
            '-c:a', 'aac',
            '-shortest'     // trim out empty visual space when audio ends naturally
          ])
          .save(finalFilePath)
          .on('end', () => resolve())
          .on('error', (err, stdout, stderr) => {
             console.error("FFMPEG STDERR:", stderr);
             reject(new Error(err.message + " | " + stderr));
          });
    });

    console.log(`[+] Compilation Complete!`);


    // =========================================================================
    // STEP 5: RETURN TO VELTRIX React Frontend
    // =========================================================================
    res.status(200).json({ 
      message: 'Faceless Video strictly compiled via Node FFmpeg!',
      costSubtracted: cost,
      videoUrl: `/videos/${finalFileName}`
    });

  } catch (error) {
    console.error("[-] Compilation Crash Exception:", error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
