import { Resend } from 'resend';
import type { Request, Response } from 'express';
import type { Express } from 'express';

const resend = new Resend(process.env.RESEND_API_KEY);

export default function setupRoutes(app: Express): void {
  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      const { name, email, message } = req.body;

      const { data, error } = await resend.emails.send({
        from: 'Portfolio <onboarding@resend.dev>',
        to: ['meeraarthisri4@gmail.com'],
        replyTo: email,
        subject: `New message from ${name}`,
        html: `
          <h2>New Contact Form Message</h2>
          <p><strong>From:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
        `,
      });

      if (error) {
        console.error('Resend error:', error);
        return res.status(400).json({ error: error.message });
      }

      console.log('Email sent successfully:', data);
      res.status(200).json({ success: true, data });
      
    } catch (error: any) {
      console.error('Server error:', error);
      res.status(500).json({ error: 'Failed to send email' });
    }
  });
}