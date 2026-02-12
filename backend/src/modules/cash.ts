import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { validateAuth } from '../utils';

export const openCashSession = async (data: any, context: functions.https.CallableContext) => {
    const restaurantId = validateAuth(context);
    const { initialAmount } = data;

    const sessionRef = admin.firestore().collection('cashSessions').doc();
    await sessionRef.set({
        restaurantId,
        status: 'open',
        openedAt: admin.firestore.FieldValue.serverTimestamp(),
        openedBy: context.auth!.uid,
        initialAmount: initialAmount || 0,
        currentAmount: initialAmount || 0
    });
    return { sessionId: sessionRef.id };
};

export const closeCashSession = async (data: any, context: functions.https.CallableContext) => {
    const restaurantId = validateAuth(context);
    const { sessionId, finalAmount } = data;

    const sessionRef = admin.firestore().collection('cashSessions').doc(sessionId);
    const sessionDoc = await sessionRef.get();

    if (!sessionDoc.exists) throw new functions.https.HttpsError('not-found', 'Session not found');
    if (sessionDoc.data()!.restaurantId !== restaurantId) throw new functions.https.HttpsError('permission-denied', 'Wrong restaurant');

    await sessionRef.update({
        status: 'closed',
        closedAt: admin.firestore.FieldValue.serverTimestamp(),
        closedBy: context.auth!.uid,
        finalAmount,
        difference: finalAmount - sessionDoc.data()!.currentAmount
    });
    return { success: true };
};
