const fs = require('fs');

// We can't easily parse GLB in node without a library like gltf-pipeline or three.js in node.
// Since three.js is installed in frontend, let's use it.
const { GLTFLoader } = require('three/examples/jsm/loaders/GLTFLoader.js');
console.log('We need to run this in browser or use a specific loader.');
