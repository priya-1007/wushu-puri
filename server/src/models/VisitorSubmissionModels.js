import mongoose from 'mongoose';

const visitorSchemaOptions = {
  timestamps: { createdAt: true, updatedAt: false },
  toJSON: {
    transform(_doc, ret) {
      delete ret.__v;
      return ret;
    },
  },
};

const enquirySubmissionSchema = new mongoose.Schema(
  {
    senderName: {
      type: String,
      required: [true, 'Your name is required.'],
      trim: true,
      maxlength: [100, 'Name must be 100 characters or fewer.'],
      immutable: true,
    },
    senderEmail: {
      type: String,
      required: [true, 'Email address is required.'],
      lowercase: true,
      trim: true,
      maxlength: [150, 'Email must be 150 characters or fewer.'],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address.'],
      immutable: true,
    },
    senderPhone: {
      type: String,
      trim: true,
      maxlength: [20, 'Phone number must be 20 characters or fewer.'],
      default: '',
      immutable: true,
    },
    topic: {
      type: String,
      required: [true, 'Topic is required.'],
      trim: true,
      maxlength: [80, 'Topic must be 80 characters or fewer.'],
      immutable: true,
    },
    preferredContactMethod: {
      type: String,
      trim: true,
      maxlength: [40, 'Preferred contact method must be 40 characters or fewer.'],
      default: '',
      immutable: true,
    },
    message: {
      type: String,
      required: [true, 'Message is required.'],
      trim: true,
      maxlength: [2000, 'Message must be 2000 characters or fewer.'],
      immutable: true,
    },
  },
  visitorSchemaOptions,
);

enquirySubmissionSchema.index({ createdAt: -1 });

const visitorQuestionSchema = new mongoose.Schema(
  {
    askerName: {
      type: String,
      trim: true,
      maxlength: [100, 'Name must be 100 characters or fewer.'],
      default: 'Anonymous Visitor',
      immutable: true,
    },
    askerEmail: {
      type: String,
      lowercase: true,
      trim: true,
      maxlength: [150, 'Email must be 150 characters or fewer.'],
      default: '',
      immutable: true,
    },
    category: {
      type: String,
      required: [true, 'Question category is required.'],
      trim: true,
      maxlength: [80, 'Category must be 80 characters or fewer.'],
      immutable: true,
    },
    questionText: {
      type: String,
      required: [true, 'Question text is required.'],
      trim: true,
      maxlength: [500, 'Question must be 500 characters or fewer.'],
      immutable: true,
    },
  },
  visitorSchemaOptions,
);

visitorQuestionSchema.index({ createdAt: -1 });

export const EnquirySubmissionModel =
  mongoose.models.EnquirySubmission || mongoose.model('EnquirySubmission', enquirySubmissionSchema);
export const VisitorQuestionModel =
  mongoose.models.VisitorQuestion || mongoose.model('VisitorQuestion', visitorQuestionSchema);
