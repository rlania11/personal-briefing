const nodemailer = require('nodemailer');

/**
 * Email service for sending briefings via Gmail SMTP
 * Uses Gmail App Password for authentication (not main password)
 */
class EmailService {
  constructor(gmailUser, gmailPassword) {
    this.gmailUser = gmailUser;
    this.gmailPassword = gmailPassword;

    // Create transporter with Gmail SMTP
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPassword
      }
    });
  }

  async sendBriefing(recipientEmail, htmlContent, subject = null) {
    const emailSubject = subject || `Daily Briefing - ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;

    try {
      const info = await this.transporter.sendMail({
        from: this.gmailUser,
        to: recipientEmail,
        subject: emailSubject,
        html: htmlContent,
        replyTo: this.gmailUser
      });

      console.log('Email sent successfully:', {
        messageId: info.messageId,
        to: recipientEmail,
        subject: emailSubject
      });

      return {
        success: true,
        messageId: info.messageId,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error sending email:', error.message);
      throw new Error(`Failed to send email: ${error.message}`);
    }
  }

  async verifyConnection() {
    try {
      await this.transporter.verify();
      console.log('Gmail SMTP connection verified');
      return true;
    } catch (error) {
      console.error('Gmail SMTP connection failed:', error.message);
      throw new Error(`SMTP verification failed: ${error.message}`);
    }
  }
}

module.exports = EmailService;
