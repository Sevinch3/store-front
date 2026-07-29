import React, { useState, useEffect } from 'react';
import { Eye } from 'lucide-react';
import DataTable from '../../components/DataTable/DataTable';
import Modal from '../../components/Modal/Modal';
import { ordersAdminAPI } from '../../services/adminApi';
import { formatPrice, formatDate } from '../../../utils/format';
import './Orders.css';

const STATUS_LABELS = {
  pending: { label: 'Kutilmoqda', className: 'off' },
  confirmed: { label: 'Tasdiqlandi', className: 'on' },
  processing: { label: 'Tayyorlanmoqda', className: 'on' },
  shipped: { label: "Jo'natildi", className: 'on' },
  delivered: { label: 'Yetkazildi', className: 'on' },
  cancelled: { label: 'Bekor qilindi', className: 'off' },
};

const STATUS_OPTIONS = Object.keys(STATUS_LABELS);

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewing, setViewing] = useState(null);
  const [statusSaving, setStatusSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await ordersAdminAPI.getAll();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleStatusChange = async (newStatus) => {
    if (!viewing) return;
    setStatusSaving(true);
    try {
      const { data } = await ordersAdminAPI.updateStatus(viewing.id, newStatus);
      setViewing(data);
      setOrders((prev) => prev.map((o) => (o.id === data.id ? data : o)));
    } catch (err) {
      alert(err.response?.data?.detail || 'Holatni yangilashda xatolik yuz berdi');
    } finally {
      setStatusSaving(false);
    }
  };

  const columns = [
    { key: 'order_number', header: 'Buyurtma №', render: (row) => `#${row.order_number}` },
    { key: 'created_at', header: 'Sana', render: (row) => formatDate(row.created_at) },
    { key: 'phone', header: 'Telefon' },
    { key: 'total_amount', header: 'Summa', render: (row) => formatPrice(row.total_amount) },
    { key: 'status', header: 'Holati', render: (row) => {
      const info = STATUS_LABELS[row.status] || { label: row.status, className: 'off' };
      return <span className={`status-chip ${info.className}`}>{info.label}</span>;
    } },
  ];

  return (
    <div className="orders-admin-container">
      <div className="page-header">
        <div>
          <h1>Buyurtmalar</h1>
          <p>Saytdan (Telegram Mini App) tushgan onlayn buyurtmalar.</p>
        </div>
      </div>

      <div className="glass-panel content-panel">
        <DataTable
          columns={columns}
          data={orders}
          loading={loading}
          searchPlaceholder="Buyurtma raqami yoki telefon..."
          searchKeys={['order_number', 'phone', 'recipient_name']}
          renderActions={(row) => (
            <button className="action-btn edit" onClick={() => setViewing(row)} aria-label="Ko'rish">
              <Eye size={15} />
            </button>
          )}
          emptyMessage="Hozircha onlayn buyurtmalar yo'q"
        />
      </div>

      <Modal isOpen={!!viewing} onClose={() => setViewing(null)} title={viewing ? `Buyurtma #${viewing.order_number}` : ''}>
        {viewing && (
          <div className="order-detail">
            <div className="order-detail__status">
              <label>Holati</label>
              <select
                value={viewing.status}
                disabled={statusSaving}
                onChange={(e) => handleStatusChange(e.target.value)}
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{STATUS_LABELS[s].label}</option>
                ))}
              </select>
            </div>

            <div className="order-detail__items">
              {viewing.items?.map((item) => (
                <div key={item.id} className="order-detail__item">
                  <span>{item.product_name} {item.variant_info ? `(${item.variant_info})` : ''}</span>
                  <span>{item.quantity} × {formatPrice(item.unit_price)}</span>
                </div>
              ))}
            </div>

            <div className="order-detail__info">
              <p><strong>Qabul qiluvchi:</strong> {viewing.recipient_name}</p>
              <p><strong>Telefon:</strong> {viewing.phone}</p>
              <p><strong>Manzil:</strong> {viewing.address}{viewing.city ? `, ${viewing.city}` : ''}</p>
              <p><strong>To'lov:</strong> {viewing.payment_method === 'cash_on_delivery' ? 'Yetkazganda naqd' : 'Onlayn karta'}</p>
              {viewing.notes && <p><strong>Izoh:</strong> {viewing.notes}</p>}
              <p className="order-detail__total"><strong>Jami:</strong> {formatPrice(viewing.total_amount)}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Orders;
