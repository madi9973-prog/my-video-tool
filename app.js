const { createFFmpeg, fetchFile } = FFmpeg;
const ffmpeg = createFFmpeg({ log: true });

const convertBtn = document.getElementById('convertBtn');
const status = document.getElementById('status');
const videoElement = document.getElementById('outputVideo');

convertBtn.addEventListener('click', async () => {
    const file = document.getElementById('imageInput').files[0];
    if (!file) return alert("Please select an image!");

    status.innerText = "⏳ Initializing... (First time takes 10s)";
    if (!ffmpeg.isLoaded()) await ffmpeg.load();

    status.innerText = "🚀 Processing in High Quality...";
    ffmpeg.FS('writeFile', 'input.png', await fetchFile(file));

    // High Quality settings: -crf 18 for crisp visuals
    await ffmpeg.run('-loop', '1', '-i', 'input.png', '-c:v', 'libx264', '-t', '5', '-pix_fmt', 'yuv420p', '-crf', '18', 'out.mp4');

    const data = ffmpeg.FS('readFile', 'out.mp4');
    const url = URL.createObjectURL(new Blob([data.buffer], { type: 'video/mp4' }));

    videoElement.src = url;
    videoElement.style.display = "block";
    status.innerHTML = `<a href="${url}" download="video.mp4" class="download-link">⬇️ Download High Quality Video</a>`;
});