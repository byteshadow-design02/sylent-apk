const fs = require('fs');
const p = process.env.HOME + '/sylent-apk/www/index.html';
let s = fs.readFileSync(p, 'utf8');

if (!s.includes('notif.html')) {
  s = s.replace(/(<div class="cta-wrap">)/,
    `<div class="cta-wrap" style="padding-top:0">
    <button class="cta" style="background:linear-gradient(135deg,#0a84ff,#0051b3)" onclick="location.href='notif.html'">🔔 Notif Builder</button>
  </div>
  $1`);
  fs.writeFileSync(p, s);
  console.log('INDEX NOTIF BUTTON OK');
} else console.log('udah ada');
