import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { ClipboardList, ChevronRight, Package, Truck, CheckCircle2, MoreHorizontal } from 'lucide-react';

const ManageOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const response = await api.get('/orders');
            setOrders(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/orders/${id}/status?status=${status}`);
            fetchOrders();
        } catch (err) {
            alert("Error updating status");
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-3">
                <ClipboardList className="w-8 h-8 text-primary-600" />
                Order Management
            </h2>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Order ID</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Customer</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Amount</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Status</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase text-right">Update Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y text-sm">
                        {orders.map((order) => (
                            <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4 font-bold text-gray-900">#ST-{order.id}</td>
                                <td className="px-6 py-4">
                                    <p className="font-bold text-gray-900">{order.user.username}</p>
                                    <p className="text-xs text-gray-400">{order.user.email}</p>
                                </td>
                                <td className="px-6 py-4 font-black text-gray-900">${order.totalPrice.toLocaleString()}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${order.status === 'DELIVERED' ? 'bg-green-100 text-green-600' :
                                        order.status === 'SHIPPED' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'
                                        }`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={() => updateStatus(order.id, 'PLACED')}
                                            className={`p-2 rounded-lg transition-all ${order.status === 'PLACED' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-400 hover:bg-orange-50'}`}
                                            title="Mark as Placed"
                                        >
                                            <Package className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => updateStatus(order.id, 'SHIPPED')}
                                            className={`p-2 rounded-lg transition-all ${order.status === 'SHIPPED' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400 hover:bg-blue-50'}`}
                                            title="Mark as Shipped"
                                        >
                                            <Truck className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => updateStatus(order.id, 'DELIVERED')}
                                            className={`p-2 rounded-lg transition-all ${order.status === 'DELIVERED' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-400 hover:bg-green-50'}`}
                                            title="Mark as Delivered"
                                        >
                                            <CheckCircle2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageOrders;
