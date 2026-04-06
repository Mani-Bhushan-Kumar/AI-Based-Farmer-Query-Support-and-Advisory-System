import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaUser, FaMapMarkerAlt, FaEnvelope, FaPhone, FaTractor, FaSeedling, FaWater, FaClipboardList, FaEdit, FaSave, FaTimes, FaCamera } from 'react-icons/fa';

// --- Reusable Helper Components ---
const InfoCard = ({ icon, title, value, color }) => (
    <div className="bg-white rounded-xl shadow-md p-4 flex items-center border border-gray-200 hover:shadow-lg hover:border-green-500 transition-all duration-300">
        <div className={`p-3 rounded-lg mr-4 ${color}`}>{icon}</div>
        <div>
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <div className="text-xl font-bold text-gray-800">{value}</div>
        </div>
    </div>
);

const CropStatusCard = ({ crop, isUpcoming }) => (
    <div className="bg-white rounded-xl shadow-md p-5 border border-gray-200 transition-all duration-300 hover:shadow-lg">
        <div className="flex items-center justify-between mb-3">
            <h4 className="font-bold text-lg text-gray-800">{crop.name}</h4>
            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${isUpcoming ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                {isUpcoming ? 'Upcoming' : crop.status}
            </span>
        </div>
        <p className="text-sm text-gray-600 mb-4">{isUpcoming ? `Planned for ${crop.season} season.` : `Season: ${crop.season}`}</p>
        {!isUpcoming && (
            <>
                <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: `${crop.progress}%` }}></div>
                </div>
                <p className="text-xs text-right mt-2 text-gray-500 font-medium">{crop.progress}% Complete</p>
            </>
        )}
    </div>
);

