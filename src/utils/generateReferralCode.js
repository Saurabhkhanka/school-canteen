export const generateReferralCode = () => {
    return "STU-" + Math.random().toString(36).substring(2, 7).toUpperCase();
};
