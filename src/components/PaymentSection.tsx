import { QrCode, Smartphone } from 'lucide-react';

interface PaymentSectionProps {
  onDirectPayment: () => void;
}

export default function PaymentSection({ onDirectPayment }: PaymentSectionProps) {
  return (
    <section id="payment" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Direct Payment
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Direct UPI payment via Navi for quick transactions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg">
                <QrCode className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                Scan & Pay
              </h3>
            </div>

            <div className="bg-white p-6 rounded-lg mb-6 flex justify-center">
              <img
                src="/photo_2025-11-17_21-50-31.jpg"
                alt="Navi UPI QR Code"
                className="w-64 h-auto rounded-lg shadow-md"
              />
            </div>

            <div className="space-y-3 text-sm">
              <p className="text-gray-700 dark:text-gray-300">
                <span className="font-semibold">UPI ID:</span> 7976385008@naviaxis
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <span className="font-semibold">Name:</span> Hitesh Singh
              </p>
              <p className="text-gray-600 dark:text-gray-400 text-xs">
                Scan the QR code with any UPI app to send payment instantly
              </p>
            </div>

            <button
              onClick={onDirectPayment}
              className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
            >
              <Smartphone className="w-5 h-5" />
              Copy UPI ID
            </button>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 border border-gray-100 dark:border-gray-700 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              Payment Methods
            </h3>
             <div>

             <div className="flex items-center gap-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                 G
                </div>
                <span className="font-semibold text-gray-800 dark:text-white">
                  Google Pay
                </span>
              </div>
          
            

              <div className="flex items-center gap-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  P
                </div>
                <span className="font-semibold text-gray-800 dark:text-white">
                  PhonePe
                </span>
              </div>

              <div className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
                  P
                </div>
                <span className="font-semibold text-gray-800 dark:text-white">
                  Paytm
                </span>
              </div>

              <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center text-white text-xs font-bold">
                  N
                </div>
                <span className="font-semibold text-gray-800 dark:text-white">
                  Navi UPI
                </span>
              </div>
            </div>

            <div className="mt-8 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <p className="text-sm text-green-800 dark:text-green-300">
                ✓ Secure UPI payments via trusted platforms
                <br />
                ✓ Instant transaction confirmation
                <br />
                ✓ 24/7 payment availability
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
            Payment & Privacy
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            All payments are processed through secure UPI channels. Your payment information
            is encrypted and protected. After successful payment, you'll receive a confirmation
            email with your consultation booking details and any necessary resources.
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            For any payment-related queries, feel free to reach out via email at
            hiteshsinghr274@gmail.com
          </p>
        </div>
      </div>
    </section>
  );
}
