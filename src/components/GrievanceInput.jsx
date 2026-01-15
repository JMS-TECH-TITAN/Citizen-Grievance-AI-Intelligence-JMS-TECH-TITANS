import React, { useState, useEffect } from 'react';
import { Send, Mic, MicOff } from 'lucide-react';

export default function GrievanceInput({ onAnalyze, isAnalyzing, hasKey }) {
    const [text, setText] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [recognition, setRecognition] = useState(null);

    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognizer = new SpeechRecognition();
            recognizer.continuous = false;
            recognizer.interimResults = false;
            recognizer.lang = 'en-US';

            recognizer.onstart = () => setIsListening(true);
            recognizer.onend = () => setIsListening(false);
            recognizer.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                setText(prev => (prev ? prev + ' ' + transcript : transcript));
            };

            recognizer.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
            };

            setRecognition(recognizer);
        }
    }, []);

    const toggleListening = () => {
        if (!recognition) {
            alert("Your browser does not support voice input. Please use Google Chrome or Edge.");
            return;
        }
        if (isListening) {
            recognition.stop();
        } else {
            recognition.start();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim() && hasKey) {
            onAnalyze(text);
        }
    };

    return (
        <div style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}>
            <form onSubmit={handleSubmit} style={{ position: 'relative' }}>
                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                    <textarea
                        className="modern-input"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Describe the grievance here... (Type or Press Mic to Speak)"
                        required
                        disabled={isAnalyzing}
                        style={{ paddingRight: '3rem' }} // Space for corner icon if needed, though we moved mic out/prominent
                    />

                    {/* Floating/Prominent Mic Button inside the wrapper or attached to input */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                        marginTop: '-60px',
                        marginRight: '15px',
                        marginBottom: '20px',
                        zIndex: 10
                    }}>
                        <button
                            type="button"
                            onClick={toggleListening}
                            className={`btn-mic ${isListening ? 'listening pulse-animation' : ''}`}
                            title="Speak grievance"
                        >
                            {isListening ? <MicOff size={20} /> : <Mic size={20} color={isListening ? 'white' : 'var(--color-primary)'} />}
                            {isListening ? "Stop Recording" : "Voice Input"}
                        </button>
                    </div>
                </div>

                <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'center' }}>
                    <button
                        type="submit"
                        className="btn-hero"
                        disabled={isAnalyzing || !text.trim() || !hasKey}
                        title={!hasKey ? "Please configure API Key first" : "Analyze"}
                    >
                        {isAnalyzing ? (
                            <>Analyzing...</>
                        ) : (
                            <>
                                Analyze Grievance <Send size={18} />
                            </>
                        )}
                    </button>
                </div>

                {!hasKey && (
                    <p style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--color-primary)', fontSize: '0.9rem' }}>
                        ⚠️ Please set your API Key in the top right menu to continue.
                    </p>
                )}
            </form>
        </div>
    );
}
