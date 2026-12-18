import mongoose from 'mongoose';

const InquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, trim: true, maxlength: 30 },
    company: { type: String, trim: true, maxlength: 120 },
    service: { type: String, required: true, maxlength: 80 },
    detail: { type: String, trim: true, maxlength: 120 },
    budget: { type: String, maxlength: 40 },
    timeline: { type: String, maxlength: 40 },
    message: { type: String, required: true, trim: true, maxlength: 3000 },
    status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new', index: true },
    meta: {
      ipHash: { type: String, maxlength: 64 },
      userAgent: { type: String, maxlength: 300 },
    },
  },
  { timestamps: true, strict: 'throw', collection: 'inquiries' },
);

InquirySchema.index({ createdAt: -1 });

export const Inquiry = mongoose.models.Inquiry || mongoose.model('Inquiry', InquirySchema);
