import React, { useEffect, useState } from 'react';
import axios from '../../api/suggestionsApi';
import useAxiosFunction from '../../hooks/useAxiosFunction';
import { useNavigate } from 'react-router-dom';

const Suggestions = () => {
    const navigate = useNavigate();
    const [refresh, setRefresh] = useState(false);
    const [response, error, loading, axiosFetch] = useAxiosFunction();

    const getSuggestions = async () => {
        await axiosFetch({ axiosInstance: axios, method: 'get', url: '/suggestions' })
    }

    useEffect(() => { getSuggestions(); }, [refresh]);

    return (
        <div style={styles.wrapper}>
            <div style={styles.header}>
                <span style={styles.title}>✌️ Suggestions</span>
                <button style={styles.refreshBtn} onClick={() => setRefresh(p => !p)}>↻</button>
            </div>

            {loading && <div style={styles.loadingText}>Loading...</div>}

            <div style={styles.list}>
                {response && response.map((x, i) => (
                    <div key={i} style={styles.userRow}>
                        <div style={styles.userLeft}>
                            <img src={x.avatarImage} alt={x.name} style={styles.avatar} />
                            <span style={styles.name}>{x.name}</span>
                        </div>
                        <button
                            style={styles.profileBtn}
                            onClick={() => navigate(`/Profile/${x.name}/${x._id}`)}
                        >
                            View
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

const styles = {
    wrapper: {
        padding: '4px 0',
    },
    header: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '14px',
        paddingBottom: '10px',
        borderBottom: '1px solid #f3f4f6',
    },
    title: {
        fontWeight: '700',
        fontSize: '14px',
        color: '#111827',
    },
    refreshBtn: {
        background: 'none',
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        width: '30px',
        height: '30px',
        cursor: 'pointer',
        fontSize: '16px',
        color: '#6b7280',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    list: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },
    userRow: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '6px 0',
    },
    userLeft: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    avatar: {
        width: '36px',
        height: '36px',
        borderRadius: '50%',
        objectFit: 'cover',
        border: '2px solid #e5e7eb',
    },
    name: {
        fontWeight: '600',
        fontSize: '13px',
        color: '#374151',
    },
    profileBtn: {
        backgroundColor: '#6366f1',
        color: '#ffffff',
        border: 'none',
        borderRadius: '8px',
        padding: '5px 14px',
        fontSize: '12px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    loadingText: {
        fontSize: '13px',
        color: '#9ca3af',
        textAlign: 'center',
        padding: '10px 0',
    },
}

export default Suggestions;