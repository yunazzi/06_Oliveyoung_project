import { createHashRouter } from "react-router-dom";

import Main from '@/pages/main/Main.tsx';
import Order from '@/pages/order/Order.tsx';

export const router = createHashRouter([
    {path: "/", element: <Main />},
    {path: "/order", element: <Order />}
]);