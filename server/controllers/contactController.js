import Contact from '../models/Contact.js';
import { getAll, getOne, deleteOne } from './crudController.js';
import { catchAsync } from '../utils/catchAsync.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { sendContactNotification, sendEmail } from '../config/email.js';

export const getAllContacts = getAll(Contact, ['name', 'email', 'subject']);
export const getContact = getOne(Contact);
export const deleteContact = deleteOne(Contact);

// Submit contact form (public)
export const submitContact = catchAsync(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  const contact = await Contact.create({ name, email, phone, subject, message });

  // Send email notification (non-blocking)
  sendContactNotification({ name, email, phone, message }).catch(console.error);

  ApiResponse.created(res, 'Message sent successfully', contact);
});

// Mark as read
export const markAsRead = catchAsync(async (req, res) => {
  const contact = await Contact.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true });
  if (!contact) throw ApiError.notFound('Contact not found');
  ApiResponse.success(res, 200, 'Marked as read', contact);
});

// Reply to contact
export const replyToContact = catchAsync(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) throw ApiError.notFound('Contact not found');

  contact.reply = req.body.reply;
  contact.isReplied = true;
  contact.repliedAt = new Date();
  await contact.save();

  // Send reply email
  sendEmail({
    to: contact.email,
    subject: `Re: ${contact.subject || 'Your message to Groundscape Architects'}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px;">
        <h2 style="color: #2C3E2D;">Groundscape Architects</h2>
        <p>Dear ${contact.name},</p>
        <p>${req.body.reply}</p>
        <hr />
        <p style="color: #6B7280; font-size: 12px;">This is a reply to your message sent on ${contact.createdAt.toLocaleDateString()}</p>
      </div>
    `,
  }).catch(console.error);

  ApiResponse.success(res, 200, 'Reply sent', contact);
});

// Export contacts as CSV
export const exportContacts = catchAsync(async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });

  const csvHeaders = 'Name,Email,Phone,Subject,Message,Date,Read,Replied\n';
  const csvRows = contacts.map(c =>
    `"${c.name}","${c.email}","${c.phone}","${c.subject}","${c.message.replace(/"/g, '""')}","${c.createdAt.toISOString()}","${c.isRead}","${c.isReplied}"`
  ).join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=contacts.csv');
  res.send(csvHeaders + csvRows);
});
