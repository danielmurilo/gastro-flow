import * as functions from 'firebase-functions';

export const validateAuth = (context: functions.https.CallableContext) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be logged in.');
    }
    const restaurantId = context.auth.token.restaurantId;
    if (!restaurantId) {
        throw new functions.https.HttpsError('permission-denied', 'User does not belong to a restaurant.');
    }
    return restaurantId;
};
