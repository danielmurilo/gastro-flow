import 'package:firebase_core/firebase_core.dart' show FirebaseOptions;
import 'package:flutter/foundation.dart' show defaultTargetPlatform, kIsWeb, TargetPlatform;

class DefaultFirebaseOptions {
  static FirebaseOptions get currentPlatform {
    if (kIsWeb) {
      return web;
    }
    switch (defaultTargetPlatform) {
      case TargetPlatform.android:
        return android;
      case TargetPlatform.iOS:
        return ios;
      case TargetPlatform.macOS:
        return macos;
      case TargetPlatform.windows:
        throw UnsupportedError(
          'DefaultFirebaseOptions have not been configured for windows - '
          'you can reconfigure this by running the FlutterFire CLI again.',
        );
      case TargetPlatform.linux:
        throw UnsupportedError(
          'DefaultFirebaseOptions have not been configured for linux - '
          'you can reconfigure this by running the FlutterFire CLI again.',
        );
      default:
        throw UnsupportedError(
          'DefaultFirebaseOptions are not supported for this platform.',
        );
    }
  }

  static const FirebaseOptions web = FirebaseOptions(
    apiKey: 'AIzaSyCummrpb-v22cJx9KKtsjoW3BzkdTxNKkE',
    appId: '1:393138972242:web:59fd27e619ab9c0aa4618b',
    messagingSenderId: '393138972242',
    projectId: 'gastro-flow-f3f7f',
    authDomain: 'gastro-flow-f3f7f.firebaseapp.com',
    storageBucket: 'gastro-flow-f3f7f.firebasestorage.app',
    measurementId: 'G-TWEGS8L7GN',
  );

  static const FirebaseOptions android = FirebaseOptions(
    apiKey: 'AIzaSyCummrpb-v22cJx9KKtsjoW3BzkdTxNKkE',
    appId: '1:393138972242:android:placeholder', // Placeholder as not provided
    messagingSenderId: '393138972242',
    projectId: 'gastro-flow-f3f7f',
    storageBucket: 'gastro-flow-f3f7f.firebasestorage.app',
  );

  static const FirebaseOptions ios = FirebaseOptions(
    apiKey: 'AIzaSyCummrpb-v22cJx9KKtsjoW3BzkdTxNKkE',
    appId: '1:393138972242:ios:placeholder', // Placeholder
    messagingSenderId: '393138972242',
    projectId: 'gastro-flow-f3f7f',
    storageBucket: 'gastro-flow-f3f7f.firebasestorage.app',
    iosClientId: 'placeholder-client-id',
    iosBundleId: 'com.example.appOperacao',
  );

  static const FirebaseOptions macos = FirebaseOptions(
    apiKey: 'AIzaSyCummrpb-v22cJx9KKtsjoW3BzkdTxNKkE',
    appId: '1:393138972242:ios:placeholder', // Placeholder
    messagingSenderId: '393138972242',
    projectId: 'gastro-flow-f3f7f',
    storageBucket: 'gastro-flow-f3f7f.firebasestorage.app',
    iosClientId: 'placeholder-client-id',
    iosBundleId: 'com.example.appOperacao',
  );
}
