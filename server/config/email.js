/**
 * Email Configuration (Nodemailer)
 * 
 * Configures and provides email sending utility.
 */

import nodemailer from 'nodemailer';

/**
 * Create Nodemailer transporter
 * Uses SMTP settings from environment variables
 */
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

/**
 * Send an email
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.html - HTML body
 * @param {string} [options.text] - Plain text body
 */
export const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `"Groundscape Architects" <${process.env.EMAIL_FROM || process.env.SMTP_USER}>`,
      to,
      subject,
      html,
      text: text || '',
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent: ${info.messageId}`);
    return info;
  } catch (error) {
    console.error(`❌ Email send failed: ${error.message}`);
    // Don't throw — email failures shouldn't break the app flow
    return null;
  }
};

/**
 * Send contact form notification to admin
 */
export const sendContactNotification = async ({ name, email, phone, message }) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2C3E2D;">New Contact Form Submission</h2>
      <hr style="border: 1px solid #8B7E66;" />
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
      <p><strong>Message:</strong></p>
      <p style="background: #f5f5f0; padding: 15px; border-radius: 5px;">${message}</p>
      <hr style="border: 1px solid #8B7E66;" />
      <p style="color: #6B7280; font-size: 12px;">This email was sent from the Groundscape Architects website contact form.</p>
    </div>
  `;

  return sendEmail({
    to: process.env.SMTP_USER || process.env.EMAIL_FROM,
    subject: `New Contact: ${name}`,
    html,
  });
};

/**
 * Send password reset email
 */
export const sendPasswordResetEmail = async (email, resetUrl) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2C3E2D;">Password Reset Request</h2>
      <hr style="border: 1px solid #8B7E66;" />
      <p>You requested a password reset. Click the link below to reset your password:</p>
      <p><a href="${resetUrl}" style="background: #2C3E2D; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">Reset Password</a></p>
      <p style="color: #6B7280;">This link expires in 10 minutes. If you didn't request this, please ignore this email.</p>
      <hr style="border: 1px solid #8B7E66;" />
      <p style="color: #6B7280; font-size: 12px;">Groundscape Architects</p>
    </div>
  `;

  return sendEmail({
    to: email,
    subject: 'Password Reset — Groundscape Architects',
    html,
  });
};

export default { sendEmail, sendContactNotification, sendPasswordResetEmail };
