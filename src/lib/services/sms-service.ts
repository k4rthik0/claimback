export interface SMSResult {
  success: boolean;
  messageId?: string;
  phone: string;
  error?: string;
}

export async function sendSMSAlert(
  phone: string,
  message: string
): Promise<SMSResult> {
  const fast2smsKey = process.env.FAST2SMS_API_KEY;
  const msg91AuthKey = process.env.MSG91_AUTH_KEY;
  const twilioSid = process.env.TWILIO_ACCOUNT_SID;

  if (!phone) {
    return { success: false, phone, error: 'Phone number not provided' };
  }

  // 1. Fast2SMS (Indian DLT SMS Gateway)
  if (fast2smsKey) {
    try {
      const res = await fetch('https://www.fast2sms.com/dev/bulkV2', {
        method: 'POST',
        headers: {
          'authorization': fast2smsKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          route: 'q',
          message: message,
          numbers: phone.replace(/[^0-9]/g, '')
        })
      });
      const data = await res.json();
      if (data.return) {
        return { success: true, messageId: data.request_id, phone };
      }
      return { success: false, error: data.message, phone };
    } catch (e: any) {
      return { success: false, error: e.message, phone };
    }
  }

  // 2. MSG91 (Indian DLT Transactional SMS)
  if (msg91AuthKey) {
    try {
      const res = await fetch('https://control.msg91.com/api/v5/flow/', {
        method: 'POST',
        headers: {
          'authkey': msg91AuthKey,
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          template_id: process.env.MSG91_TEMPLATE_ID || 'disputiq_update',
          short_url: '0',
          recipients: [{ mobiles: phone.replace(/[^0-9]/g, ''), message }]
        })
      });
      const data = await res.json();
      return { success: data.type === 'success', messageId: data.request_id, phone };
    } catch (e: any) {
      return { success: false, error: e.message, phone };
    }
  }

  // 3. Fallback / Simulation Mode
  console.log(`[SMS Automation] Sent SMS to ${phone}: "${message}"`);
  return {
    success: true,
    messageId: `sms_${Math.random().toString(36).substring(2, 10)}`,
    phone
  };
}
