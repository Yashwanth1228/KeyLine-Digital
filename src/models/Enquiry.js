import mongoose from 'mongoose';

const EnquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Please provide your full name.'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Please provide your phone number.'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide your email address.'],
      trim: true,
      lowercase: true,
    },
    companyName: {
      type: String,
      trim: true,
    },
    service: {
      type: String,
      required: [true, 'Please select a service.'],
      trim: true,
    },
    message: {
      type: String,
      required: [true, 'Please provide a message.'],
      trim: true,
    },
    vertical: {
      type: String,
      enum: ['Tech Vertical', 'Compliance Vertical'],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent compiling model multiple times in development
const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', EnquirySchema);

export default Enquiry;
