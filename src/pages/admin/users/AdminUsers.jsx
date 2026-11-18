import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import useAdminStore from '../../../store/adminStore';
import styles from './AdminUsers.module.css';

const DAY_MS = 24 * 60 * 60 * 1000;

// Internal churn codes are not meant for humans — give the ones we already
// write to the database a readable label.
const REASON_LABELS = {
    promo_expired: 'Promo expired',
    promo_revoked_by_admin: 'Promo revoked by admin',
};

const formatDay = (value) => {
    if (!value) return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? null
        : date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

const formatReason = (reason) => REASON_LABELS[reason] || reason;

const formatDateTime = (value) => {
    if (!value) return '—';
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? '—'
        : date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
        });
};

const PLAN_LABELS = {
    monthly: 'Monthly',
    'three-month': '3-Month',
    annual: 'Annual',
};

const displayValue = (value) => (value === null || value === undefined || value === '' ? '—' : value);

const DetailRow = ({ label, value }) => (
    <div className={styles.detailRow}>
        <span className={styles.detailLabel}>{label}</span>
        <span className={styles.detailValue}>{displayValue(value)}</span>
    </div>
);

// A "trial only" user is someone who used the free trial and then opted out
// without ever moving into a paid period. While a trial is running Stripe's
// current_period_end equals the trial end, and it is copied into paidThrough —
// so anything paidThrough beyond the trial end (+1 day of clock drift) means
// the account did convert to paid at some point.
const leftAfterTrialOnly = (sub) => {
    if (!sub || sub.status !== 'canceled' || !sub.trialUsedAt) return false;
    // Promo churn is its own path, not a free-trial opt-out.
    if (sub.promoRedeemedAt || ['promo_expired', 'promo_revoked_by_admin'].includes(sub.cancelReason)) {
        return false;
    }
    if (!sub.paidThrough || !sub.trialEndsAt) return true;
    return new Date(sub.paidThrough).getTime() <= new Date(sub.trialEndsAt).getTime() + DAY_MS;
};

const getSubscriptionInfo = (user) => {
    const sub = user.subscription || {};
    const status = sub.status || 'none';
    const canceledOn = formatDay(sub.canceledAt || sub.cancelRequestedAt);
    const reason = sub.cancelReason ? formatReason(sub.cancelReason) : null;

    if (status === 'trialing') {
        const endsOn = formatDay(sub.trialEndsAt);
        const canceling = Boolean(sub.cancelAtPeriodEnd);
        const metaParts = [
            endsOn ? `${canceling ? 'Access ends' : 'Ends'} ${endsOn}` : null,
            canceling && reason ? `Reason: ${reason}` : null,
        ].filter(Boolean);
        return {
            key: 'trial',
            label: canceling ? 'Free Trial (Canceling)' : 'Free Trial',
            badgeClass: styles.trialBadge,
            meta: metaParts.length ? metaParts.join(' · ') : null,
            details: [
                `Free trial${endsOn ? ` ends ${endsOn}` : ''}`,
                canceling && reason ? `Cancellation reason: ${reason}` : null,
            ]
                .filter(Boolean)
                .join(' — '),
        };
    }

    if (leftAfterTrialOnly(sub)) {
        const label = sub.canceledBy === 'user'
            ? 'Trial Only — Opted Out'
            : sub.canceledBy === 'admin'
                ? 'Trial Only — Admin Canceled'
                : 'Trial Only — No Paid Plan';
        return {
            key: 'trial-only',
            label,
            badgeClass: styles.trialOnlyBadge,
            meta: [reason ? `Reason: ${reason}` : null, canceledOn ? `Left ${canceledOn}` : null]
                .filter(Boolean)
                .join(' · ') || 'No paid period',
            details: [
                'Used the free trial and left without a paid subscription.',
                reason ? `Reason: ${reason}` : null,
                canceledOn ? `Left ${canceledOn}` : null,
            ]
                .filter(Boolean)
                .join(' '),
        };
    }

    const STATUS_LABELS = {
        none: 'None',
        promo: 'Promo',
        active: 'Active',
        past_due: 'Past Due',
        suspended: 'Suspended',
        canceled: 'Canceled',
    };

    const meta = status === 'canceled' && (reason || canceledOn)
        ? [reason ? `Reason: ${reason}` : null, canceledOn ? `Left ${canceledOn}` : null]
            .filter(Boolean)
            .join(' · ')
        : null;

    return {
        key: status,
        label: STATUS_LABELS[status] || status,
        badgeClass: sub.premium ? styles.onlineBadge : styles.offlineBadge,
        meta,
        details: [STATUS_LABELS[status] || status, meta].filter(Boolean).join(' — '),
    };
};

