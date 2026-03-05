import { useState } from 'react';

export default function AuthModal({ onClose, onSignIn }) {
    const [isSignUp, setIsSignUp] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        setError('');

        if (isSignUp && !name.trim()) {
            setError('Please enter your name');
            return;
        }
        if (!email.trim()) {
            setError('Please enter your email');
            return;
        }
        if (!password.trim() || password.length < 4) {
            setError('Password must be at least 4 characters');
            return;
        }

        // For sign in, use email prefix as display name if no stored name
        const displayName = isSignUp
            ? name.trim()
            : (localStorage.getItem(`mstech_user_${email.trim()}`) || email.trim().split('@')[0]);

        // Save user name for this email (for future sign-ins)
        if (isSignUp) {
            localStorage.setItem(`mstech_user_${email.trim()}`, name.trim());
        }

        const user = {
            name: displayName,
            email: email.trim(),
        };

        // Persist session
        localStorage.setItem('mstech_session', JSON.stringify(user));

        onSignIn(user);
    }

    return (
        <div className="auth-overlay" onClick={onClose}>
            <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
                <button className="auth-close" onClick={onClose}>✕</button>

                <div className="auth-header">
                    <span className="auth-logo-emoji">🔐</span>
                    <h2>{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
                    <p>{isSignUp ? 'Join MS Tech for the best deals' : 'Sign in to your MS Tech account'}</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {isSignUp && (
                        <div className="auth-field">
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                autoFocus={isSignUp}
                                maxLength={30}
                            />
                        </div>
                    )}

                    <div className="auth-field">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoFocus={!isSignUp}
                        />
                    </div>

                    <div className="auth-field">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {error && <p className="auth-error">{error}</p>}

                    <button type="submit" className="auth-submit">
                        {isSignUp ? '🚀 Create Account' : '→ Sign In'}
                    </button>
                </form>

                <div className="auth-switch">
                    {isSignUp ? (
                        <p>Already have an account? <button onClick={() => { setIsSignUp(false); setError(''); }}>Sign In</button></p>
                    ) : (
                        <p>Don't have an account? <button onClick={() => { setIsSignUp(true); setError(''); }}>Sign Up</button></p>
                    )}
                </div>
            </div>
        </div>
    );
}
