import { createContext, useState, useContext, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

const INITIAL_BENEFICIARIES = [
    { id: 101, name: 'Suresh Kumar', age: 45, gender: 'Male', status: 'Partially Vaccinated', lastDose: '2025-11-15', mobile: '9876543210', due: '2026-01-15' },
    { id: 102, name: 'Anita Desai', age: 38, gender: 'Female', status: 'Unvaccinated', lastDose: null, mobile: '8765432109', due: 'Immediate' },
    { id: 103, name: 'Vikram Singh', age: 72, gender: 'Male', status: 'Fully Vaccinated', lastDose: '2025-10-10', mobile: '7654321098', due: 'None' },
    { id: 104, name: 'Meena Kumari', age: 29, gender: 'Female', status: 'Partially Vaccinated', lastDose: '2025-12-01', mobile: '6543210987', due: '2026-02-01' },
];

const INITIAL_CAMPS = [
    { id: 201, name: 'City Center Camp', location: 'Indore', date: '2026-01-15', staff: ['Dr. A', 'Nurse B'], status: 'Upcoming' },
    { id: 202, name: 'Rural Outreach - Sector 4', location: 'Bhopal', date: '2026-01-20', staff: ['Dr. C', 'Vol D'], status: 'Planned' },
];

const RECENT_ACTIVITY = [
    { id: 1, type: 'registration', message: 'New beneficiary registered: Suresh Kumar', time: '10 mins ago' },
    { id: 2, type: 'vaccination', message: 'Vaccination completed: Vikram Singh (2nd Dose)', time: '1 hour ago' },
    { id: 3, type: 'reminder', message: 'Reminder sent to Anita Desai', time: '2 hours ago' },
];

export const DataProvider = ({ children }) => {
    const [beneficiaries, setBeneficiaries] = useState(INITIAL_BENEFICIARIES);
    const [camps, setCamps] = useState(INITIAL_CAMPS);
    const [activities, setActivities] = useState(RECENT_ACTIVITY);
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'alert', message: 'Vaccine stock low in Sector 4' },
        { id: 2, type: 'reminder', message: 'Camp follow-up due tomorrow' }
    ]);

    // Volunteer specific
    const [volunteerStats, setVolunteerStats] = useState({
        assisted: 45,
        newRegistrations: 12,
        awarenessSessions: 3
    });

    const addBeneficiary = (data) => {
        const newBeneficiary = { ...data, id: Date.now(), status: 'Unvaccinated', due: 'Immediate' };
        setBeneficiaries(prev => [newBeneficiary, ...prev]);
        addActivity('registration', `New beneficiary registered: ${data.name}`);
        setVolunteerStats(prev => ({ ...prev, newRegistrations: prev.newRegistrations + 1, assisted: prev.assisted + 1 }));
    };

    const updateVaccinationStatus = (id, status) => {
        setBeneficiaries(prev => prev.map(b =>
            b.id === id ? { ...b, status: status, lastDose: new Date().toISOString().split('T')[0], due: status === 'Fully Vaccinated' ? 'None' : '2 months' } : b
        ));
        const person = beneficiaries.find(b => b.id === id);
        addActivity('vaccination', `Updated status for ${person?.name} to ${status}`);
    };

    const addActivity = (type, message) => {
        setActivities(prev => [{ id: Date.now(), type, message, time: 'Just now' }, ...prev]);
    };

    const addCamp = (campData) => {
        const newCamp = {
            id: Date.now(),
            ...campData,
            status: 'Upcoming',
            staff: campData.staff ? campData.staff.split(',') : ['Pending Assignment']
        };
        setCamps(prev => [newCamp, ...prev]);
        addActivity('camp', `New camp scheduled: ${campData.name} at ${campData.location}`);
    };

    const getAnalytics = () => {
        const total = beneficiaries.length;
        const fully = beneficiaries.filter(b => b.status === 'Fully Vaccinated').length;
        const pending = beneficiaries.filter(b => b.status !== 'Fully Vaccinated').length;
        return {
            totalBeneficiaries: total,
            fullyVaccinated: fully,
            pendingFollowUps: pending,
            coverage: Math.round((fully / total) * 100) || 0,
            totalCamps: camps.length,
            upcomingCamps: camps.filter(c => c.status === 'Upcoming').length
        };
    };

    return (
        <DataContext.Provider value={{
            beneficiaries, camps, activities, notifications, volunteerStats,
            addBeneficiary, updateVaccinationStatus, getAnalytics, addCamp
        }}>
            {children}
        </DataContext.Provider>
    );
};
