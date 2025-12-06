// PaymentHandler.ts

import RazorpayCheckout from 'react-native-razorpay';

export interface PaymentOptions {
  description: string;
  image: string;
  currency: string;
  key: string;
  amount: number;
  name: string;
  prefill: {
    email: string;
    contact: string;
    name: string;
  };
  theme: {
    color: string;
  };
}

export const handlePayment = (options: PaymentOptions): Promise<any> => {
  console.log("Opening Razorpay modal with options:", options);

  return new Promise((resolve, reject) => {
    RazorpayCheckout.open(options)
      .then((data: any) => {
        resolve(data);
      })
      .catch((error: any) => {
        console.log('Payment Error:', error);
        reject(error);
      });
  });
};
