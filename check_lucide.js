import * as lucide from 'lucide-react';
const keys = Object.keys(lucide);
console.log("Exact Github:", keys.find(k => k.toLowerCase() === 'github'));
console.log("Exact Linkedin:", keys.find(k => k.toLowerCase() === 'linkedin'));
console.log("Exact Facebook:", keys.find(k => k.toLowerCase() === 'facebook'));
console.log("Exact Mail:", keys.find(k => k.toLowerCase() === 'mail'));
