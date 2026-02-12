import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { validateAuth } from '../utils';

export const createOrder = async (data: any, context: functions.https.CallableContext) => {
    const restaurantId = validateAuth(context);
    const { tableId, type } = data; // type: 'dine-in', 'takeout', 'delivery'

    if (!tableId && type === 'dine-in') {
        throw new functions.https.HttpsError('invalid-argument', 'Table ID is required for dine-in.');
    }

    const orderRef = admin.firestore().collection('orders').doc();
    const orderData = {
        restaurantId,
        tableId: tableId || null,
        type: type || 'dine-in',
        status: 'open',
        subtotal: 0,
        total: 0,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        createdBy: context.auth!.uid,
        items: []
    };

    await orderRef.set(orderData);
    return { orderId: orderRef.id };
};

export const addItemToOrder = async (data: any, context: functions.https.CallableContext) => {
    const restaurantId = validateAuth(context);
    const { orderId, productId, quantity, notes } = data;

    if (!orderId || !productId || !quantity) {
        throw new functions.https.HttpsError('invalid-argument', 'Missing required fields.');
    }

    const db = admin.firestore();
    const productRef = db.collection('products').doc(productId);
    const orderRef = db.collection('orders').doc(orderId);

    return db.runTransaction(async (t) => {
        const productDoc = await t.get(productRef);
        const orderDoc = await t.get(orderRef);

        if (!productDoc.exists) throw new functions.https.HttpsError('not-found', 'Product not found.');
        if (!orderDoc.exists) throw new functions.https.HttpsError('not-found', 'Order not found.');

        const productData = productDoc.data()!;
        const orderData = orderDoc.data()!;

        if (orderData.restaurantId !== restaurantId) {
             throw new functions.https.HttpsError('permission-denied', 'Order does not belong to this restaurant.');
        }
        if (productData.restaurantId !== restaurantId) {
             throw new functions.https.HttpsError('permission-denied', 'Product does not belong to this restaurant.');
        }

        if (orderData.status !== 'open') {
            throw new functions.https.HttpsError('failed-precondition', 'Order is not open.');
        }

        const price = productData.price || 0;
        const totalItem = price * quantity;

        const newItem = {
            productId,
            name: productData.name,
            price,
            quantity,
            total: totalItem,
            notes: notes || '',
            status: 'pending', // Pending production
            addedAt: new Date().toISOString()
        };

        const currentItems = orderData.items || [];
        currentItems.push(newItem);

        // Recalculate totals
        const newSubtotal = currentItems.reduce((acc: number, item: any) => acc + item.total, 0);

        t.update(orderRef, {
            items: currentItems,
            subtotal: newSubtotal,
            total: newSubtotal // Add tax/discount logic here if needed
        });

        // Add event
        const eventRef = orderRef.collection('events').doc();
        t.set(eventRef, {
            type: 'item_added',
            details: newItem,
            timestamp: admin.firestore.FieldValue.serverTimestamp(),
            userId: context.auth!.uid
        });
    });
};

export const closeOrder = async (data: any, context: functions.https.CallableContext) => {
    const restaurantId = validateAuth(context);
    const { orderId, paymentMethod } = data;

    const db = admin.firestore();
    const orderRef = db.collection('orders').doc(orderId);

    return db.runTransaction(async (t) => {
        const orderDoc = await t.get(orderRef);
        if (!orderDoc.exists) throw new functions.https.HttpsError('not-found', 'Order not found.');

        const orderData = orderDoc.data()!;
        if (orderData.restaurantId !== restaurantId) {
             throw new functions.https.HttpsError('permission-denied', 'Order does not belong to this restaurant.');
        }
        if (orderData.status !== 'open') {
            throw new functions.https.HttpsError('failed-precondition', 'Order already closed.');
        }

        t.update(orderRef, {
            status: 'closed',
            closedAt: admin.firestore.FieldValue.serverTimestamp(),
            paymentMethod,
            paymentStatus: 'paid'
        });

        const eventRef = orderRef.collection('events').doc();
        t.set(eventRef, {
            type: 'order_closed',
            timestamp: admin.firestore.FieldValue.serverTimestamp(),
            userId: context.auth!.uid,
            total: orderData.total
        });
    });
};
