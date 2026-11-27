import api from '../axios';

/**
 * Get my transaction history
 * Supports pagination
 */
export async function getMyTransactions({
    page = 1,
    limit = 20
} = {}) {
    const res = await api.get('/transactions/my', {
        params: { page, limit }
    });

    return res.data;
}
