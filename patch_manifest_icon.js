const fs = require('fs');
const path = require('path');
const HOME = process.env.HOME;
const man = path.join(HOME, 'sylent-apk/android/app/src/main/AndroidManifest.xml');
let s = fs.readFileSync(man, 'utf8');

// Pastiin channel default + icon default masuk
if (!s.includes('com.google.firebase.messaging.default_notification_channel_id')) {
  s = s.replace(/<application\s([^>]*)>/, (m, attrs) => {
    if (attrs.includes('android:label')) return `<application ${attrs}>`;
    return `<application android:label="@string/app_name" ${attrs}>`;
  });
}

// Tambah permission FCM/notification channel
const extraPerms = [
  '<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />',
  '<uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />',
  '<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />',
  '<uses-permission android:name="android.permission.USE_EXACT_ALARM" />',
  '<uses-permission android:name="android.permission.VIBRATE" />',
  '<uses-permission android:name="android.permission.WAKE_LOCK" />'
];
let added = '';
for (const p of extraPerms) {
  const name = p.match(/android:name="([^"]+)"/)[1];
  if (!s.includes(name)) added += p + '\n';
}
if (added) {
  s = s.replace(/<application/, added + '<application');
  fs.writeFileSync(man, s);
  console.log('PERMS ADDED');
} else console.log('PERMS OK');
