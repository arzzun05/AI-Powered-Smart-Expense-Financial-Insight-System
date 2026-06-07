import axios from "axios";

const api=axios.create({
    baseURL:"http://localhost:8000"
});

const DEMO = {
    analytics: {
        total: 184500,
        categories: [
            { name: "Food", value: 42000 },
            { name: "Transport", value: 28500 },
            { name: "Bills", value: 36000 },
            { name: "Shopping", value: 26500 },
            { name: "Travel", value: 22000 },
            { name: "Entertainment", value: 19000 },
            { name: "Healthcare", value: 10000 },
        ]
    },
    expenses: [
        { id: 1, description: "Groceries at FreshMart", category: "Food", amount: 3200, date: "2026-06-01" },
        { id: 2, description: "Metro card recharge", category: "Transport", amount: 1200, date: "2026-05-30" },
        { id: 3, description: "Electricity bill", category: "Bills", amount: 5400, date: "2026-05-28" },
        { id: 4, description: "Sneakers purchase", category: "Shopping", amount: 7800, date: "2026-05-25" },
        { id: 5, description: "Weekend dinner", category: "Food", amount: 2600, date: "2026-05-24" },
        { id: 6, description: "Movie night", category: "Entertainment", amount: 1800, date: "2026-05-22" },
    ],
    forecast: {
        forecast: [46000, 49500, 52000, 50500, 54000, 57000]
    },
    anomalies: [
        { amount: 18990, description: "Large electronics purchase", date: "2026-05-18", index: 14 },
        { amount: 12450, description: "Unusual travel booking", date: "2026-05-12", index: 22 },
    ],
    insights: {
        recommendations: [
            "Food spending is 23% above your average. Consider a weekly budget cap.",
            "Transport costs are stable. A monthly pass may reduce costs further.",
            "You could save more by limiting high-value weekend purchases."
        ],
        total: 184500,
        categories: { Food: 42000, Transport: 28500, Bills: 36000 }
    },
    profile: {
        id: 1,
        name: "Demo User",
        email: "demo@finai.local",
        created_at: "2026-01-15T00:00:00.000Z"
    },
    budget: [
        { id: 1, category: 'Food', limit: 15000, spent: 12400, period: 'monthly' },
        { id: 2, category: 'Transport', limit: 8000, spent: 5200, period: 'monthly' },
        { id: 3, category: 'Shopping', limit: 10000, spent: 9800, period: 'monthly' },
        { id: 4, category: 'Entertainment', limit: 5000, spent: 3100, period: 'monthly' },
        { id: 5, category: 'Bills', limit: 12000, spent: 11500, period: 'monthly' },
    ],
    monthlyTrends: [
        { month: 'Jan', Food: 14200, Transport: 5800, Bills: 11200, Shopping: 8400, Entertainment: 4200 },
        { month: 'Feb', Food: 13800, Transport: 6100, Bills: 10800, Shopping: 7200, Entertainment: 3800 },
        { month: 'Mar', Food: 15100, Transport: 5400, Bills: 11500, Shopping: 9100, Entertainment: 5100 },
        { month: 'Apr', Food: 12900, Transport: 6800, Bills: 12100, Shopping: 8800, Entertainment: 4600 },
        { month: 'May', Food: 16200, Transport: 5200, Bills: 11800, Shopping: 10200, Entertainment: 3900 },
        { month: 'Jun', Food: 14500, Transport: 5600, Bills: 12400, Shopping: 9400, Entertainment: 4400 },
    ],
    settings: {
        currency: 'INR',
        dateFormat: 'DD/MM/YYYY',
        notifications: { email: true, anomaly: true, budget: true, weekly: false },
        appearance: 'dark'
    }
};

const mockResponse = (data, config, status = 200) => ({
    data,
    status,
    statusText: "OK",
    headers: {},
    config,
});

const isOfflineOrUnavailable = (error) => {
    const status = error?.response?.status;
    // 401 should NOT be treated as offline — it means invalid token
    if (status === 401) return false;
    return !status || status >= 500 || error?.code === "ERR_NETWORK";
};

