

function multiply(a, b) {

    return a * b;

}



const person = {

    name: 'Jan',

    age: 30

};



multiply.customProperty = 'To jest funkcja mnożenia';
/*
1. Funkcje kont
- **BasicAccount**: username, email, type 'basic', maxProjects 3
- **PremiumAccount**: username, email, type 'premium', maxProjects 10, supportPriority true
- **EnterpriseAccount**: username, email, companyName, type 'enterprise', maxProjects Infinity, supportPriority true, dedicatedManager true

2. getAccountInfo(account)
- Basic → `{type:'Basic', features:['Podstawowe'], limits:'3 projekty'}`
- Premium → `{type:'Premium', features:['Priorytetowe wsparcie'], limits:'10 projektów'}`
- Enterprise → `{type:'Enterprise', features:['Priorytetowe wsparcie','Dedykowany menedżer'], limits:'projektów'}`

3. canCreateProject(account, currentProjects)
- currentProjects < maxProjects  true + "Możesz utworzyć"
- inaczej → false + "Limit osiągnięty"

4. upgradeAccount(account, newType)
- Basic → Premium → Enterprise (przenosi dane, komunikat o zmianie).

Testy
- Basic: limit 3
- Premium: limit 10
- Enterprise: brak limitu
- Upgrade działa: Basic Premium  Enterprise.

 */