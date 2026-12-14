// E2 - module.exports vs exports
// require() always returns module.exports.

const tools = require('./math_tools');
const wrong = require('./wrong_exports');

console.log('math_tools:', Object.keys(tools), '-> average([80, 90, 100]) =', tools.average([80, 90, 100]));
console.log('wrong_exports:', wrong); // { stillWorks: true } - no hello, no alsoLost
console.log('typeof wrong.hello =', typeof wrong.hello);