const TabButton = ({ label, isActive, onClick }) => (
    <button onClick={onClick} className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${isActive ? 'bg-green-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
        {label}
    </button>
);

const EditableField = ({ isEditing, value, onChange, name, placeholder }) => {
    const commonClasses = "w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500";
    return isEditing ? <input type="text" name={name} value={value} onChange={onChange} placeholder={placeholder} className={commonClasses} /> : <span className="text-gray-700">{value}</span>;
};

// --- Static Data ---
const staticData = {
    id: "67890",
    name: "Jane Doe",
    initials: "JD",
    profileImage: "https://images.unsplash.com/photo-1582216578052-1681f23508f7?q=80&w=1470&auto=format&fit=crop",
    location: "Rural Plains, USA",
    farmSize: "150 acres",
    soilType: "Clay Loam",
    irrigation: "Drip System",
    email: "jane.doe@agrifarm.com",
    phone: "+1-555-987-6543",
    currentCrops: [
        { id: 1, name: "Wheat", status: "Growing", season: "Summer", progress: 75 },
        { id: 2, name: "Corn", status: "Harvesting", season: "Summer", progress: 90 },
    ],
    upcomingCrops: [
        { id: 3, name: "Soybeans", season: "Autumn" },
        { id: 4, name: "Barley", season: "Winter" },
    ],
    recentActivity: [
        { id: 1, text: "Irrigation system check completed.", date: "September 12, 2025" },
        { id: 2, text: "Fertilizer applied to corn fields.", date: "September 10, 2025" },
        { id: 3, text: "Soil pH test results logged.", date: "September 8, 2025" },
        { id: 4, text: "New crop cycle for soybeans planned.", date: "September 5, 2025" },
    ],
};

// --- Main Profile Component ---
const Profile = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const fileInputRef = useRef(null);

    // Initialize state with static data directly
    const [farmerData, setFarmerData] = useState(staticData);
    const [isEditing, setIsEditing] = useState(false);
    const [editableData, setEditableData] = useState(null);

    // ✅ Fetch user data
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get("http://localhost:8080/api/users/abc@email.com");
                setFarmerData(res.data);
            } catch (err) {
                console.error("Error fetching user:", err);
                // Fallback to static data if the API call fails
                // This is now redundant since we initialized with staticData, but kept for clarity
                setFarmerData(staticData);
            }
        };
        fetchUser();
    }, []);

    if (!farmerData) return <div className="p-10 text-center">Loading profile...</div>;

    // --- Handlers ---
    const handleEditClick = () => { setEditableData({ ...farmerData }); setIsEditing(true); };
    const handleCancelClick = () => { setIsEditing(false); setEditableData(null); };
    const handleSaveClick = async () => {
        try {
            await axios.put(`http://localhost:8080/api/users/${farmerData.id}`, editableData);
            setFarmerData(editableData);
            setIsEditing(false);
            setEditableData(null);
        } catch (err) {
            console.error("Error saving user:", err);
        }
    };
    const handleInputChange = (e) => { const { name, value } = e.target; setEditableData(prev => ({ ...prev, [name]: value })); };

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const newImageUrl = URL.createObjectURL(file);
            setEditableData(prev => ({ ...prev, profileImage: newImageUrl }));
        }
    };
    const handleImageUploadClick = () => fileInputRef.current.click();

    const displayData = isEditing ? editableData : farmerData;

    return (
        <div className="min-h-screen bg-gray-100">
            <input type="file" ref={fileInputRef} onChange={handleImageChange} style={{ display: 'none' }} accept="image/png, image/jpeg, image/jpg" />

            <div className="container mx-auto p-4 sm:p-6 lg:p-8">
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    {/* Profile Header */}
                    <div className="bg-white rounded-xl shadow-lg mb-8">
                        <div className="h-40 bg-green-200 rounded-t-xl relative bg-cover bg-center" style={{ backgroundImage: `url('https://plus.unsplash.com/premium_photo-1682092016074-b136e1acb26e?q=80&w=687&auto=format&fit=crop')` }}>
                            <div className="absolute -bottom-12 left-8 w-28 h-28 rounded-full border-4 border-white bg-gray-200">
                                {displayData.profileImage ? <img src={displayData.profileImage} alt="Profile" className="w-full h-full rounded-full object-cover" /> : <div className="w-full h-full rounded-full bg-green-600 text-white flex items-center justify-center text-5xl font-bold">{displayData.initials}</div>}
                                {isEditing && <button onClick={handleImageUploadClick} className="absolute inset-0 w-full h-full bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white opacity-0 hover:opacity-100 transition-opacity"><FaCamera size={24} /></button>}
                            </div>
                        </div>
                        <div className="pt-16 pb-6 px-8 flex flex-col sm:flex-row items-center justify-between">
                            <div>
                                {isEditing ? <input type="text" name="name" value={displayData.name} onChange={handleInputChange} className="text-3xl font-bold text-gray-800 border-b-2 border-gray-300 focus:border-green-500 outline-none" /> : <h1 className="text-3xl font-bold text-gray-800">{displayData.name}</h1>}
                                <div className="flex items-center text-gray-600 mt-1"><FaMapMarkerAlt className="mr-2" /> <EditableField isEditing={isEditing} value={displayData.location} onChange={handleInputChange} name="location" placeholder="Location" /></div>
                            </div>
                            <div className="mt-4 sm:mt-0 flex gap-3">
                                {isEditing ? (
                                    <>
                                        <button onClick={handleSaveClick} className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 flex items-center transition-colors"><FaSave className="mr-2" /> Save</button>
                                        <button onClick={handleCancelClick} className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center transition-colors"><FaTimes className="mr-2" /> Cancel</button>
                                    </>
                                ) : <button onClick={handleEditClick} className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 flex items-center transition-colors"><FaEdit className="mr-2" /> Edit Profile</button>}
                            </div>
                        </div>
                    </div>

                    {/* Tabs and Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-8">
                            <div className="bg-white p-2 rounded-lg shadow-md flex items-center gap-2">
                                <TabButton label="Dashboard" isActive={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
                                <TabButton label="Crop Cycle" isActive={activeTab === 'crops'} onClick={() => setActiveTab('crops')} />
                                <TabButton label="Activity Log" isActive={activeTab === 'activity'} onClick={() => setActiveTab('activity')} />
                            </div>

                            {activeTab === 'dashboard' && (
                                <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <InfoCard icon={<FaTractor size={24} />} title="Farm Size" value={<EditableField isEditing={isEditing} value={displayData.farmSize} onChange={handleInputChange} name="farmSize" placeholder="Farm Size" />} color="bg-orange-100 text-orange-600" />
                                    <InfoCard icon={<FaSeedling size={24} />} title="Soil Type" value={<EditableField isEditing={isEditing} value={displayData.soilType} onChange={handleInputChange} name="soilType" placeholder="Soil Type" />} color="bg-yellow-100 text-yellow-600" />
                                    <InfoCard icon={<FaWater size={24} />} title="Irrigation" value={<EditableField isEditing={isEditing} value={displayData.irrigation} onChange={handleInputChange} name="irrigation" placeholder="Irrigation Source" />} color="bg-blue-100 text-blue-600" />
                                </motion.div>
                            )}

                            {activeTab === 'crops' && (
                                <motion.div key="crops" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-4">Current Crops</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {(farmerData.currentCrops || []).map(crop => <CropStatusCard key={crop.id} crop={crop} />)}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-4">Upcoming Crops</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {(farmerData.upcomingCrops || []).map(crop => <CropStatusCard key={crop.id} crop={crop} isUpcoming />)}
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === 'activity' && (
                                <motion.div key="activity" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 space-y-5">
                                        {(farmerData.recentActivity || []).map(activity => (
                                            <div key={activity.id} className="flex items-start">
                                                <div className="bg-gray-100 p-3 rounded-full mr-4 mt-1 flex-shrink-0"><FaClipboardList className="text-gray-500" /></div>
                                                <div>
                                                    <p className="text-gray-800 font-medium">{activity.text}</p>
                                                    <p className="text-sm text-gray-500">{activity.date}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-8">
                            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                                <h3 className="text-xl font-bold text-gray-800 mb-4">Contact Information</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center"><FaUser className="w-5 mr-4 text-gray-400" /> <EditableField isEditing={isEditing} value={displayData.name} onChange={handleInputChange} name="name" placeholder="Full Name" /></div>
                                    <div className="flex items-center"><FaEnvelope className="w-5 mr-4 text-gray-400" /> <EditableField isEditing={isEditing} value={displayData.email} onChange={handleInputChange} name="email" placeholder="Email Address" /></div>
                                    <div className="flex items-center"><FaPhone className="w-5 mr-4 text-gray-400" /> <EditableField isEditing={isEditing} value={displayData.phone} onChange={handleInputChange} name="phone" placeholder="Phone Number" /></div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                                <div className="p-6"><h3 className="text-xl font-bold text-gray-800 mb-4">Farm Location</h3></div>
                                <img src="https://plus.unsplash.com/premium_photo-1682092016074-b136e1acb26e?q=80&w=687&auto=format&fit=crop" alt="Farm Map" className="w-full h-64 object-cover" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Profile;