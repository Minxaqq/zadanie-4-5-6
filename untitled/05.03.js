function BasicAccount(username, email) {
    this.username = username;
    this.email = email;
    this.accountType = 'basic';
    this.maxProjects = 3;
}
function PremiumAccount(username, email) {
    this.username = username;
    this.email = email;
    this.accountType = 'premium';
    this.maxProjects = 10;
    this.supportPriority = true;
}
function EnterpriseAccount(username, email, companyName) {
    this.username = username;
    this.email = email;
    this.companyName = companyName;
    this.accountType = 'enterprise';
    this.maxProjects = Infinity;
    this.supportPriority = true;
    this.dedicatedManager = true;
}
function getAccountInfo(account) {
    if (account.constructor === BasicAccount) {
        return {
            type: "Basic Account",
            features: [
                "Podstawowa funkcjonalność",
                "Brak priorytetowego wsparcia"
            ],
            limits: `Limit projektów: ${account.maxProjects}`
        };
    }
    if (account.constructor === PremiumAccount) {
        return {
            type: "Premium Account",
            features: [
                "Priorytetowe wsparcie",
                "Więcej projektów"
            ],
            limits: `Limit projektów: ${account.maxProjects}`
        };
    }
    if (account.constructor === EnterpriseAccount) {
        return {
            type: "Enterprise Account",
            features: [
                "Priorytetowe wsparcie",
                "Dedykowany opiekun",
                "Nielimitowane projekty"
            ],
            limits: `Limit projektów: brak limitu`
        };
    }
    return { type: "Unknown", features: [], limits: "" };
}
function canCreateProject(account, currentProjects) {
    if (currentProjects < account.maxProjects) {
        return {
            result: true,
            message: `Możesz utworzyć projekt. Pozostało ${account.maxProjects - currentProjects} miejsc.`
        };
    }
    return {
        result: false,
        message: `Osiągnięto limit projektów (${account.maxProjects}).`
    };
}
function upgradeAccount(account, newType) {
    let newAccount = null;
    if (newType === "premium") {
        newAccount = new PremiumAccount(account.username, account.email);
        console.log(`Konto zaktualizowane z ${account.accountType} do premium.`);
    }
    else if (newType === "enterprise") {
        newAccount = new EnterpriseAccount(
            account.username,
            account.email,
            account.companyName || "Brak nazwy firmy"
        );
        console.log(`Konto zaktualizowane z ${account.accountType} do enterprise.`);
    }
    else {
        console.log("Nieznany typ konta!");
        return account;
    }
    return newAccount;
}//testy

const basic = new BasicAccount("janek", "janek@example.com");
const premium = new PremiumAccount("ania", "ania@example.com");
const enterprise = new EnterpriseAccount("corpAdmin", "corp@example.com", "TechCorp");

console.log("=== Informacje o kontach ===");
console.log(getAccountInfo(basic));
console.log(getAccountInfo(premium));
console.log(getAccountInfo(enterprise));

console.log("\n=== Test limitów projektów ===");
console.log(canCreateProject(basic, 2));
console.log(canCreateProject(basic, 3));
console.log(canCreateProject(premium, 5));
console.log(canCreateProject(enterprise, 999999));

console.log("\n=== Aktualizacja kont ===");
let upgraded = upgradeAccount(basic, "premium");
console.log(upgraded);

upgraded = upgradeAccount(upgraded, "enterprise");
console.log(upgraded);
