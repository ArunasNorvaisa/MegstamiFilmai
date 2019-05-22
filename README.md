Kayak UI academy - namų darbas

  
  

Užduoties esmė - kurti filmų sąrašus, kaip pvz. “mano mėgstamiausi siaubo filmai” ar “mėgstamiausi visų laikų filmai” ir pan. Naudokitės the movie db API funkcionalumu ir dokumentacija - [https://developers.themoviedb.org/4/list/add-items](https://developers.themoviedb.org/4/list/add-items), [https://developers.themoviedb.org/4/account/get-account-lists](https://developers.themoviedb.org/4/account/get-account-lists).

  

Prieš darant užduotį užsiregistruokite [https://www.themoviedb.org/](https://www.themoviedb.org/). Užėję ant accounto -> settingsų -> API -> rasite du svarbius parametrus API KEY ir READ ACCESS TOKEN.

  

1.  Turite sukurti autentifikacijos mygtuką, kuris nusiųs užklausą į movieDB su jūsų accounto API key ir Read Access Tokenu - [https://developers.themoviedb.org/4/auth/create-request-token](https://developers.themoviedb.org/4/auth/create-request-token). Atgal gausite Request Tokeną. Naujai gautą tokeną reikės nusiųsti šiuo url -> [https://www.themoviedb.org/auth/access?request_token={request_token](https://www.themoviedb.org/auth/access?request_token=%7Brequest_token)}, kad patvirtintumėte prisijungimą pačiame moviesDB. Tuomet reikės nusiųsti Read Acess Tokeną(tas kuris prie account settings) kaip headerį, o naujai gautą Request Tokeną, kaip body POST metodu - [https://developers.themoviedb.org/4/auth/create-access-token](https://developers.themoviedb.org/4/auth/create-access-token). Atgal gausite du svarbius parametrus “user ID” ir “access tokeną” su kuriais galėsite naudotis movie db API. Išsisaugokite šiuos parametrus cookie arba localstorage, kad nereikėtų kaskart kartoti veiksmų. Plačiau pasiskaityti galite: [https://developers.themoviedb.org/4/auth/user-authorization-1](https://developers.themoviedb.org/4/auth/user-authorization-1)
    

  
  

2.  Sukurti savo filmo sąrašą. Sąrašas turi turėti pavadinimą, aprašymą.
    
3.  Atvaizduoti sukurtus sąrašus, ir jų parametrus.
    
4.  Vartotojas turi turėti galimybę keisti sukurto sąrašo informaciją - title ir description.
    
5.  Kiekvienas sąrašas turi turėti galimybę išvalyti pridėtus filmus.
    
6.  Turi būti galimybė paspausti ant sąrašo kortelės ir gauti to sąrašo turinį - pridėtus filmus ir serialus. Galite panaudoti modalą, arba atskirą puslapį.
    
7.  Sąrašo turinys turi būti puslapiuojamas, galite patys nuspręsti po kiek filmų bus rodoma viename puslapyje.
    
8.  Turi būti galimybė pridėti filmą į bet kurį jau sukurtą sąrašą.
    
9.  Pasirinktame filme turi matytis, kuriuose sąrašuose jis yra.
    
10.  Sukurti sąrašo filmų rikiavimo funkciją pagal filmo datą, reitingus ar pavadinimą.
    
11.  Serialas ar filmas turi turėti pašalinimo iš sąrašo funkciją.
    
12.  Galimybė pakomentuoti po sąraše esančiu filmu ar serialu.
    
13.  Ištestuoti projektą pagal “client side testing” paskaitos metodus.
    
14.  “Padeployinti” projektą vienoje iš nemokamų vietų kaip “Heroku”.
    

  

Įgyvendinkite kuo daugiau žingsnių iš namų darbų aprašymo, nebūtina viską atlikti, užduotis tikrai ne iš lengvųjų, todėl bet kokiu progresu galite pasidalinti su mumis. Stenkitės tvarkingai naudoti React, kodą skaidyti komponentais, naudoti vietoje ir laiku komponentų tipus, Lifecycle metodus ir Redux. Galite naudoti advanced technologijas tokias kaip React Hook.

  

* Galite pasitelkti kitas bibliotekas, pvz. Material UI ar Bootstrap.

  

Sėkmės!
