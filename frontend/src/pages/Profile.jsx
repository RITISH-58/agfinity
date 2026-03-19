import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Phone, MapPin, Mail, Settings, Save, Loader2, Plus, Edit2, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = () => {
    const { user, token } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [lands, setLands] = useState([]);
    const [loadingLands, setLoadingLands] = useState(true);
    const [message, setMessage] = useState({ text: '', type: '' });
    
    const [formData, setFormData] = useState({
        full_name: '',
        phone: '',
        state: '',
        district: ''
    });

    useEffect(() => {
        if (user) {
            setFormData({
                full_name: user.full_name || '',
                phone: user.phone || '',
                state: user.state || '',
                district: user.district || ''
            });
        }
    }, [user]);

    useEffect(() => {
        const fetchLands = async () => {
            try {
                const response = await fetch('http://localhost:8000/api/profile/land', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setLands(data);
                }
            } catch (error) {
                console.error("Error fetching lands:", error);
            } finally {
                setLoadingLands(false);
            }
        };

        if (token) {
            fetchLands();
        }
    }, [token]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ text: '', type: '' });

        try {
            const response = await fetch('http://localhost:8000/api/profile/update', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setMessage({ text: 'Profile updated successfully!', type: 'success' });
                setIsEditing(false);
                // AuthContext fetchUser will eventually sync this, or we could manually update context
            } else {
                const data = await response.json();
                setMessage({ text: data.detail || 'Failed to update profile', type: 'error' });
            }
        } catch (error) {
            setMessage({ text: 'Network error.', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteLand = async (landId) => {
        if (!window.confirm("Are you sure you want to delete this land record?")) return;
        
        try {
            const response = await fetch(`http://localhost:8000/api/profile/land/${landId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            
            if (response.ok) {
                setLands(lands.filter(land => land.land_id !== landId));
            } else {
                alert("Failed to delete land record.");
            }
        } catch (error) {
            alert("Error deleting land record.");
        }
    };

    if (!user) return <div className="text-center mt-20">Loading profile...</div>;

    return (
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8">
            
            {/* Header */}
            <div className="flex justify-between items-center border-b pb-5">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">Farmer Profile</h1>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    {user.role?.replace('_', ' ').toUpperCase()}
                </span>
            </div>

            {message.text && (
                <div className={`p-4 rounded-xl shadow-sm ${message.type === 'success' ? 'bg-green-50 text-green-800 border-l-4 border-green-500' : 'bg-red-50 text-red-800 border-l-4 border-red-500'}`}>
                    {message.text}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Profile Information Card */}
                <div className="lg:col-span-1 border border-gray-200 bg-white rounded-2xl shadow-sm p-6 overflow-hidden relative group">
                    <div className="absolute top-0 right-0 p-4">
                        <button 
                            onClick={() => setIsEditing(!isEditing)} 
                            className="text-gray-400 hover:text-green-600 transition-colors"
                            title="Edit Profile"
                        >
                            <Settings className="h-6 w-6" />
                        </button>
                    </div>

                    <div className="text-center mb-8 pt-4">
                        <div className="mx-auto h-24 w-24 rounded-full bg-green-100 flex items-center justify-center border-4 border-white shadow-lg overflow-hidden">
                            <User className="h-12 w-12 text-green-600" />
                        </div>
                        <h2 className="mt-4 text-xl font-bold text-gray-900">{user.full_name}</h2>
                        <p className="text-sm text-gray-500">{user.email}</p>
                    </div>

                    {!isEditing ? (
                        <div className="space-y-4 pt-4 border-t">
                            <div className="flex items-start space-x-3 text-sm">
                                <Phone className="h-5 w-5 text-gray-400 shrink-0" />
                                <div>
                                    <p className="font-medium text-gray-900">Phone</p>
                                    <p className="text-gray-600">{user.phone} {user.phone_verified && <span className="text-green-500 text-xs ml-1">(Verified)</span>}</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3 text-sm">
                                <MapPin className="h-5 w-5 text-gray-400 shrink-0" />
                                <div>
                                    <p className="font-medium text-gray-900">Location</p>
                                    <p className="text-gray-600">{user.district}, {user.state}</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleUpdateProfile} className="space-y-4 pt-4 border-t animate-fade-in">
                            <div>
                                <label className="block text-xs font-medium text-gray-700">Full Name</label>
                                <input type="text" name="full_name" value={formData.full_name} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm px-3 py-2 border" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-700">Phone</label>
                                <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm px-3 py-2 border" />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="block text-xs font-medium text-gray-700">State</label>
                                    <input type="text" name="state" value={formData.state} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm px-3 py-2 border" />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-700">District</label>
                                    <input type="text" name="district" value={formData.district} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm px-3 py-2 border" />
                                </div>
                            </div>
                            <div className="flex justify-end pt-2">
                                <button type="button" onClick={() => setIsEditing(false)} className="mr-3 px-3 py-2 text-sm text-gray-600 hover:text-gray-900">Cancel</button>
                                <button type="submit" disabled={loading} className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                                    Save
                                </button>
                            </div>
                        </form>
                    )}
                </div>

                {/* Land Management Card */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
                        <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
                            <div>
                                <h3 className="text-lg leading-6 font-medium text-gray-900">Land & Farm Details</h3>
                                <p className="mt-1 text-sm text-gray-500">Manage the properties you farm to get personalized insights.</p>
                            </div>
                            <Link to="/profile/add-land" className="inline-flex items-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-green-700 bg-green-100 hover:bg-green-200 focus:outline-none transition-colors">
                                <Plus className="-ml-1 mr-2 h-5 w-5" />
                                Add Land
                            </Link>
                        </div>
                        
                        <div className="px-6 py-6">
                            {loadingLands ? (
                                <div className="flex justify-center py-8"><Loader2 className="h-8 w-8 text-green-500 animate-spin" /></div>
                            ) : lands.length === 0 ? (
                                <div className="text-center py-12 px-4 shadow-inner rounded-xl bg-gray-50 border-2 border-dashed border-gray-200">
                                    <MapPin className="mx-auto h-12 w-12 text-gray-300" />
                                    <h3 className="mt-2 text-sm font-medium text-gray-900">No lands added</h3>
                                    <p className="mt-1 text-sm text-gray-500">Get started by adding a farm plot.</p>
                                    <div className="mt-6">
                                        <Link to="/profile/add-land" className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none">
                                            <Plus className="-ml-1 mr-2 h-5 w-5" />
                                            New Plot
                                        </Link>
                                    </div>
                                </div>
                            ) : (
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {lands.map((land) => (
                                        <li key={land.land_id} className="relative border rounded-xl p-5 hover:shadow-md transition-shadow group bg-gradient-to-br from-white to-green-50/30">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h4 className="text-lg font-bold text-gray-900">{land.primary_crop || 'Mixed Crops'} Plot</h4>
                                                    <p className="text-sm text-gray-500 mt-1">{land.village}, {land.district}</p>
                                                </div>
                                                <button onClick={() => handleDeleteLand(land.land_id)} className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1">
                                                    <Trash2 className="h-5 w-5" />
                                                </button>
                                            </div>
                                            <div className="mt-4 grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
                                                <div>
                                                    <span className="text-gray-500">Size:</span>
                                                    <p className="font-medium text-gray-900">{land.land_size} Acres</p>
                                                </div>
                                                <div>
                                                    <span className="text-gray-500">Soil:</span>
                                                    <p className="font-medium text-gray-900 truncate">{land.soil_type}</p>
                                                </div>
                                                <div className="col-span-2">
                                                    <span className="text-gray-500">Water:</span>
                                                    <p className="font-medium text-gray-900">{land.water_availability}</p>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
    );
};

export default Profile;
