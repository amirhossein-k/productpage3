import mongoose, { Document, Schema } from 'mongoose';

export interface ISMSLog extends Document {
  phoneNumber: string;
  message: string;
  status: 'pending' | 'sent' | 'failed';
  provider: string;
  providerMessageId?: string;
  errorCode?: string;
  errorMessage?: string;
  sentAt?: Date;
  createdAt: Date;
}

const smsLogSchema = new Schema<ISMSLog>(
  {
    phoneNumber: { type: String, required: true },
    message: { type: String, required: true },
    status: { 
      type: String, 
      enum: ['pending', 'sent', 'failed'],
      default: 'pending'
    },
    provider: { type: String, required: true },
    providerMessageId: { type: String },
    errorCode: { type: String },
    errorMessage: { type: String },
    sentAt: { type: Date },
  },
  { timestamps: true }
);

const SMSLog = mongoose.models.SMSLog || mongoose.model<ISMSLog>('SMSLog', smsLogSchema);

export default SMSLog;
