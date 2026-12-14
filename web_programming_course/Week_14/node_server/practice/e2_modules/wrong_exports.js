// exports is only a shortcut that points to the same object as module.exports.

// this works: it adds a property to that shared object
exports.stillWorks = true;

function hello() {
  return 'hello';
}

// the mistake: giving exports a NEW object breaks the link,
// so hello() is never exported (and anything added to exports after this is lost too)
exports = { hello };
exports.alsoLost = true;
