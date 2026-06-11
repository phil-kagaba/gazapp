export const mockOrders = [
  {
    id: 'ORD-001',
    customerId: 1,
    items: [
      { productId: 1, name: 'Domestic Gas Cylinder', quantity: 2, price: 45.99 },
    ],
    totalPrice: 91.98,
    status: 'delivered',
    deliveryDate: '2024-01-15',
    trackingUpdates: [
      { status: 'pending', timestamp: '2024-01-10 10:00 AM', message: 'Order confirmed' },
      { status: 'processing', timestamp: '2024-01-10 11:30 AM', message: 'Order being prepared' },
      { status: 'shipped', timestamp: '2024-01-11 08:00 AM', message: 'Out for delivery' },
      { status: 'delivered', timestamp: '2024-01-15 02:30 PM', message: 'Delivered successfully' },
    ],
  },
  {
    id: 'ORD-002',
    customerId: 1,
    items: [
      { productId: 3, name: 'Portable Gas Canister', quantity: 5, price: 12.99 },
      { productId: 5, name: 'Premium Home Gas Cylinder', quantity: 1, price: 52.99 },
    ],
    totalPrice: 117.94,
    status: 'in-transit',
    deliveryDate: '2024-01-18',
    trackingUpdates: [
      { status: 'pending', timestamp: '2024-01-16 09:00 AM', message: 'Order confirmed' },
      { status: 'processing', timestamp: '2024-01-16 10:00 AM', message: 'Order being prepared' },
      { status: 'shipped', timestamp: '2024-01-17 07:00 AM', message: 'Out for delivery' },
    ],
  },
  {
    id: 'ORD-003',
    customerId: 2,
    items: [
      { productId: 2, name: 'Commercial Gas Cylinder', quantity: 3, price: 89.99 },
    ],
    totalPrice: 269.97,
    status: 'pending',
    deliveryDate: '2024-01-20',
    trackingUpdates: [
      { status: 'pending', timestamp: '2024-01-17 02:00 PM', message: 'Order confirmed' },
    ],
  },
];

export const mockSellerOrders = [
  {
    id: 'ORD-001',
    sellerId: 1,
    buyerId: 'CUST-001',
    buyerName: 'John Doe',
    items: [
      { productId: 1, name: 'Domestic Gas Cylinder', quantity: 2, price: 45.99 },
    ],
    totalPrice: 91.98,
    status: 'delivered',
    createdAt: '2024-01-10',
    completedAt: '2024-01-15',
  },
  {
    id: 'ORD-002',
    sellerId: 1,
    buyerId: 'CUST-002',
    buyerName: 'Jane Smith',
    items: [
      { productId: 5, name: 'Premium Home Gas Cylinder', quantity: 1, price: 52.99 },
    ],
    totalPrice: 52.99,
    status: 'processing',
    createdAt: '2024-01-17',
  },
];

export const mockInventory = [
  {
    id: 1,
    productId: 1,
    productName: 'Domestic Gas Cylinder',
    quantity: 150,
    minStock: 20,
    maxStock: 200,
    reorderLevel: 30,
    lastRestocked: '2024-01-15',
  },
  {
    id: 2,
    productId: 5,
    productName: 'Premium Home Gas Cylinder',
    quantity: 120,
    minStock: 15,
    maxStock: 150,
    reorderLevel: 25,
    lastRestocked: '2024-01-10',
  },
  {
    id: 3,
    productId: 2,
    productName: 'Commercial Gas Cylinder',
    quantity: 80,
    minStock: 10,
    maxStock: 120,
    reorderLevel: 20,
    lastRestocked: '2024-01-12',
  },
];

export const mockDeliveries = [
  {
    id: 'DEL-001',
    orderId: 'ORD-001',
    sellerId: 1,
    deliveryPartner: 'John Wilson',
    status: 'delivered',
    startTime: '2024-01-15 01:00 PM',
    completionTime: '2024-01-15 02:30 PM',
    location: '123 Main Street, Downtown',
  },
  {
    id: 'DEL-002',
    orderId: 'ORD-002',
    sellerId: 1,
    deliveryPartner: 'Mike Johnson',
    status: 'in-transit',
    startTime: '2024-01-17 08:00 AM',
    completionTime: null,
    location: '456 Park Avenue, Uptown',
  },
];
