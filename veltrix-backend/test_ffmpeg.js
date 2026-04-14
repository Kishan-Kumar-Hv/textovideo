import ffmpeg from 'fluent-ffmpeg';
import ffmpegStatic from 'ffmpeg-static';
import path from 'path';

ffmpeg.setFfmpegPath(ffmpegStatic);

const tempDir = '/Users/kishan/Desktop/textovideo/veltrix-backend/public/videos/temp_1776044751672';
const videoPaths = [
  path.join(tempDir, 'clip_0.mp4'),
  path.join(tempDir, 'clip_1.mp4'),
  path.join(tempDir, 'clip_2.mp4')
];
const voiceoverPath = path.join(tempDir, 'voiceover.mp3');
const finalFilePath = path.join('/Users/kishan/Desktop/textovideo/veltrix-backend/public/videos', 'test_out.mp4');

let command = ffmpeg();
videoPaths.forEach(vp => command = command.input(vp));

let filterGraph = '';
const outputLabels = [];
videoPaths.forEach((vp, index) => {
   filterGraph += `[${index}:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1/1,format=yuv420p[v${index}];`;
   outputLabels.push(`[v${index}]`);
});
filterGraph += `${outputLabels.join('')}concat=n=${videoPaths.length}:v=1:a=0[outv]`;

command
  .complexFilter(filterGraph)
  .input(voiceoverPath)
  .outputOptions([
    '-map', '[outv]',
    '-map', `${videoPaths.length}:a`,
    '-c:v', 'libx264',
    '-c:a', 'aac',
    '-shortest'
  ])
  .on('start', (cmdline) => console.log('Spawned Ffmpeg with command: ' + cmdline))
  .on('progress', (progress) => console.log('Processing: ' + progress.percent + '% done'))
  .save(finalFilePath)
  .on('end', () => console.log('success'))
  .on('error', (err, stdout, stderr) => {
     console.error("FFMPEG STDERR LOG:");
     console.error(stderr);
  });
