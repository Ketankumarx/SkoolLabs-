import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const ADMIN_EMAIL = process.env.ADMIN_NOTIFICATION_EMAIL;

export async function notifyNewOrder(order: {
  order_code: string;
  title: string;
  upload_type: string;
  file_name: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  material: string;
  color: string;
  quantity: number;
  city_pin: string;
}) {
  if (!resend || !ADMIN_EMAIL) return { sent: false };
  await resend.emails.send({
    from: 'SkoolLabs Orders <onboarding@resend.dev>',
    to: [ADMIN_EMAIL],
    subject: `New Custom Order ${order.order_code}: ${order.title}`,
    text: [
      `New order received on SkoolLabs!`,
      `Order ID: ${order.order_code}`,
      `Item: ${order.title}`,
      `Uploaded: ${order.file_name} (${order.upload_type})`,
      `Specs: ${order.material} | ${order.color} | Qty: ${order.quantity}`,
      `Customer: ${order.customer_name}`,
      `Phone/WhatsApp: ${order.customer_phone}`,
      `Email: ${order.customer_email}`,
      `Location: ${order.city_pin}`,
      ``,
      `Open your Admin Dashboard (/admin) to download the file and message the customer on WhatsApp.`,
    ].join('\n'),
  });
  return { sent: true };
}

export async function notifyContactMessage(msg: {
  name: string;
  phone: string;
  email: string;
  message: string;
}) {
  if (!resend || !ADMIN_EMAIL) return { sent: false };
  await resend.emails.send({
    from: 'SkoolLabs Contact <onboarding@resend.dev>',
    to: [ADMIN_EMAIL],
    subject: `New Contact Enquiry from ${msg.name}`,
    text: `Name: ${msg.name}\nPhone/WhatsApp: ${msg.phone}\nEmail: ${msg.email}\n\nMessage:\n${msg.message}`,
  });
  return { sent: true };
}
