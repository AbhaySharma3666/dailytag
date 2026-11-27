// src/api/private/walletService.js
import api from '../axios';

/**
 * GET my wallet
 * Returns balance, transactions, etc.
 */
export async function getMyWallet() {
    const res = await api.get('/wallets');
    return res.data;
}

/**
 * Add money to wallet (Top-up)
 * Backend creates Razorpay order and returns:
 * - order
 * - transactionId
 * - key
 */
export async function addWalletAmount(amount) {
    if (!amount || amount <= 0) {
        throw new Error('Invalid amount');
    }

    const res = await api.post('/wallets/add', {
        amount
    });

    return res.data;
}

/**
 * Pay another user using wallet (Task-linked)
 * NOTE: This will be used in later phases
 */
export async function payFromWallet({
    taskId,
    toUserId,
    amount,
    comment
}) {
    if (!taskId || !toUserId || !amount) {
        throw new Error('Missing required payment fields');
    }

    const payload = {
        taskId,
        toUserId,
        amount
    };

    if (comment) {
        payload.comment = comment;
    }

    const res = await api.post('/wallets/pay', payload);
    return res.data;
}
