const fs = require('fs');
const p = process.env.HOME + '/sylent-apk/www/notif.html';
let s = fs.readFileSync(p, 'utf8');

// Sisipin card "App" di atas card Isi
if (!s.includes('id="appSel"')) {
  s = s.replace(/<div class="card">\s*<h3>Isi Notifikasi<\/h3>/,
`<div class="card">
    <h3>Nama Aplikasi</h3>
    <label>Pilih app yang ditampilkan di notif</label>
    <select id="appSel">
      <option value="Sylent|ic_stat_sylent|#2e7d32">Sylent Bot</option>
      <option value="DANA|ic_stat_dana|#118EEA">DANA</option>
      <option value="WhatsApp|ic_stat_wa|#25D366">WhatsApp</option>
      <option value="OVO|ic_stat_ovo|#4C3494">OVO</option>
      <option value="GoPay|ic_stat_gopay|#00AA13">GoPay</option>
      <option value="BCA|ic_stat_bca|#0060AF">BCA</option>
      <option value="ShopeePay|ic_stat_shopeepay|#EE4D2D">ShopeePay</option>
      <option value="Telegram|ic_stat_tg|#229ED9">Telegram</option>
    </select>
  </div>
  <div class="card">
    <h3>Isi Notifikasi</h3>`);
}

// Update sendNative() buat pakai appSel + channelId
s = s.replace(/async function sendNative\(\) \{[\s\S]*?\n\}/, `async function sendNative() {
  try {
    const LN = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications;
    if (!LN) { alert('Plugin notifikasi belum ada — rebuild APK dulu.'); return; }
    const perm = await LN.checkPermissions();
    if (perm.display !== 'granted') {
      const req = await LN.requestPermissions();
      if (req.display !== 'granted') { alert('Izin notifikasi ditolak.'); return; }
    }
    const title = (document.getElementById('title').value || 'Notifikasi').trim();
    const body = (document.getElementById('body').value || '').trim();
    const delaySec = parseInt(document.getElementById('delay').value || '0', 10);
    const soundSel = document.getElementById('sound').value;
    const soundName = (soundSel === 'silent') ? undefined : 'default';
    const appVal = (document.getElementById('appSel').value || 'Sylent|ic_stat_sylent|#2e7d32').split('|');
    const [appName, iconName, color] = appVal;
    const notifTitle = appName + ' • ' + iconSelected + ' ' + title;
    await LN.schedule({
      notifications: [{
        id: Math.floor(Math.random() * 100000),
        title: notifTitle,
        body: body,
        sound: soundName,
        schedule: delaySec > 0 ? { at: new Date(Date.now() + delaySec * 1000) } : undefined,
        smallIcon: iconName,
        iconColor: color
      }]
    });
    alert(delaySec > 0 ? ('Notifikasi dijadwalkan dalam ' + delaySec + ' detik') : 'Notifikasi dikirim!');
  } catch (e) { alert('Gagal kirim notif: ' + e.message); }
}`);
fs.writeFileSync(p, s);
console.log('APP SELECT PATCH OK');
