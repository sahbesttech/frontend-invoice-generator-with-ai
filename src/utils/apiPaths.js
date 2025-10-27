// export const BASE_URL = "http://localhost:8000"
export const BASE_URL = "https://saheed-final-invoice-generator.vercel.app"

export const API_PATHS = {
    AUTH:{
        REGISTER:"/api/auth/register", //register a user
        LOGIN:"/api/auth/login", //authenticate user and return jwt 
        GET_PROFILE:"/api/auth/me", //get logged - in user detail
        UPDATE_PROFILE:"/api/auth/me", //update profile detail
    },
    INVOICE:{
        CREATE_INVOICE:"/api/invoices",
        GET_ALL_INVOICE:"/api/invoices",
        GET_INVOICE_BY_ID:(id)=>`/api/invoices/${id}`,
        UPDATE_INVOICE:(id)=>`/api/invoices/${id}`,
        DELETE_INVOICE:(id)=>`/api/invoices/${id}`,
    },
    AI:{
        PARSE_INVOICE_TEXT:"/api/ai/parse-text",
        GENERATE_REMINDER:"/api/ai/generate-reminder",
        GENERATE_SUMMARY:"/api/ai/dashboard-summary",
    }
}