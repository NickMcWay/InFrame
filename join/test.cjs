const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
assert.match(html, /https:\/\/play\.google\.com\/apps\/internaltest\/4700567671627198728/);
assert.match(html, /mailto:3dlight\.mail@gmail\.com\?subject=/);
function render(userAgent, pathname, platform = '', maxTouchPoints = 0, rejectCopy = false) {
  const elements = Object.fromEntries([...html.matchAll(/<[^>]*\bid="([^"]+)"[^>]*>/g)].map(([tag, id]) => [id, {
    hidden: /\bhidden\b/.test(tag), textContent: '', href: '', addEventListener(_, cb) { this.click = cb; },
  }]));
  let copied, selected = false;
  vm.runInNewContext(script, {
    navigator: {userAgent, platform, maxTouchPoints, clipboard: {writeText: async text => { if (rejectCopy) throw Error(); copied = text; }}},
    location: {pathname}, document: {getElementById: id => elements[id], createRange: () => ({selectNodeContents(){ selected = true; }})},
    window: {getSelection: () => ({removeAllRanges(){}, addRange(){}})},
  });
  return {elements, copied: () => copied, selected: () => selected};
}
(async () => {
  const android = render('Android', '/join/abcd-efg-hij');
  assert.equal(android.elements.iosStore.hidden, true);
  assert.equal(android.elements.androidStore.hidden, false);
  assert.equal(android.elements.beta.hidden, false);
  assert.equal(android.elements.code.textContent, 'ABCD-EFG-HIJ');
  assert.match(android.elements.open.href, /^intent:\/\/join\/ABCDEFGHIJ#Intent;scheme=inframe;package=com\.nielsweggeman\.inframe;/);
  await android.elements.copy.click();
  assert.equal(android.copied(), 'ABCD-EFG-HIJ');
  assert.equal(android.elements.copyStatus.textContent, 'Invite code copied.');
  const ios = render('iPhone', '/join/ABCDEFGHIJ');
  assert.equal(ios.elements.androidStore.hidden, true);
  assert.equal(ios.elements.beta.hidden, true);
  assert.equal(ios.elements.iosStore.hidden, false);
  assert.equal(ios.elements.open.href, 'inframe://join/ABCDEFGHIJ');
  const ipad = render('Macintosh', '/join/ABCDEFGHIJ', 'MacIntel', 5);
  assert.equal(ipad.elements.androidStore.hidden, true);
  const desktop = render('Windows', '/join/ABCDEFGHIJ', '', 0, true);
  assert.equal(desktop.elements.androidStore.hidden, false);
  assert.equal(desktop.elements.iosStore.hidden, false);
  await desktop.elements.copy.click();
  assert.equal(desktop.selected(), true);
  const invalid = render('Android', '/join/abcd!efghij');
  assert.equal(invalid.elements.open.hidden, true);
  assert.equal(invalid.elements.codeCard.hidden, true);
  assert.equal(invalid.elements.invalidCode.hidden, false);
  console.log('Invite page platform, code, deep-link and clipboard checks passed.');
})().catch(err => { console.error(err); process.exitCode = 1; });
