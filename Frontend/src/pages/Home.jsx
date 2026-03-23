import React from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import Posts from '../components/posts/Posts'
import Suggestions from '../components/home/Suggestions';
import { useSelector } from 'react-redux';
import { useGetPostsQuery, selectPostIds } from '@/store/Posts/PostSliceRedux'
import Status from '../components/home/Status';

function Home() {
    const { isLoading, isSuccess } = useGetPostsQuery();
    const postIds = useSelector(selectPostIds);

    return (
        <div style={styles.pageWrapper}>
            <Container fluid style={styles.container}>
                <Row className='g-0'>

                    {/* Left Sidebar */}
                    <Col lg={3} className='d-none d-lg-block' style={styles.sidebar}>
                        <div style={styles.sidebarInner}>
                            <img src='https://i.ibb.co/vBp82k4/4491.jpg' className='img-fluid' style={styles.sidebarImg} />
                            <p style={styles.guidelineText}>Please Maintain Guidelines 😎</p>
                        </div>
                    </Col>

                    {/* Main Feed */}
                    <Col lg={6} sm={12} style={styles.feed}>
                        <div style={styles.statusBar}>
                            <Status />
                        </div>

                        <div style={styles.divider}>
                            <span style={styles.dividerLine} />
                            <div style={styles.dividerText}>
                                <span style={{ color: '#ef4444' }}>Write</span>
                                <span style={{ color: '#f59e0b' }}>Share</span>
                                <span style={{ color: '#22c55e' }}>Inspire</span>
                            </div>
                            <span style={styles.dividerLine} />
                        </div>

                        <div style={styles.postsFeed}>
                            {isSuccess && postIds?.map((postId) => (
                                <Posts key={postId} postId={postId} />
                            ))}
                            {isLoading && (
                                <div style={styles.loaderWrapper}>
                                    <div style={styles.spinner} />
                                </div>
                            )}
                        </div>
                    </Col>

                    {/* Right Sidebar */}
                    <Col lg={3} className='d-none d-lg-block' style={styles.sidebar}>
                        <div style={styles.sidebarInner}>
                            <Suggestions />
                            <img src='https://i.ibb.co/F30b0PT/3532041.jpg' className='img-fluid' style={styles.sidebarImg} />
                            <div style={styles.githubBtn}>
                                <a href='https://github.com/Ashlok2003/Socialpedia' target='_blank' rel='noreferrer' style={styles.githubLink}>
                                    <i className="fa-brands fa-github" style={{ marginRight: 8 }}></i>
                                    SocialPedia
                                </a>
                            </div>
                        </div>
                    </Col>

                </Row>
            </Container>
        </div>
    )
}

const styles = {
    pageWrapper: {
        backgroundColor: '#f5f5f5',
        minHeight: '100vh',
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
    },
    container: {
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0',
    },
    sidebar: {
        backgroundColor: '#ffffff',
        borderRight: '1px solid #e5e7eb',
        minHeight: '100vh',
        position: 'sticky',
        top: 0,
    },
    sidebarInner: {
        padding: '20px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    sidebarImg: {
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    },
    guidelineText: {
        textAlign: 'center',
        fontWeight: '600',
        fontSize: '13px',
        color: '#374151',
        margin: 0,
    },
    feed: {
        backgroundColor: '#f5f5f5',
        padding: '24px 20px',
        minHeight: '100vh',
    },
    statusBar: {
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '16px',
        marginBottom: '20px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
    },
    divider: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '20px',
    },
    dividerLine: {
        flex: 1,
        height: '1px',
        backgroundColor: '#e5e7eb',
        display: 'block',
    },
    dividerText: {
        display: 'flex',
        gap: '12px',
        fontWeight: '700',
        fontSize: '13px',
        whiteSpace: 'nowrap',
    },
    postsFeed: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    loaderWrapper: {
        display: 'flex',
        justifyContent: 'center',
        padding: '40px 0',
    },
    spinner: {
        width: '36px',
        height: '36px',
        border: '3px solid #e5e7eb',
        borderTop: '3px solid #374151',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
    },
    githubBtn: {
        textAlign: 'center',
        marginTop: '8px',
    },
    githubLink: {
        display: 'inline-block',
        backgroundColor: '#111827',
        color: '#ffffff',
        padding: '10px 24px',
        borderRadius: '8px',
        fontWeight: '600',
        fontSize: '14px',
        textDecoration: 'none',
        transition: 'background 0.2s',
    },
}

export default Home