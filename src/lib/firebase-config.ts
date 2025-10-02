/*
 * Created Date: April 9th 2025, 10:40:05 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: April 15th 2025, 10:20:32 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { initializeApp } from 'firebase/app'
import {
  fetchAndActivate,
  getRemoteConfig,
  getValue,
} from 'firebase/remote-config'

const firebaseConfig = {
  apiKey: 'AIzaSyDcezoffzC4sAi_Jjv6fxrEdnKJW1QxRr0',
  authDomain: 'chh-project-7f141.firebaseapp.com',
  projectId: 'chh-project-7f141',
  storageBucket: 'chh-project-7f141.firebasestorage.app',
  messagingSenderId: '677594628001',
  appId: '1:677594628001:web:f4edb02da2461b2481d5e0',
  measurementId: 'G-MEPDS5SQSD',
}

const app = initializeApp(firebaseConfig)

const remoteConfig = getRemoteConfig(app)

remoteConfig.settings = {
  minimumFetchIntervalMillis: 60 * 1000, // 1 minute for development, adjust for prod
  fetchTimeoutMillis: 60 * 1000, // 1 minute timeout, adjust as needed
}

remoteConfig.defaultConfig = {
  _CHH_MaintenanceMode: false,
}

export { remoteConfig, fetchAndActivate, getValue }
