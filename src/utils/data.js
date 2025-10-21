import { BarChart2, FileText, LayoutDashboard, Mail, Plus, Sparkle, User2 } from "lucide-react";

export const FEATURES = [
    {
        icon:Sparkle,
        title:"Ai generated creation",
        description:"Paste any text, email or receipt and let out ai generate an instant, complete responce"
    },
    {
        icon:BarChart2,
        title:"Ai-Powered Dashboard",
        description:"Get smart actionable insight about your business finances, generated automatically responce"
    },
    {
        icon:Mail,
        title:"Smart reminder",
        description:"Automatically generate plolite and effective payment reminder for every invoicesand lot more"
    },
    {
        icon:FileText,
        title:"Easy Invoice Management",
        description:"Easily manage all your invoices, track payments, and send reminders for overdue payment"
    },
]

export const TESTIMONIALS = [
    {
        Quote:"This App saves me hours of work, i can create and send invoices in minutes",
        Author:"Jane Doe ",
        Title:"Freelance Designer",
        avatar:"https://placehold.co/100x100/000000/ffffff?text=JO"
    },
    {
        Quote:"The best invoicing App i have ever use. Simple, intuitive and powerfull",
        Author:"Jane Doe ",
        Title:"Freelance Designer",
        avatar:"https://placehold.co/100x100/000000/ffffff?text=JS"
    },
    {
        Quote:"I love the dashboard and the reporting features, it help me keep track of my finances",
        Author:"Peter John",
        Title:"Consultant",
        avatar:"https://placehold.co/100x100/000000/ffffff?text=PJ"
    },
    {
        Quote:"This App works like magic, i cant believe i can handle multiple invoices within minutes",
        Author:"Don Freige ",
        Title:"Tlecomuun",
        avatar:"https://placehold.co/100x100/000000/ffffff?text=JS"
    },
]

export const FAQs = [
    {
        Question:"How does AI invoice creation works?",
        Answer:"Simply paste any text that contains invoice-related details like email,cusmtomer etc"
    },
    {
        Question:"Is there a free trial available?",
        Answer:"Yes, you can try our platform for free for 14 days, if you want we will provide you details for subscription"
    },
    {
        Question:"Can i change my plan later?",
        Answer:"Of course, Yes. Our pricing scales with your company,chat with our friendly team to get started"
    },
    {
        Question:"What is your cancellation Policy",
        Answer:"We understand that things change, you can cancel your plan at any time"
    },
    {
        Question:"Can other info be added to the invoice?",
        Answer:"Yes, you can add notes, payment terms,and even attach files to your invoice"
    },
    {
        Question:"How does billing work",
        Answer:"Simply paste any text that contains invoice-related details like email,cusmtomer etc"
    },
]

export const NAVIGATION_MEMU = [
    {
        id:"dashboard",
        name:"Dashboard",
        icon:LayoutDashboard
    },
    {
        id:"invoices",
        name:"Invoices",
        icon:FileText
    },
    {
        id:"Invoices/new",
        name:"Create Invoice",
        icon:Plus
    },
    {
        id:"profile",
        name:"Profile",
        icon:User2
    },
]