import { useState, useEffect } from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchSpendData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/spend');
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to fetch data');
      }
      
      setData(result);
      setLastUpdated(new Date().toLocaleString());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpendData();
  }, []);

  const formatCurrency = (value, currency = 'USD') => {
    if (!value) return '$0.00';
    // Facebook API returns amounts in cents
    const amount = parseFloat(value) / 100;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  const calculatePercentage = (spent, cap) => {
    if (!cap || cap === '0') return 0;
    return ((parseFloat(spent) / parseFloat(cap)) * 100).toFixed(1);
  };

  return (
    <>
      <Head>
        <title>Facebook Ads Spend Tracker</title>
        <meta name="description" content="Track your Facebook Ads spending" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <div className={styles.container}>
          <h1 className={styles.title}>
            📊 Facebook Ads Spend Tracker
          </h1>

          {loading && (
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
              <p>Loading data...</p>
            </div>
          )}

          {error && (
            <div className={styles.error}>
              <p>❌ Error: {error}</p>
              <button onClick={fetchSpendData} className={styles.retryButton}>
                Retry
              </button>
            </div>
          )}

          {!loading && !error && data && (
            <div className={styles.content}>
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>💰 Amount Spent</h2>
                <p className={styles.amount}>
                  {formatCurrency(data.amount_spent, data.currency)}
                </p>
              </div>

              {data.spend_cap && data.spend_cap !== '0' && (
                <div className={styles.card}>
                  <h2 className={styles.cardTitle}>🎯 Spend Cap</h2>
                  <p className={styles.amount}>
                    {formatCurrency(data.spend_cap, data.currency)}
                  </p>
                  <div className={styles.progressBar}>
                    <div 
                      className={styles.progressFill}
                      style={{ 
                        width: `${Math.min(calculatePercentage(data.amount_spent, data.spend_cap), 100)}%` 
                      }}
                    ></div>
                  </div>
                  <p className={styles.percentage}>
                    {calculatePercentage(data.amount_spent, data.spend_cap)}% of cap used
                  </p>
                </div>
              )}

              {data.balance && (
                <div className={styles.card}>
                  <h2 className={styles.cardTitle}>💳 Account Balance</h2>
                  <p className={styles.amount}>
                    {formatCurrency(data.balance, data.currency)}
                  </p>
                </div>
              )}

              <div className={styles.footer}>
                <p className={styles.timestamp}>
                  Last updated: {lastUpdated}
                </p>
                <button onClick={fetchSpendData} className={styles.refreshButton}>
                  🔄 Refresh
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
