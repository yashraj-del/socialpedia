import { useState } from 'react'
import { useSelector } from 'react-redux';
import { selectPostById, useDeletePostMutation, useAddReactionMutation } from '@/store/Posts/PostSliceRedux';
import { useNavigate } from 'react-router-dom';
import { selectCurrentUser } from '../../store/Authentication/authSlice';

function Posts({ postId }) {
    const navigate = useNavigate();
    const data = useSelector(state => selectPostById(state, postId));
    const userData = useSelector(selectCurrentUser);
    const [deletePost] = useDeletePostMutation();
    const [addLikeonPost] = useAddReactionMutation();
    const [menuOpen, setMenuOpen] = useState(false);

    const addLike = async () => {
        try {
            await addLikeonPost({ postId, userId: userData._id }).unwrap();
        } catch (error) {
            if (error.originalStatus !== 200) console.error('Failed to like post:', error);
        }
    }

    const onDelete = async () => {
        if (window.confirm('Are you sure you want to delete this post?')) {
            try {
                await deletePost({ id: data.postId }).unwrap();
            } catch (error) {
                if (error.originalStatus !== 200) console.error('Failed to delete post:', error);
            }
        }
    }

    const isLiked = data?.likes.includes(userData._id);

    return (
        <div style={styles.card}>
            {/* Header */}
            <div style={styles.cardHeader}>
                <div style={styles.userInfo}>
                    <img src={data?.userImage} alt="" style={styles.avatar} />
                    <div>
                        <div style={styles.username}>{data?.userId}</div>
                        <div style={styles.location}>
                            <span style={styles.locationDot}>📍</span> Mumbai, Maharashtra
                        </div>
                    </div>
                </div>

                {userData.name === data?.userId && (
                    <div style={{ position: 'relative' }}>
                        <button style={styles.menuBtn} onClick={() => setMenuOpen(p => !p)}>
                            ⋯
                        </button>
                        {menuOpen && (
                            <div style={styles.dropdown}>
                                <div style={styles.dropdownItem}>
                                    ✏️ Edit Post
                                </div>
                                <div style={{ ...styles.dropdownItem, color: '#ef4444' }} onClick={onDelete}>
                                    🗑️ Delete Post
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Content */}
            <div style={styles.cardBody}>
                <h6 style={styles.title}>{data?.title}</h6>
                <p style={styles.description}
                    onClick={() => navigate(`/Fullpost/${postId}`)}>
                    {data?.description}
                </p>

                {data?.imagePath && (
                    <div style={styles.imageWrapper}>
                        <img src={data?.imagePath} alt="" style={styles.postImage} />
                    </div>
                )}
            </div>

            {/* Footer Actions */}
            <div style={styles.cardFooter}>
                <button style={{ ...styles.actionBtn, color: isLiked ? '#6366f1' : '#6b7280' }} onClick={addLike}>
                    <span style={styles.actionIcon}>{isLiked ? '👍' : '👍'}</span>
                    <span style={{ color: isLiked ? '#6366f1' : '#6b7280', fontWeight: isLiked ? '700' : '400' }}>
                        {data?.likes?.length} Like{data?.likes?.length !== 1 ? 's' : ''}
                    </span>
                </button>

                <button style={styles.actionBtn} onClick={() => navigate(`/Fullpost/${data?.postId}`)}>
                    <span style={styles.actionIcon}>💬</span>
                    <span>Comment</span>
                </button>

                <button style={styles.actionBtn}>
                    <span style={styles.actionIcon}>🔁</span>
                    <span>Repost</span>
                </button>
            </div>
        </div>
    )
}

const styles = {
    card: {
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 1px 6px rgba(0,0,0,0.07)',
        overflow: 'hidden',
        transition: 'box-shadow 0.2s ease',
        marginBottom: '4px',
    },
    cardHeader: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '14px 16px',
        borderBottom: '1px solid #f3f4f6',
    },
    userInfo: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    avatar: {
        width: '42px',
        height: '42px',
        borderRadius: '50%',
        objectFit: 'cover',
        border: '2px solid #e5e7eb',
    },
    username: {
        fontWeight: '700',
        fontSize: '14px',
        color: '#111827',
    },
    location: {
        fontSize: '12px',
        color: '#9ca3af',
        marginTop: '2px',
    },
    locationDot: {
        fontSize: '10px',
    },
    menuBtn: {
        background: 'none',
        border: 'none',
        fontSize: '22px',
        cursor: 'pointer',
        color: '#9ca3af',
        padding: '0 6px',
        letterSpacing: '1px',
        lineHeight: 1,
    },
    dropdown: {
        position: 'absolute',
        right: 0,
        top: '32px',
        backgroundColor: '#ffffff',
        borderRadius: '10px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
        zIndex: 100,
        minWidth: '150px',
        overflow: 'hidden',
    },
    dropdownItem: {
        padding: '10px 16px',
        fontSize: '13px',
        cursor: 'pointer',
        color: '#374151',
        fontWeight: '500',
        transition: 'background 0.15s',
    },
    cardBody: {
        padding: '14px 16px',
    },
    title: {
        fontWeight: '700',
        fontSize: '15px',
        color: '#111827',
        marginBottom: '6px',
    },
    description: {
        fontSize: '14px',
        color: '#4b5563',
        lineHeight: '1.6',
        cursor: 'pointer',
        overflow: 'hidden',
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
        marginBottom: '12px',
    },
    imageWrapper: {
        borderRadius: '12px',
        overflow: 'hidden',
        marginTop: '8px',
    },
    postImage: {
        width: '100%',
        objectFit: 'cover',
        maxHeight: '400px',
    },
    cardFooter: {
        display: 'flex',
        borderTop: '1px solid #f3f4f6',
        padding: '4px 8px',
    },
    actionBtn: {
        flex: 1,
        background: 'none',
        border: 'none',
        padding: '10px 8px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        fontSize: '13px',
        color: '#6b7280',
        fontWeight: '500',
        borderRadius: '8px',
        transition: 'background 0.15s',
    },
    actionIcon: {
        fontSize: '16px',
    },
}

export default Posts