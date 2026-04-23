import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Search, Plus, LayoutGrid, List, Pencil, Trash2, Star } from 'lucide-react';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { Select } from '../../../shared/components/Select';
import { Badge } from '../../../shared/components/Badge';
import { Card } from '../../../shared/components/Card';
import { Table } from '../../../shared/components/Table';
import { Modal } from '../../../shared/components/Modal';
import { Pagination } from '../../../shared/components/Pagination';
import { useTable } from '../../../hooks/useTable';
import { useModal } from '../../../hooks/useModal';
import { productsData } from '../data/productsData';
import { formatCurrency } from '../../../utils/helpers';

const statusVariantMap = {
  available: 'success', outOfStock: 'error', discontinued: 'muted',
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i) => ({ opacity: 1, scale: 1, transition: { duration: 0.3, delay: i * 0.05 } }),
};

export const ProductsPage = () => {
  const { t } = useTranslation();
  const [products, setProducts] = useState(productsData);
  const [viewMode, setViewMode] = useState('card');
  const deleteModal = useModal();

  const categoryOptions = [
    { value: 'all', label: t('products.allCategories') },
    { value: 'electronics', label: t('products.electronics') },
    { value: 'clothing', label: t('products.clothing') },
    { value: 'furniture', label: t('products.furniture') },
    { value: 'sports', label: t('products.sports') },
    { value: 'books', label: t('products.books') },
  ];

  const { data, allFiltered, search, filters, currentPage, totalPages, totalItems,
    handleSearch, setFilter, setCurrentPage, handleSort, sortConfig } =
    useTable(products, { searchKeys: ['name', 'category'], pageSize: viewMode === 'card' ? 8 : 10 });

  const handleDelete = (p) => deleteModal.openModal(p);
  const confirmDelete = () => {
    setProducts((prev) => prev.filter((p) => p.id !== deleteModal.data?.id));
    deleteModal.closeModal();
  };

  const columns = [
    {
      key: 'name', label: t('products.name'), sortable: true,
      render: (val, row) => (
        <div className="flex items-center gap-3">
          <span className="text-2xl">{row.image}</span>
          <span className="font-medium text-textPrimary">{val}</span>
        </div>
      ),
    },
    {
      key: 'category', label: t('products.category'),
      render: (val) => <Badge variant="secondary">{t(`products.${val}`)}</Badge>,
    },
    {
      key: 'price', label: t('products.price'), sortable: true,
      render: (val) => <span className="font-semibold text-textPrimary">{formatCurrency(val)}</span>,
    },
    {
      key: 'stock', label: t('products.stock'), sortable: true,
      render: (val) => <span className={val === 0 ? 'text-error' : 'text-textSecondary'}>{val}</span>,
    },
    {
      key: 'status', label: t('products.status'),
      render: (val) => <Badge variant={statusVariantMap[val] || 'default'} dot>{t(`products.${val}`)}</Badge>,
    },
    {
      key: 'actions', label: t('products.actions'),
      render: (_, row) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" icon={Pencil} className="text-textMuted hover:text-primary" />
          <Button variant="ghost" size="sm" icon={Trash2} onClick={() => handleDelete(row)} className="text-textMuted hover:text-error" />
        </div>
      ),
    },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary">{t('products.title')}</h1>
          <p className="text-sm text-textSecondary mt-1">{t('products.subtitle')}</p>
        </div>
        <Button icon={Plus}>{t('products.addProduct')}</Button>
      </div>

      {/* Filters + view toggle */}
      <Card padding={false} className="p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            icon={Search}
            placeholder={t('products.searchPlaceholder')}
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            containerClassName="flex-1"
          />
          <Select
            options={categoryOptions}
            value={filters.category || ''}
            onChange={(e) => setFilter('category', e.target.value === 'all' ? '' : e.target.value)}
            placeholder={t('products.filterByCategory')}
            containerClassName="sm:w-48"
          />
          <div className="flex items-center gap-1 border border-border rounded-lg p-1">
            <button
              onClick={() => setViewMode('card')}
              className={`p-2 rounded-md transition-all ${viewMode === 'card' ? 'bg-primary text-white' : 'text-textMuted hover:text-textPrimary'}`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-md transition-all ${viewMode === 'table' ? 'bg-primary text-white' : 'text-textMuted hover:text-textPrimary'}`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </Card>

      {/* Card View */}
      {viewMode === 'card' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {data.map((product, i) => (
              <motion.div
                key={product.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="bg-surface border border-border rounded-xl p-4 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-4xl">{product.image}</span>
                  <Badge variant={statusVariantMap[product.status] || 'default'} dot size="sm">
                    {t(`products.${product.status}`)}
                  </Badge>
                </div>
                <h3 className="font-semibold text-textPrimary text-sm leading-snug mb-1 line-clamp-2">{product.name}</h3>
                <p className="text-xs text-textMuted mb-3">{t(`products.${product.category}`)}</p>

                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, si) => (
                    <Star key={si} size={11} className={si < Math.floor(product.rating) ? 'text-warning fill-warning' : 'text-border'} />
                  ))}
                  <span className="text-xs text-textMuted ms-1">{product.rating}</span>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-base font-bold text-textPrimary">{formatCurrency(product.price)}</span>
                  <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all">
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => handleDelete(product)} className="p-1.5 rounded-lg bg-error/10 text-error hover:bg-error hover:text-white transition-all">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-textMuted mt-1.5">
                  {t('products.stock')}: <span className={product.stock === 0 ? 'text-error' : 'text-textSecondary'}>{product.stock}</span>
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Table View */}
      {viewMode === 'table' && (
        <Card padding={false}>
          <Table columns={columns} data={data} onSort={handleSort} sortConfig={sortConfig} />
        </Card>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={viewMode === 'card' ? 8 : 10}
        onPageChange={setCurrentPage}
      />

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
          <span className="text-5xl">{deleteModal.data?.image}</span>
          <p className="text-center text-textSecondary text-sm">Confirm delete product:</p>
          <p className="text-center font-semibold text-textPrimary">{deleteModal.data?.name}</p>
        </div>
      </Modal>
    </motion.div>
  );
};
