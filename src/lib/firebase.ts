
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC5tqwf_dKDRmIDDhyK8jxWdcEBMRGWv3k",
  authDomain: "pro-ject-239c2.firebaseapp.com",
  projectId: "pro-ject-239c2",
  storageBucket: "pro-ject-239c2.firebasestorage.app",
  messagingSenderId: "330571277284",
  appId: "1:330571277284:web:a7d026ee7ec5ffacfe9df1",
  measurementId: "G-D2QH390VBG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);

export default app;
