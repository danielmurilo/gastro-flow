import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { validateAuth } from '../utils';

export const sendToProduction = async (data: any, context: functions.https.CallableContext) => {
    const restaurantId = validateAuth(context);
    const { orderId } = data;

    const orderRef = admin.firestore().collection('orders').doc(orderId);

    await admin.firestore().runTransaction(async (t) => {
        const doc = await t.get(orderRef);
        if (!doc.exists) throw new functions.https.HttpsError('not-found', 'Order not found');
        const order = doc.data()!;
        if (order.restaurantId !== restaurantId) throw new functions.https.HttpsError('permission-denied', 'Wrong restaurant');

        const items = order.items || [];

        const newItems = items.map((item: any) => {
            if (item.status === 'pending') {
                return { ...item, status: 'in_production' };
            }
            return item;
        });

        t.update(orderRef, { items: newItems });
    });

    return { success: true };
};
