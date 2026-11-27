import { useCallback, useEffect, useState } from 'react';
import { getMyWallet } from '../../api/private/walletService';

export function useWallet() {
    const [balance, setBalance] = useState(0);
    const [loading2, setLoading2] = useState(true);
    const [error, setError] = useState(null);

    const fetchWallet = useCallback(async () => {
        try {
            setLoading2(true);
            setError(null);

            const res = await getMyWallet();
            const data = res?.data || {};

            setBalance(data.balance || 0);
        } catch (err) {
            setError(err?.message || 'Failed to load wallet');
        } finally {
            setLoading2(false);
        }
    }, []);

    useEffect(() => {
        fetchWallet();
    }, [fetchWallet]);

    return {
        balance,
        loading2,
        error,
        refreshWallet: fetchWallet
    };
}
