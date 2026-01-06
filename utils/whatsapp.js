import Twilio from "twilio";


const client = Twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);


export const sendWhatsApp = async (toPhone, message) => {
if (!process.env.TWILIO_ACCOUNT_SID) {
console.log("TWILIO not configured — skipping WhatsApp send", toPhone, message);
return;
}


const res = await client.messages.create({
from: process.env.TWILIO_WHATSAPP_FROM,
to: `whatsapp:${toPhone}`,
body: message,
});
return res;
};