import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaTicketAlt, FaArrowRight } from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="eventhub-nav">
            <div className="container mx-auto px-4">
                <div className="flex flex-row justify-between items-center py-4 gap-4">
                    <Link to="/" className="text-white text-2xl font-extrabold flex items-center gap-3 tracking-tight">
                        <span className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                              style={{ background: 'linear-gradient(135deg,#a78bfa,#6d28d9)', boxShadow: '0 8px 24px rgba(139,92,246,.3)' }}>
                            <FaTicketAlt />
                        </span>
                        <span>Event<span style={{ color: '#a78bfa' }}>Hub</span></span>
                    </Link>

                    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm">
                        <Link to="/" className="text-gray-200 hover:text-white transition">Explore</Link>
                        {user ? (
                            <>
                                <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="text-gray-200 hover:text-white transition">Dashboard</Link>
                                <button onClick={handleLogout} className="bg-gray-700 hover:bg-black text-white px-5 py-2.5 rounded-full transition font-semibold">Log out</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-200 hover:text-white transition">Log in</Link>
                                <Link to="/register" className="bg-white text-gray-900 hover:bg-gray-100 px-5 py-2.5 rounded-full font-bold transition inline-flex items-center gap-2">
                                    Get started <FaArrowRight className="text-xs" />
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
