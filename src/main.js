import VM from 'scratch-vm';
import RenderWebGL from 'scratch-render';
import AudioEngine from 'scratch-audio';
import ScratchStorage from 'scratch-storage';
import './style.css';

const statusElement = document.getElementById('status');
const canvas = document.getElementById('scratch-canvas');
const fileInput = document.getElementById('project-file');
const loadButton = document.getElementById('load-button');
const sampleButton = document.getElementById('sample-button');

const setStatus = (text) => {
  statusElement.textContent = text;
};

const vm = new VM();
const renderer = new RenderWebGL(canvas);
const audioEngine = new AudioEngine();
const storage = new ScratchStorage();

vm.attachRenderer(renderer);
vm.attachAudioEngine(audioEngine);
vm.attachStorage(storage);

const loadProjectFromBuffer = async (buffer) => {
  try {
    setStatus('Loading project...');
    await vm.loadProject(buffer);
    vm.greenFlag();
    setStatus('Project loaded. Use the green flag button inside the project to start it again.');
  } catch (error) {
    console.error(error);
    setStatus(`Error loading project: ${error.message}`);
  }
};

fileInput.addEventListener('change', async (event) => {
  const target = event.target;
  if (!target.files?.length) return;
  const file = target.files[0];
  const buffer = await file.arrayBuffer();
  await loadProjectFromBuffer(buffer);
});

loadButton.addEventListener('click', () => fileInput.click());

sampleButton.addEventListener('click', async () => {
  try {
    const response = await fetch('/sample.sb3');
    const buffer = await response.arrayBuffer();
    await loadProjectFromBuffer(buffer);
  } catch (error) {
    console.error(error);
    setStatus('Unable to load the sample project. Make sure the app is running from Vite.');
  }
});

setStatus('Ready. Load a .sb3 project or click Sample Project.');
