import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { validateAuth } from '../utils';

export const applyCoupon = async (data: any, context: functions.https.CallableContext) => {
    const restaurantId = validateAuth(context);
    const { orderId, code } = data;

    const db = admin.firestore();
    const couponQuery = await db.collection('coupons')
        .where('restaurantId', '==', restaurantId)
        .where('code', '==', code)
        .where('active', '==', true)
        .limit(1)
        .get();

    if (couponQuery.empty) {
        throw new functions.https.HttpsError('not-found', 'Invalid coupon.');
    }

    const coupon = couponQuery.docs[0].data();

    // Check expiry
    if (coupon.expiresAt && coupon.expiresAt.toDate() < new Date()) {
        throw new functions.https.HttpsError('failed-precondition', 'Coupon expired.');
    }

    const orderRef = db.collection('orders').doc(orderId);

    await db.runTransaction(async (t) => {
        const orderDoc = await t.get(orderRef);
        if (!orderDoc.exists) throw new functions.https.HttpsError('not-found', 'Order not found');
        const order = orderDoc.data()!;

        if (order.restaurantId !== restaurantId) throw new functions.https.HttpsError('permission-denied', 'Wrong restaurant');

        if (order.subtotal < (coupon.minOrder || 0)) {
             throw new functions.https.HttpsError('failed-precondition', 'Minimum order amount not met.');
        }

        let discount = 0;
        if (coupon.type === 'percent') {
            discount = order.subtotal * (coupon.value / 100);
        } else {
            discount = coupon.value;
        }

        const newTotal = Math.max(0, order.subtotal - discount);

        t.update(orderRef, {
            discount,
            total: newTotal,
            couponCode: code
        });
    });

    return { success: true };
};
