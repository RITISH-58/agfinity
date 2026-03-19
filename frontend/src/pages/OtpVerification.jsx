import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Loader2, CheckCircle } from 'lucide-react';

const OtpVerification = () => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    
    // Get phone number from navigation state (passed from Signup)
    const phone = location.state?.phone || '';

    if (!phone) {
        // Redirect to signup if accessed without a phone number
        navigate('/signup');
        return null;
    }

    const handleChange = (element, index) => {
        if (isNaN(element.value)) return false;

        setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

        // Focus next input
        if (element.nextSibling && element.value !== '') {
            element.nextSibling.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace') {
            if (otp[index] === '' && e.target.previousSibling) {
                e.target.previousSibling.focus();
            }
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        const otpString = otp.join('');
        
        if (otpString.length !== 6) {
            setError('Please enter all 6 digits');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await fetch('http://localhost:8000/api/auth/verify-otp', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    phone: phone,
                    otp: otpString
                }),
            });

            if (response.ok) {
                // Verification successful
                navigate('/login', { state: { message: 'Phone verified successfully! You can now login.' } });
            } else {
                const data = await response.json();
                setError(data.detail || "Invalid OTP");
            }
        } catch (error) {
            setError("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const resendOtp = async () => {
        try {
            await fetch('http://localhost:8000/api/auth/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: phone }),
            });
            alert('A new OTP has been sent to your phone');
        } catch (error) {
            alert('Failed to resend OTP');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[20%] left-[20%] w-[30%] h-[30%] rounded-full bg-green-300/20 blur-3xl"></div>
            </div>

            <div className="max-w-md w-full space-y-8 glass p-10 rounded-3xl shadow-2xl animate-fade-in text-center">
                <div className="flex justify-center flex-col items-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                        <CheckCircle className="w-8 h-8 text-blue-600" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-900">Verify Phone</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        We sent a 6-digit code to <span className="font-semibold text-gray-900">{phone}</span>
                    </p>
                    <div className="mt-3 bg-blue-50 text-blue-800 text-xs px-3 py-2 rounded-lg border border-blue-100">
                        <span className="font-semibold">Test Mode:</span> Use code <strong>123456</strong> to bypass verification, or check the backend console for the random mocked OTP.
                    </div>
                </div>

                <form className="mt-6 space-y-6" onSubmit={handleVerify}>
                    <div className="flex justify-center gap-2">
                        {otp.map((data, index) => {
                            return (
                                <input
                                    className="w-12 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-xl focus:border-green-500 focus:ring-1 focus:ring-green-500 bg-white/50 backdrop-blur-sm transition-all"
                                    type="text"
                                    name="otp"
                                    maxLength="1"
                                    key={index}
                                    value={data}
                                    onChange={e => handleChange(e.target, index)}
                                    onKeyDown={e => handleKeyDown(e, index)}
                                />
                            );
                        })}
                    </div>
                    
                    {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-xl text-white bg-green-600 hover:bg-green-700 shadow-lg transition-all hover:scale-[1.02] focus:outline-none"
                        >
                            {loading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Verify Code'}
                        </button>
                    </div>
                </form>

                <div className="mt-6 text-sm">
                    <p className="text-gray-600">
                        Didn't receive the code?{' '}
                        <button onClick={resendOtp} className="font-medium text-green-600 hover:text-green-500">
                            Resend
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default OtpVerification;
