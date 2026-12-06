import { loadDictionary } from "../tests/load-dictionary.js";

const dict = loadDictionary();
console.log(`entries ${dict.entryCount}`);
console.log(`patterns ${dict.patternCount}`);
