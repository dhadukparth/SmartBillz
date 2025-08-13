import { Options } from "../types";

export const LocalKeys = {
    accessToken: "access_key",
    refreshToken: "refresh_key",
};

export const PersonalInformation = {
    mobile: "9924927713",
    email: "support@smartbillz.com",
    location: {
        name: "SmartBillz Office",
        address: "123 Smart Street, Ahmedabad, India",
        latitude: 23.0225,
        longitude: 72.5714,
    },
};

export const paymentTypes = [
    { label: "Credit", value: "credit", icon: "card" },
    { label: "Debit", value: "debit", icon: "card-outline" },
];

export const paymentStatusList = [
    { label: "Paid", value: "paid" },
    { label: "Unpaid", value: "unpaid" },
    { label: "Partial", value: "partial" },
    { label: "Pending", value: "pending" },
  ];


export const categoriesList = [
    { label: "Rent", value: "rent", icon: "home" },
    { label: "Utilities", value: "utilities", icon: "flash" },
    { label: "Shopping", value: "shopping", icon: "bag" },
    { label: "Salary", value: "salary", icon: "card" },
    { label: "Food", value: "food", icon: "card" },
    { label: "Income", value: "income", icon: "card-outline" },
    { label: "Drinks", value: "drinks", icon: "restaurant-outline" },
    { label: "Transport", value: "transport", icon: "car-outline" },
    { label: "Healthcare", value: "healthcare", icon: "medical-outline" },
    { label: "Travel", value: "travel", icon: "airplane-outline" },
    { label: "Recharge", value: "recharge", icon: "phone-portrait-outline" },
    {
        label: "Entertainment",
        value: "entertainment",
        icon: "videocam-outline",
    },
    { label: "Medical", value: "medical", icon: "medkit-outline" },
    {
        label: "Insurance",
        value: "insurance",
        icon: "shield-checkmark-outline",
    },
    { label: "Education", value: "education", icon: "school-outline" },
    { label: "Investment", value: "investment", icon: "trending-up-outline" },
    { label: "Loan", value: "loan", icon: "cash-outline" },
    { label: "Other", value: "other", icon: "apps-outline" },
];

export const PaymentCategoryOptions: Options[] = [
    { label: "Rent", value: "rent" },
    { label: "Shopping", value: "shopping" },
    { label: "Recharge", value: "recharge" },
    { label: "Salary", value: "salary" },
    { label: "Food & Dining", value: "food" },
    { label: "Entertainment", value: "entertainment" },
    { label: "Utilities", value: "utilities" },
    { label: "Travel", value: "travel" },
    { label: "Medical", value: "medical" },
    { label: "Insurance", value: "insurance" },
    { label: "Education", value: "education" },
    { label: "Investment", value: "investment" },
    { label: "Loan", value: "loan" },
    { label: "Other", value: "other" },
];

export const UserProfileData = {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    phone: "+1 (555) 123-4567",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b512c546?w=400",
    bio: "🎨 Creative Designer | 📸 Photography Enthusiast | 🌍 World Traveler\nLiving life one adventure at a time ✨",
    location: "San Francisco, CA",
    website: "www.sarahjohnson.com",
    joinDate: "2022-03-15",
    isVerified: true,
    followersCount: 2847,
    followingCount: 892,
    postsCount: 156,
    socialLinks: {
        twitter: "https://twitter.com/sarahjohnson",
        linkedin: "https://linkedin.com/in/sarahjohnson",
        instagram: "https://instagram.com/sarahjohnson",
        facebook: "https://facebook.com/sarahjohnson",
    },
};

export const REPORT_TYPES = [
    { label: "Bug Report", value: "bug" },
    { label: "Feature Request", value: "feature" },
    { label: "Performance Issue", value: "performance" },
    { label: "Security Concern", value: "security" },
    { label: "General Feedback", value: "feedback" },
];

export const PRIORITIES = [
    { label: "Low", value: "low" },
    { label: "Medium", value: "medium" },
    { label: "High", value: "high" },
    { label: "Critical", value: "critical" },
];

export const CATEGORIES = [
    { label: "User Interface", value: "ui" },
    { label: "Authentication", value: "auth" },
    { label: "Data Sync", value: "sync" },
    { label: "Performance", value: "performance" },
    { label: "Connectivity", value: "network" },
    { label: "Other", value: "other" },
];

export const SAMPLE_USER_DATA = {
    profile: {
        id: "user_12345",
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+1234567890",
        createdAt: "2023-01-15T10:30:00Z",
        lastLoginAt: "2024-07-31T14:20:00Z",
    },
    preferences: {
        notifications: true,
        theme: "dark",
        language: "en",
    },
    activity: [
        {
            id: "act_001",
            action: "Login",
            timestamp: "2024-07-31T14:20:00Z",
            details: "Mobile app login",
        },
        {
            id: "act_002",
            action: "Profile Update",
            timestamp: "2024-07-30T09:15:00Z",
            details: "Updated phone number",
        },
        {
            id: "act_003",
            action: "Settings Changed",
            timestamp: "2024-07-29T16:45:00Z",
            details: "Changed theme to dark mode",
        },
    ],
    usage: {
        totalSessions: 156,
        totalTimeSpent: 45600, // in seconds
        featuresUsed: ["Profile", "Settings", "Reports", "Data Export"],
    },
};
