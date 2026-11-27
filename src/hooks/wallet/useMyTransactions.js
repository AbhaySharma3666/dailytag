import { useCallback, useEffect, useState } from 'react';
import { getMyTransactions } from '../../api/private/transactionService';

export function useMyTransactions() {
    const [transactions, setTransactions] = useState([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchTransactions = useCallback(async (pageToLoad = 1) => {
        try {
            setLoading(true);
            setError(null);

            const res = await getMyTransactions({
                page: pageToLoad,
                limit: 20
            });

            const data = res?.data || {};

            setTransactions(
                pageToLoad === 1
                    ? data.transactions || []
                    : (prev) => [...prev, ...(data.transactions || [])]
            );

            setHasMore(Boolean(data.hasMore));
            setPage(pageToLoad);
        } catch (err) {
            setError(err?.message || 'Failed to load transactions');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTransactions(1);
    }, [fetchTransactions]);

    return {
        transactions,
        loading,
        error,
        hasMore,
        loadMore: () => fetchTransactions(page + 1),
        refresh: () => fetchTransactions(1)
    };
}
