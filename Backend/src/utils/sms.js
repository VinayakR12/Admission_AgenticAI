import twilio from "twilio"
export async function sendSMS(to, body) {
  const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN)
  await client.messages.create({ from: process.env.TWILIO_PHONE, to, body })
}