// Handle 401: clear stale token and redirect to login
api.interceptors.response.use(
    response => response,
    error => {
        if (error?.response?.status === 401) {
            const currentPath = window.location.pathname;
            if (currentPath !== "/login" && currentPath !== "/signup") {
                localStorage.removeItem("token");
                window.location.href = "/login";
            }
        }
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    response => response,
    error => {
        const { config } = error || {};
        const url = config?.url || "";
        const method = (config?.method || "get").toLowerCase();

        if (!config || !isOfflineOrUnavailable(error)) {
            return Promise.reject(error);
        }

        console.log(`[Mock API] ${method.toUpperCase()} ${url}`);

        if (method === "post" && url.includes("/api/auth/login")) {
            return Promise.resolve(mockResponse({ access_token: "demo-token", token_type: "bearer" }, config));
        }

        if (method === "post" && url.includes("/api/auth/signup")) {
            return Promise.resolve(mockResponse({ message: "Demo signup successful" }, config));
        }

        if (method === "get" && url.includes("/api/analytics/trends")) {
            return Promise.resolve(mockResponse(DEMO.monthlyTrends, config));
        }

        if (method === "get" && url.includes("/api/analytics")) {
            return Promise.resolve(mockResponse(DEMO.analytics, config));
        }

        if (method === "get" && url.includes("/api/expenses")) {
            return Promise.resolve(mockResponse(DEMO.expenses, config));
        }

        if (method === "post" && url.includes("/api/expenses")) {
            // Mock expense creation
            const newExpense = {
                id: Math.max(0, ...DEMO.expenses.map(e => e.id)) + 1,
                ...JSON.parse(config.data),
                user_id: 1
            };
            DEMO.expenses.unshift(newExpense);
            return Promise.resolve(mockResponse(newExpense, config));
        }

        if (method === "put" && url.includes("/api/expenses/")) {
            const id = parseInt(url.split("/").pop());
            const index = DEMO.expenses.findIndex(e => e.id === id);
            if (index !== -1) {
                DEMO.expenses[index] = { ...DEMO.expenses[index], ...JSON.parse(config.data) };
                return Promise.resolve(mockResponse(DEMO.expenses[index], config));
            }
            return Promise.resolve(mockResponse({ detail: "Not found" }, config, 404));
        }

        if (method === "delete" && url.includes("/api/expenses/")) {
            const id = parseInt(url.split("/").pop());
            DEMO.expenses = DEMO.expenses.filter(e => e.id !== id);
            return Promise.resolve(mockResponse({ message: "Deleted" }, config));
        }

        if (method === "get" && url.includes("/api/budget")) {
            return Promise.resolve(mockResponse(DEMO.budget, config));
        }

        if (method === "post" && url.includes("/api/budget")) {
            const newBudget = {
                id: Math.max(0, ...DEMO.budget.map(b => b.id)) + 1,
                spent: 0,
                ...JSON.parse(config.data)
            };
            DEMO.budget.push(newBudget);
            return Promise.resolve(mockResponse(newBudget, config));
        }

        if (method === "get" && url.includes("/api/settings")) {
            return Promise.resolve(mockResponse(DEMO.settings, config));
        }

        if (method === "put" && url.includes("/api/settings")) {
            DEMO.settings = { ...DEMO.settings, ...JSON.parse(config.data) };
            return Promise.resolve(mockResponse(DEMO.settings, config));
        }

        if (method === "get" && url.includes("/api/forecast")) {
            return Promise.resolve(mockResponse(DEMO.forecast, config));
        }

        if (method === "get" && url.includes("/api/anomaly")) {
            return Promise.resolve(mockResponse(DEMO.anomalies, config));
        }

        if (method === "get" && url.includes("/api/profile")) {
            return Promise.resolve(mockResponse(DEMO.profile, config));
        }

        if (method === "get" && url.includes("/api/insights")) {
            return Promise.resolve(mockResponse(DEMO.insights, config));
        }

        if (method === "post" && url.includes("/api/chatbot")) {
            return Promise.resolve(mockResponse({ response: "Demo mode: I can help you review spending, budgets, and trends." }, config));
        }

        if (method === "post" && url.includes("/api/upload/")) {
            return Promise.resolve(mockResponse({ message: "Demo upload processed", inserted: 6, skipped: 0 }, config));
        }

        return Promise.reject(error);
    }
);

api.interceptors.request.use(config=>{
    const token=localStorage.getItem("token");

    if(token){
        config.headers.Authorization=`Bearer ${token}`;
    }

    return config;
});

export default api;