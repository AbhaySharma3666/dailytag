// src/hooks/wallet/useWalletTopup.js
import { useCallback, useState } from 'react';
import { addWalletAmount } from '../../api/private/walletService';

/**
 * Dynamically load Razorpay script
 */
function loadRazorpayScript() {
    return new Promise((resolve) => {
        if (window.Razorpay) {
            resolve(true);
            return;
        }

        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
}

export function useWalletTopup({ onSuccess } = {}) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const startTopup = useCallback(async (amount) => {
        if (!amount || amount <= 0) {
            setError('Invalid amount');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // 1️⃣ Load Razorpay SDK
            const loaded = await loadRazorpayScript();
            if (!loaded) {
                throw new Error('Failed to load Razorpay');
            }

            // 2️⃣ Create order from backend
            const res = await addWalletAmount(amount);

            const {
                order,
                key,
                transactionId
            } = res?.data || {};

            if (!order || !key) {
                throw new Error('Invalid payment initialization');
            }

            // 3️⃣ Configure Razorpay
            const options = {
                key,
                amount: order.amount,
                currency: order.currency,
                name: 'Wallet Top-up',
                description: 'Add money to wallet',
                order_id: order.id,

                handler: function () {
                    // Payment successful
                    if (typeof onSuccess === 'function') {
                        onSuccess();
                    }
                },

                modal: {
                    ondismiss: function () {
                        setLoading(false);
                    }
                },

                notes: {
                    transactionId
                },

                theme: {
                    color: '#3399cc'
                }
            };

            // 4️⃣ Open Razorpay modal
            const razorpay = new window.Razorpay(options);
            razorpay.open();
        } catch (err) {
            setError(err?.message || 'Payment failed');
            setLoading(false);
        }
    }, [onSuccess]);

    return {
        startTopup,
        loading,
        error
    };
}
