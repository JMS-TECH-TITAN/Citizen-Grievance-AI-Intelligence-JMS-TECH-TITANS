import React from 'react';
import { AlertCircle, Tag, FileText, ChevronRight } from 'lucide-react';

export default function AnalysisResult({ result }) {
    if (!result) return null;

    const getPriorityDetails = (priority) => {
        switch (priority?.toLowerCase()) {
            case 'high': return { color: '#ef4444', bg: '#fee2e2', label: 'Urgent Action' };
            case 'medium': return { color: '#f59e0b', bg: '#fef3c7', label: 'Priority' };
            case 'low': return { color: '#10b981', bg: '#d1fae5', label: 'Routine' };
            default: return { color: '#64748b', bg: '#f1f5f9', label: 'General' };
        }
    };

    const details = getPriorityDetails(result.priority);

    return (
        <div className="glass-card" style={{
            marginTop: '2.5rem',
            padding: '0',
            overflow: 'hidden',
            border: `1px solid ${details.color}20`,
            animation: 'fadeIn 0.5s ease'
        }}>
            {/* Header Badge Section */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1.25rem 2rem',
                backgroundColor: `${details.color}08`,
                borderBottom: `1px solid ${details.color}15`
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                        backgroundColor: details.color,
                        color: 'white',
                        padding: '6px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center'
                    }}>
                        <AlertCircle size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--color-secondary)' }}>
                        AI Intelligence Report
                    </h3>
                </div>

                <div style={{
                    backgroundColor: details.bg,
                    color: details.color,
                    padding: '6px 14px',
                    borderRadius: '100px',
                    fontSize: '0.75rem',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: details.color }}></div>
                    {result.priority || 'UNKNOWN'} PRIORITY
                </div>
            </div>

            <div style={{ padding: '2rem' }}>
                {/* Meta Rows */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ color: 'var(--color-primary)', backgroundColor: 'var(--color-primary-light)', padding: '10px', borderRadius: '12px' }}>
                            <Tag size={20} />
                        </div>
                        <div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--color-secondary-light)', fontWeight: '600', textTransform: 'uppercase' }}>Department Category</div>
                            <div style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--color-secondary)' }}>{result.category}</div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ color: '#8b5cf6', backgroundColor: '#f5f3ff', padding: '10px', borderRadius: '12px' }}>
                            <FileText size={20} />
                        </div>
                        <div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--color-secondary-light)', fontWeight: '600', textTransform: 'uppercase' }}>Analysis Status</div>
                            <div style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--color-secondary)' }}>Verified by AI</div>
                        </div>
                    </div>
                </div>

                {/* Summary Section */}
                <div style={{
                    backgroundColor: 'var(--color-background)',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    position: 'relative'
                }}>
                    <div style={{
                        fontSize: '0.8rem',
                        fontWeight: '700',
                        color: 'var(--color-primary)',
                        marginBottom: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                    }}>
                        EXECUTIVE SUMMARY <ChevronRight size={14} />
                    </div>
                    <p style={{
                        fontSize: '1.05rem',
                        color: 'var(--color-secondary)',
                        lineHeight: '1.7',
                        fontWeight: '500',
                        fontStyle: 'italic'
                    }}>
                        "{result.summary}"
                    </p>
                </div>
            </div>

            <div style={{
                padding: '1rem 2rem',
                backgroundColor: '#fafafa',
                fontSize: '0.8rem',
                color: 'var(--color-secondary-light)',
                textAlign: 'center',
                borderTop: '1px solid var(--color-border)'
            }}>
                This report was generated using government-grade AI logic.
            </div>
        </div>
    );
}
