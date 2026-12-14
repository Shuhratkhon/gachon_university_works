// the right way: replace module.exports with my object
function average(list) {
  return list.reduce((a, b) => a + b, 0) / list.length;
}

function max(list) {
  return Math.max(...list);
}

module.exports = { average, max };
