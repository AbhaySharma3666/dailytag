import { useState } from 'react';
import { useWallet } from '../../hooks/wallet/useWallet';
import { useMyTransactions } from '../../hooks/wallet/useMyTransactions';

import WalletBalanceCard from '../../components/wallet/WalletBalanceCard';
import WalletTransactionList from '../../components/wallet/WalletTransactionList';
import WalletTopupModal from '../../components/wallet/WalletTopupModal';

export default function WalletPage() {
    const { balance, loading, refreshWallet } = useWallet();
    const {
        transactions,
        loading: txLoading,
        error: txError
    } = useMyTransactions();

    const [topupOpen, setTopupOpen] = useState(false);

    return (
        <div className="max-w-2xl mx-auto p-4 space-y-4">
            <WalletBalanceCard
                balance={balance}
                loading={loading}
                onAddMoney={() => setTopupOpen(true)}
            />

            <WalletTransactionList
                transactions={transactions}
                loading={txLoading}
                error={txError}
            />

            <WalletTopupModal
                open={topupOpen}
                onClose={() => setTopupOpen(false)}
                onSuccess={refreshWallet}
            />
        </div>
    );
}
