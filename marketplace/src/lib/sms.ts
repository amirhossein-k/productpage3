import axios from 'axios';
import dbConnect from './db';
import SMSLog from '@/models/SMSLog';

export interface SMSResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

/**
 * Send SMS using Kavehnegar or other providers
 * You can extend this to support multiple providers
 */
export async function sendSMS(phoneNumber: string, message: string): Promise<SMSResult> {
  try {
    await dbConnect();

    const apiKey = process.env.SMS_API_KEY;
    const baseUrl = process.env.SMS_BASE_URL || 'https://api.kavehnegar.ir';

    if (!apiKey) {
      console.warn('SMS API Key not configured. SMS will be logged but not sent.');
      
      // Log the SMS attempt
      await SMSLog.create({
        phoneNumber,
        message,
        status: 'failed',
        provider: 'kavehnegar',
        errorMessage: 'API Key not configured',
      });

      return {
        success: false,
        error: 'SMS API not configured',
      };
    }

    // Create log entry
    const smsLog = await SMSLog.create({
      phoneNumber,
      message,
      status: 'pending',
      provider: 'kavehnegar',
    });

    // Send SMS via Kavehnegar API
    const response = await axios.post(
      `${baseUrl}/sms/send.json`,
      {
        api_key: apiKey,
        receptor: phoneNumber,
        message: message,
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    if (response.data.status === 'success') {
      smsLog.status = 'sent';
      smsLog.providerMessageId = response.data.message_id;
      smsLog.sentAt = new Date();
      await smsLog.save();

      return {
        success: true,
        messageId: response.data.message_id,
      };
    } else {
      throw new Error(response.data.message || 'Unknown error from SMS provider');
    }
  } catch (error: any) {
    console.error('SMS sending failed:', error);

    // Update log with error
    await SMSLog.findOneAndUpdate(
      { phoneNumber: phoneNumber, status: 'pending' },
      {
        status: 'failed',
        errorCode: error.code || 'UNKNOWN',
        errorMessage: error.message,
      }
    );

    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * Send verification code SMS
 */
export async function sendVerificationCode(phoneNumber: string, code: string): Promise<SMSResult> {
  const message = `کد تایید شما: ${code}\nاین کد را به کسی ندهید.`;
  return sendSMS(phoneNumber, message);
}

/**
 * Send order notification SMS
 */
export async function sendOrderNotification(
  phoneNumber: string, 
  orderNumber: string, 
  status: string
): Promise<SMSResult> {
  const statusText: Record<string, string> = {
    pending: 'در حال بررسی',
    processing: 'در حال آماده‌سازی',
    shipped: 'ارسال شده',
    delivered: 'تحویل داده شده',
    cancelled: 'لغو شده',
  };

  const message = `سفارش شما با شماره ${orderNumber} \nوضعیت: ${statusText[status] || status}`;
  return sendSMS(phoneNumber, message);
}

/**
 * Send promotional SMS
 */
export async function sendPromotionalSMS(phoneNumber: string, message: string): Promise<SMSResult> {
  return sendSMS(phoneNumber, `[تبلیغاتی] ${message}`);
}
