import {model, models, Schema} from "mongoose";

const OrderSchema = new Schema({
  userEmail: String,
  customerName: String,
  phone: String,
  streetAddress: String,
  postalCode: String,
  city: String,
  country: String,
  cartProducts: Object,
  paymentMethod: {type: String, enum: ['vodafone', 'instapay'], default: 'vodafone'},
  paymentScreenshot: {type: String},
  paid: {type: Boolean, default: false},
}, {timestamps: true});

export const Order = models?.Order || model('Order', OrderSchema);