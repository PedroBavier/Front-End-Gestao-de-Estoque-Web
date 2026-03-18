import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout"
import Home from "../pages/Home";
import Itens from "../pages/Itens";
import ItemLayout from "../layouts/ItemLayout";
import IndividualItem from "../pages/IndividualItem";
import EditItem from "../pages/EditItem";
import NewItem from "../pages/NewItem";
const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children:[
            {
                index: true,
                element: <Home />
            },
            {
                path: "items",
                element: <ItemLayout />, 
                children:[
                    {
                        index: true,
                        element: <Itens />
                    },
                    {
                        path: ":id",
                        element: <IndividualItem />
                    },
                    {
                        path: ":id/update",
                        element: <EditItem />
                    },
                    {
                        path: "new",
                        element: <NewItem />
                    }

                ]
            }
        ]
    }
])
export default router