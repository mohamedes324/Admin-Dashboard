import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Search, Plus, Pencil, Trash2, UserCheck, UserX } from 'lucide-react';
import { Table } from '../../../shared/components/Table';
import { Badge } from '../../../shared/components/Badge';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { Select } from '../../../shared/components/Select';
import { Modal } from '../../../shared/components/Modal';
import { Pagination } from '../../../shared/components/Pagination';
import { Card, CardHeader, CardTitle, CardSubtitle } from '../../../shared/components/Card';
import { useTable } from '../../../hooks/useTable';
import { useModal } from '../../../hooks/useModal';
import { usersData } from '../data/usersData';
import { formatDate, getStatusColor, getRoleColor } from '../../../utils/helpers';

const statusVariantMap = {
  active: 'success', inactive: 'muted', pending: 'warning',
};
const roleVariantMap = {
  admin: 'primary', moderator: 'accent', user: 'info',
};

export const UsersPage = () => {
  const { t } = useTranslation();
  const [users, setUsers] = useState(usersData);
  const deleteModal = useModal();
  const editModal = useModal();

  const {
    data, allFiltered, search, filters, currentPage, totalPages, totalItems,
    handleSearch, setFilter, setCurrentPage, handleSort, sortConfig,
  } = useTable(users, { searchKeys: ['name', 'email'], pageSize: 8 });

  const handleDelete = (user) => deleteModal.openModal(user);
  const confirmDelete = () => {
    setUsers((prev) => prev.filter((u) => u.id !== deleteModal.data?.id));
    deleteModal.closeModal();
  };

  const statusOptions = [
    { value: 'all', label: t('users.allStatus') },
    { value: 'active', label: t('users.active') },
    { value: 'inactive', label: t('users.inactive') },
    { value: 'pending', label: t('users.pending') },
  ];

  const roleOptions = [
    { value: 'all', label: t('users.allRoles') },
    { value: 'admin', label: t('users.admin') },
    { value: 'moderator', label: t('users.moderator') },
    { value: 'user', label: t('users.user') },
  ];

  const columns = [
    {
      key: 'name',
      label: t('users.name'),
      sortable: true,
      render: (val, row) => (
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-full ${row.avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
            {row.avatar}
          </div>
          <span className="font-medium text-textPrimary">{val}</span>
        </div>
      ),
    },
    {
      key: 'email', label: t('users.email'), sortable: true,
      render: (val) => <span className="text-textMuted">{val}</span>,
    },
    {
      key: 'role', label: t('users.role'),
      render: (val) => (
        <Badge variant={roleVariantMap[val] || 'default'} dot>
          {t(`users.${val}`)}
        </Badge>
      ),
    },
    {
      key: 'status', label: t('users.status'),
      render: (val) => (
        <Badge variant={statusVariantMap[val] || 'default'} dot>
          {t(`users.${val}`)}
        </Badge>
      ),
    },
    {
      key: 'joinDate', label: t('users.joinDate'), sortable: true,
      render: (val) => <span className="text-textMuted">{formatDate(val)}</span>,
    },
    {
      key: 'actions', label: t('users.actions'),
      render: (_, row) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            icon={Pencil}
            onClick={() => editModal.openModal(row)}
            className="text-textMuted hover:text-primary"
          />
          <Button
            variant="ghost"
            size="sm"
            icon={Trash2}
            onClick={() => handleDelete(row)}
            className="text-textMuted hover:text-error"
          />
        </div>
      ),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-5"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary">{t('users.title')}</h1>
          <p className="text-sm text-textSecondary mt-1">{t('users.subtitle')}</p>
        </div>
        <Button icon={Plus}>{t('users.addUser')}</Button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: t('users.allStatus'), value: users.length, color: 'text-textPrimary', icon: '👥' },
          { label: t('users.active'), value: users.filter(u => u.status === 'active').length, color: 'text-success', icon: '✅' },
          { label: t('users.inactive'), value: users.filter(u => u.status === 'inactive').length, color: 'text-textMuted', icon: '⭕' },
          { label: t('users.pending'), value: users.filter(u => u.status === 'pending').length, color: 'text-warning', icon: '⏳' },
        ].map((s) => (
          <div key={s.label} className="bg-surface border border-border rounded-xl px-4 py-3">
            <p className="text-xs text-textMuted">{s.label}</p>
            <p className={`text-xl font-bold mt-0.5 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <Card padding={false} className="p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            icon={Search}
            placeholder={t('users.searchPlaceholder')}
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            containerClassName="flex-1"
          />
          <Select
            options={statusOptions}
            value={filters.status || ''}
            onChange={(e) => setFilter('status', e.target.value === 'all' ? '' : e.target.value)}
            placeholder={t('users.filterByStatus')}
            containerClassName="sm:w-44"
          />
          <Select
            options={roleOptions}
            value={filters.role || ''}
            onChange={(e) => setFilter('role', e.target.value === 'all' ? '' : e.target.value)}
            placeholder={t('users.filterByRole')}
            containerClassName="sm:w-44"
          />
        </div>
      </Card>

      {/* Table */}
      <Card padding={false}>
        <Table
          columns={columns}
          data={data}
          onSort={handleSort}
          sortConfig={sortConfig}
          emptyMessage={t('users.noUsers')}
        />
        <div className="p-4 border-t border-border">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={8}
            onPageChange={setCurrentPage}
          />
        </div>
      </Card>

      {/* Delete Modal */}
      <Modal
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.closeModal}
        title={t('common.confirm')}
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={deleteModal.closeModal}>{t('common.cancel')}</Button>
            <Button variant="danger" onClick={confirmDelete}>{t('common.delete')}</Button>
          </>
        }
      >
        <div className="flex flex-col items-center gap-4 py-2">
          <div className="w-14 h-14 rounded-full bg-error/10 flex items-center justify-center">
            <Trash2 size={24} className="text-error" />
          </div>
          <p className="text-center text-textSecondary text-sm">{t('users.confirmDelete')}</p>
          {deleteModal.data && (
            <p className="text-center font-semibold text-textPrimary">{deleteModal.data.name}</p>
          )}
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={editModal.isOpen}
        onClose={editModal.closeModal}
        title={t('common.edit') + ' ' + t('users.name')}
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={editModal.closeModal}>{t('common.cancel')}</Button>
            <Button onClick={editModal.closeModal}>{t('common.save')}</Button>
          </>
        }
      >
        {editModal.data && (
          <div className="space-y-4">
            <Input label={t('users.name')} defaultValue={editModal.data.name} />
            <Input label={t('users.email')} defaultValue={editModal.data.email} type="email" />
            <Select
              label={t('users.role')}
              defaultValue={editModal.data.role}
              options={[
                { value: 'admin', label: t('users.admin') },
                { value: 'moderator', label: t('users.moderator') },
                { value: 'user', label: t('users.user') },
              ]}
            />
            <Select
              label={t('users.status')}
              defaultValue={editModal.data.status}
              options={[
                { value: 'active', label: t('users.active') },
                { value: 'inactive', label: t('users.inactive') },
                { value: 'pending', label: t('users.pending') },
              ]}
            />
          </div>
        )}
      </Modal>
    </motion.div>
  );
};
