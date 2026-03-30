import Contact from '../models/Contact.js';
import nodemailer from 'nodemailer';


export const sendContactMessage = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ success: false, message: 'All fields are required.' });
        }

        // Save to Database
        const contact = await Contact.create({ name, email, message });

        // Setup Nodemailer transporter
        // NOTE: For a real app, update `.env` with real credentials
        const transporter = nodemailer.createTransport({
            service: 'gmail', // or another email service provider
            auth: {
                user: process.env.EMAIL_USER || 'test@gmail.com',
                pass: process.env.EMAIL_PASS || 'password',
            },
        });

        const mailOptions = {
            from: email,
            to: process.env.EMAIL_USER_RECEIVER || 'tharunmaraboina1@gmail.com',
            subject: `Portfolio Contact from ${name}`,
            text: `You have a new message from ${name} (${email}):\n\n${message}`,
        };

        // Attempt to send email but don't fail the request if it fails since DB saved it.
        try {
            if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
                await transporter.sendMail(mailOptions);
            } else {
                console.log('Nodemailer skipped: EMAIL_USER or EMAIL_PASS not set.');
            }
        } catch (mailError) {
            console.error('Email failed to send:', mailError);
        }

        res.status(201).json({ success: true, message: 'Message sent successfully!', data: contact });

    } catch (error) {
        console.error('Error in sendContactMessage:', error);
        res.status(500).json({ success: false, message: 'Server error. Could not send message.' });
    }
};