const AdminUsers = () => {
    const { users, isLoading, error, fetchUsers, cancelUserSubscription, deleteUsers } = useAdminStore();
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [joinedFilter, setJoinedFilter] = useState('all');
    const [subscriptionFilter, setSubscriptionFilter] = useState('all');
    const [cancellingId, setCancellingId] = useState(null);
    const [detailUser, setDetailUser] = useState(null);
    const [selectionMode, setSelectionMode] = useState(false);
    const [selectedIds, setSelectedIds] = useState([]);
    const [isDeleting, setIsDeleting] = useState(false);
    const modalBodyRef = useRef(null);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    useEffect(() => {
        if (!detailUser) return undefined;
        const onKeyDown = (event) => {
            if (event.key === 'Escape') setDetailUser(null);
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKeyDown);
        // Chrome's scroll anchoring can scroll the freshly mounted modal body
        // to the row that was clicked; always start the details at the top.
        if (modalBodyRef.current) modalBodyRef.current.scrollTop = 0;
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [detailUser]);

    const handleCancelSubscription = async (userId) => {
        const ok = window.confirm('Immediately cancel this user\'s subscription? Premium access will end now. The account will not be deleted.');
        if (!ok) return;
        setCancellingId(userId);
        await cancelUserSubscription(userId);
        setCancellingId(null);
    };

    const exitSelectionMode = () => {
        setSelectionMode(false);
        setSelectedIds([]);
    };

    const toggleSelected = (userId) => {
        setSelectedIds((current) => current.includes(userId)
            ? current.filter((id) => id !== userId)
            : [...current, userId]);
    };

    const handleDeleteSelected = async () => {
        if (selectedIds.length === 0 || isDeleting) return;
        const label = selectedIds.length === 1
            ? 'this user'
            : `these ${selectedIds.length} users`;
        const ok = window.confirm(`Permanently delete ${label}? This is a hard delete and cannot be undone.`);
        if (!ok) return;

        setIsDeleting(true);
        const result = await deleteUsers(selectedIds);
        setIsDeleting(false);

        if (result) {
            if (detailUser && selectedIds.includes(detailUser._id)) setDetailUser(null);
            exitSelectionMode();
        }
    };

    const filteredUsers = users.filter(user => {
        const matchesSearch = (user.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email?.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesRole = roleFilter === 'all' || user.role === roleFilter;

        const matchesStatus = statusFilter === 'all' ||
            (statusFilter === 'online' && user.isOnline) ||
            (statusFilter === 'offline' && !user.isOnline);

        const matchesSubscription = subscriptionFilter === 'all' ||
            getSubscriptionInfo(user).key === subscriptionFilter;

        let matchesJoined = true;
        if (joinedFilter !== 'all') {
            const joinedDate = new Date(user.createdAt);
            const now = new Date();
            if (joinedFilter === 'today') {
                matchesJoined = joinedDate.toDateString() === now.toDateString();
            } else if (joinedFilter === 'week') {
                const weekAgo = new Date(now.setDate(now.getDate() - 7));
                matchesJoined = joinedDate >= weekAgo;
            } else if (joinedFilter === 'month') {
                const monthAgo = new Date(now.setMonth(now.getMonth() - 1));
                matchesJoined = joinedDate >= monthAgo;
            }
        }

        return matchesSearch && matchesRole && matchesStatus && matchesSubscription && matchesJoined;
    });

    const detailInfo = detailUser ? getSubscriptionInfo(detailUser) : null;
    const detailSub = detailUser?.subscription || {};
    const detailPromo = detailUser && (
        detailSub.promoCodeText ||
        detailSub.promoRedeemedAt ||
        detailSub.promoEndsAt ||
        detailSub.promoExpiredAt
    ) ? detailSub : null;

    const allVisibleSelected = filteredUsers.length > 0 &&
        filteredUsers.every((user) => selectedIds.includes(user._id));

    const toggleSelectAllVisible = () => {
        setSelectedIds(allVisibleSelected ? [] : filteredUsers.map((user) => user._id));
    };


    if (isLoading && users.length === 0) {
        return <div className={styles.loading}>Loading users...</div>;
    }

    if (error && users.length === 0) {
        return <div className={styles.error}>{error}</div>;
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h2 className={styles.title}>Users Management</h2>
                    <p className={styles.description}>View and manage all registered users and admins.</p>
                </div>
                <button
                    type="button"
                    className={`${styles.deleteUsersBtn} ${selectionMode ? styles.deleteUsersBtnActive : ''}`}
                    onClick={() => {
                        if (selectionMode) exitSelectionMode();
                        else setSelectionMode(true);
                    }}
                >
                    Delete Users
                </button>
            </div>

            {selectionMode && (
                <div className={styles.selectionBar}>
                    <div className={styles.selectionInfo}>
                        <strong>{selectedIds.length}</strong> {selectedIds.length === 1 ? 'user' : 'users'} selected
                    </div>
                    <div className={styles.selectionActions}>
                        <button
                            type="button"
                            className={styles.selectAllBtn}
                            onClick={toggleSelectAllVisible}
                            disabled={filteredUsers.length === 0 || isDeleting}
                        >
                            {allVisibleSelected ? 'Clear selection' : 'Select all'}
                        </button>
                        <button
                            type="button"
                            className={styles.cancelSelectionBtn}
                            onClick={exitSelectionMode}
                            disabled={isDeleting}
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            className={styles.deleteSelectedBtn}
                            onClick={handleDeleteSelected}
                            disabled={selectedIds.length === 0 || isDeleting}
                        >
                            {isDeleting
                                ? 'Deleting…'
                                : `Delete selected${selectedIds.length ? ` (${selectedIds.length})` : ''}`}
                        </button>
                    </div>
                </div>
            )}

            <div className={styles.controls}>
                <div className={styles.searchWrapper}>
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
                <div className={styles.filterWrapper}>
                    <select
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value)}
                        className={styles.filterSelect}
                    >
                        <option value="all">All Roles</option>
                        <option value="admin">Admins</option>
                        <option value="user">Users</option>
                    </select>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className={styles.filterSelect}
                    >
                        <option value="all">All Status</option>
                        <option value="online">Online</option>
                        <option value="offline">Offline</option>
                    </select>
                    <select
                        value={subscriptionFilter}
                        onChange={(e) => setSubscriptionFilter(e.target.value)}
                        className={styles.filterSelect}
                    >
                        <option value="all">All Subscriptions</option>
                        <option value="trial">Free Trial</option>
                        <option value="trial-only">Trial Only (Opted Out)</option>
                        <option value="active">Active</option>
                        <option value="promo">Promo</option>
                        <option value="past_due">Past Due</option>
                        <option value="suspended">Suspended</option>
                        <option value="canceled">Canceled</option>
                        <option value="none">None</option>
                    </select>
                    <select
                        value={joinedFilter}
                        onChange={(e) => setJoinedFilter(e.target.value)}
                        className={styles.filterSelect}
                    >
                        <option value="all">All Time</option>
                        <option value="today">Joined Today</option>
                        <option value="week">This Week</option>
                        <option value="month">This Month</option>
                    </select>
                </div>
            </div>

            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            {selectionMode && (
                                <th className={styles.checkboxCell}>
                                    <input
                                        type="checkbox"
                                        className={styles.rowCheckbox}
                                        checked={allVisibleSelected}
                                        onChange={toggleSelectAllVisible}
                                        aria-label="Select all users"
                                    />
                                </th>
                            )}
                            <th>#</th>
                            <th>User</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Joined</th>
                            <th>Subscription</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.length === 0 ? (
                            <tr>
                                <td colSpan={selectionMode ? 9 : 8} className={styles.noData}>No accounts found</td>
                            </tr>
                        ) : (
                            filteredUsers.reverse().map((user, index) => {
                                const subscription = getSubscriptionInfo(user);
                                const isSelected = selectedIds.includes(user._id);
                                return (
                                    <tr
                                        key={user._id}
                                        className={styles.clickableRow}
                                        onClick={() => {
                                            if (selectionMode) toggleSelected(user._id);
                                            else setDetailUser(user);
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                if (selectionMode) toggleSelected(user._id);
                                                else setDetailUser(user);
                                            }
                                        }}
                                        tabIndex={0}
                                        title={selectionMode ? 'Click to select this user' : 'Click to view full subscription details'}
                                    >
                                        {selectionMode && (
                                            <td
                                                className={styles.checkboxCell}
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <input
                                                    type="checkbox"
                                                    className={styles.rowCheckbox}
                                                    checked={isSelected}
                                                    onChange={() => toggleSelected(user._id)}
                                                    aria-label={`Select ${user.username}`}
                                                />
                                            </td>
                                        )}
                                        <td>{index + 1}</td>
                                        <td>
                                            <div className={styles.userCell}>
                                                <div className={styles.avatar}>
                                                    {user.username?.charAt(0).toUpperCase() || 'U'}
                                                </div>
                                                <span>{user.username}</span>
                                            </div>
                                        </td>

                                        <td>{user.email}</td>
                                        <td>
                                            <span className={`${styles.badge} ${user.role === 'admin' ? styles.adminBadge : styles.userBadge}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`${styles.badge} ${user.isOnline ? styles.onlineBadge : styles.offlineBadge}`}>
                                                {user.isOnline ? 'Online' : 'Offline'}
                                            </span>
                                        </td>
                                        <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                                        <td>
                                            <div className={styles.subscriptionCell}>
                                                <span
                                                    className={`${styles.badge} ${subscription.badgeClass}`}
                                                    title={subscription.details || undefined}
                                                >
                                                    {subscription.label}
                                                </span>
                                                {subscription.meta ? (
                                                    <span className={styles.subscriptionMeta} title={subscription.details || undefined}>
                                                        {subscription.meta}
                                                    </span>
                                                ) : null}
                                            </div>
                                        </td>
                                        <td>
                                            {subscription.key === 'trial-only' ? (
                                                <a
                                                    className={styles.followUpBtn}
                                                    href={`mailto:${user.email}?subject=${encodeURIComponent('Your PrepRX free trial')}`}
                                                    title="Email this user to follow up on their free trial"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    Follow up
                                                </a>
                                            ) : user.subscription?.stripeSubscriptionId &&
                                            !['none', 'canceled'].includes(user.subscription?.status) ? (
                                                <button
                                                    type="button"
                                                    className={styles.cancelSubBtn}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleCancelSubscription(user._id);
                                                    }}
                                                    disabled={cancellingId === user._id}
                                                >
                                                    {cancellingId === user._id ? 'Canceling…' : 'Cancel sub'}
                                                </button>
                                            ) : (
                                                <span className={styles.noData}>—</span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {detailUser && createPortal(
                <div className={styles.modalOverlay} onClick={() => setDetailUser(null)}>
                    <div
                        className={styles.modal}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="subscription-details-title"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className={styles.modalHeader}>
                            <div>
                                <h3 id="subscription-details-title" className={styles.modalTitle}>
                                    Subscription details
                                </h3>
                                <p className={styles.modalSubtitle}>
                                    {detailUser.username} · {detailUser.email}
                                </p>
                            </div>
                            <button
                                type="button"
                                className={styles.modalClose}
                                onClick={() => setDetailUser(null)}
                                aria-label="Close details"
                            >
                                ×
                            </button>
                        </div>

                        <div className={styles.modalBody} ref={modalBodyRef}>
                            <section className={styles.detailSection}>
                                <h4 className={styles.detailSectionTitle}>Account</h4>
                                <DetailRow label="Username" value={detailUser.username} />
                                <DetailRow label="Email" value={detailUser.email} />
                                <DetailRow label="Role" value={detailUser.role} />
                                <DetailRow label="Status" value={detailUser.isOnline ? 'Online' : 'Offline'} />
                                <DetailRow label="Joined" value={formatDateTime(detailUser.createdAt)} />
                                <DetailRow label="User ID" value={detailUser._id} />
                            </section>

                            <section className={styles.detailSection}>
                                <h4 className={styles.detailSectionTitle}>Subscription</h4>
                                <DetailRow label="Status" value={detailInfo?.label} />
                                <DetailRow label="Raw status" value={detailSub.status || 'none'} />
                                <DetailRow label="Premium access" value={detailSub.premium ? 'Yes' : 'No'} />
                                <DetailRow label="Plan" value={PLAN_LABELS[detailSub.planId] || detailSub.planId} />
                                <DetailRow label="Stripe subscription ID" value={detailSub.stripeSubscriptionId} />
                                <DetailRow label="Trial started" value={formatDateTime(detailSub.trialUsedAt)} />
                                <DetailRow label="Trial ends" value={formatDateTime(detailSub.trialEndsAt)} />
                                <DetailRow label="Paid through" value={formatDateTime(detailSub.paidThrough)} />
                                <DetailRow label="Current period ends" value={formatDateTime(detailSub.currentPeriodEnd)} />
                                <DetailRow label="Grace period ends" value={formatDateTime(detailSub.graceEndsAt)} />
                                <DetailRow label="Cancels at period end" value={detailSub.cancelAtPeriodEnd ? 'Yes' : 'No'} />
                                <DetailRow label="Canceled by" value={detailSub.canceledBy} />
                                <DetailRow label="Cancel requested" value={formatDateTime(detailSub.cancelRequestedAt)} />
                                <DetailRow label="Canceled at" value={formatDateTime(detailSub.canceledAt)} />
                            </section>

                            {detailPromo && (
                                <section className={styles.detailSection}>
                                    <h4 className={styles.detailSectionTitle}>Promo</h4>
                                    <DetailRow label="Promo code" value={detailPromo.promoCodeText} />
                                    <DetailRow label="Redeemed" value={formatDateTime(detailPromo.promoRedeemedAt)} />
                                    <DetailRow label="Free access ends" value={formatDateTime(detailPromo.promoEndsAt)} />
                                    <DetailRow label="Expired" value={formatDateTime(detailPromo.promoExpiredAt)} />
                                </section>
                            )}

                            {detailSub.cancelReason && (
                                <section className={styles.detailSection}>
                                    <h4 className={styles.detailSectionTitle}>Cancellation reason</h4>
                                    <div className={styles.reasonBox}>{detailSub.cancelReason}</div>
                                </section>
                            )}
                        </div>

                        <div className={styles.modalFooter}>
                            <button
                                type="button"
                                className={styles.modalCloseBtn}
                                onClick={() => setDetailUser(null)}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
};

export default AdminUsers;
