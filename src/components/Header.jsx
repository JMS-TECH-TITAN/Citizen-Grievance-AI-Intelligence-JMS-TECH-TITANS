import React, { useState } from 'react';
import { Settings, ShieldCheck } from 'lucide-react';

export default function Header({ apiKey, setApiKey, isDemoMode, setIsDemoMode, setCurrentView }) {
    const [showSettings, setShowSettings] = useState(false);

    return (
        <>
            <nav className="navbar">
                <div className="brand" onClick={() => setCurrentView('home')} style={{ cursor: 'pointer' }}>
                    <ShieldCheck color="var(--color-primary)" size={28} />
                    <span>JMS <span className="brand-highlight">AI</span></span>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    {/* Navigation Links */}
                    <a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('home'); }} style={{ textDecoration: 'none', color: 'var(--color-text-main)', fontWeight: 500 }}>Home</a>
                    <a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('contacts'); }} style={{ textDecoration: 'none', color: 'var(--color-text-main)', fontWeight: 500 }}>Official Helplines</a>

                    <button
                        className="btn-outline"
                        onClick={() => setShowSettings(!showSettings)}
                        style={{ display: 'flex', alignItems: 'center', gap: '8px', borderColor: isDemoMode ? 'var(--color-primary)' : 'var(--color-border)' }}
                    >
                        <Settings size={18} />
                        {isDemoMode ? <span style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>DEMO</span> : 'Settings'}
                    </button>
                </div>
            </nav>

            {showSettings && (
                <div style={{
                    position: 'absolute',
                    top: '70px',
                    right: '20px',
                    background: 'white',
                    padding: '1.5rem',
                    boxShadow: 'var(--shadow-lg)',
                    borderRadius: 'var(--radius-md)',
                    zIndex: 999,
                    border: '1px solid var(--color-border)',
                    width: '320px'
                }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Configuration</h3>

                    {/* Demo Mode Toggle */}
                    <div style={{
                        marginBottom: '1.5rem',
                        padding: '0.75rem',
                        backgroundColor: '#f0f9ff',
                        borderRadius: '6px',
                        border: '1px solid #bce3fb'
                    }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600 }}>
                            <input
                                type="checkbox"
                                checked={isDemoMode}
                                onChange={(e) => setIsDemoMode(e.target.checked)}
                                style={{ width: '18px', height: '18px' }}
                            />
                            Enable Demo Mode
                        </label>
                        <p style={{ fontSize: '0.75rem', color: '#555', marginTop: '4px', marginLeft: '28px' }}>
                            Simulate AI responses without an API key. Perfect for testing layout.
                        </p>
                    </div>

                    {!isDemoMode && (
                        <>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 600 }}>OpenAI API Key</label>
                            <input
                                type="password"
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                                className="modern-input"
                                style={{ padding: '0.5rem', minHeight: 'auto', marginBottom: '1rem', fontSize: '14px' }}
                                placeholder="sk-..."
                            />
                        </>
                    )}

                    <button
                        className="btn-hero"
                        style={{ width: '100%', padding: '0.5rem', fontSize: '1rem' }}
                        onClick={() => setShowSettings(false)}
                    >
                        Done
                    </button>
                </div>
            )}
        </>
    );
}
