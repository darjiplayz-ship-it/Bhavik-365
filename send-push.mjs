import {GoogleAuth} from 'google-auth-library';

const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
const token = process.env.FCM_TOKEN;
if (!raw || !token) throw new Error('Missing FIREBASE_SERVICE_ACCOUNT or FCM_TOKEN GitHub secret.');
const serviceAccount = JSON.parse(raw);
const auth = new GoogleAuth({credentials: serviceAccount, scopes: ['https://www.googleapis.com/auth/firebase.messaging']});
const client = await auth.getClient();
const accessToken = await client.getAccessToken();
const slot = process.env.REMINDER_SLOT || 'morning';
const messages = {
 morning: ['Good morning — plan your day', 'Choose one important editing or business action. Make progress before consuming content.'],
 focus: ['Afternoon focus check', 'Put your phone away and complete one focused work session.'],
 evening: ['Evening review', 'Check your habits, record one win and decide tomorrow’s first action.']
};
const [title, body] = messages[slot] || messages.morning;
const response = await fetch(`https://fcm.googleapis.com/v1/projects/${serviceAccount.project_id}/messages:send`, {
 method: 'POST',
 headers: {'Authorization': `Bearer ${accessToken.token || accessToken}`, 'Content-Type': 'application/json'},
 body: JSON.stringify({message:{token, data:{title,body,tag:`365-growth-${slot}`}, android:{priority:'high'}, webpush:{headers:{Urgency:'high'}}}})
});
const result = await response.text();
if (!response.ok) throw new Error(`FCM send failed (${response.status}): ${result}`);
console.log(`Sent ${slot} reminder successfully: ${result}`);
