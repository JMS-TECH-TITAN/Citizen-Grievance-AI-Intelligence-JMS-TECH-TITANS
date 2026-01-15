import React from 'react';

export default function InsightsDashboard({ history }) {
    if (!history || history.length === 0) return null;

    // Simple stats
    const categoryCounts = history.reduce((acc, curr) => {
        acc[curr.category] = (acc[curr.category] || 0) + 1;
        return acc;
    }, {});

    const topCategory = Object.keys(categoryCounts).sort((a, b) => categoryCounts[b] - categoryCounts[a])[0];

    return (
        <div className="card" style={{ height: '100%' }}>
            <h2 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Recent Activity</h2>

            <div style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid #eee' }}>
                <div style={{ fontSize: '0.85rem', color: '#757575' }}>Most Frequent Issue</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                    {topCategory || 'N/A'}
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {history.slice(0, 5).map((item, index) => (
                    <div key={index} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '0.9rem',
                        padding: '0.5rem',
                        backgroundColor: '#f9f9f9',
                        borderRadius: '4px'
                    }}>
                        <span style={{ fontWeight: '500' }}>{item.category}</span>
                        <span style={{
                            fontSize: '0.75rem',
                            padding: '2px 6px',
                            borderRadius: '4px',
                            backgroundColor: item.priority === 'High' ? '#ffebee' : '#f1f8e9',
                            color: item.priority === 'High' ? '#c62828' : '#33691e'
                        }}>
                            {item.priority}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
