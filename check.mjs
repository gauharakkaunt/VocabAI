import {access} from 'node:fs/promises';
import {units,words} from '../public/curriculum.js';
for(const file of ['index.html','styles.css','app.js','curriculum.js','units.png'])await access(new URL('../public/'+file,import.meta.url));
if(units.length!==9||words.length!==144||new Set(words.map(w=>w.id)).size!==144)throw Error('Curriculum is incomplete');
console.log('VocabAI static build ready: 9 units / 144 words.');
