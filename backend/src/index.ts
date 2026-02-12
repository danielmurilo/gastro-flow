import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import * as orders from './modules/orders';
import * as cash from './modules/cash';
import * as production from './modules/production';
import * as coupons from './modules/coupons';

// Initialize Admin SDK if not already initialized
if (admin.apps.length === 0) {
  admin.initializeApp();
}

// Orders
export const createOrder = functions.https.onCall(orders.createOrder);
export const addItemToOrder = functions.https.onCall(orders.addItemToOrder);
export const closeOrder = functions.https.onCall(orders.closeOrder);

// Cash
export const openCashSession = functions.https.onCall(cash.openCashSession);
export const closeCashSession = functions.https.onCall(cash.closeCashSession);

// Production
export const sendToProduction = functions.https.onCall(production.sendToProduction);

// Coupons
export const applyCoupon = functions.https.onCall(coupons.applyCoupon);
