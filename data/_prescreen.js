global.window = {};
require('./english_history.js');
const words = new Set(window.ENGLISH_HISTORY.flatMap(r => r.words));
const extra = 'detour erect bolt rivet weld slab tower hanger saddle strut chord gusset guardrail kerb pavement subway metro boring bored segment portal shaft lining grout waterproof archway drawbridge bascule deform deflect fatigue endure crossing link讹'.replace('讹','').split(' ');
const clean = extra.filter(x => !words.has(x));
const hit = extra.filter(x => words.has(x));
console.log('CLEAN:', clean.join(','));
console.log('HIT:', hit.join(','));
