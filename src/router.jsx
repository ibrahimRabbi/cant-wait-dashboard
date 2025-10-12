import { createBrowserRouter } from "react-router";
import Layout from "./app/layout/Layout";
import Home from "./app/home/Home";
import UserManagment from "./app/userManagment/UserManagment";
import Details from "./app/userManagment/Details";
import ApprovedUser from "./app/userManagment/ApprovedUser";
import ContentModarator from "./app/contentModaration/ContentModarator";
import ImageReport from "./app/contentModaration/image-Report/ImageReport";
import ChatReport from "./app/contentModaration/chat-Report/ChatReport";
import ImageReportView from "./app/contentModaration/image-Report/ImageReportView";
import ChatReportView from "./app/contentModaration/chat-Report/ChatReportView";
import Subscriber from "./app/subcription/Subscriber";
import Subscription from "./app/subcription/Subscription";
import ProductTable from "./app/shop/Products";
import AddProductForm from "./app/shop/AddProductForm";
import Shop from "./app/shop/Shop";
import Order from "./app/shop/Order";
import EventTable from "./app/Event/Event";
import CreateEvent from "./app/Event/CreateEvent";
import Communication from "./app/communication/Communication";
import Announcment from "./app/communication/Announcment";
import Chats from "./app/communication/Chats";
import CreateAnnouncement from "./app/communication/CreateAnnouncement";
import Settings from "./app/settings/Settings";
import PersonalInfo from "./app/settings/PersonalInfo";
import ChangePassword from "./app/settings/ChangePassword";
import Daynamic from "./app/settings/Daynamic";
import BannedUser from "./app/userManagment/BannedUser";
import PendingUser from "./app/userManagment/PandingUser";
import UpdateProductForm from "./app/shop/UpdateProductForm";
import Event from "./app/Event/Event";
import BookEvent from "./app/Event/BookEvent";
import AllEvent from "./app/Event/AllEvent";
import UpdateEventForm from "./app/Event/UpdateEvent";
import SubscriptionLayout from "./app/subcription/SubscriptionLayout";
import Review from "./app/review/Review";
import ReviewDetails from "./app/review/ReviewDetails";
import ProtectRoute from "./lib/ProtectRoute";
import SignIn from "./app/auth/SignIn";
import ForgetPassword from "./app/auth/ForgetPassword";
import VerifyOtp from "./app/auth/VerifyOtp";
import ResetPassword from "./app/auth/ResetPasswprd";



export const router = createBrowserRouter([
    {
        path: '/',
        element: <ProtectRoute><Layout/></ProtectRoute>,
        //errorElement: <p>something went wrong</p>,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: '/user-managment',
                element: <UserManagment />,
                children: [
                    {
                        index: true,
                        element: <ApprovedUser />
                    },
                    {
                        path: 'pending-user',
                        element: <PendingUser/>
                    },
                    {
                        path: 'banned-user',
                        element: <BannedUser/>
                    },

                ]
            },
            {
                path: '/user-managment/:id',
                element: <Details />
            },

            {
                path: '/content-modaration',
                element: <ContentModarator />,
                children: [
                    {
                        index: true,
                        element: <ImageReport />
                    },
                    {
                        path: 'chat-report',
                        element: <ChatReport />
                    },
                ]
            },

            {
                path: '/content-modaration/image-report/:reportId',
                element: <ImageReportView />,
            },
            {
                path: '/content-modaration/chat-reports',
                element: '',
                children: [
                    {
                        index: true,
                        element: <ChatReportView />
                    },
                    // {
                    //     path: ':reportNo',
                    //     element: <ReportDetails />
                    // },

                ]

            },
            {
                path: '/subscription',
                element: <SubscriptionLayout />,
                children: [
                    {
                        index: true,
                        element: <Subscriber />
                    },
                    {
                        path:'available-subscription',
                        element:<Subscription/>
                    }
                
                ]
                    

            },
            {
                path: '/shop',
                element: <Shop />,
                children: [
                    {
                        index: true,
                        element: <ProductTable />
                    },
                    {
                        path: 'orders',
                        element: <Order />
                    }
                ]
            },
            {
                path: '/add-product',
                element: <AddProductForm />
            },
            {
                path: '/update-product/:id',
                element: <UpdateProductForm/>
            },
            {
                path: '/events',
                element: <Event/>,
                children: [
                    {
                        index: true,
                        element: <BookEvent/>
                    },
                    {
                        path: 'all-events',
                        element: <AllEvent />
                    }
                ]
            },
             {
                path: '/update-event/:id',
                element: <UpdateEventForm/>
            },
            {
                path: '/create-event',
                element: <CreateEvent />
            },
            {
                path: '/communication',
                element: <Communication />,
                children: [
                    {
                        index: true,
                        element: <Announcment />
                    },
                    {
                       path:'chats',
                        element: <Chats/>
                    },
                ]
            },
            {
                path:'/create-announcement',
                element:<CreateAnnouncement/>
            },
            {
                path:'/reviews',
                element : <Review/>
            },
            {
                path:'/reviews/:id',
                element : <ReviewDetails/>
            },
            {
                path:'/settings',
                children:[
                    {
                        index:true,
                        element:<Settings/>
                    },
                    {
                        path:'personal-info',
                        element:<PersonalInfo/>
                    },
                    {
                        path:'update-password',
                        element:<ChangePassword/>
                    },
                    {
                        path:':daynamicPath',
                        element:<Daynamic/>
                    }
                ]
            },

        ],
    },
    {
        path:'/log-in',
        element:<SignIn/>
    },
    {
        path:'/forget-password',
        element:<ForgetPassword/>
    },
    {
        path:'/verify',
        element:<VerifyOtp/>
    },
    {
        path:'/reset-password',
        element:<ResetPassword/>
    }
])